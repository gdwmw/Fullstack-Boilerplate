import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { Container } from "@/src/components/templates/Container";
import { Header } from "@/src/components/templates/Header";
import { getAllSession } from "@/src/utils/server/session";

export const metadata: Metadata = {
  title: "User Session",
};

const UserPage: FC = async (): Promise<ReactElement> => {
  const session = await getAllSession();

  return (
    <Container className={{ innerContainer: "max-w-3xl" }} href="/" label="Back to Home">
      <Header description="Server-side session payload for an authenticated user route." label="User Session" />

      <div className="max-h-[60dvh] w-full overflow-hidden rounded-lg border border-blue-500">
        <pre className="size-full max-h-[60dvh] overflow-auto rounded-md border border-black/10 bg-black/5 p-3 font-mono text-xs leading-relaxed text-black/90 sm:p-4 dark:border-white/10 dark:bg-white/5 dark:text-white/90">
          {JSON.stringify(session, null, 2)}
        </pre>
      </div>
    </Container>
  );
};

export default UserPage;
