"use client";

import { useState, useEffect, useRef } from "react";

export function useCounter(max: number = 100, interval: number = 60) {
  const [count, setCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount((c) => (c >= max ? 0 : c + 1));
    }, interval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [max, interval]);

  return count;
}

