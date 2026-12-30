import { DetailedHTMLProps, FC, ReactElement, Ref, TextareaHTMLAttributes } from "react";

import { twm } from "@/src/libs/twm";

import { ExampleErrorMessage } from "./elements/ExampleErrorMessage";
import { ExampleInputsContainer } from "./elements/ExampleInputsContainer";
import { ExampleLabel, IExampleLabel } from "./elements/ExampleLabel";

interface I
  extends
    DetailedHTMLProps<Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "color">, HTMLTextAreaElement>,
    Omit<IExampleLabel, "children" | "className"> {
  className?: {
    container?: string;
    textarea?: string;
  } & IExampleLabel["className"];
  ref?: Ref<HTMLTextAreaElement>;
  rows?: number;
}

const ExampleTextareaTWM = ({ className, disabled }: Omit<I, "color" | "label">) =>
  twm(
    `
      max-h-56 min-h-28 w-full resize-y rounded-xs bg-transparent p-1 text-sm/relaxed outline-hidden
      disabled:cursor-not-allowed
    `,
    disabled && "text-gray-400",
    className?.textarea,
  );

export const ExampleTextarea: FC<I> = ({ className, color, disabled, errorMessage, label, ref, rows, ...props }): ReactElement => (
  <ExampleInputsContainer className={className?.container}>
    <ExampleLabel
      className={{ fieldset: className?.fieldset, legend: className?.legend }}
      color={color}
      disabled={disabled}
      errorMessage={errorMessage}
      label={label}
    >
      <textarea
        className={ExampleTextareaTWM({ className, disabled })}
        data-testid="example-textarea"
        disabled={disabled}
        ref={ref}
        rows={rows ?? 5}
        {...props}
      />
    </ExampleLabel>

    {errorMessage && !disabled ? <ExampleErrorMessage errorMessage={errorMessage} /> : null}
  </ExampleInputsContainer>
);
