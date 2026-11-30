"use client";
import { useQuery } from "@tanstack/react-query";
import { DataRenderer } from "@/components/index";
import { getLoginAccount } from "../actions/getLoginAccount";
import RegisterCTA from "./RegisterCTA";
import AccountDetails from "./AccountDetails";

function AccountPage() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Account"],
    queryFn: getLoginAccount,
  });

  console.log('data=============== ', data)

  return (
    <div className="min-h-screen py-16 px-4 max-w-3xl mx-auto ">
      <DataRenderer
        title="account"
        isError={isError}
        isLoading={isFetching}
        data={data?.data}
        cta={<RegisterCTA />}
      >
        {(accounts) => <AccountDetails accounts={accounts} />}
      </DataRenderer>
    </div>
  );
}

export default AccountPage;
