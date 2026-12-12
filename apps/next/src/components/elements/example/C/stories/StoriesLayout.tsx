import { FC, ReactElement, ReactNode } from "react";

import { ExampleDatePicker } from "../ExampleDatePicker";
import { ExampleInput } from "../ExampleInput";
import { ExampleSelect } from "../ExampleSelect";
import { ExampleTextarea } from "../ExampleTextarea";
import { ExampleTextareaAutoSize } from "../ExampleTextareaAutoSize";
import { TExampleCColor } from "../type";

interface I {
  color: TExampleCColor;
  componentType: "datepicker" | "input" | "select" | "textarea-autosize" | "textarea";
  disabled?: boolean;
  errorMessage?: string;
  icon?: ReactNode;
  iconOnClick: () => void;
  label: string;
  type?: string;
}

export const StoriesLayout: FC<I> = (props): null | ReactElement => {
  switch (props.componentType) {
    case "datepicker":
      return (
        <div className="w-60">
          <ExampleDatePicker color={props.color} disabled={props.disabled} errorMessage={props.errorMessage} label={props.label} />
        </div>
      );
    case "input":
      return (
        <div className="w-60">
          <ExampleInput
            color={props.color}
            disabled={props.disabled}
            errorMessage={props.errorMessage}
            icon={props.icon}
            iconOnClick={props.iconOnClick}
            label={props.label}
            type={props.type}
          />
        </div>
      );
    case "select":
      return (
        <div className="w-60">
          <ExampleSelect color={props.color} disabled={props.disabled} errorMessage={props.errorMessage} label={props.label}>
            <option className="hidden" value="-">
              -
            </option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </ExampleSelect>
        </div>
      );
    case "textarea":
      return (
        <div className="w-60">
          <ExampleTextarea color={props.color} disabled={props.disabled} errorMessage={props.errorMessage} label={props.label} />
        </div>
      );
    case "textarea-autosize":
      return (
        <div className="w-60">
          <ExampleTextareaAutoSize color={props.color} disabled={props.disabled} errorMessage={props.errorMessage} label={props.label} />
        </div>
      );

    default:
      return null;
  }
};
