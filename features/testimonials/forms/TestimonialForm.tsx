import { LoadingBTN } from "@/components/index";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CircleOff, Save, X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";
import Image from "next/image";
import { useMutate } from "@/hooks/useMutate";
import { TestimonialTypes } from "../types";
import {
  TestimonialSchema,
  TestimonialSchemaType,
} from "../schemas/testimonialSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTestimonial } from "../actions/createTestimonial";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function TestimonialForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(true);
  }

  const { mutate, isPending } = useMutate<TestimonialTypes, TestimonialSchemaType>({
    mutationFn: createTestimonial,
    queriesToInvalidate: [["Testimonial"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<TestimonialSchemaType>({
    resolver: zodResolver(TestimonialSchema),
  });
 

  const onSubmit = async (data: TestimonialSchemaType) => {
 

    mutate(data);
  };

  return (
    <Card className="p-4 lg:p-6 w-[98%] max-w-xl mx-auto relative ">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>Add Testimonial</CardTitle>
        <CardDescription className="text-muted-foreground">
          Add new testimonial using the form below.
        </CardDescription>
      </CardHeader>
      <div>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-1.5 mb-4 w-full">
            <Label className="ml-1.5 text-muted-foreground">Rating</Label>
            <Input
              type="number"
              placeholder="4"
              {...register("rating", {
                required: true,
                valueAsNumber: true,
              })}
              maxLength={30}
            />
            {errors.rating && (
              <p className="text-red-500 m-1">{errors.rating.message}</p>
            )}
          </div>

          <div className="flex justify-between gap-4 ">
            <div className="flex flex-col gap-1.5 w-full">
              <Label className="ml-1.5 text-muted-foreground">Testimony</Label>
              <Textarea
                {...register("body", { required: true })}
                placeholder="Enter a brief testimonial"
              ></Textarea>
              {errors.body && (
                <p className="text-red-500 m-1">{errors.body.message}</p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
            <Button
              onClick={() => reset()}
              type="reset"
              title="Clear form"
              variant="secondary"
            >
              <CircleOff />
              Clear
            </Button>
            <Button disabled={isPending} type="submit">
              {isPending ? (
                <div>
                  <LoadingBTN message="Saving..." />
                </div>
              ) : (
                <>
                  <Save />
                  Save
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </Card>
  );
}

export default TestimonialForm;
