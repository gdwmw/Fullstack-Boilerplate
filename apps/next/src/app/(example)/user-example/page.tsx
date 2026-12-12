import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { ScrollablePre } from "@/src/components/templates/ScrollablePre";
import { getAllSession } from "@/src/utils/server/session";

export const metadata: Metadata = {
  title: "User Session",
};

const UserPage: FC = async (): Promise<ReactElement> => {
  const session = await getAllSession();

  return (
    <Container className={{ innerContainer: "max-w-3xl" }} href="/" label="Back to Home">
      <Header description="Server-side session payload for an authenticated user." label="User Session" />

      <ScrollablePre>{JSON.stringify(session, null, 2)}</ScrollablePre>
    </Container>
  );
};

export default UserPage;
