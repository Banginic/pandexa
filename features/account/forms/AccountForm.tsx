"use client";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dispatch, SetStateAction, useState } from "react";
import LoadingBTN from "@/components/share/LoadingBTN";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutate } from "@/hooks/useMutate";
import { CircleOff, Save, X } from "lucide-react";
import { createAccount } from "../actions/createAccount";
import { AccountSchema, AccountSchemaType } from "../schemas/accountSchema";
import { AccountTypes } from "../types";
import { useRouter } from "next/navigation";
import GenderFilterState from "../filters/GenderFilterState";
import BranchFilterState from "../filters/BranchFilterState";
import VotingLocationFilterState from "../filters/VotingLocationFilterState";
import ElectionFilterState from "@/features/elections/filters/ElectionFilterState";

function AccountForm() {
  const [branchId, setBranchId] = useState("");
  const [electionId, setElectionId] = useState("");
  const [votingLocation, setVotingLocation] = useState("");
  const [gender, setGender] = useState("");
  const router = useRouter();

  const { mutate, isPending } = useMutate<AccountTypes, AccountSchemaType>({
    mutationFn: (body) =>
      createAccount({ ...body, electionId, branchId, gender, votingLocation }),
    queriesToInvalidate: [["Account"]],
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<AccountSchemaType>({
    resolver: zodResolver(AccountSchema),
  });

  const onSubmit = async (data: AccountSchemaType) => {
    mutate(data);
  };

  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => router.back()}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>Registration Form</CardTitle>
        <CardDescription className="text-muted-foreground">
          Register your details using the form below.
        </CardDescription>
      </CardHeader>
      <>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="border p-4 rounded-md   mx-auto"
        >
          <div className="flex gap-4 flex-col lg:flex-row ">
            <div className="flex flex-col gap-1.5  w-full">
              <Label className="text-muted-foreground">Full Name</Label>
              <Input
                placeholder="Mary Jones"
                {...register("name", { required: true })}
              />
              <>
                {errors.name && (
                  <p className="danger text-[11px ]">{errors.name.message}</p>
                )}
              </>
            </div>

            <div className="flex flex-col gap-1.5 w-full mb-4">
              <Label className="text-muted-foreground">Phone Number</Label>
              <Input
                type="tel"
                {...register("phone", { required: true })}
                placeholder="+237 653775159"
                autoComplete="phone"
              />
            </div>
            <>
              {errors.phone && (
                <p className="danger text-[11px ]">{errors.phone.message}</p>
              )}
            </>
          </div>
          <div className="flex gap-4 flex-col lg:flex-row mb-4">
            <div className="flex flex-col gap-1.5  w-full">
              <Label className="text-muted-foreground">Gender</Label>
              <GenderFilterState gender={gender} setGender={setGender} />
            </div>
            <div className="flex flex-col gap-1.5 w-full mb-full">
              <Label className="text-muted-foreground">Voting Type</Label>
              <VotingLocationFilterState
                votingLocation={votingLocation}
                setVotingLocation={setVotingLocation}
              />
            </div>
          </div>
          <div className="flex gap-4 flex-col lg:flex-row mb-4">
            <div className="flex flex-col gap-1.5 w-full ">
              <Label className="text-muted-foreground">Address</Label>
              <Input
                {...register("address", { required: true })}
                placeholder="Bonaberi Douala"
              />
              <>
                {errors.address && (
                  <p className="danger text-[11px ]">
                    {errors.address.message}
                  </p>
                )}
              </>
            </div>
            <div className="flex flex-col gap-1.5  w-full">
              <Label className="text-muted-foreground">Country</Label>
              <Input
                placeholder="Cameroon"
                {...register("country", { required: true })}
              />
              <>
                {errors.country && (
                  <p className="danger text-[11px ]">
                    {errors.country.message}
                  </p>
                )}
              </>
            </div>
          </div>
          <div className="flex justify-between gap-2">
            <div className="flex flex-col gap-1.5 w-full mb-full">
              <Label className="text-muted-foreground">Election</Label>
              <ElectionFilterState
                electionId={electionId}
                setElectionId={setElectionId}
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full mb-4">
              <Label className="text-muted-foreground">Branch</Label>
              <BranchFilterState
                electionId={electionId}
                branchId={branchId}
                setBranchId={setBranchId}
              />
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
                  Register
                </>
              )}
            </Button>
          </div>
        </form>
      </>
    </Card>
  );
}

export default AccountForm;
