import { ironDecrypt } from "@repo/utils";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

import { options } from "@/configs/auth";
import { serverEnv } from "@/src/environments/env.server";

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const [authenticatedSession, requestBody] = await Promise.all([getServerSession(options), request.json().catch(() => null)]);

  if (!authenticatedSession) {
    return NextResponse.json({ message: "unauthorized", success: false }, { status: 401 });
  }

  const encryptedRefreshToken = (requestBody as { refreshToken?: string } | null)?.refreshToken;

  if (!encryptedRefreshToken) {
    return NextResponse.json({ message: "refresh token is required", success: false }, { status: 400 });
  }

  try {
    const decryptedRefreshToken = await ironDecrypt(encryptedRefreshToken, serverEnv.REFRESH_TOKEN_SECRET);

    return NextResponse.json({
      data: { refreshToken: decryptedRefreshToken },
      message: "refresh token decrypted",
      success: true,
    });
  } catch {
    return NextResponse.json({ message: "invalid refresh token", success: false }, { status: 401 });
  }
};
