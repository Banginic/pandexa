"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { projectDetails } from "@/constants/project-details";
import { getProfile } from "@/features/profiles/actions/getProfile";
import DeveloperLink from "./DeveloperLink";
import Logo from "@/components/share/Logo";
import SocialLinks from "./SocialLinks";

const MainFooter = () => {
  const { data } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
  const PROJECT_DATA = data?.data[0] || projectDetails;

  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL!;

  return (
    <footer className="border-t border-accent/40 bg-footer rounded-t-3xl page-text">
      <div className="max-w-7xl flex flex-col mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Brand band — full width, own row */}
        <div className="flex flex-col gap-4 justify-center items-center pb-12 ">
          <Logo logoSize={150} textSize="text-xl lg:text-2xl mb-2" />

          {/* <SocialLinks profile={data?.data[0]} /> */}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-accent/40 pt-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="text-footer-foreground text-xs text-center md:text-left">
            <Link
              href={adminUrl}
              className=" transition-colors"
            >
              {" "}
              © {new Date().getFullYear()}{" "}
            </Link>{" "}
            {PROJECT_DATA.projectName}. All Rights Reserved
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
            <Link
              href="/faq"
              className="text-footer-foreground hover:text-golden transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/footer/privacy"
              className="text-footer-foreground hover:text-golden transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/footer/terms"
              className="text-footer-foreground hover:text-golden transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/footer/cookies"
              className="text-footer-foreground hover:text-golden transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
        <DeveloperLink />
      </div>
    </footer>
  );
};

export default MainFooter;
