"use client";

import { ChevronLeft } from "lucide-react";
import Link, { LinkProps } from "next/link";
import { FC, ReactElement, ReactNode } from "react";
import SimpleBar from "simplebar-react";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { twm } from "@/src/libs/twm";

interface I extends Omit<LinkProps, "href"> {
  children: ReactNode;
  className?: {
    container?: string;
    innerContainer?: string;
    link?: string;
  };
  href: string;
  label: string;
}

export const Container: FC<I> = ({ children, className, href, label, ...props }): ReactElement => (
  <main className={twm("flex h-dvh w-full items-center justify-center overflow-hidden px-4 py-6 sm:px-6 sm:py-10", className?.container)}>
    <section
      className={twm(
        "relative flex max-h-full w-full min-w-0 flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs shadow-black/50 sm:p-7 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:shadow-white/70",
        className?.innerContainer,
      )}
    >
      {href && (
        <Link
          className={ExampleATWM({
            className: twm("w-fit self-start p-0 text-xs sm:text-sm", className?.link),
            color: "black",
            size: "sm",
            variant: "ghost",
          })}
          href={href}
          {...props}
        >
          <ChevronLeft size={15} /> {label}
        </Link>
      )}

      <SimpleBar className="min-h-0 flex-1">
        <div className="flex flex-col gap-5">{children}</div>
      </SimpleBar>
    </section>
  </main>
);
