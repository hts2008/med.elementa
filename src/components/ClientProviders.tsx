'use client';

import { CursorProvider } from '@/lib/cursor-context';
import LenisProvider from '@/components/LenisProvider';
import CustomCursor from '@/components/cursor/CustomCursor';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <CursorProvider>
      <LenisProvider>
        <CustomCursor />
        {children}
      </LenisProvider>
    </CursorProvider>
  );
}
