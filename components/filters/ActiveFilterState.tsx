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
import { Dispatch, SetStateAction } from "react";

function ActiveFilterState({
  setState,
  currentState,
  handleMutate,
}: {
  handleMutate?: (value: string) => void;
  currentState: string;
  setState: Dispatch<SetStateAction<string>>;
}) {
  function handleValueChange(value: string) {
    setState(value);
    if (handleMutate) {
      handleMutate(value);
    }
  }

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">
          Active Status
        </Label>
      </div>
      <Select required value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full ">
          <SelectValue placeholder="Select status" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Status</SelectLabel>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="in-active">Inactive</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default ActiveFilterState;
