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
import { useQuery } from "@tanstack/react-query";
import { LoadingBTN } from "@/components/index";
import { getBranches } from "@/features/branches/actions/getBranches";

function BranchFilterState({
  setBranchId,
  electionId,
  branchId,
}: {
  branchId: string;
  electionId: string;
  setBranchId: (value: string) => void;
}) {
  const { data, isFetching } = useQuery({
    queryKey: ["Branch", ],
    queryFn:() => getBranches({electionId}),
    enabled: !!electionId
  });

  function handleValueChange(value: string) {
    setBranchId(value);
  }

  return (
    <>
      {isFetching ? (
        <div>
          <LoadingBTN message="Loading..." />
        </div>
      ) : (
        <Select disabled={!electionId} required value={branchId} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select branch" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Branches</SelectLabel>
              {data?.data.map((item, index) => (
                <SelectItem value={item.id} key={index}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </>
  );
}

export default BranchFilterState;
