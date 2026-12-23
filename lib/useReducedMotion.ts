import { useEffect, useState } from "react";
import { A11Y_EVENT } from "./a11y";

/** True when the visitor wants no motion: OS "reduce motion" or our "Stop animations". */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches || document.documentElement.classList.contains("a11y-still"));
    update();
    mq.addEventListener("change", update);
    window.addEventListener(A11Y_EVENT, update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener(A11Y_EVENT, update);
    };
  }, []);
  return reduced;
}
