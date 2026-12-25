import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { LoginModules } from "./_src/modules";

export const metadata: Metadata = {
  title: "Sign In",
};

const LoginPage: FC = (): ReactElement => <LoginModules />;

export default LoginPage;
