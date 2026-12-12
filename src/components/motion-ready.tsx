import { createContext, useContext } from "react";

export const MotionReady = createContext(true);
export function useMotionReady() {
  return useContext(MotionReady);
}
