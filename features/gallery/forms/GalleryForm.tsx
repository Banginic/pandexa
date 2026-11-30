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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { GallerySchema, GallerySchemaType } from "../schemas/gallerySchema";
import { createCategory } from "@/features/categories/procedures/create-category";
import { createGallery } from "../actions/createGallery";
import { GalleryTypes } from "../types";
import Image from "next/image";

function GalleryForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<GalleryTypes, FormData>({
    mutationFn: createGallery,
    queriesToInvalidate: [["Photo"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<GallerySchemaType>({
    resolver: zodResolver(GallerySchema),
  });

  const photo = watch("photo");

  const onSubmit = async (data: GallerySchemaType) => {
    const formData = new FormData();
    if (data.photo) {
      formData.append("photo", data.photo);
    }
    mutate(formData);
  };
  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-lg mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>Add Photo</CardTitle>
        <CardDescription className="text-muted-foreground">
          Add a new photo using the form below.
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

export default GalleryForm;
