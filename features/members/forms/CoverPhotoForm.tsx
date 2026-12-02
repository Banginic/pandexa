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
import { PhotoSchema, PhotoSchemaType } from "../schemas/photoSchema";
import { MemberTypes } from "../types";
import { TAGS } from "@/constants/tags";
import { updateCoverPhoto } from "../actions/updateCoverPhoto";
import { register } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";
import { Input } from "@/components/ui/input";

function CoverPhotoForm({
  closeForm,
  memberId,
}: {
  memberId: string;
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<MemberTypes, FormData>({
    mutationFn: (data) => updateCoverPhoto(data, memberId),
    queriesToInvalidate: [[TAGS.member]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm<PhotoSchemaType>({
    resolver: zodResolver(PhotoSchema),
    defaultValues: {memberId}
  });

  const photo = watch("photo");

  const onSubmit = async (data: PhotoSchemaType) => {
    const formData = new FormData();
      formData.append('memberId', memberId)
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
        <CardTitle>Update cover photo</CardTitle>
        <CardDescription className="text-muted-foreground">
          Update your cover using the form below.
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
            <Input hidden {...register('memberId')} />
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

export default CoverPhotoForm;
