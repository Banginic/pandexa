import MemberGalleryPage from "@/features/gallery/components/member/MemberGalleryPage";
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
      <MemberGalleryPage userId={userId} />
    </div>
  );
}

export default page;
