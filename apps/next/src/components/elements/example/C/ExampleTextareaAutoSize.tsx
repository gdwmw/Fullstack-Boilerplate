import { FC, forwardRef, ReactElement } from "react";
import TextareaAutosize, { TextareaAutosizeProps } from "react-textarea-autosize";

import { twm } from "@/src/libs/twm";

import { ExampleErrorMessage } from "./elements/ExampleErrorMessage";
import { ExampleInputsContainer } from "./elements/ExampleInputsContainer";
import { ExampleLabel, IExampleLabel } from "./elements/ExampleLabel";

interface I extends Omit<TextareaAutosizeProps, "className" | "color">, Omit<IExampleLabel, "children" | "className"> {
  className?: {
    container?: string;
    textarea?: string;
  } & IExampleLabel["className"];
}

const ExampleTextareaAutoSizeTWM = ({ className, disabled }: Omit<I, "color" | "label">) =>
  twm(
    `
      max-h-56 min-h-28 w-full resize-y rounded-xs bg-transparent p-1 text-sm/relaxed outline-hidden
      disabled:cursor-not-allowed
    `,
    disabled && "text-gray-400",
    className?.textarea,
  );

export const ExampleTextareaAutoSize: FC<I> = forwardRef<HTMLTextAreaElement, I>(
  ({ className, color, disabled, errorMessage, label, ...props }, ref): ReactElement => (
    <ExampleInputsContainer className={className?.container}>
      <ExampleLabel
        className={{ fieldset: className?.fieldset, legend: className?.legend }}
        color={color}
        disabled={disabled}
        errorMessage={errorMessage}
        label={label}
      >
        <TextareaAutosize
          className={ExampleTextareaAutoSizeTWM({ className, disabled })}
          data-testid="example-textarea-autosize"
          disabled={disabled}
          ref={ref}
          {...props}
        />
      </ExampleLabel>

      {errorMessage && !disabled && <ExampleErrorMessage errorMessage={errorMessage} />}
    </ExampleInputsContainer>
  ),
);

ExampleTextareaAutoSize.displayName = "ExampleTextareaAutoSize";
