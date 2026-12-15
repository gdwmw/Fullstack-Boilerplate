import { ShieldCheck, User } from "lucide-react";
import Link from "next/link";
import { FC, ReactElement } from "react";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { ChangeThemeButton } from "@/src/components/templates/ChangeThemeButton";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { LogoutButton } from "@/src/components/templates/LogoutButton";
import { getCookie } from "@/src/utils/server/cookies";
import { getSession } from "@/src/utils/server/session";

export const HomeModules: FC = async (): Promise<ReactElement> => {
  const [session, themeCookie] = await Promise.all([getSession("status"), getCookie("theme")]);

  return (
    <Container className={{ innerContainer: "max-w-lg" }} href="" label="">
      <div className="flex items-start justify-between gap-4">
        <Header description="One foundation. Fullstack velocity with Next.js and Elysia.js." label="Fullstack Boilerplate" />

        <div className="flex shrink-0 items-center gap-2">
          <ChangeThemeButton className="size-10 p-0" color="blue" cookie={themeCookie?.value ?? ""} size="sm" variant="outline" />
          {session && <LogoutButton className="size-10 p-0" color="gray" size="sm" variant="solid" />}
        </div>
      </div>

      <nav
        className="
          flex flex-col gap-4 border-t border-gray-200 pt-4
          dark:border-gray-600
        "
      >
        {session ? (
          <>
            <Link className={ExampleATWM({ className: "w-full", color: "blue", size: "md", variant: "solid" })} href="/profile">
              <User size={16} />
              Account Profile
            </Link>

            <div
              className="
                space-y-2 border-t border-gray-200 pt-4
                dark:border-gray-600
              "
            >
              <p
                className="
                  text-xs font-semibold text-gray-500
                  dark:text-gray-300
                "
              >
                Session Pages
              </p>
              <div
                className="
                  grid grid-cols-1 gap-2.5
                  sm:grid-cols-2
                "
              >
                <Link className={ExampleATWM({ className: "w-full", color: "black", size: "md", variant: "solid" })} href="/user-example">
                  <User size={16} />
                  User Session
                </Link>

                <Link className={ExampleATWM({ className: "w-full", color: "gray", size: "md", variant: "solid" })} href="/admin-example">
                  <ShieldCheck size={16} />
                  Admin Session
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div
            className="
              grid grid-cols-1 gap-2.5
              sm:grid-cols-2
            "
          >
            <Link className={ExampleATWM({ className: "w-full", color: "black", size: "md", variant: "solid" })} href="/authentication/login">
              Sign In
            </Link>

            <Link className={ExampleATWM({ className: "w-full", color: "blue", size: "md", variant: "outline" })} href="/authentication/register">
              Create Account
            </Link>
          </div>
        )}
      </nav>
    </Container>
  );
};
