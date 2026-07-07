'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type CursorState = 'default' | 'magnifier' | 'card' | 'pill' | 'icon';

interface CursorContextType {
  cursorState: CursorState;
  cursorText: string;
  setCursorState: (state: CursorState) => void;
  setCursorText: (text: string) => void;
  setCursor: (state: CursorState, text?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorState: 'default',
  cursorText: '',
  setCursorState: () => {},
  setCursorText: () => {},
  setCursor: () => {},
  resetCursor: () => {},
});

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [cursorText, setCursorText] = useState('');

  const setCursor = useCallback((state: CursorState, text?: string) => {
    setCursorState(state);
    if (text !== undefined) setCursorText(text);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState('default');
    setCursorText('');
  }, []);

  return (
    <CursorContext.Provider value={{ cursorState, cursorText, setCursorState, setCursorText, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursorContext() {
  return useContext(CursorContext);
}
