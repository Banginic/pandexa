'use client'
import { AppPagination, DataRenderer, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TAGS } from "@/constants/tags";
import BatchForm from "../../forms/BatchForm";
import { getBatches } from "../../actions/getBatches";
import { BatchSearchParamsSchemaType } from "../../schemas/batchSchema";
import BatchCard from ".././BatchCard";
import BatchGridSkeleton from "../BatchCardSkeleton";

function AdminBatchPage({ params }: { params: BatchSearchParamsSchemaType }) {
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.batch, params],
    queryFn: () => getBatches(params),
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message="Batches" />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          Add batch
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          title={TAGS.batch}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          loader={<BatchGridSkeleton />}
        >
          {(batchs) => (
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {batchs.map((item) => (
                <li key={item.id}>
                  <BatchCard isAdmin={true} batch={item} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <BatchForm closeForm={setForm} />
          </div>
        )}
      </>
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

export default AdminBatchPage;
