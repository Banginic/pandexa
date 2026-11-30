"use client";

import { useQuery } from "@tanstack/react-query";
import { DataRenderer } from "@/components/index";
import RegisterCTA from "./RegisterCTA";
import { HeroSection } from "@/features/home/components/HeroBackground";
import { getLoginAccount } from "../actions/getLoginAccount";
import AccountDashboardDetails from "./AccountDashboardDetails";
import AccountDashboardSkeleton from "./AccountDashboardSkeleton";

function AccountDashboard() {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["Account"],
    queryFn: getLoginAccount,
  });

  return (
    <div className="mt-12 px-4 min-h-screen rounded-2xl ">
      <DataRenderer
        title={"account"}
        isError={isError}
        isLoading={isFetching}
        data={data?.data}
        cta={<RegisterCTA />}
        loader={
          <HeroSection>
            <AccountDashboardSkeleton />
          </HeroSection>
        }
      >
        {(accounts) => (
          <HeroSection>
            <AccountDashboardDetails accounts={accounts} />
          </HeroSection>
        )}
      </DataRenderer>
    </div>
  );
}

export default AccountDashboard;
