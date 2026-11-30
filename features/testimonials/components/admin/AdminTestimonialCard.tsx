import { Card } from "@/components/ui/card";
import { TestimonialType } from "../../types";
import Image from "next/image";
import { Star, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/useUIStore";

function AdminTestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialType;
}) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  return (
    <Card className="p-4 lg:p-6 w-[98%] max-w-3xl mx-auto">
      <div className="flex justify-between flex-col lg:flex-row items-en gap-2 lg:gap-8">
        <div className="size-24 lg:size-32 rounded-full relative overflow-hidden">
          <Image
            src={testimonial.photo}
            alt={testimonial.profession}
            fill
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-end gap-4 mb-1">
            <p className="text-lg font-semibold">{testimonial.name}</p>
            <p className="flex items-center gap-2">
              {testimonial.rating}
              <Star className="size-4" />
            </p>
          </div>
          <p className="mb-2 text-accent">{testimonial.profession}</p>

          <p className="text-muted-foreground">{testimonial.body}</p>
        </div>
      </div>
      <div className="flex mt-8 lg:mt-2 justify-end items-end gap-8">
        <Button
        size={'sm'}
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/testimonials/${testimonial.id}`,
              method: "DELETE",
              title: "Testimonial",
            })
          }
          variant={"secondary"}
        >
          <Trash />
          Delete
        </Button>
      </div>
    </Card>
  );
}

export default AdminTestimonialCard;
