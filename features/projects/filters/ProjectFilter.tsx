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
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { LoadingBTN } from "@/components/index";
import { getProjects } from "../actions/getProjects";

function ProjectFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { data, isFetching, isError } = useQuery({
    queryKey: [TAGS.project],
    queryFn: () => getProjects({ limit: 50, page: 1 }),
  });

  const currentState = searchParams.get("projectId") || "";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("projectId");
      router.push(`${pathname}`);
      return;
    }

    params.set("projectId", value);

    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-0.5 w-full">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Projects</Label>
      </div>
      {isFetching ? (
        <div>
          <LoadingBTN message="Loading..." />
        </div>
      ) : (
        <Select required value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select project or event" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Projects</SelectLabel>
              <SelectItem value="all">All</SelectItem>
              {data?.data.map((item) => (
                <SelectItem value={item.id} key={item.id}>
                  {item.title}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

export default ProjectFilter;
