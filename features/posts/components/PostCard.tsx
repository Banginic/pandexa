import { Card } from "@/components/ui/card";
import { PostType } from "../types";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useUIStore } from "@/stores/useUIStore";
import { TAGS } from "@/constants/tags";

function PostCard({ post }: { post: PostType }) {
  const handleDelete = useUIStore((state) => state.openDeleteDialogue);
  return (
    <Card>
      <h2>{post.name}</h2>
      <p>{post.description}</p>
      <div className="mt-6 flex justify-end">
        <Button
          onClick={() =>
            handleDelete({
              endpoint: `/posts/${post.id}`,
              method: "DELETE",
              title: TAGS.post,
            })
          }
          variant={"secondary"}
        >
          <Trash /> Delete
        </Button>
      </div>
    </Card>
  );
}

export default PostCard;
