"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordFormSchema, TChangePasswordFormSchema } from "@repo/schemas";
import { IErrorResponse } from "@repo/types";
import { logTemplate } from "@repo/utils";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";
import { signOut } from "next-auth/react";
import { FC, HTMLInputTypeAttribute, ReactElement, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

import { ExampleInput } from "@/src/components/elements/example/C/ExampleInput";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { SubmitButton } from "@/src/components/templates/SubmitButton";
import { POSTLogout } from "@/src/utils/api/auth/logout";
import { POSTChangePassword } from "@/src/utils/api/auth/password";

interface IFormField {
  autoComplete: string;
  label: string;
  maxLength?: number;
  name: keyof TChangePasswordFormSchema;
  placeholder: string;
  type: HTMLInputTypeAttribute;
}

const FORM_FIELDS_DATA: IFormField[] = [
  {
    autoComplete: "current-password",
    label: "Current Password",
    name: "oldPassword",
    placeholder: "Enter current password",
    type: "password",
  },
  {
    autoComplete: "new-password",
    label: "New Password",
    maxLength: 72,
    name: "newPassword",
    placeholder: "Enter new password",
    type: "password",
  },
  {
    autoComplete: "new-password",
    label: "Confirm New Password",
    name: "confirmPassword",
    placeholder: "Confirm new password",
    type: "password",
  },
];

export const UpdatePasswordModules: FC = (): ReactElement => {
  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>("");

  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<TChangePasswordFormSchema>({
    resolver: zodResolver(changePasswordFormSchema),
  });

  const updatePasswordMutation = useMutation({
    mutationFn: async (dt: TChangePasswordFormSchema) => {
      const { confirmPassword: _confirmPassword, ...updatePasswordPayload } = dt;
      await POSTChangePassword({ payload: updatePasswordPayload });
      await POSTLogout();
      signOut();
      return true;
    },
    onError: (error) => {
      const axiosError = error as AxiosError<IErrorResponse>;
      setErrorMessage(axiosError.response?.data?.message ?? "Couldn't update your password. Please try again.");
      logTemplate.WARN("failed to update password!", "auth/update-password");
    },
    onSuccess: () => {
      logTemplate.SUCCESS("password updated!", "auth/update-password");
      reset();
    },
  });

  const onSubmit: SubmitHandler<TChangePasswordFormSchema> = (dt) => {
    setErrorMessage("");
    updatePasswordMutation.mutate(dt);
  };

  return (
    <Container className={{ innerContainer: "max-w-md" }} href="/profile" label="Back to Profile">
      <Header description="Choose a strong password you don't use elsewhere." label="Update Password" />

      <p
        className="
          rounded-lg border border-gray-200 bg-gray-100 px-3.5 py-2.5 text-xs/relaxed text-gray-600
          dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300
        "
      >
        Use at least 8 characters with an uppercase letter, a number, and a symbol (!@#$%^&amp;*). You will be signed out after updating.
      </p>

      <form className="flex w-full flex-col gap-3.5" onSubmit={handleSubmit(onSubmit)}>
        {FORM_FIELDS_DATA.map((dt) => (
          <ExampleInput
            autoComplete={dt.autoComplete}
            color="default"
            disabled={updatePasswordMutation.isPending}
            errorMessage={errors[dt.name]?.message}
            icon={passwordVisibility ? <Eye size={17} /> : <EyeOff size={17} />}
            iconOnClick={() => setPasswordVisibility((prev) => !prev)}
            iconTitle={passwordVisibility ? "Hide Password" : "Show Password"}
            key={dt.name}
            label={dt.label}
            maxLength={dt.maxLength}
            placeholder={dt.placeholder}
            type={passwordVisibility ? "text" : "password"}
            {...register(dt.name)}
          />
        ))}

        {errorMessage ? <span className="rounded-lg border border-red-500 px-3 py-2 text-center text-xs text-red-600">{errorMessage}</span> : null}

        <SubmitButton
          className="w-full"
          color="black"
          disabled={updatePasswordMutation.isPending}
          label={updatePasswordMutation.isPending ? "Updating…" : "Update Password"}
          loading={updatePasswordMutation.isPending}
          size="md"
          variant="solid"
        />
      </form>
    </Container>
  );
};
