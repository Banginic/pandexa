"use client";
import { AppPagination, DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { getBatches } from "../actions/getBatches";
import { BatchSearchParamsSchemaType } from "../schemas/batchSchema";
import BatchCard from "./BatchCard";
import PageHeading from "@/components/share/PageHeading";
import BatchGridSkeleton from "./BatchCardSkeleton";

function BatchPage({ params }: { params: BatchSearchParamsSchemaType }) {
  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.batch, params],
    queryFn: () => getBatches(params),
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <PageHeading
        title="Our Alumni Batches"
        subtitle="Explore the different generations of PHS Andek alumni. Discover former classmates, reconnect with old friends, and celebrate the shared memories and lasting bonds that unite us as one PANDEXA family."
      />

      <section className="mt-12">
        <DataRenderer
          title={TAGS.batch}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          loader={<BatchGridSkeleton />}
        >
          {(batchs) => (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {batchs.map((item) => (
                <li key={item.id}>
                  <BatchCard isAdmin={false} batch={item} />
                </li>
              ))}
            </ul>
          )}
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

export default BatchPage;
