"use client";

import { ClientOnlyToaster } from "@/components/ClientOnlyToaster";
import { PageHeadingProvider } from "@/components/PageHeadingContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PropsWithChildren, useState } from "react";

export function Providers({ children }: PropsWithChildren) {
  const [client] = useState(
    new QueryClient({
      defaultOptions: {
        queries: {
          refetchOnWindowFocus: false,
        },
      },
    }),
  );

  return (
    <QueryClientProvider client={client}>
      <PageHeadingProvider>
        <ClientOnlyToaster />
        {children}
      </PageHeadingProvider>
    </QueryClientProvider>
  );
}
