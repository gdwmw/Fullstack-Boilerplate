import { Loader2 } from "lucide-react";
import { FC, ReactElement } from "react";

import { ExampleA, IExampleA } from "@/src/components/elements/example/A/ExampleA";

interface I {
  label: string;
  loading?: boolean;
}

export const SubmitButton: FC<I & IExampleA> = ({ disabled, label, loading = false, ...props }): ReactElement => (
  <ExampleA disabled={disabled} type="submit" {...props}>
    {loading ? <Loader2 className="animate-spin" size={16} /> : null}
    {label}
  </ExampleA>
);
