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
    closeForm(true)
  }

  const { mutate, isPending } = useMutate<
    TestimonialTypes,
    FormData
  >({
    mutationFn: createTestimonial,
    queriesToInvalidate: [["Testimonial"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TestimonialSchemaType>({
    resolver: zodResolver(TestimonialSchema),
  });
  const photo = watch("photo");

  const onSubmit = async (data: TestimonialSchemaType) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("projectName", data.projectName);
    formData.append("rating", data.rating.toString());
    formData.append("body", data.body);

    if (data.photo) {
      formData.append("photo", data.photo);
    }

    mutate(formData);
  };

  return (
    <Card className="p-0 lg:p-6 w-[98%] max-w-xl mx-auto relative ">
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
          <div>
            <div
              title="Add Photo"
              className=" my-6 overflow-hidden trans rounded-sm  shadow grid place-items-center  mx-auto cursor-pointer "
            >
              <label
                htmlFor="photo"
                className="cursor-pointer size-32 rounded-full  overflow-hidden"
              >
                <Image
                  width={100}
                  height={50}
                  src={photo ? URL.createObjectURL(photo) : "/placeholder.jpg"}
                  alt="Program photos"
                  className="h-full w-full object-cover  "
                />
                <input
                  type="file"
                  hidden
                  id="photo"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                      setValue("photo", file, {
                        shouldValidate: true,
                      });
                    }
                  }}
                />
              </label>
              {errors.photo && (
                <p className="text-pink-400 ">{errors.photo.message}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col lg:flex-row mb-4 justify-between gap-4">
            <div className="flex flex-col gap-1.5  w-full">
              <Label className="ml-1.5 text-muted-foreground">Full Name</Label>
              <Input
                placeholder="Mary Jones"
                {...register("name", { required: true })}
                maxLength={30}
              />
              {errors.name && (
                <p className="text-red-500 m-1">{errors.name.message}</p>
              )}
            </div>
          </div>
          <div className="flex justify-between gap-4">
            <div className="flex flex-col gap-1.5 mb-4 w-full">
              <Label className="ml-1.5 text-muted-foreground">
                Organization / Occupation
              </Label>
              <Input
                placeholder="CEO, Throne of Fire Ministry"
                {...register("projectName", {
                  required: true,
                })}
                maxLength={30}
              />
              {errors.projectName && (
                <p className="text-red-500 m-1">{errors.projectName.message}</p>
              )}
            </div>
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
