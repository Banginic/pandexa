
import MemberProjectDetailsPage from "@/features/projects/components/member/MemberProjectDetailsPage";


async function Page({ params }: { params: Promise<{ id: string }> }) {
  const paramsId  = await params
  return <MemberProjectDetailsPage id={paramsId.id} />;
}

export default Page;
