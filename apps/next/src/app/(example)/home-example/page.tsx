import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { HomeModules } from "./_src/modules";

export const metadata: Metadata = {
  title: "Home",
};

const HomePage: FC = (): ReactElement => <HomeModules />;

export default HomePage;
