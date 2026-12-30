import { CircleAlert } from "lucide-react";
import { FC, PropsWithChildren, ReactElement } from "react";

import { twm } from "@/src/libs/twm";

import { TExampleCColor } from "../type";

export interface IExampleLabel extends Readonly<PropsWithChildren> {
  className?: {
    fieldset?: string;
    legend?: string;
  };
  color: TExampleCColor;
  disabled?: boolean;
  errorMessage?: string;
  label: string;
}

const FieldsetTWM = ({ className, color, disabled, errorMessage }: Omit<IExampleLabel, "label">) => {
  const isActive = !disabled && !errorMessage;
  const isError = errorMessage && !disabled;

  return twm(
    `
      group overflow-hidden rounded-lg border px-2.5 pb-2
      dark:text-white
    `,
    isActive && color === "blue" && "focus-within:border-blue-500",
    isActive && color === "red" && "focus-within:border-red-500",
    isActive && color === "green" && "focus-within:border-green-500",
    isActive && color === "default" && "",
    isError && color !== "default" && "focus-within:border-red-600",
    disabled ? "border-gray-400" : "border-gray-300",
    className?.fieldset,
  );
};

const LegendTWM = ({ className, color, disabled, errorMessage }: Omit<IExampleLabel, "label">) => {
  const isActive = !disabled && !errorMessage;
  const isError = errorMessage && !disabled;

  return twm(
    "ml-2 flex items-center gap-1 px-1 text-xs font-semibold whitespace-nowrap select-none",
    isActive && color === "blue" && "group-focus-within:text-blue-500",
    isActive && color === "red" && "group-focus-within:text-red-500",
    isActive && color === "green" && "group-focus-within:text-green-500",
    isActive && color === "default" && "",
    isError && color !== "default" && "group-focus-within:text-red-600",
    disabled ? "text-gray-400" : "dark:text-white",
    className?.legend,
  );
};

export const ExampleLabel: FC<IExampleLabel> = ({ className, color, disabled, errorMessage, label, ...props }): ReactElement => (
  <fieldset className={FieldsetTWM({ className, color, disabled, errorMessage })} data-testid="example-label-fieldset">
    <legend className={LegendTWM({ className, color, disabled, errorMessage })} data-testid="example-label-legend">
      {label}
      {!disabled && errorMessage ? <CircleAlert className="text-red-600" data-testid="example-label-icon" size={12} /> : null}
    </legend>

    <div className="flex items-center gap-1.5">{props.children}</div>
  </fieldset>
);
