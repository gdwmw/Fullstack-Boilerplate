"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema, TRegisterFormSchema } from "@repo/schemas";
import { IErrorResponse } from "@repo/types";
import { logTemplate } from "@repo/utils";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, HTMLInputTypeAttribute, KeyboardEvent, ReactElement, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { ExampleInput } from "@/src/components/elements/example/C/ExampleInput";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { SubmitButton } from "@/src/components/templates/SubmitButton";
import { POSTRegister } from "@/src/utils/api/auth/register";
import { inputValidations } from "@/src/utils/inputValidations";

interface IFormField {
  autoComplete?: string;
  isPassword?: boolean;
  label: string;
  maxLength?: number;
  name: keyof TRegisterFormSchema;
  onKeyDown?: (e: KeyboardEvent) => void;
  placeholder: string;
  type: HTMLInputTypeAttribute;
}

const FORM_FIELDS_DATA: IFormField[] = [
  {
    autoComplete: "name",
    label: "Full Name",
    maxLength: 50,
    name: "name",
    onKeyDown: (e) => inputValidations.name(e),
    placeholder: "John Doe",
    type: "text",
  },
  {
    autoComplete: "username",
    label: "Username",
    maxLength: 8,
    name: "username",
    onKeyDown: (e) => inputValidations.username(e),
    placeholder: "johndoe",
    type: "text",
  },
  {
    autoComplete: "email",
    label: "Email",
    name: "email",
    placeholder: "john.doe@example.com",
    type: "email",
  },
  {
    autoComplete: "tel",
    label: "Phone Number",
    maxLength: 15,
    name: "phone",
    onKeyDown: (e) => inputValidations.phoneNumber(e),
    placeholder: "081234567890",
    type: "tel",
  },
  {
    autoComplete: "new-password",
    isPassword: true,
    label: "Password",
    maxLength: 72,
    name: "password",
    placeholder: "At least 8 characters, 1 uppercase, 1 number, 1 symbol",
    type: "password",
  },
  {
    autoComplete: "new-password",
    isPassword: true,
    label: "Confirm Password",
    name: "confirmPassword",
    placeholder: "Re-enter your password",
    type: "password",
  },
];

export const Main: FC = (): ReactElement => {
  const router = useRouter();
  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>("");

  const {
    formState: { errors },
    getValues,
    handleSubmit,
    register,
    reset,
  } = useForm<TRegisterFormSchema>({
    resolver: zodResolver(registerFormSchema),
  });

  const registerMutation = useMutation({
    mutationFn: async (dt: TRegisterFormSchema) => {
      const { confirmPassword: _confirmPassword, ...registerPayload } = dt;
      await POSTRegister({ payload: registerPayload });
      return true;
    },
    onError: (error) => {
      const axiosError = error as AxiosError<IErrorResponse>;
      setErrorMessage(axiosError.response?.data?.message ?? "Couldn't create your account. Please try again.");
      logTemplate.WARN("failed to register!", "auth/register");
    },
    onSuccess: () => {
      logTemplate.SUCCESS("registered!", "auth/register");
      router.push("/auth/login");
      reset();
    },
  });

  const passwordIconTitle = passwordVisibility ? "Hide Password" : "Show Password";

  const onSubmit: SubmitHandler<TRegisterFormSchema> = (dt) => {
    setErrorMessage("");

    if (getValues("password") !== getValues("confirmPassword")) {
      setErrorMessage("Passwords don't match. Check both fields.");
      return;
    }

    registerMutation.mutate(dt);
  };

  const getPasswordIcon = (isPassword: boolean) => {
    if (!isPassword) {
      return undefined;
    }
    return passwordVisibility ? <Eye size={17} /> : <EyeOff size={17} />;
  };

  const getInputType = (isPassword: boolean, fieldType: HTMLInputTypeAttribute): HTMLInputTypeAttribute => {
    if (isPassword) {
      return passwordVisibility ? "text" : "password";
    }
    return fieldType;
  };

  return (
    <Container className={{ innerContainer: "max-w-2xl" }} href="/" label="Back to Home">
      <Header description="Create your account to get started." label="Create Account" />

      <form className="flex flex-col gap-3.5" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div
          className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2
          "
        >
          {FORM_FIELDS_DATA.map((dt) => (
            <ExampleInput
              autoComplete={dt.autoComplete}
              color="default"
              disabled={registerMutation.isPending}
              errorMessage={errors[dt.name]?.message}
              icon={getPasswordIcon(dt.isPassword ?? false)}
              iconOnClick={dt.isPassword ? () => setPasswordVisibility((prev) => !prev) : undefined}
              iconTitle={dt.isPassword ? passwordIconTitle : undefined}
              key={dt.name}
              label={dt.label}
              maxLength={dt.maxLength}
              onKeyDown={dt.onKeyDown}
              placeholder={dt.placeholder}
              type={getInputType(dt.isPassword ?? false, dt.type)}
              {...register(dt.name)}
            />
          ))}
        </div>

        {errorMessage && <span className="rounded-lg border border-red-500 px-3 py-2 text-center text-xs text-red-600">{errorMessage}</span>}

        <SubmitButton
          className="w-full"
          color="black"
          disabled={registerMutation.isPending}
          label={registerMutation.isPending ? "Creating account…" : "Create Account"}
          size="md"
          variant="solid"
        />

        <div
          className="
            border-t border-gray-200 pt-3 text-center text-xs
            dark:border-gray-600
          "
        >
          <span
            className="
              text-gray-500
              dark:text-gray-300
            "
          >
            Already have an account?{" "}
          </span>
          <Link
            className={ExampleATWM({
              className: "inline text-xs sm:text-xs",
              color: "blue",
              disabled: registerMutation.isPending,
              size: "sm",
              variant: "ghost",
            })}
            href="/auth/login"
            onClick={(e) => {
              if (registerMutation.isPending) {
                e.preventDefault();
              } else {
                setPasswordVisibility(false);
                setErrorMessage("");
                reset();
              }
            }}
          >
            Sign in
          </Link>
        </div>
      </form>
    </Container>
  );
};
