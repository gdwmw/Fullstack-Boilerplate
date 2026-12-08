import { serverEnv } from "../environments/env.server";

export const SITE_URL = serverEnv.NEXTAUTH_URL;
export const SITE_NAME = "Fullstack Boilerplate";
export const SITE_DESCRIPTION = "Production-ready fullstack monorepo powered by Next.js, Elysia, and TypeScript.";
export const SITE_IMAGE = `${SITE_URL}/assets/images/logos/Vercel.png`;
export const SITE_CREATOR = "@gdwmw";

export const DEFAULT_ROBOTS = {
  follow: true,
  googleBot: {
    follow: true,
    index: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    noimageindex: false,
  },
  index: true,
  nocache: false,
} as const;
