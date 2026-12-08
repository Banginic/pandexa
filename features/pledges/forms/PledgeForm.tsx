import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction, useState } from "react";
import { LoadingBTN } from "@/components/index";
import { CircleOff, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TAGS } from "@/constants/tags";
import { createPledge } from "../actions/createPledge";
import { PledgeSchema, PledgeSchemaType } from "../schemas/pledgeSchema";
import { PledgeTypes } from "../types";
import ProjectFilterState from "@/features/projects/filters/ProjectFilterState";
import { Textarea } from "@/components/ui/textarea";

function PledgeForm({
  closeForm,
  projectId,
}: {
  projectId: string;
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<PledgeTypes, PledgeSchemaType>({
    mutationFn: (data) => createPledge({ ...data, projectId }),
    queriesToInvalidate: [[TAGS.pledge]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<PledgeSchemaType>({
    resolver: zodResolver(PledgeSchema),
    defaultValues: { projectId },
  });

  const onSubmit = async (data: PledgeSchemaType) => {
    mutate(data);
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
        <CardTitle>Pledge Form</CardTitle>
        <CardDescription className="text-muted-foreground">
          Send your pledge using the form below
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            hidden

            {...register("projectId", {
              required: "",
            })}
          />

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex flex-col gap-2 ">
              <Label className="ml-1.5 text-muted-foreground">Amount</Label>
              <Input
                type="number"
                placeholder="5000"
                {...register("amount", {
                  valueAsNumber: true
                })}
              />
              {errors.amount && (
                <p className="text-red-500 text-sm m-1">
                  {errors.amount.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label className="ml-1.5 text-muted-foreground">
                Sending Date
              </Label>
              <Input
                type="date"
                {...register("date", {
                  required: "Date is required",
                })}
              />
              {errors.date && (
                <p className="text-red-500 text-sm m-1">
                  {errors.date.message}
                </p>
              )}
            </div>
          </div>
          <div className="mb-4">
            <div className="flex flex-col gap-2">
              <Label className="ml-1.5 text-muted-foreground">Message</Label>
              <Textarea
                rows={3}
                placeholder="Enter a brief message"
                {...register("message", {
                  required: "Date is required",
                })}
              ></Textarea>
              {errors.message && (
                <p className="text-red-500 text-sm m-1">
                  {errors.message.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
            <Button
              size={"sm"}
              onClick={() => reset()}
              type="reset"
              title="Clear form"
              variant="secondary"
            >
              <CircleOff />
              Clear
            </Button>
            <Button size={"sm"} disabled={isPending} type="submit">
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

export default PledgeForm;
