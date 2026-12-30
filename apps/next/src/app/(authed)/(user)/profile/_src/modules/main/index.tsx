"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IErrorResponse } from "@repo/types";
import { logTemplate } from "@repo/utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FC, HTMLInputTypeAttribute, KeyboardEvent, ReactElement, useEffect, useState } from "react";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { ExampleInput } from "@/src/components/elements/example/C/ExampleInput";
import { Avatar } from "@/src/components/templates/Avatar";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { SubmitButton } from "@/src/components/templates/SubmitButton";
import { clientEnv } from "@/src/environments/env.client";
import { twm } from "@/src/libs/twm";
import { GETMe } from "@/src/utils/api/auth/me";
import { PUTUsers, PUTUsersImage } from "@/src/utils/api/users";
import { inputValidations } from "@/src/utils/inputValidations";
import { isAccessTokenFresh } from "@/src/utils/isAccessTokenFresh";

import { profileSchema, TProfileSchema } from "../../schemas";

const API_URL = clientEnv.NEXT_PUBLIC_BASE_API_URL;

interface IFormField {
  autoComplete?: string;
  label: string;
  maxLength?: number;
  name: keyof TProfileSchema;
  onKeyDown?: (e: KeyboardEvent) => void;
  placeholder?: string;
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
    label: "Profile Image",
    name: "image",
    type: "file",
  },
];

