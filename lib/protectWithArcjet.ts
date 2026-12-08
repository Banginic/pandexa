import arcjet, {
  detectBot,
  shield,
  tokenBucket,
  cloudflare,
} from "@arcjet/next";
import { isSpoofedBot } from "@arcjet/inspect";
import { NextRequest, NextResponse } from "next/server";

const commonRules = [
  shield({ mode: "LIVE" }),

  tokenBucket({
    mode: "LIVE",
    refillRate: 30,
    interval: 10,
    capacity: 50,
  }),
];

// Public-facing protection
const publicAj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    ...commonRules,
    detectBot({
      mode: "LIVE",
      allow: ["CATEGORY:SEARCH_ENGINE", "CATEGORY:MONITOR", "CATEGORY:PREVIEW"],
    }),
  ],
});

// Authenticated application protection
const authenticatedAj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: commonRules,
});

const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  proxies: [cloudflare()],
  rules: [
    shield({ mode: "LIVE" }),
    detectBot({
      mode: "LIVE",
      deny: ["CATEGORY:BOTNET", "CATEGORY:AI"],
    }),
    tokenBucket({
      mode: "LIVE",
      refillRate: 10, // increase for production
      interval: 10,
      capacity: 10,
    }),
  ],
});

export async function protectWithArcjet(
  req: Request | NextRequest,
  tokensToConsume = 1,
) {
  let decision;
  try {
    decision = await aj.protect(req, { requested: tokensToConsume });
  } catch (err) {
    console.error("Arcjet failed:", err);
    return null; // allow request if Arcjet fails
  }

  if (decision.isDenied()) {
    if (decision.reason?.isRateLimit?.()) {
      return NextResponse.json(
        { success: false, error: "Too Many Requests", reason: decision.reason },
        { status: 429 },
      );
    }
    if (decision.reason?.isBot?.()) {
      return NextResponse.json(
        {
          success: false,
          message: "Bot detected",
          reason: decision.reason,
          data: [],
        },
        { status: 403 },
      );
    }
    return NextResponse.json(
      {
        success: false,
        message: "Forbidden",
        reason: decision.reason,
        data: [],
      },
      { status: 403 },
    );
  }

  if ((decision.results ?? []).some(isSpoofedBot)) {
    return NextResponse.json(
      { success: false, message: "Forbidden", data: [] },
      { status: 403 },
    );
  }

  return null; // allowed
}
