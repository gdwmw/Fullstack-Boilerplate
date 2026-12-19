import { DetailedHTMLProps, FC, HTMLAttributes, ReactElement } from "react";

import { twm } from "@/src/libs/twm";

interface IExampleBContainer extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {}

interface IExampleBIcon extends DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> {}

interface IExampleBText extends DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> {}

export const ExampleBContainer: FC<IExampleBContainer> = ({ className, ...props }): ReactElement => (
  <div className={twm("flex max-w-52 flex-col items-center gap-2.5 text-center", className)} data-testid="example-b-container" {...props}>
    {props.children}
  </div>
);

export const ExampleBIcon: FC<IExampleBIcon> = ({ className, ...props }): ReactElement => (
  <span
    className={twm(
      `
        flex size-16 items-center justify-center
        sm:size-20
      `,
      className,
    )}
    data-testid="example-b-icon"
    {...props}
  >
    {props.children}
  </span>
);

export const ExampleBText: FC<IExampleBText> = ({ className, ...props }): ReactElement => (
  <span
    className={twm(
      `
        text-sm font-semibold
        sm:text-base
      `,
      className,
    )}
    data-testid="example-b-text"
    {...props}
  >
    {props.children}
  </span>
);
