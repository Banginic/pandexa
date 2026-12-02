
import { METADATA_DETAILS } from "@/metadata/data";
import { MemberType } from "../types";


export function generateMemberMetadata(member: MemberType) {
  const fullUrl = `${METADATA_DETAILS.projectInfo.url}/members/${member.slug}`;
  const image = member.profilePhotoUrl|| `${METADATA_DETAILS.projectInfo.url}/logo.png`;
  const author = METADATA_DETAILS.projectInfo.author;

  const description = `${member.name} an ex student of PHS Andek-Ngie,`

  return {
    title: `${member.name} - ${METADATA_DETAILS.projectInfo.name}`,
    description: description,
    alternates: {
      canonical: `/members/${member.slug}`,
    },

    openGraph: {
      type: "article",
      title: `${member.name} - ${METADATA_DETAILS.projectInfo.name}`,
      description: description,
      url: fullUrl,
      siteName: METADATA_DETAILS.projectInfo.name,
      publishedTime: new Date(),
      authors: [author],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${member.name} - ${METADATA_DETAILS.projectInfo.name}`,
        },
      ],
    },
  };
}
