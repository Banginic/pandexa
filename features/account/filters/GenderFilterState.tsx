"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function GenderFilterState({
  setState,
  currentState,
}: {
  currentState: string;
  setState: (value: string) => void;
}) {
  function handleValueChange(value: string) {
    setState(value);
  }

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label className="ml-1.5 text-muted-foreground">Gender</Label>
      <Select required value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full ">
          <SelectValue placeholder="Select gender" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Genders</SelectLabel>

            <SelectItem value={"female"}>Female</SelectItem>
            <SelectItem value={"male"}>Male</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default GenderFilterState;
