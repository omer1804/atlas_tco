import { useEffect, useState } from "react";
import { buildSchedules } from "@/components/workflow/productionModel";

const READY = { phase: "ready", elapsed: 0, schedules: null };

export default function useProductionRun(lines, shiftHours, shifts) {
  const shiftDuration = shiftHours * 3600;
  const duration = shiftDuration * shifts;
  const [speed, setSpeed] = useState(300);
  const [run, setRun] = useState(READY);

  useEffect(() => {
    if (run.phase !== "running") return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const advance = (now - previous) * speed / 1000;
      previous = now;
      setRun((current) => {
        if (current.phase !== "running") return current;
        const elapsed = Math.min(current.elapsed + advance, duration);
        return { ...current, elapsed, phase: elapsed === duration ? "complete" : "running" };
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [run.phase, speed, duration]);

  function toggleRun() {
    if (run.phase === "ready") {
      setRun({ phase: "running", elapsed: 0, schedules: buildSchedules(lines, duration) });
    } else if (run.phase !== "complete") {
      setRun((current) => ({ ...current, phase: current.phase === "running" ? "paused" : "running" }));
    }
  }

  function resetRun() { setRun(READY); }

  return { run, duration, shiftDuration, speed, setSpeed, toggleRun, resetRun };
}