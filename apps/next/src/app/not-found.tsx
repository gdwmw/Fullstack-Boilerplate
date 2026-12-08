import { Metadata } from "next";
import Link from "next/link";
import { FC, ReactElement } from "react";

import { ExampleATWM } from "@/src/components/elements/example/A/ExampleA";
import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";

export const metadata: Metadata = {
  title: "Page Not Found",
};

const NotFoundPage: FC = (): ReactElement => (
  <Container className={{ innerContainer: "max-w-md items-center text-center" }} href="" label="">
    <span className="font-mono text-xs font-bold tracking-widest text-gray-400 uppercase">404 · Not Found</span>

    <Header
      className={{ description: "text-center", label: "text-center" }}
      description="The route you requested does not exist or has been moved."
      label="Page Not Found"
    />

    <Link className={ExampleATWM({ className: "w-full sm:w-auto", color: "black", size: "md", variant: "solid" })} href="/">
      Back to Home
    </Link>
  </Container>
);

export default NotFoundPage;
