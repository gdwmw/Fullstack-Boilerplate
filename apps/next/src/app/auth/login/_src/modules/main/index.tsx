"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, TLoginFormSchema } from "@repo/schemas";
import { logTemplate } from "@repo/utils";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeftRight, Eye, EyeOff } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, ReactElement, useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

import { ExampleA, ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { ExampleInput } from "@/src/components/elements/example/C/ExampleInput";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { SubmitButton } from "@/src/components/templates/SubmitButton";

export const Main: FC = (): ReactElement => {
  const router = useRouter();
  const [loginWithEmail, setLoginWithEmail] = useState(false);
  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const resolver = useMemo(() => zodResolver(loginFormSchema(loginWithEmail)), [loginWithEmail]);

  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<TLoginFormSchema>({
    resolver,
  });

  const loginMutation = useMutation({
    mutationFn: async (dt: TLoginFormSchema) => {
      const method = loginWithEmail ? "email" : "username";

      const res = await signIn("credentials", {
        identifier: dt.identifier,
        method,
        password: dt.password,
        redirect: false,
      });

      if (!res?.ok) {
        throw new Error(res?.error ?? "Sign-in failed. Check your credentials and try again.");
      }

      return true;
    },
    onError: (error) => {
      setErrorMessage(error instanceof Error ? error.message : "Sign-in failed. Check your credentials and try again.");
      logTemplate.WARN("failed to log in!", "auth/login");
    },
    onSuccess: () => {
      logTemplate.SUCCESS("logged in!", "auth/login");
      router.push("/");
      router.refresh();
      reset();
    },
  });

  const onSubmit: SubmitHandler<TLoginFormSchema> = (dt) => {
    setErrorMessage("");
    loginMutation.mutate(dt);
  };

  return (
    <Container className={{ innerContainer: "max-w-md" }} href="/" label="Back to Home">
      <Header description="Enter your credentials to access your account." label="Welcome Back" />

      <form className="flex flex-col gap-3.5" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="
                text-xs font-semibold text-gray-500
                dark:text-gray-300
              "
            >
              Sign in with
            </span>
            <ExampleA
              className="
                px-2 py-1 text-xs
                sm:text-xs
                coarse:min-h-11 coarse:px-3
              "
              color="blue"
              disabled={loginMutation.isPending}
              onClick={() => {
                setPasswordVisibility(false);
                setErrorMessage("");
                setLoginWithEmail((prev) => !prev);
                reset();
              }}
              size="sm"
              variant="ghost"
            >
              <ArrowLeftRight size={14} />
              {loginWithEmail ? "Use username instead" : "Use email instead"}
            </ExampleA>
          </div>

          <ExampleInput
            autoComplete={loginWithEmail ? "email" : "username"}
            color="default"
            disabled={loginMutation.isPending}
            errorMessage={errors.identifier?.message}
            label={loginWithEmail ? "Email" : "Username"}
            placeholder={loginWithEmail ? "john.doe@example.com" : "johndoe"}
            type={loginWithEmail ? "email" : "text"}
            {...register("identifier")}
          />
        </div>

        <ExampleInput
          autoComplete="current-password"
          color="default"
          disabled={loginMutation.isPending}
          errorMessage={errors.password?.message}
          icon={passwordVisibility ? <Eye size={17} /> : <EyeOff size={17} />}
          iconOnClick={() => setPasswordVisibility((prev) => !prev)}
          iconTitle={passwordVisibility ? "Hide Password" : "Show Password"}
          label="Password"
          placeholder="Enter your password"
          type={passwordVisibility ? "text" : "password"}
          {...register("password")}
        />

        {errorMessage ? <span className="rounded-lg border border-red-500 px-3 py-2 text-center text-xs text-red-600">{errorMessage}</span> : null}

        <SubmitButton
          className="w-full"
          color="black"
          disabled={loginMutation.isPending}
          label={loginMutation.isPending ? "Signing in…" : "Sign In"}
          loading={loginMutation.isPending}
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
            New here?{" "}
          </span>
          <Link
            className={ExampleATWM({
              className: "inline text-xs sm:text-xs",
              color: "blue",
              disabled: loginMutation.isPending,
              size: "sm",
              variant: "ghost",
            })}
            href="/auth/register"
            onClick={(e) => {
              if (loginMutation.isPending) {
                e.preventDefault();
              } else {
                setPasswordVisibility(false);
                setErrorMessage("");
                reset();
              }
            }}
          >
            Create an account
          </Link>
        </div>
      </form>
    </Container>
  );
};
