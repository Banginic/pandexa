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
import { LoadingBTN } from "@/components/index";
import { getBranches } from "@/features/branches/actions/getBranches";
import { useUIStore } from "@/stores/useUIStore";
import { useEffect } from "react";

function BranchFilter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const electionId = useUIStore((state) => state.electionId);

  const { data, isFetching, isError } = useQuery({
    queryKey: ["Branch", electionId],
    queryFn: () => getBranches({ electionId: electionId! }),
    enabled: !!electionId,
  });

  useEffect(() => {
    if (useUIStore.persist.hasHydrated() && !electionId) {
      router.replace("/election-committees");
    }
  }, [electionId, router]);

  const currentState = searchParams.get("branchId") || "all";

  function handleValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete("branchId");
    } else {
      params.set("branchId", value);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  if (!useUIStore.persist.hasHydrated() || !electionId) {
    return null;
  }

  if (isError) {
    return <p className="danger p-1">Error loading branches</p>;
  }

  return (
    <div className="flex flex-col gap-0.5 w-52">
      {" "}
      <div className="flex gap-2">
        {" "}
        <Label className="text-sm text-muted-foreground ml-1">
          Branches{" "}
        </Label>{" "}
      </div>
      {isFetching ? (
        <LoadingBTN message="Loading..." />
      ) : (
        <Select value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full max-w-78 border-ring/20">
            <SelectValue placeholder="Select branch" />
          </SelectTrigger>

          <SelectContent className="max-h-60 overflow-y-auto">
            <SelectGroup>
              <SelectLabel>Branches</SelectLabel>

              <SelectItem value="all">All</SelectItem>

              {data?.data.map((item) => (
                <SelectItem value={item.id} key={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

export default BranchFilter;
