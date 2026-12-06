import { data } from "react-router";
import { pullUpAChairSchema } from "@shared";
import type { Route } from "./+types/_public._index";
import { buildLandingJsonLd, buildSeoMeta, DEFAULT_SITE_URL } from "~/lib/seo";
import { submitPullUpAChair } from "~/lib/api.server";
import { Hero } from "~/features/landing/sections/Hero";
import { GroupChat } from "~/features/landing/sections/GroupChat";
import { ProblemToTeam } from "~/features/landing/sections/ProblemToTeam";
import { KnowWhoYouWorkWith } from "~/features/landing/sections/KnowWhoYouWorkWith";
import { WhatYouCanDo } from "~/features/landing/sections/WhatYouCanDo";
import { StartedNearCampus } from "~/features/landing/sections/StartedNearCampus";
import { Ventures } from "~/features/landing/sections/Ventures";
import { InTheirWords } from "~/features/landing/sections/InTheirWords";
import { WhatBringsYou } from "~/features/landing/sections/WhatBringsYou";
import { Faq } from "~/features/landing/sections/Faq";
import { PullUpAChair } from "~/features/landing/sections/PullUpAChair";
import { TimelineColumns } from "~/features/landing/sections/TimelineColumns";
import { ClosingPanorama } from "~/features/landing/sections/ClosingPanorama";

export function meta({ location }: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Begin — Find the people closest to your next breakthrough",
    path: location.pathname,
  });
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  return { siteUrl: url.origin || DEFAULT_SITE_URL };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const parsed = pullUpAChairSchema.safeParse({
    email: formData.get("email"),
    role: formData.get("role") || "founder",
  });

  if (!parsed.success) {
    return data(
      {
        success: false,
        message:
          parsed.error.issues[0]?.message || "Please enter a valid email.",
      },
      { status: 400 },
    );
  }

  const result = await submitPullUpAChair(request, parsed.data);
  const headers = new Headers();
  for (const cookie of result.setCookieHeaders) {
    headers.append("Set-Cookie", cookie);
  }

  return data(result.data, { status: result.status, headers });
}

export default function LandingPage({ loaderData }: Route.ComponentProps) {
  const jsonLd = buildLandingJsonLd(loaderData.siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <GroupChat />
      <ProblemToTeam />
      <KnowWhoYouWorkWith />
      <WhatYouCanDo />
      <StartedNearCampus />
      <Ventures />
      <InTheirWords />
      <WhatBringsYou />
      <Faq />
      <PullUpAChair />
      <TimelineColumns />
      <ClosingPanorama />
    </>
  );
}
