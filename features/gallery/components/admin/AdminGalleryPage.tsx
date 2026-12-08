"use client";
import { AppPagination, DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import AdminGalleryGrid from "./AdminGalleryGrid";
import { getGalleries } from "../../actions/getGalleries";

function AdminGalleryPage({
  params,
}: {
  params: { page: number; limit: number };
}) {
  const { isError, isFetching, data } = useQuery({
    queryKey: ["Photo", params],
    queryFn: () => getGalleries(params),
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message="Gallery" />

      <section className="mt-12">
        <DataRenderer
          title="photo"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(gallery) => <AdminGalleryGrid gallery={gallery} />}
        </DataRenderer>
      </section>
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

export default AdminGalleryPage;
