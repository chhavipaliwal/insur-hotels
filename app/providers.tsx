'use client';

import { HeroUIProvider, ToastProvider } from '@heroui/react';
import React, { useEffect } from 'react';
import { SessionProvider } from 'next-auth/react';
import { useRouter } from 'nextjs-toploader/app';

declare module '@react-types/shared' {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>['push']>[1]
    >;
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <ToastProvider
        toastProps={{
          shouldShowTimeoutProgress: true
        }}
      />
      <SessionProvider>{children}</SessionProvider>
    </HeroUIProvider>
  );
}
