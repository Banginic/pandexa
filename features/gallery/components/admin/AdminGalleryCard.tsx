import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { GalleryType } from "../../types";
import Image from "next/image";

function AdminGalleryCard({ gallery }: { gallery: GalleryType }) {
  const openDeleteDialogue = useUIStore((state) => state.openDeleteDialogue);

  return (
    <Card className="w-[98%] rounded-2xl mx-auto max-w-100 p-1.5">
      <div className="w-full h-92 relative rounded-lg overflow-hidden">
        <Image src={gallery.photo} alt={'photo gallery'} fill className="object-cover w-full h-full" />
      </div>
      <div className="mt-6 m-2 flex justify-end items-end">
        <Button
          onClick={() =>
            openDeleteDialogue({
              endpoint: `/galleries/${gallery.id}`,
              method: "DELETE",
              title: "Photo",
            })
          }
          variant={"secondary"}
          size="sm"
        >
          <Trash />
          Delete
        </Button>
      </div>
    </Card>
  );
}

export default AdminGalleryCard;
