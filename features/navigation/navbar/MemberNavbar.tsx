import React from "react";

import { AlignLeft, ArrowLeft,  } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/providers/ThemeToggle";
import {Logo} from "@/components/index";

function MemberNavbar({
  setSidebar,
  showSidebar,
}: {
  showSidebar: boolean;
  setSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  function toggleSidebar() {
    setSidebar(!showSidebar);
  }
  return (
    <header>
      <nav className="h-[10dvh] lg:h-[12dvh] flex bg-card text-muted-foreground  justify-between overflow-hidden items-center px-4 lg:px-12 fixed top-0 right-0 left-0">
        <Button onClick={toggleSidebar}  variant={'ghost'} >
          {showSidebar ? <ArrowLeft size={25} /> : <AlignLeft size={35}  />}
        </Button>
        <div className="flex items-center gap-4">
          <ThemeToggle />
         <div className="flex items-center gap-4">
          <Logo logoSize={70} textSize=""/>
          
        </div>
       
        </div>
      </nav>
    </header>
  );
}

export default MemberNavbar;
