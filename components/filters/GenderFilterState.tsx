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

function GenderFilterState({
  setState,
  currentState,
}: {
  currentState: string;
  setState: Dispatch<SetStateAction<string>>;
}) {
  function handleValueChange(value: string) {
    setState(value);
  }

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Gender</Label>
      </div>
      <Select required value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full ">
          <SelectValue placeholder="Select gender" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Genders</SelectLabel>
            <SelectItem value="female">Female</SelectItem>
            <SelectItem value="male">Male</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      
    </div>
  );
}

export default GenderFilterState;
