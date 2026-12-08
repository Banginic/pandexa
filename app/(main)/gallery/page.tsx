export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import GalleryPage from "@/features/gallery/components/GalleryPage";
import { GalleryMetadata } from "@/features/gallery/metadata/GalleryMetadata";

export const metadata = GalleryMetadata;

async function page({searchParams}: {searchParams: Promise<{page: number; limit: number}>}) {

  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 12
  }
  return (
    <div className=" py-16 2xl:py-32 min-h-screen">
      <PageHeading
        title="Memories That Bring Us Together"
        subtitle="Relive the moments, friendships and milestones that shaped our journey at Presbyterian High School Andek-Ngie. Explore the memories that connect generations of PANDEXA alumni."
      />
      <GalleryPage params ={params} />
    </div>
  );
}

export default page;
