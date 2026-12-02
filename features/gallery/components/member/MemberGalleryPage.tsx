"use client";

import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import GalleryForm from "../../forms/GalleryForm";
import { DataRenderer, Title } from "@/components/index";
import AdminGalleryGrid from "../admin/AdminGalleryGrid";
import { getMemberGalleries } from "../../actions/getMemberGalleries";

export default function MemberGalleryPage({ userId }: { userId: string }) {
  const [showForm, setForm] = useState(false);
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Photo"],
    queryFn: () => getMemberGalleries({ limit: "2", userId }),
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message="Gallery" />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          Add Photo
        </Button>
      </section>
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
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <GalleryForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}
