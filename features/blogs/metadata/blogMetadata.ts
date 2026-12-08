import { createPageMetadata } from "@/metadata/createMetadata";

const metadataDetails = {
  title: "Blog - News, Stories & Updates - PANDEXA",
  description:
    "Explore the PANDEXA blog for alumni stories, school updates, association news, educational initiatives, community development projects, and events involving former students of Presbyterian High School Andek-Ngie.",
  path: "/blogs",
  ogDescription:
    "Stay connected with PANDEXA through alumni stories, association updates, educational initiatives, and community development news from PHS Andek-Ngie.",
  twitterDescription:
    "Discover alumni stories, news, events, and community development updates on the PANDEXA blog. Stay connected and help build a stronger PHS Andek-Ngie community.",
};

export const BlogMetadata = createPageMetadata(metadataDetails);
