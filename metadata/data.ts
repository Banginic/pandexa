export const websiteURL = process.env.BASE_URL!;

export const METADATA_DETAILS = {
  projectInfo: {
    name: "PANDEXA",
    author: "PANDEXA",
    url: websiteURL,
    logo: `${websiteURL}/logo.png`,
    image: `${websiteURL}/og-image.png`,
    projectDescription:
      "PANDEXA is a secure online voting platform. Create elections, cast your vote and follow live results with transparency, from any device.",
  },

  entityType: "Organization" as "Person" | "Organization",

  socialMediaLinks: {
    facebook: "",
    instagram: "",
    tiktok: undefined,
    linkedin: undefined,
    x: undefined,
    youtube: undefined,
    twitterHandle: undefined, //e.g @banginic
    youtubeChannelID: undefined,
  },
};
