"use client";

import { createContext, useContext, useState } from "react";
import { bouquetById, type LindeBouquetId } from "@/components/demo/linde/linde-content";

type OrderValue = {
  id: LindeBouquetId;
  bouquet: ReturnType<typeof bouquetById>;
  setId: (id: LindeBouquetId) => void;
};

const LindeOrderContext = createContext<OrderValue | null>(null);

export function LindeOrderProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<LindeBouquetId>("ranunkel");

  return (
    <LindeOrderContext.Provider value={{ id, bouquet: bouquetById(id), setId }}>
      {children}
    </LindeOrderContext.Provider>
  );
}

export function useLindeOrder() {
  const value = useContext(LindeOrderContext);
  if (!value) throw new Error("useLindeOrder außerhalb des Ladens");
  return value;
}
