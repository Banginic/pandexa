import { TestimonialType } from "../../types";
import AdminTestimonialCard from "./AdminTestimonialCard";

function AdminTestimonialGrid({
  testimonials,
}: {
  testimonials: TestimonialType[];
}) {
  return (
    <div className="grid grid-cols-1 gap-2 ">
      {testimonials.map((item) => (
        <AdminTestimonialCard testimonial={item} key={item.id} />
      ))}
    </div>
  );
}

export default AdminTestimonialGrid;
