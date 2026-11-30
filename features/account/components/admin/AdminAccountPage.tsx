"use client";
import { DataRenderer, TableSkeleton, Title } from "@/components/index";
import { useQuery } from "@tanstack/react-query";
import { AccountSearchParamsType } from "../../types";
import { getAccounts } from "../../actions/getAccounts";
import AdminAccountGrid from "./AdminAccountGrid";
import VotingLocationFilter from "../../filters/VotingLocationFilter";
import GenderFilter from "../../filters/GenderFilter";
import BranchFilter from "../../filters/BranchFilter";
import SearchFilter from "../../filters/SearchFilter";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import RoleFilter from "../../filters/RoleFilter";

function AdminAccountPage({ params }: { params: AccountSearchParamsType }) {
  const { isError, isFetching, data } = useQuery({
    queryKey: ["Account", params],
    queryFn: () => getAccounts(params),
  });

  return (
    <div className="py-16 w-[98%] px-2 max-w-6xl mx-auto">
      <Title message="Members" />
      <section className="mt-8 flex flex-col max-w-3xl mx-auto bg-muted/20 p-4 border rounded-2xl no-print">
        <div className="flex gap-2 justify-center items-end ">
          <VotingLocationFilter />
          <GenderFilter />
          <RoleFilter />
          <BranchFilter />
          <div className="hidden lg:block mb-1">
            <Button title="Print table" onClick={() => window.print()} className="h-9" size={'sm'}>
              <Printer />
              Print PDF
            </Button>
          </div>
        </div>
        <SearchFilter />
      </section>
      <section className="mt-12 max-w-5xl mx-auto ">
        <DataRenderer
          title="member"
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
          loader={<TableSkeleton />}
        >
          {(accounts) => <AdminAccountGrid accounts={accounts} />}
        </DataRenderer>
      </section>
    </div>
  );
}

export default AdminAccountPage;
