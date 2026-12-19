"use client";

import { ChevronLeft } from "lucide-react";
import Link, { LinkProps } from "next/link";
import { FC, ReactElement, ReactNode, useEffect, useState } from "react";
import Scrollbar from "react-scrollbars-custom";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { twm } from "@/src/libs/twm";

interface I extends Omit<LinkProps, "href"> {
  children: ReactNode;
  className?: {
    container?: string;
    innerContainer?: string;
    link?: string;
  };
  href?: string;
  label?: string;
}

export const Container: FC<I> = ({ children, className, href, label, ...props }): ReactElement => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  return (
    <main
      className={twm(
        `
          flex h-dvh w-full items-center justify-center overflow-hidden pt-[max(1.5rem,env(safe-area-inset-top))]
          pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))]
          sm:px-6 sm:py-10
        `,
        className?.container,
      )}
    >
      <div
        className={twm(
          `
            relative flex max-h-full w-full min-w-0 flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs shadow-black/50
            sm:p-7
            dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:shadow-white/70
          `,
          className?.innerContainer,
        )}
      >
        {href && label ? (
          <Link
            className={ExampleATWM({
              className: twm(
                `
                  w-fit self-start p-0 text-xs
                  sm:text-sm
                `,
                className?.link,
              ),
              color: "black",
              size: "sm",
              variant: "ghost",
            })}
            href={href}
            {...props}
          >
            <ChevronLeft size={15} /> {label}
          </Link>
        ) : null}

        {isMounted ? (
          <Scrollbar
            className="min-h-0!"
            contentProps={{ className: "flex! flex-col! gap-5!" }}
            disableTracksWidthCompensation
            maximalThumbYSize={500}
            minimalThumbYSize={50}
            noScrollX
            thumbYProps={{ className: "w-1! rounded-full! bg-gray-400! dark:bg-gray-500!" }}
            trackYProps={{ className: "-right-3! w-1! bg-transparent!" }}
            translateContentSizeYToHolder
          >
            {children}
          </Scrollbar>
        ) : (
          <div className="flex size-full min-h-0 min-w-0 scrollbar-none flex-col gap-5 overflow-y-auto">{children}</div>
        )}
      </div>
    </main>
  );
};
