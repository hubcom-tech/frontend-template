"use client";

import { Icons } from "./icons";

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full relative gap-6">
      <Icons.Loader className="size-16 animate-spin text-text-secondary" />
    </div>
  );
}
