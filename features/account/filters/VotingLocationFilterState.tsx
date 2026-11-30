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

function VotingLocationFilterState({
  setVotingLocation,
  votingLocation,
}: {
  votingLocation: string;
  setVotingLocation: (value: string) => void;
}) {
  function handleValueChange(value: string) {
    setVotingLocation(value);
  }

  return (
    <Select required value={votingLocation} onValueChange={handleValueChange}>
      <SelectTrigger className="w-full ">
        <SelectValue placeholder="Select voting means" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Available means</SelectLabel>

          <SelectItem value={"Onsite"}>Onsite</SelectItem>
          <SelectItem value={"Online"}>Online</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default VotingLocationFilterState;
