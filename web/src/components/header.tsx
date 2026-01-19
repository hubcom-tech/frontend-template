"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur  supports-backdrop-filter:bg-background/60">
      <div className="container flex h-14 mx-auto items-center justify-between w-full ">
        <div className="">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className=" font-bold sm:inline-block">Template</span>
          </Link>
        </div>
        <div className="flex items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Add search or other nav items here if needed */}
            <Button variant="link" size="sm" asChild>
              <Link href="/blog">Blogs</Link>
            </Button>
            <Button variant="link" size="sm" asChild>
              <Link href="/products">Products</Link>
            </Button>
          </div>
          <nav className="flex items-center">
            <Button variant="default" size="sm" asChild>
              <Link href="/sign-in">Sign In</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
