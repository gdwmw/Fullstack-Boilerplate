import { DetailedHTMLProps, FC, forwardRef, InputHTMLAttributes, ReactElement, ReactNode } from "react";

import { twm } from "@/src/libs/twm";

import { ExampleA } from "../A/ExampleA";
import { ExampleErrorMessage } from "./elements/ExampleErrorMessage";
import { ExampleInputsContainer } from "./elements/ExampleInputsContainer";
import { ExampleLabel, IExampleLabel } from "./elements/ExampleLabel";

interface I
  extends
    DetailedHTMLProps<Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "color">, HTMLInputElement>,
    Omit<IExampleLabel, "children" | "className"> {
  className?: {
    container?: string;
    input?: string;
  } & IExampleLabel["className"];
  icon?: ReactNode;
  iconOnClick?: () => void;
  iconTitle?: string;
}

const ExampleInputTWM = ({ className, disabled }: Omit<I, "color" | "label">) =>
  twm(
    `
      min-h-8 w-full rounded-xs bg-transparent px-1 py-0.5 text-sm outline-hidden
      file:mr-2.5 file:cursor-pointer file:rounded-md file:border-0 file:bg-gray-200 file:px-2.5 file:py-1 file:text-xs file:font-semibold
      file:text-black
      placeholder:text-gray-500
      disabled:cursor-not-allowed
      sm:min-h-9
      dark:file:bg-gray-700 dark:file:text-white
      dark:placeholder:text-gray-400
      coarse:text-base
    `,
    disabled && "text-gray-400",
    className?.input,
  );

export const ExampleInput: FC<I> = forwardRef<HTMLInputElement, I>(
  ({ className, color, disabled, errorMessage, icon, iconOnClick, iconTitle, label, ...props }, ref): ReactElement => (
    <ExampleInputsContainer className={className?.container}>
      <ExampleLabel
        className={{ fieldset: className?.fieldset, legend: className?.legend }}
        color={color}
        disabled={disabled}
        errorMessage={errorMessage}
        label={label}
      >
        <input className={ExampleInputTWM({ className, disabled })} data-testid="example-input" disabled={disabled} ref={ref} {...props} />

        {icon && (
          <ExampleA
            className={twm(
              `
                shrink-0 px-1.5 py-1
                coarse:min-h-11 coarse:min-w-11
              `,
              !disabled && "text-inherit",
              errorMessage && "hover:text-red-600 active:text-red-700",
            )}
            color={"blue"}
            disabled={disabled}
            onClick={iconOnClick}
            size="sm"
            title={iconTitle}
            type="button"
            variant="ghost"
          >
            {icon}
          </ExampleA>
        )}
      </ExampleLabel>

      {errorMessage && !disabled && <ExampleErrorMessage errorMessage={errorMessage} />}
    </ExampleInputsContainer>
  ),
);

ExampleInput.displayName = "ExampleInput";
