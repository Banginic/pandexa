"use client";

import { useQuery } from "@tanstack/react-query";
import { getGalleries } from "../actions/getGalleries";
import { DataRenderer } from "@/components/index";
import Gallery from "./Gallery";
import GallerySkeleton from "./GallerySkeleton";

export default function GalleryPage() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Photo"],
    queryFn: () => getGalleries({ limit: "16" }),
  });

  return (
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
    </div>
  );
}
