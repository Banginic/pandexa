// app/accounts/[id]/page.tsx
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Building2,
  Vote,
  CalendarDays,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccountType } from "../../types";
import { capitalize } from "@/lib/capitalize";
import { useUIStore } from "@/stores/useUIStore";
import UpdateAccountRole from "../../filters/UpdateAccountRole";
import { useRouter } from "next/navigation";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Field({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-4">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="break-words font-medium">{value}</p>
      </div>
    </div>
  );
}

export default function AdminAccountDetails({
  accounts,
  isAdmin,
}: {
  accounts: AccountType[];
  isAdmin: boolean;
}) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);
  const router = useRouter()

  function handleDelete() {
    openDeleteDialogue({
      endpoint: `/accounts/${account.id}`,
      method: "DELETE",
      title: "Account",
      redirect: "/election-committees/members",
    });
  }

  const account = accounts[0];
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <Button onClick={() => router.back()} variant={'link'}
        
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to accounts
      </Button>

      {/* Header */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
            {initials(account.name)}
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {account.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              Member since {formatDate(account.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex gap-2 items-end">
          <UpdateAccountRole account={account} />
          <Button
            onClick={handleDelete}
            size={"sm"}
            type="button"
            variant="destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </header>

      {/* Contact */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Contact</h2>
        <div className="mt-2 grid divide-y rounded-lg border px-4 sm:grid-cols-2 sm:divide-y-0 sm:gap-x-6">
          <Field icon={Mail} label="Email" value={account.email} />
          <Field icon={Phone} label="Phone" value={account.phone} />
          <Field icon={MapPin} label="Address" value={account.address} />
          <Field icon={MapPin} label="Country" value={account.country} />
        </div>
      </section>

      {/* Branch & voting */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Branch and voting</h2>
        <div className="mt-2 grid divide-y rounded-lg border px-4 sm:grid-cols-2 sm:divide-y-0 sm:gap-x-6">
          <Field icon={Building2} label="Branch" value={account.branchName} />
          <Field icon={Building2} label="Election" value={account.electionTitle} />
          <Field
            icon={Vote}
            label="Voting location"
            value={account.votingLocation}
          />
          <Field
            icon={CalendarDays}
            label="Created on"
            value={formatDate(account.createdAt)}
          />
        </div>
      </section>

      {/* Personal */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Personal</h2>
        <div className="mt-2 rounded-lg border px-4">
          <Field
            icon={Building2}
            label="Gender"
            value={capitalize(account.gender)}
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Account ID: {account.id}
        </p>
      </section>
    </main>
  );
}
