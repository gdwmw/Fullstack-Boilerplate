"use client";

import { Loader2, Power } from "lucide-react";
import { signOut } from "next-auth/react";
import { FC, ReactElement, useState } from "react";

import { ExampleA, IExampleA } from "@/src/components/elements/example/A/ExampleA";
import { POSTLogout } from "@/src/utils/api/authentication/logout";

export const LogoutButton: FC<IExampleA> = (props): ReactElement => {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await POSTLogout();
    signOut();
  };

  return (
    <ExampleA onClick={handleLogout} title="Log Out" {...props} disabled={loading}>
      {loading ? <Loader2 className="animate-spin" size={17} /> : <Power size={17} />}
    </ExampleA>
  );
};
