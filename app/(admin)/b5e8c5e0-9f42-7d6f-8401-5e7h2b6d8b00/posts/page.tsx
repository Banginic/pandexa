import { BatchSearchParamsSchemaType } from "@/features/batches/schemas/batchSchema";
import PostPage from "@/features/posts/components/PostPage";

async function page({
  searchParams,
}: {
  searchParams: Promise<BatchSearchParamsSchemaType>;
}) {
  const queries = await searchParams;
  const params = {
    page: queries.page ?? 1,
    limit: queries.limit ?? 20,
  };
  return <PostPage params={params} />;
}

export default page;
