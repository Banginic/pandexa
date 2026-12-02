"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoadingBTN } from "@/components/index";
import { ArrowLeft, Save, X } from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TAGS } from "@/constants/tags";
import { MemberTypes } from "../types";
import { updateMember } from "../actions/updateMember";
import {
  UpdateMemberSchema,
  UpdateMemberSchemaType,
} from "../schemas/updateMemberSchema";
import { MemberType } from "../types";
import { Dispatch, SetStateAction } from "react";

function UpdateMemberForm({
  member,
  closeForm,
}: {
  member: MemberType;
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  function handleSubmitSuccess() {
    reset();

    closeForm(false);
  }

  const { mutate, isPending } = useMutate<MemberTypes, UpdateMemberSchemaType>({
    mutationFn: updateMember,
    queriesToInvalidate: [[TAGS.member]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,

    formState: { errors },
  } = useForm<UpdateMemberSchemaType>({
    resolver: zodResolver(UpdateMemberSchema),
    defaultValues: {
      memberId: member.id,
      name: member.name,
      email: member.email,
      phone: member.phone,
      address: member.address,
      nickname: member.nickname,
      profession: member.profession,
    },
  });

  const onSubmit = async (data: UpdateMemberSchemaType) => {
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
        <CardTitle>Member update form</CardTitle>
        <CardDescription className="text-muted-foreground">
          Update your profile using the form below
        </CardDescription>
      </CardHeader>
      <>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          <Input hidden {...register("memberId", { required: true })} />
          <div className="">
            <div className="flex flex-col gap-1.5 w-full mb-4">
              <Label className="ml-1.5 text-muted-foreground">Full Name</Label>
              <Input
                {...register("name", { required: true })}
                placeholder="John Doe"
                autoComplete="name"
              />
              {errors.name && (
                <p className="text-red-500 m-1">{errors.name.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5 w-full mb-4">
              <Label className="ml-1.5 text-muted-foreground">
                Nickname{" "}
                <span className="text-xs text-muted-foreground italic">
                  (Optional)
                </span>
              </Label>
              <Input
                {...register("nickname", { required: true })}
                placeholder="Aziz"
                autoComplete="nickname"
              />
              {errors.nickname && (
                <p className="text-red-500 m-1">{errors.nickname.message}</p>
              )}
            </div>
            <div className="flex justify-between gap-4 mb-4">
              <div className="flex flex-col gap-1.5 w-full">
                <Label className="ml-1.5 text-muted-foreground">
                  Phone Number
                </Label>
                <Input
                  type="tel"
                  {...register("phone")}
                  placeholder="672640914"
                  autoComplete="phone"
                />
                {errors.phone && (
                  <p className="text-red-500 m-1">{errors.phone.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5 w-full">
                <Label className="ml-1.5 text-muted-foreground">Email</Label>
                <Input
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="example@email.com"
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="text-red-500 m-1">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="flex justify-between gap-4 mb-4">
              <div className="flex flex-col gap-1.5 w-full">
                <Label className="ml-1.5 text-muted-foreground">Address</Label>
                <Input
                  type="address"
                  {...register("address")}
                  placeholder="Bonaberi Douala"
                  autoComplete="address"
                />
                {errors.address && (
                  <p className="text-red-500 m-1">{errors.address.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5 w-full">
                <Label className="ml-1.5 text-muted-foreground">
                  Profession
                </Label>
                <Input
                  {...register("profession", { required: true })}
                  placeholder="Nurse"
                />
                {errors.profession && (
                  <p className="text-red-500 m-1">
                    {errors.profession.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
              <Button type="button" onClick={() => reset()} variant="outline">
                <ArrowLeft />
                Reset
              </Button>
              <Button disabled={isPending} type="submit">
                {isPending ? (
                  <div>
                    <LoadingBTN message="Registering..." />
                  </div>
                ) : (
                  <>
                    <Save />
                    Update
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </>
    </Card>
  );
}

export default UpdateMemberForm;
