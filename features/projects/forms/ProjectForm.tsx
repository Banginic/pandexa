import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction } from "react";
import { LoadingBTN } from "@/components/index";
import { CircleOff, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ProjectSchema, ProjectSchemaType } from "../schemas/projectSchema";
import { createProject } from "../actions/createProject";
import { ProjectTypes } from "../types";
import { TAGS } from "@/constants/tags";

function ProjectForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<ProjectTypes, FormData>({
    mutationFn: createProject,
    queriesToInvalidate: [[TAGS.project]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm<ProjectSchemaType>({
    resolver: zodResolver(ProjectSchema),
  });

  const photo = watch("photo");

  const onSubmit = async (data: ProjectSchemaType) => {
    const formData = new FormData();
    formData.append("date", data.date);
    formData.append("title", data.title);
    formData.append("description", data.description);

    if (data.photo) {
      formData.append("photo", data.photo);
    }
    mutate(formData);
  };
  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>Event and Project Form</CardTitle>
        <CardDescription className="text-muted-foreground">
          Add your events or projects using the form below.
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <div>
            <div
              title="Add Photo"
              className=" my-6 overflow-hidden trans rounded-sm grid place-items-center  mx-auto cursor-pointer "
            >
              <label
                htmlFor="photo"
                className="cursor-pointer h-52 lg:h-62 w-full border border-ring/20 rounded-lg  overflow-hidden"
              >
                <Image
                  width={100}
                  height={50}
                  src={photo ? URL.createObjectURL(photo) : "/placeholder.jpg"}
                  alt="gallery photos"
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

          <div className="flex flex-col gap-1.5 w-full mb-4">
            <Label className="ml-1.5 text-muted-foreground">Title</Label>
            <Textarea
              {...register("title", { required: true })}
              placeholder="Enter project or event title"
            ></Textarea>
            {errors.title && (
              <p className="text-red-500 m-1">{errors.title.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5 w-full mb-4">
            <Label className="ml-1.5 text-muted-foreground">Date</Label>
            <Input
              type="date"
              {...register("date", { required: true })}
              placeholder="Enter project or event title"
            />
            {errors.date && (
              <p className="text-red-500 m-1">{errors.date.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 w-full mb-4">
            <Label className="ml-1.5 text-muted-foreground">
              Description <span className="text-xs">( Up to 1000 chars )</span>
            </Label>
            <Textarea
              {...register("description", { required: true })}
              placeholder="Enter project description "
            ></Textarea>
            {errors.description && (
              <p className="text-red-500 m-1">{errors.description.message}</p>
            )}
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
      </>
    </Card>
  );
}

export default ProjectForm;
