import { FC, PropsWithChildren, ReactElement } from "react";

type T = Readonly<PropsWithChildren>;

export const Aside: FC<T> = (props): ReactElement => (
  <aside>
    <span>aside</span>
    {props.children}
  </aside>
);
