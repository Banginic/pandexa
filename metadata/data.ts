export const websiteURL = process.env.BASE_URL!;

export const METADATA_DETAILS = {
  projectInfo: {
    name: "PANDEXA",
    author: "PANDEXA",
    url: websiteURL,
    logo: `${websiteURL}/logo.png`,
    image: `${websiteURL}/og-image.png`,
    projectDescription:
      "PANDEXA (PHS ANDEK Alumni Network & Development Exchange Association) is a platform connecting former students of Presbyterian High School Andek-Ngie in Ngie Subdivision, Cameroon. Reconnect with classmates, explore alumni batches, share school memories, celebrate achievements, and unite to promote and support the development of our school.",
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
