"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, Phone, Plus, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountType } from "../types";
import { useUIStore } from "@/stores/useUIStore";
import { useEffect } from "react";

export default function AccountDashboardDetails({
  accounts,
}: {
  accounts: AccountType[];
}) {
  const setElectionId = useUIStore((state) => state.setElectionId);
  const account = accounts[0];

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Rename to match your type (e.g. account.cover, account.image)
  const coverUrl: string | null | undefined = (
    account as { coverImage?: string | null }
  ).coverImage;

  useEffect(() => {
    if (account?.electionId) {
      setElectionId(account.electionId);
    }
  }, [account?.electionId, setElectionId]);

  return (
    <main className=" bg-card/50 backdrop-blur-2xl border px-4 rounded-2xl relative">
      <div className="mx-auto max-w-6xl space-y-16  py-8 md:px-10 md:py-14">
        {/* ------------------------------- Hero ------------------------------- */}
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Text */}
          <div>
            <p
              suppressHydrationWarning
              className="text-sm font-medium uppercase tracking-wide text-muted-foreground"
            >
              {today}
            </p>

            <h1 className="mt-3 text-4xl font-display font-bold leading-[1.1] tracking-tight md:text-5xl">
              {account.name}
            </h1>

            <ul className="mt-6 space-y-2.5 text-muted-foreground">
              {account.name && (
                <li className="flex items-center gap-2.5">
                  <UserRound className="size-4 shrink-0" aria-hidden />
                  <span>BONACUDA Member</span>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{account.address}, Cameroon</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={`tel:+237${String(account.phone).replace(/\s/g, "")}`}>
                  <Phone className="size-4" />
                  {account.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/members/accounts">Account</Link>
              </Button>
            </div>
          </div>

          {/* Cover photo / placeholder */}
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-muted">
            {!coverUrl ? (
              <Image
                src={"/og-image.png"}
                alt={`${account.name} storefront`}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-primary/10 via-muted to-primary/5">
                <div className="text-center text-muted-foreground">
                  <Building2 className="mx-auto size-12" aria-hidden />
                  <p className="mt-3 text-sm">Cover photo</p>
                </div>
              </div>
            )}

            {/* City chip over the image */}
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1.5 text-sm font-medium shadow-sm backdrop-blur">
              <MapPin className="size-3.5" aria-hidden />
              {account.address}
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
