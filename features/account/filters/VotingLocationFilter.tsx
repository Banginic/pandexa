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
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function VotingLocationFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentState = searchParams.get("votingLocation") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("votingLocation");
      router.push(`${pathname}`);
      return;
    }

    params.set("votingLocation", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Voting</Label>
      </div>

      <Select value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full max-w-78 border-ring/20">
          <SelectValue placeholder="select location" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Locations</SelectLabel>
            <SelectItem value="all">All</SelectItem>

            <SelectItem value="Onsite">Onsite</SelectItem>
            <SelectItem value="Online">Online</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default VotingLocationFilter;
