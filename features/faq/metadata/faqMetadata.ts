import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "FAQs - Ballota Online Voting",

  description:
    "Find answers to frequently asked questions about Ballota, creating elections, voting securely online, and following live results.",

  path: "/faq",

  ogDescription:
    "Have questions about Ballota? Learn how to create an election, cast your vote securely, and track live results with our frequently asked questions.",

  twitterDescription:
    "Get answers to common questions about voting online, organizing elections, and using Ballota.",
};

export const FaqMetadata = createPageMetadata(metadataDetails);
