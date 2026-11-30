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

function GenderFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentState = searchParams.get("gender") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("gender");
      router.push(`${pathname}`);
      return;
    }

    params.set("gender", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Genders</Label>
      </div>

      <Select value={currentState} onValueChange={handleValueChange}>
        <SelectTrigger className="w-full max-w-78 border-ring/20">
          <SelectValue placeholder="select gender" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Genders</SelectLabel>
            <SelectItem value="all">All</SelectItem>

            <SelectItem value="female">Female</SelectItem>
            <SelectItem value="male">Male</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default GenderFilter;
