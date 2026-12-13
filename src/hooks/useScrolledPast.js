import { useEffect, useState } from "react";

export default function useScrolledPast(offset) {
  const [past, setPast] = useState(
    () => typeof window !== "undefined" && window.scrollY > offset,
  );

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return past;
}
