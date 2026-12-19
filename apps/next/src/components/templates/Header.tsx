import { FC, ReactElement } from "react";

import { twm } from "@/src/libs/twm";

interface I {
  className?: {
    description?: string;
    label?: string;
  };
  description: string;
  label: string;
}

export const Header: FC<I> = (props): ReactElement => (
  <header className="space-y-1.5">
    <h1
      className={twm(
        `
          text-xl font-bold tracking-tight text-blue-500
          sm:text-2xl
        `,
        props.className?.label,
      )}
    >
      {props.label}
    </h1>
    <p
      className={twm(
        `
          text-xs/relaxed tracking-wide
          sm:text-sm
        `,
        props.className?.description,
      )}
    >
      {props.description}
    </p>
  </header>
);
