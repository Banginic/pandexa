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
import { useQuery } from "@tanstack/react-query";
import { TAGS } from "@/constants/tags";
import { LoadingBTN } from "@/components/index";
import { Dispatch, SetStateAction } from "react";
import { getBatches } from "../actions/getBatches";

function BatchFilterState({
  setState,
  currentState,
}: {
  currentState: string;
  setState: Dispatch<SetStateAction<string>>;
}) {
  const { data, isFetching, isError } = useQuery({
    queryKey: [TAGS.batch],
    queryFn: () => getBatches({ limit: 50, page: 1 }),
  });

  function handleValueChange(value: string) {
    setState(value);
  }

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex gap-2">
        <Label className="text-sm text-muted-foreground ml-1">Batches</Label>
      </div>
      {isFetching ? (
        <div>
          <LoadingBTN message="Loading..." />
        </div>
      ) : (
        <Select required value={currentState} onValueChange={handleValueChange}>
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select batch" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Batches</SelectLabel>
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

export default BatchFilterState;
