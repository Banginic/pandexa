import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HandCoins, Phone, Trash2 } from "lucide-react";
import { PledgeType } from "../../types";
import { useUIStore } from "@/stores/useUIStore";
import { TAGS } from "@/constants/tags";

const formatXAF = (amount: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XAF",
    maximumFractionDigits: 0,
  }).format(amount);

function AdminPledgeCard({ pledge }: { pledge: PledgeType }) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  function deletPledge() {
    openDeleteDialogue({
      endpoint: `/pledges/${pledge.id}`,
      title: TAGS.pledge,
      method: "DELETE",
    });
  }
  return (
    <Card className="p-4 flex flex-col justify-between gap-2 border-l-4 border-l-emerald-600">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="card-title truncate" title={pledge.title}>
            {pledge.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {new Date(pledge.createdAt).toDateString()}
          </p>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <HandCoins className="size-5" />
        </div>
      </div>

      <p className="text-3xl font-semibold tracking-tight tabular-nums">
        {formatXAF(pledge.amount)}
      </p>

      <div className="flex-1 space-y-1">
        {pledge.phone && (
          <div className="flex items-center gap-2 text-sm">
            <Phone className="size-4 text-muted-foreground" />
            <span>{pledge.phone}</span>
          </div>
        )}
        {pledge.message && (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {pledge.message}
          </p>
        )}
      </div>

      <div className="mt-4 flex justify-end">
        <Button
          onClick={deletPledge}
          type="button"
          variant="destructive"
          size="sm"
          aria-label={`Delete pledge from ${pledge.title}`}
        >
          <Trash2 className="size-4" />
          Delete
        </Button>
      </div>
    </Card>
  );
}

export default AdminPledgeCard;
