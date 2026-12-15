import { DetailedHTMLProps, FC, forwardRef, ReactElement, SelectHTMLAttributes } from "react";

import { twm } from "@/src/libs/twm";

import { ExampleErrorMessage } from "./elements/ExampleErrorMessage";
import { ExampleInputsContainer } from "./elements/ExampleInputsContainer";
import { ExampleLabel, IExampleLabel } from "./elements/ExampleLabel";

interface I
  extends
    DetailedHTMLProps<Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "color">, HTMLSelectElement>,
    Omit<IExampleLabel, "children" | "className"> {
  className?: {
    container?: string;
    select?: string;
  } & IExampleLabel["className"];
}

const ExampleSelectTWM = ({ className, disabled }: Omit<I, "color" | "label">) =>
  twm(
    `
      min-h-8 w-full cursor-pointer rounded-xs bg-transparent px-1 py-0.5 text-sm outline-hidden
      disabled:cursor-not-allowed
      sm:min-h-9
      dark:scheme-dark
    `,
    disabled && "text-gray-400",
    className?.select,
  );

export const ExampleSelect: FC<I> = forwardRef<HTMLSelectElement, I>(
  ({ className, color, disabled, errorMessage, label, ...props }, ref): ReactElement => (
    <ExampleInputsContainer className={className?.container}>
      <ExampleLabel
        className={{ fieldset: className?.fieldset, legend: className?.legend }}
        color={color}
        disabled={disabled}
        errorMessage={errorMessage}
        label={label}
      >
        <select className={ExampleSelectTWM({ className, disabled })} data-testid="example-select" disabled={disabled} ref={ref} {...props}>
          {props.children}
        </select>
      </ExampleLabel>

      {errorMessage && !disabled && <ExampleErrorMessage errorMessage={errorMessage} />}
    </ExampleInputsContainer>
  ),
);

ExampleSelect.displayName = "ExampleSelect";
