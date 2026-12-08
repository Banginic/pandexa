"use client";

import React from "react";
import { News } from "@/components/index";
import MainNavbar from "@/features/navigation/navbar/MainNavbar";
import MainFooter from "@/features/footer/components/MainFooter";

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`relative overflow-x-hidden  bg-background text-foreground `}
    >
      <header className="fixed top-0 left-0  right-0 z-100 ">
        <News />

        <div className=" rounded-b-2xl shadow  bg-linear-to-br from-white/20 backdrop-blur-2xl  ">
          <MainNavbar />
        </div>
      </header>
      <main className="mt-24 z-35">{children}</main>
      <footer>
        <MainFooter />
      </footer>
    </div>
  );
}

export default MainLayout;