export const Main: FC = (): ReactElement => {
  const session = useSession();
  const queryClient = useQueryClient();
  const [errorMessage, setErrorMessage] = useState<string | undefined>("");
  const [previewImage, setPreviewImage] = useState<null | string>(null);

  const meQuery = useQuery({
    enabled: isAccessTokenFresh(session.data?.user?.accessTokenExpiresAt ?? 0),
    queryFn: async () => {
      const res = await GETMe();
      return res.data;
    },
    queryKey: ["me"],
  });

  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<TProfileSchema>({
    defaultValues: {
      email: meQuery.data?.email,
      name: meQuery.data?.name,
      phone: meQuery.data?.phone,
      username: meQuery.data?.username,
    },
    resolver: zodResolver(profileSchema),
  });

  const watch = useWatch({ control });

  const hasChanges =
    watch.name?.trim() !== meQuery.data?.name ||
    watch.username?.trim() !== meQuery.data?.username ||
    watch.email?.trim() !== meQuery.data?.email ||
    watch.phone?.trim() !== meQuery.data?.phone ||
    Boolean(watch?.image?.[0]);

  useEffect(() => {
    if (meQuery.data) {
      reset({
        email: meQuery.data.email,
        image: null,
        name: meQuery.data.name,
        phone: meQuery.data.phone,
        username: meQuery.data.username,
      });
    }
  }, [meQuery.data, reset]);

  useEffect(() => {
    const file = watch?.image?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [watch?.image]);

  const updateProfileMutation = useMutation({
    mutationFn: async (dt: TProfileSchema) => {
      const currentUser = meQuery.data;

      if (!currentUser) {
        throw new Error("failed to load current user");
      }

      if (!currentUser.id) {
        throw new Error("failed to load current user id");
      }

      let imageId: null | string | undefined = currentUser.imageId;

      if (dt.image && dt.image.length > 0) {
        const imageResponse = await PUTUsersImage({
          param: { id: currentUser.id },
          payload: { file: dt.image[0] },
        });

        if (!imageResponse.data) {
          logTemplate.WARN("failed to update profile image!", "upload");
          throw new Error("failed to update image");
        }

        imageId = imageResponse.data.imageId;
      }

      const userResponse = await PUTUsers({
        param: { id: currentUser.id },
        payload: {
          email: dt.email,
          imageId,
          name: dt.name,
          phone: dt.phone,
          username: dt.username,
        },
      });

      if (!userResponse.data) {
        throw new Error("could not update your profile. please try again.");
      }

      return userResponse.data;
    },
    onError: (error) => {
      const axiosError = error as AxiosError<IErrorResponse>;
      setErrorMessage(axiosError.response?.data?.message ?? "Couldn't update your profile. Please try again.");
      logTemplate.WARN("failed to update profile!", "auth/profile");
    },
    onSuccess: async (res) => {
      await Promise.all([
        session.update({
          user: {
            ...session.data?.user,
            email: res.email,
            image: res.image,
            imageId: res.imageId,
            name: res.name,
            phone: res.phone,
            username: res.username,
          },
        }),
        queryClient.invalidateQueries({ queryKey: ["me"] }),
      ]);
      logTemplate.SUCCESS("profile updated!", "auth/profile");
    },
  });

  const onSubmit: SubmitHandler<TProfileSchema> = (dt) => {
    setErrorMessage("");
    updateProfileMutation.mutate(dt);
  };

  return (
    <Container className={{ innerContainer: "max-w-2xl" }} href="/" label="Back to Home">
      <Header description="Manage your personal information and profile photo." label="Account Profile" />

      <form className="flex w-full min-w-0 flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
        <div
          className="
            flex w-full min-w-0 flex-col items-center gap-4 rounded-xl border border-gray-200 bg-gray-100 p-4 text-center
            sm:flex-row sm:text-left
            dark:border-gray-600 dark:bg-gray-700
          "
        >
          <Avatar
            className="
              min-h-20 min-w-20
              sm:min-h-24 sm:min-w-24
            "
            placeholder={previewImage ? null : meQuery.data?.image?.placeholder}
            previewSrc={meQuery.data?.image?.url ? `${API_URL}${meQuery.data.image.url}` : undefined}
            size="lg"
            src={previewImage || (meQuery.data?.image ? `${API_URL}${meQuery.data?.image?.formats?.thumbnail?.url}` : "")}
          />

          <div className="w-full min-w-0 flex-1 space-y-1">
            <p
              className="
                truncate text-sm font-bold
                sm:text-base
              "
            >
              {meQuery.data?.name || "Your Account"}
            </p>
            <p
              className="
                truncate text-xs text-gray-500
                dark:text-gray-300
              "
            >
              {session.data?.user?.username} • {session.data?.user?.email}
            </p>
          </div>
        </div>

        <div
          className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2
          "
        >
          {FORM_FIELDS_DATA.map((dt) => (
            <div className={twm(dt.name === "image" && "sm:col-span-2")} key={dt.name}>
              <ExampleInput
                autoComplete={dt.autoComplete}
                className={{ input: twm(dt.name === "image" && "min-h-fit sm:min-h-fit") }}
                color="default"
                disabled={updateProfileMutation.isPending}
                errorMessage={errors[dt.name]?.message as string | undefined}
                label={dt.label}
                maxLength={dt.maxLength}
                onKeyDown={dt.onKeyDown}
                placeholder={dt.placeholder}
                type={dt.type}
                {...register(dt.name)}
              />
            </div>
          ))}
        </div>

        {errorMessage ? <span className="rounded-lg border border-red-500 px-3 py-2 text-center text-xs text-red-600">{errorMessage}</span> : null}

        <div
          className="
            flex flex-col-reverse gap-3 border-t border-gray-200 pt-4
            sm:flex-row sm:items-center sm:justify-between
            dark:border-gray-600
          "
        >
          <Link
            className={ExampleATWM({
              className: "w-full sm:w-fit",
              color: "blue",
              disabled: updateProfileMutation.isPending,
              size: "md",
              variant: "ghost",
            })}
            href="/password/update"
            onClick={(e) => {
              if (updateProfileMutation.isPending) {
                e.preventDefault();
              }
            }}
          >
            Update Password
          </Link>

          <SubmitButton
            className="
              w-full
              sm:w-auto
            "
            color="black"
            disabled={updateProfileMutation.isPending || !hasChanges}
            label={updateProfileMutation.isPending ? "Saving…" : "Save Changes"}
            loading={updateProfileMutation.isPending}
            size="md"
            variant="solid"
          />
        </div>
      </form>
    </Container>
  );
};
