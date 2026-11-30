import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AccountType } from "../../types";
import AdminAccountCard from "./AdminAccountCard";

function AdminAccountGrid({ accounts }: { accounts: AccountType[] }) {
  return (
    <Table  id="printable-table" className="text-xs 2xl:text-sm border ">
      <TableHeader className="bg-background/70">
        <TableRow>
          <TableHead>SN</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Vote</TableHead>
          <TableHead>Branch</TableHead>
          <TableHead className="text-end no-print">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {accounts.map((account, index) => (
          <AdminAccountCard key={index} account={account} index={index} />
        ))}
      </TableBody>
    </Table>
  );
}

export default AdminAccountGrid;
