import MemberPage from "@/features/members/components/member/MemberPage";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

async function page() {
  const session = await auth();

  // Redirect if not authenticated
  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  const userId = session.user.id;

  return (
    <div>
      <MemberPage userId={userId} />
    </div>
  );
}

export default page;
