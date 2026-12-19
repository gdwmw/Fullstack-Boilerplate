import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { UpdatePasswordModules } from "./_src/modules";

export const metadata: Metadata = {
  title: "Update Password",
};

const UpdatePasswordPage: FC = (): ReactElement => <UpdatePasswordModules />;

export default UpdatePasswordPage;
