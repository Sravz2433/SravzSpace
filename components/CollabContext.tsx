"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CollaborationDrawer } from "./CollaborationDrawer";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useCollab = () => useContext(Ctx);

export function CollabProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <CollaborationDrawer open={isOpen} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}
