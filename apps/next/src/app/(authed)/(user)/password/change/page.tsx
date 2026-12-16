import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { ChangePasswordModules } from "./_src/modules";

export const metadata: Metadata = {
  title: "Update Password",
};

const ChangePasswordPage: FC = (): ReactElement => <ChangePasswordModules />;

export default ChangePasswordPage;
