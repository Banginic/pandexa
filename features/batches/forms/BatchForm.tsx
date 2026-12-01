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
import Image from "next/image";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BatchTypes } from "../types";
import { BactchSchema, BatchSchemaType } from "../schemas/batchSchema";
import { TAGS } from "@/constants/tags";
import { createBatch } from "../actions/createBatch";

function BatchForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<BatchTypes, BatchSchemaType>({
    mutationFn: createBatch,
    queriesToInvalidate: [[TAGS.batch]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<BatchSchemaType>({
    resolver: zodResolver(BactchSchema),
  });

  const onSubmit = async (data: BatchSchemaType) => {
    mutate(data);
  };

  return (
    <Card className="p-2 lg:p-4 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader className="p-1.5">
        <CardTitle>Add new bactch</CardTitle>
        <CardDescription className="text-muted-foreground">
          Add new batch using the form below.
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-between gap-4 mb-4">
            <div className="flex flex-col gap-1.5 w-full">
              <Label className="ml-1.5 text-muted-foreground">Name</Label>
              <Input maxLength={9}
                {...register("name", { required: true })}
                placeholder="2020/2021"
              ></Input>
              {errors.name && (
                <p className="text-red-500 m-1">{errors.name.message}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1.5 w-full">
            <Label className="ml-1.5 text-muted-foreground">
              Description <span className="text-xs">( Up to 500 chars )</span>
            </Label>
            <Textarea
              {...register("description", { required: true })}
              placeholder="Enter batch description "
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

export default BatchForm;
