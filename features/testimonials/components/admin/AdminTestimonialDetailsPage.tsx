import { DataRenderer, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import AdminTestimonialDetails from "./AdminTestimonialDetails";
import { getTestimonial } from "../../actions/getTestimonial";


function AdminTestimonialDetailsPage({id}: {id: string}) {
    const { isError, isFetching, data } = useQuery({
    queryKey: ["Admin", "Testimonial", id],
    queryFn: () => getTestimonial(id),
  });
  return (
    <div className="w-[98%] max-w-4xl mx-auto">
      <Title message="Testimonial Details" />
      <section className="mt-12">
        <DataRenderer
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          title="testimonial"
        >
          {(testimonials) => (
            <AdminTestimonialDetails testimonials={testimonials} />
          )}
        </DataRenderer>
      </section>
     
    </div>
  )
}

export default AdminTestimonialDetailsPage