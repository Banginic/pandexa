"use client";

import { useQuery } from "@tanstack/react-query";
import { DataRenderer, Title } from "@/components/index";
import { getAccount } from "../../actions/getAccount";
import AdminAccountDetails from "./AdminAccountDetails";

function AccountDetailsPage({ id }: { id: string }) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["Account", id],
    queryFn: () => getAccount(id),
  });

  return (
    <section className="py-16 px-4 2xl:py24">
      <Title message="Member Datails" />

      <div className="mt-12 max-w-5xl 2xl:max-w-7xl mx-auto">
        <DataRenderer
          title="member details "
          data={data?.data}
          isLoading={isFetching}
          isError={isError}
        >
          {(accounts) => (
            <AdminAccountDetails accounts={accounts} isAdmin={true} />
          )}
        </DataRenderer>
      </div>
    </section>
  );
}

export default AccountDetailsPage;
