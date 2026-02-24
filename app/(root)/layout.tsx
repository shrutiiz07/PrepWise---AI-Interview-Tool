import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { redirect } from "next/navigation";

import { isAuthenticated } from "@/lib/actions/auth.action";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Layout = async ({ children }: { children: ReactNode }) => {
  const isUserAuthenticated = await isAuthenticated();
  if (!isUserAuthenticated) redirect("/sign-in");

  const user = await getCurrentUser();

  return (
    <div className="root-layout">
      <nav className="nav-header">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <Image src="/logo.svg" alt="MockMate Logo" width={42} height={36} className="transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-primary-200 to-primary-300 rounded-full animate-pulse-slow"></div>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-100 to-primary-200 bg-clip-text text-transparent">PrepWise</h2>
        </Link>

        <div className="user-profile">
          <div className="flex items-center gap-3">
            <Image 
              src="/user-avatar.png" 
              alt="Profile" 
              width={32} 
              height={32} 
              className="rounded-full object-cover"
            />
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-primary-100">{user?.name}</p>
              <p className="text-xs text-light-400">Ready to interview</p>
            </div>
          </div>
          <div className="w-2 h-2 bg-gradient-to-r from-success-100 to-success-200 rounded-full animate-pulse"></div>
        </div>
      </nav>

      {children}
    </div>
  );
};

export default Layout;
