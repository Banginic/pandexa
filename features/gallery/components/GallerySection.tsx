"use client";
import SectionHeading from "@/components/share/SectionHeading";
import { useQuery } from "@tanstack/react-query";
import { getGalleries } from "../actions/getGalleries";
import { DataRenderer } from "@/components/index";
import Gallery from "./Gallery";
import GallerySkeleton from "./GallerySkeleton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Image } from "lucide-react";

export default function GallerySection() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Photo"],
    queryFn: () => getGalleries({ limit: 8, page: 1 }),
  });

  return (
    <section className=" py-24 md:py-32 px-4">
      <div className="mx-auto max-w-7xl px-1 lg:px-6">
        <SectionHeading
        eyebrow="Memories"
          title="School Memories & Gallery"
        />
      </div>
      <div className="mt-12">
        <DataRenderer
          title="photo"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          loader={<GallerySkeleton />}
        >
          {(galleries) => <Gallery photos={galleries} />}
        </DataRenderer>

        <div className="flex justify-center items-center mt-16">
          <Button asChild>
            <Link href={"/gallery"}>
              <Image />
              More photos
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
