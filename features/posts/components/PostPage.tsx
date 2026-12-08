'use client'
import { AppPagination, DataRenderer, Title } from "@/components/index";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PostForm from "../forms/PostForm";
import { TAGS } from "@/constants/tags";
import { getPosts } from "../actions/getPosts";
import { PostSearchParamsSchemaType } from "../schemas/postSchema";
import PostCard from "./PostCard";

function PostPage({ params }: { params: PostSearchParamsSchemaType }) {
  const [showForm, setForm] = useState(false);

  const { isError, isFetching, data } = useQuery({
    queryKey: [TAGS.post, params],
    queryFn: () => getPosts(params),
  });

  return (
    <div className="py-16 w-[98%] max-w-5xl mx-auto">
      <Title message="Posts" />
      <section className="mt-8 flex justify-end items-end gap-2">
        <Button onClick={() => setForm(true)}>
          <PlusCircle />
          Add Post
        </Button>
      </section>
      <section className="mt-12">
        <DataRenderer
          title={TAGS.post}
          isError={isError}
          isLoading={isFetching}
          data={data?.data}
        >
          {(posts) => (
            <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {posts.map((item) => (
                <li key={item.id}>
                  <PostCard post={item} />
                </li>
              ))}
            </ul>
          )}
        </DataRenderer>
      </section>
      <>
        {showForm && (
          <div className="fixed inset-0 backdrop-blur-2xl bg-background/20 overflow-y-auto grid place-items-center py-8">
            <PostForm closeForm={setForm} />
          </div>
        )}
      </>
       <>
        {data?.pagination && (
          <AppPagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
          />
        )}
      </>
    </div>
  );
}

export default PostPage;
