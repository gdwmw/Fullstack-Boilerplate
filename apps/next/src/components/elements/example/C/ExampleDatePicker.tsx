"use client";

import { FC, ReactElement } from "react";
import DatePicker, { DatePickerProps } from "react-datepicker";

import { twm } from "@/src/libs/twm";

import { ExampleErrorMessage } from "./elements/ExampleErrorMessage";
import { ExampleInputsContainer } from "./elements/ExampleInputsContainer";
import { ExampleLabel, IExampleLabel } from "./elements/ExampleLabel";

import "@/src/styles/datepicker.css";

interface I extends Omit<DatePickerProps, "className" | "wrapperClassName">, Omit<IExampleLabel, "children" | "className"> {
  className?: {
    container?: string;
    datepicker?: string;
    datepickerWrapperClassName?: string;
  } & IExampleLabel["className"];
}

const ExampleDatePickerTWM = ({ className, disabled }: Omit<I, "color" | "label">) =>
  twm(
    `
      min-h-8 w-full rounded-xs bg-transparent px-1 py-0.5 text-sm outline-hidden
      disabled:cursor-not-allowed
      sm:min-h-9
    `,
    disabled && "text-gray-400",
    className?.datepicker,
  );

export const ExampleDatePicker: FC<I> = ({ className, color, disabled, errorMessage, label, ...props }): ReactElement => (
  <ExampleInputsContainer className={className?.container}>
    <ExampleLabel
      className={{ fieldset: className?.fieldset, legend: className?.legend }}
      color={color}
      disabled={disabled}
      errorMessage={errorMessage}
      label={label}
    >
      <DatePicker
        className={ExampleDatePickerTWM({ className, disabled })}
        disabled={disabled}
        wrapperClassName={twm("w-full", className?.datepickerWrapperClassName)}
        {...(props as DatePickerProps)}
      />
    </ExampleLabel>

    {errorMessage && !disabled ? <ExampleErrorMessage errorMessage={errorMessage} /> : null}
  </ExampleInputsContainer>
);
