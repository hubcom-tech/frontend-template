'use client';

import { ThemeProvider } from "@/components/theme-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import React from "react";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import Footer from "@/components/footer";
import Header from "@/components/header";

const queryClient = new QueryClient();

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <ThemeProvider
          disableTransitionOnChange
          attribute="class"
          enableSystem={false}
          themes={["dark"]}
          defaultTheme="dark"
          forcedTheme="dark"
        >
          <div className="flex flex-col flex-1 w-full overflow-y-auto relative min-h-screen px-4">
            <Header />

            {children}
            <Toaster />
            <Footer />
          </div>
        </ThemeProvider>
      </NuqsAdapter>
    </QueryClientProvider>
  );
}
