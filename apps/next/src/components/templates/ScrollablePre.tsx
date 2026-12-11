"use client";

import { FC, ReactElement, ReactNode } from "react";
import SimpleBar from "simplebar-react";

interface I {
  children: ReactNode;
}

export const ScrollablePre: FC<I> = (props): ReactElement => (
  <div className="w-full overflow-hidden rounded-lg border border-blue-500">
    <SimpleBar style={{ maxHeight: "60dvh" }}>
      <pre className="size-fit rounded-md border border-black/10 bg-black/5 p-3 font-mono text-xs leading-relaxed text-black/90 sm:p-4 dark:border-white/10 dark:bg-white/5 dark:text-white/90">
        {props.children}
      </pre>
    </SimpleBar>
  </div>
);
