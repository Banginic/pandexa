"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useMutate } from "@/hooks/useMutate";
import { AccountType, AccountTypes } from "../types";
import { updateRole } from "../actions/updateRole";
import { LoadingBTN } from "@/components/index";

function UpdateAccountRole({ account }: { account: AccountType }) {
  const { mutate, isPending } = useMutate<AccountTypes, string>({
    mutationFn: (role) => updateRole({ role, id: account.userId }),
    queriesToInvalidate: [[account.id]],
  });

  function handleValueChange(value: string) {
    mutate(value);
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      <div className=" gap-2 flex">
        <Label className="text-sm text-muted-foreground ml-1">
          Update Role
        </Label>
      </div>
      {isPending ? (
        <div className="">
          <LoadingBTN message="Loading..." />
        </div>
      ) : (
        <Select value={account.role} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full max-w-78 border-ring/20">
            <SelectValue placeholder="Update Role" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Roles</SelectLabel>

              <SelectItem disabled={account.role === "user"} value="user">
                Member
              </SelectItem>
              <SelectItem
                disabled={account.role === "election_committee"}
                value="election_committee"
              >
                Admin
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

export default UpdateAccountRole;
