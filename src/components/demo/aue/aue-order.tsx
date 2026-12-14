"use client";

import { createContext, useContext, useState } from "react";
import { serviceById, type AueServiceId } from "@/components/demo/aue/aue-content";

type OrderValue = {
  id: AueServiceId;
  service: ReturnType<typeof serviceById>;
  setId: (id: AueServiceId) => void;
};

const AueOrderContext = createContext<OrderValue | null>(null);

export function AueOrderProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<AueServiceId>("erst");

  return (
    <AueOrderContext.Provider value={{ id, service: serviceById(id), setId }}>
      {children}
    </AueOrderContext.Provider>
  );
}

export function useAueOrder() {
  const value = useContext(AueOrderContext);
  if (!value) throw new Error("useAueOrder außerhalb der Praxis");
  return value;
}
