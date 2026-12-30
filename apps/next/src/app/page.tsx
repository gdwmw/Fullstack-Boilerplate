import { Metadata } from "next";
import { FC, ReactElement } from "react";

import { DEFAULT_ROBOTS, SITE_CREATOR, SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME, SITE_URL } from "@/src/constants/metadata";

import { HomeModules } from "./(example)/home-example/_src/modules";

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  keywords: [
    "Fullstack Boilerplate",
    "Boilerplate",
    "Monorepo",
    "Turborepo",
    "Next.js",
    "Elysia.js",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "React",
    "NextAuth",
    "React Query",
    "Jotai",
    "React Hook Form",
    "Zod",
    "Storybook",
    "Vitest",
    "Playwright",
    "Tailwind CSS",
  ],
  openGraph: {
    description: SITE_DESCRIPTION,
    images: [{ alt: SITE_NAME, height: 800, url: SITE_IMAGE, width: 800 }],
    locale: "en_US",
    siteName: SITE_NAME,
    title: SITE_NAME,
    type: "website",
    url: SITE_URL,
  },
  robots: DEFAULT_ROBOTS,
  twitter: {
    card: "summary_large_image",
    creator: SITE_CREATOR,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
    title: SITE_NAME,
  },
};

const HomePage: FC = (): ReactElement => <HomeModules />;

export default HomePage;
