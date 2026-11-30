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

function GenderFilterState({
  setGender,
  gender,
}: {
  gender: string;
  setGender: (value: string) => void;
}) {
  function handleValueChange(value: string) {
    setGender(value);
  }

  return (
    <Select required value={gender} onValueChange={handleValueChange}>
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
  );
}

export default GenderFilterState;
