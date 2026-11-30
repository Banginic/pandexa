"use client";
import LoadingBTN from "@/components/share/LoadingBTN";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutate } from "@/hooks/useMutate";
import { useEffect } from "react";
import { AccountSchema, AccountSchemaType } from "../schemas/accountSchema";
import { AccountType, AccountTypes } from "../types";
import { capitalize } from "@/lib/capitalize";
import { updateAccount } from "../actions/updateAccount";

function ProfileForm({ account }: { account: AccountType }) {
  const { mutate, isPending } = useMutate<AccountTypes, AccountSchemaType>({
    mutationFn: updateAccount,
    queriesToInvalidate: [["Account"]],
  });

  const {
    handleSubmit,
    register,
    watch,
    reset,
    formState: { errors },
  } = useForm<AccountSchemaType>({
    resolver: zodResolver(AccountSchema),
    defaultValues: {
      name: account.name,
      phone: account.name,
      address: account.address,
      country: account.country,
    },
  });

  useEffect(() => {
    if (!account) return;

    reset({
      name: account.name,
      phone: account.name,
      address: account.address,
      country: account.country,
    });
  }, [account, reset]);

  useEffect(() => {
    if (account) {
      reset({
        name: account.name,
        phone: account.phone,
        address: account.address,
        country: account.country,
      });
    }
  }, [account, reset]);

  const name = watch("name");
  const phone = watch("phone");
  const address = watch("address");
  const country = watch("country");

  const disable_save_btn =
    name === account?.name &&
    phone === account?.phone &&
    country === account?.country &&
    address === account?.address;

  const onSubmit = async (data: AccountSchemaType) => {
    if (!account) {
      mutate(data);
      return;
    }
    mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border p-4 rounded-md   mx-auto"
    >
      <h2 className="font-semibold card-title mb-4">Profile Info</h2>

      <div className="flex gap-4 flex-col lg:flex-row mb-4">
        <div className="flex flex-col gap-1.5  w-full">
          <Label className="text-muted-foreground">Full Name</Label>
          <Input
            placeholder="Jack Smith"
            {...register("name", { required: true })}
          />
          <>
            {errors.name && (
              <p className="danger text-[11px ]">{errors.name.message}</p>
            )}
          </>
        </div>

        <div className="flex flex-col gap-1.5 w-full mb-4">
          <Label className="text-muted-foreground">Email</Label>
         <p className="border p-2 rounded-lg px-2.5">{account.email}</p>
        </div>
      </div>
      <div className="flex gap-4 flex-col lg:flex-row ">
        <div className="flex flex-col gap-1.5  w-full">
          <Label className="text-muted-foreground">Gender</Label>
          <p className="border p-2 rounded-lg px-2.5">{capitalize(account.gender)}</p>
        </div>

        <div className="flex flex-col gap-1.5 w-full mb-4">
          <Label className="text-muted-foreground">Phone</Label>
          <Input
            type="tel"
            {...register("phone", { required: true })}
            placeholder="+237 672640914"
          />
          <>
            {errors.phone && (
              <p className="danger text-[11px ]">{errors.phone.message}</p>
            )}
          </>
        </div>
      </div>
      <div className="flex gap-4 flex-col lg:flex-row ">
        <div className="flex flex-col gap-1.5  w-full">
          <Label className="text-muted-foreground">Address</Label>
          <Input
            {...register("address", { required: true })}
            placeholder="Bamenda"
          />
          <>
            {errors.address && (
              <p className="danger text-[11px ]">{errors.address.message}</p>
            )}
          </>
        </div>

        <div className="flex flex-col gap-1.5 w-full mb-4">
          <Label className="text-muted-foreground">Country</Label>
          <Input
            {...register("country", { required: true })}
            placeholder="Cameroon"
          />
          <>
            {errors.country && (
              <p className="danger text-[11px ]">{errors.country.message}</p>
            )}
          </>
        </div>
      </div>
      <div className="flex gap-4 flex-col lg:flex-row ">
        <div className="flex flex-col gap-1.5  w-full">
          <Label className="text-muted-foreground">Branch</Label>
          <p className="border p-2 rounded-lg px-2.5">{account.branchName}</p>
        </div>

        <div className="flex flex-col gap-1.5 w-full mb-4">
          <Label className="text-muted-foreground">Voting Location</Label>
          <p className="border p-2 rounded-lg px-2.5">{account.votingLocation}</p>
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-8 ">
        {!disable_save_btn && account && (
          <div className="flex gap-4">
            <Button
              type="button"
              onClick={() => reset()}
              size={"sm"}
              variant={"outline"}
            >
              Reset
            </Button>
            <Button type="submit" size={"sm"}>
              {isPending ? (
                <LoadingBTN message="Saving..." />
              ) : (
                "Update Changes"
              )}
            </Button>
          </div>
        )}
        {!account && (
          <Button type="submit" size={"sm"}>
            {isPending ? <LoadingBTN message="Saving..." /> : "Save"}
          </Button>
        )}
      </div>
    </form>
  );
}

export default ProfileForm;
