import { Metadata, Viewport } from "next";
import { FC, PropsWithChildren, ReactElement } from "react";

import { APIHealth } from "../components/templates/APIHealth";
import { clientEnv } from "../environments/env.client";
import "../environments/env.server";
import { NextAuthProvider } from "../libs/providers/NextAuthProvider";
import { NextThemesProvider } from "../libs/providers/NextThemesProvider";
import { ReactQueryProvider } from "../libs/providers/ReactQueryProvider";
import { twm } from "../libs/twm";
import { geistMono, geistSans, inter, roboto } from "./fonts";
import "./globals.css";

export const viewport: Viewport = {
  initialScale: 1,
  viewportFit: "cover",
  width: "device-width",
};

export const metadata: Metadata = {
  authors: [{ name: "Gede Dewo Wahyu M.W", url: "https://github.com/gdwmw" }],
  category: "Boilerplate",
  creator: "Gede Dewo Wahyu M.W",
  publisher: "Gede Dewo Wahyu M.W",
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: "Fullstack Boilerplate",
    template: "%s | Fullstack Boilerplate",
  },
};

type T = Readonly<PropsWithChildren>;

const HomeLayout: FC<T> = (props): ReactElement => (
  <html lang="en" suppressHydrationWarning>
    <body
      className={twm(
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        roboto.variable,
        `
          min-h-dvh bg-gray-100 font-inter antialiased
          dark:bg-gray-900
        `,
      )}
    >
      <NextThemesProvider>
        <ReactQueryProvider>
          <NextAuthProvider>
            {props.children}
            {process.env.NODE_ENV === "development" || clientEnv.NEXT_PUBLIC_DEBUG_MODE ? <APIHealth /> : null}
          </NextAuthProvider>
        </ReactQueryProvider>
      </NextThemesProvider>
    </body>
  </html>
);

export default HomeLayout;
