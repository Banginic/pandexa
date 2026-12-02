import MemberPageSkeleton from "@/features/members/components/MemberPageSkeleton";


function loading() {
  return (
    <div className="py-16 mx-auto max-w-7xl px-4 lg:px-6">
        <MemberPageSkeleton />
    </div>
  )
}

export default loading