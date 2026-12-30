import { FC, ReactElement } from "react";

import { Aside } from "./aside";
import { Footer } from "./footer";
import { Header } from "./header";
import { Main } from "./main";
import { Nav } from "./nav";

export const ExampleModules: FC = (): ReactElement => (
  <div className="flex flex-col">
    <Header>
      <Nav />
    </Header>

    <div className="flex">
      <Aside>
        <Nav />
      </Aside>

      <Main />
    </div>

    <Footer />
  </div>
);
