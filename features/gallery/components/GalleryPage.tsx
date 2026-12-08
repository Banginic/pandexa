"use client";

import { useQuery } from "@tanstack/react-query";
import { getGalleries } from "../actions/getGalleries";
import { AppPagination, DataRenderer } from "@/components/index";
import Gallery from "./Gallery";
import GallerySkeleton from "./GallerySkeleton";

export default function GalleryPage({
  params,
}: {
  params: { limit: number; page: number };
}) {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Photo", params],
    queryFn: () => getGalleries(params),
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
      <>
        {data?.pagination && (
          <AppPagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
          />
        )}
      </>
    </div>
  );
}
