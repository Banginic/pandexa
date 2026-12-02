"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";
import { MemberType } from "../types";
import { capitalize } from "@/lib/capitalize";

const t = {
  updateCover: "Update cover photo",
  updateProfile: "Update profile photo",
  openCover: "View cover photo in full screen",
  openProfile: "View profile photo in full screen",
  close: "Close",
  about: "About",
  noBio: "No biography yet.",
  details: "Details",
  contact: "Contact Information",
  profession: "Profession",
  batch: "Batch",
  post: "Position",
  gender: "Gender",
  address: "Address",
  email: "Email",
  phone: "Phone",
  memberSince: "Member Since",
  lastUpdate: "Last Updated",
  updateAccount: "Update My Account",
  deleteAccount: "Delete My Account",
  accountTitle: "Manage My Account",
  accountText: "Update your information or permanently delete your account.",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");

const formatDate = (d: Date) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

type Viewer = { src: string; alt: string } | null;

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */
function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
}) {
  if (!value) return null;
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words text-sm font-medium text-foreground">
          {value}
        </p>
      </div>
    </li>
  );
}

function FullscreenViewer({
  viewer,
  onClose,
}: {
  viewer: Viewer;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!viewer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [viewer, onClose]);

  return (
    <AnimatePresence>
      {viewer && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={viewer.alt}
          className="fixed inset-0 z-50 bg-black/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-card/10 text-card transition hover:bg-card/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-card"
          >
            <X className="size-6" />
          </button>
          <motion.div
            className="relative h-full w-full p-4 sm:p-10"
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.94 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={viewer.src}
              alt={viewer.alt}
              fill
              sizes="100vw"
              className="object-contain"
              unoptimized
              priority
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function MemberDetails({ members }: { members: MemberType[] }) {
  const member = members[0];

  const [viewer, setViewer] = useState<Viewer>(null);

  const hasCover = Boolean(member.coverPhototUrl);
  const hasProfile = Boolean(member.profilePhotoUrl);

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="mx-auto max-w-5xl bg-card shadow-sm sm:rounded-b-2xl">
        {/* ---------------- Cover photo ---------------- */}
        <div className="relative h-48 overflow-hidden bg-linear-to-br from-muted via-muted/30 to-muted/10 sm:h-72 md:h-80 sm:rounded-b-xl">
          {hasCover && (
            <button
              type="button"
              aria-label={t.openCover}
              onClick={() =>
                setViewer({
                  src: member.coverPhototUrl,
                  alt: `Cover photo ${member.name}`,
                })
              }
              className="absolute inset-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
            >
              <Image
                src={member.coverPhototUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
                unoptimized
                priority
              />
            </button>
          )}
        </div>

        {/* ---------------- Identity row ---------------- */}
        <div className="px-4 mt-12 pb-6 sm:px-8">
          <div className="-mt-14 flex flex-col items-center gap-4 sm:-mt-20 sm:flex-row sm:items-end">
            {/* Profile photo */}
            <div className="relative size-32 shrink-0 sm:size-40">
              <button
                type="button"
                aria-label={t.openProfile}
                disabled={!hasProfile}
                onClick={() =>
                  setViewer({
                    src: member.profilePhotoUrl,
                    alt: `Photo de profil de ${member.name}`,
                  })
                }
                className="relative block size-full cursor-zoom-in overflow-hidden rounded-full bg-neutral-800 ring-4 ring-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-default"
              >
                {hasProfile ? (
                  <Image
                    src={member.profilePhotoUrl}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="flex size-full items-center justify-center text-4xl font-semibold text-foreground">
                    {initials(member.name)}
                  </span>
                )}
              </button>
            </div>

            {/* Name block */}
            <div className="min-w-0 text-center sm:pb-3 sm:text-left">
              <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl ">
                {member.name}
              </h1>
              {member.nickname && (
                <p className="text-base text-muted-foreground">
                  «&nbsp;{member.nickname}&nbsp;»
                </p>
              )}
              <p className="mt-1 text-sm font-medium text-primary">
                {member.postName}
              </p>
              <p className="text-sm text-text-muted-foreground">
                {member.batchName}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* ---------------- Body ---------------- */}
      <div className="mx-auto mt-4 grid max-w-5xl gap-4 px-4 sm:px-0 md:grid-cols-5">
        {/* Left column */}
        <div className="space-y-4 md:col-span-2">
          {/* <section className="rounded-xl bg-card p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-bold text-foreground">
              {t.about}
            </h2>
            <p className="cardspace-pre-line text-sm leading-relaxed text-muted-foreground">
              {member.bio || t.noBio}
            </p>
          </section> */}

          <section className="rounded-xl bg-card p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-foreground">
              {t.details}
            </h2>
            <ul className="space-y-4">
              <InfoRow
                icon={Briefcase}
                label={t.profession}
                value={member.profession}
              />
              <InfoRow
                icon={GraduationCap}
                label={t.batch}
                value={member.batchName}
              />
              <InfoRow icon={Award} label={t.post} value={member.postName} />
              <InfoRow
                icon={User}
                label={t.gender}
                value={capitalize(member.gender)}
              />
            </ul>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-4 md:col-span-3">
          <section className="rounded-xl bg-card p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-foreground">
              {t.contact}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              <InfoRow icon={Mail} label={t.email} value={member.email} />
              <InfoRow icon={Phone} label={t.phone} value={member.phone} />
              <InfoRow icon={MapPin} label={t.address} value={member.address} />
            </ul>
          </section>

          <section className="rounded-xl bg-card p-5 shadow-sm">
            <ul className="grid gap-4 sm:grid-cols-2">
              <InfoRow
                icon={Calendar}
                label={t.memberSince}
                value={formatDate(member.createdAt)}
              />
              <InfoRow
                icon={Calendar}
                label={t.lastUpdate}
                value={formatDate(member.updatedAt)}
              />
            </ul>
          </section>

          {/* ---------------- Account actions (no functionality yet) ---------------- */}
          <section className="rounded-xl bg-card p-5 shadow-sm">
            <h2 className="text-lg font-bold text-foreground">
              {t.accountTitle}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.accountText}
            </p>
          </section>
        </div>
      </div>
      <FullscreenViewer viewer={viewer} onClose={() => setViewer(null)} />
    </div>
  );
}
