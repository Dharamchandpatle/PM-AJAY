import { SabhaContext } from "@/contexts/SabhaContext";
import { useContext } from "react";

export const useSabhaAuth = () => {
  const context = useContext(SabhaContext);
  if (!context) {
    throw new Error("useSabhaAuth must be used within a SabhaProvider");
  }
  return context;
};