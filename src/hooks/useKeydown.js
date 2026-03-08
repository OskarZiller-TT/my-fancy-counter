import { useEffect } from "react";

export default function useKeydown(key, callback) {
  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.code === key) {
        callback();
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [key, callback]);
}
