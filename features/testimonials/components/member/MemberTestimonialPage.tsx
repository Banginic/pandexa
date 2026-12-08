'use client'
import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import TestimonialForm from "../../forms/TestimonialForm";
import AdminTestimonialGrid from "../admin/AdminTestimonialGrid";
import { getMemberTestimonial } from "../../actions/getMemberTestimonial";

function MemberTestimonialPage() {
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: ["Testimonial"],
    queryFn:  getMemberTestimonial,
  });


  return (
    <div className="w-[98%] max-w-3xl mx-auto py-16 px-4">
      <Title message="Testimonials" />
      <section className="mt-8 flex items-end justify-end gap-4">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          Add testimonial
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="testimonial"
        >
          {(testimonials) => (
            <AdminTestimonialGrid testimonials={testimonials} />
          )}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20  overflow-y-auto grid place-items-center py-8">
            <TestimonialForm closeForm={setForm} />
          </div>
        )}
      </>
    </div>
  );
}

export default MemberTestimonialPage;
