import { Card } from "@/components/ui/card";
import { BatchType } from "../types";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { TAGS } from "@/constants/tags";

function BatchCard({ batch, isAdmin }: { batch: BatchType; isAdmin: boolean }) {
  const handleDelete = useUIStore((state) => state.openDeleteDialogue);
  return (
    <Card>
      <h2 className="card-title mb-2 text-chart-2">{batch.name}</h2>
      <p className="text-muted-foreground line-clamp-4">{batch.description}</p>
      <>
        {isAdmin && (
          <div className="mt-6 flex justify-end">
            <Button
              onClick={() =>
                handleDelete({
                  endpoint: `/batches/${batch.id}`,
                  method: "DELETE",
                  title: TAGS.batch,
                })
              }
              variant={"secondary"}
            >
              <Trash /> Delete
            </Button>
          </div>
        )}
      </>
    </Card>
  );
}

export default BatchCard;
