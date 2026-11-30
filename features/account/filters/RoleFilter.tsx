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

function RoleFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentState = searchParams.get("role") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("role");
      router.push(`${pathname}`);
      return;
    }

    params.set("role", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Roles</Label>
      </div>

      <Select value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full max-w-78 border-ring/20">
          <SelectValue placeholder="select role" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Roles</SelectLabel>
            <SelectItem value="all">All</SelectItem>

            <SelectItem value="election_committee">Admins</SelectItem>
            <SelectItem value="user">Members</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default RoleFilter;
