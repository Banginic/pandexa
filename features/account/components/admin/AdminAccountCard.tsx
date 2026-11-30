import ActionsPopover from "@/components/share/ActionsPopover";
import { AccountType } from "../../types";
import { TableCell, TableRow } from "@/components/ui/table";
import { usePathname } from "next/navigation";

function AdminAccountCard({
  account,
  index,
}: {
  account: AccountType;
  index: number;
}) {
  const pathname = usePathname();
  return (
    <TableRow key={index}>
      <TableCell>{index + 1}</TableCell>
      <TableCell>{account.name}</TableCell>
      <TableCell>{account.phone}</TableCell>
      <TableCell>{account.address}</TableCell>
      <TableCell>{account.votingLocation}</TableCell>
      <TableCell>{account.branchName}</TableCell>

      <TableCell className="flex justify-end no-print">
        <ActionsPopover
          view={`${pathname}/${account.id}`}
          remove={{
            endpoint: `/accounts/${account.id}`,
            title: "Account",
          }}
        />
      </TableCell>
    </TableRow>
  );
}

export default AdminAccountCard;
