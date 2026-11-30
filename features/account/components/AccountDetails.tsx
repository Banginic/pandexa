"use client";

import DeleteAccount from "./DeleteAccount";
import { AccountType } from "../types";
import ProfileForm from "../forms/ProfileForm";

function AccountDetails({ accounts }: { accounts: AccountType[] }) {
  const account = accounts[0];

  return (
    <div className=" py-16 rounded-md lg:px-8">
      <div className="mt-12 space-y-4">
        <ProfileForm account={account} />
        <DeleteAccount />
      </div>
    </div>
  );
}

export default AccountDetails;
