"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

function SearchFilterState({
  searchState,
  setSearchState,
}: {
  searchState: string;
  setSearchState: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div className="relative flex flex-col gap-1.5 max-w-xl mx-auto">
      <Label htmlFor="searchOrder" className="text-muted-foreground m-1 sr-only">
        Search
      </Label>

      <Input
        id="searchOrder"
        value={searchState}
        onChange={(e) => setSearchState(e.target.value)}
        className="border-ring/40 border"
        placeholder={"Rechercher un produit ou un équipement..."}
        maxLength={12}
      />

      <Search className="absolute top-3 right-4 size-4 text-muted-foreground" />
    </div>
  );
}

export default SearchFilterState;
