import { useRef, useState } from "react";
import { createLine, MAX_LINES } from "@/components/workflow/productionModel";

export default function useFactoryLines() {
  const [lines, setLines] = useState(() => ({ dtg: [createLine("dtg", 1)], dtf: [createLine("dtf", 1)] }));
  const nextNumber = useRef({ dtg: 2, dtf: 2 });

  function addLine(tech) {
    const number = nextNumber.current[tech]++;
    setLines((previous) => previous[tech].length < MAX_LINES
      ? { ...previous, [tech]: [...previous[tech], createLine(tech, number)] }
      : previous);
  }

  function removeLine(tech, id) {
    setLines((previous) => previous[tech].length > 1
      ? { ...previous, [tech]: previous[tech].filter((line) => line.id !== id) }
      : previous);
  }

  function editStage(tech, id, index, field, value) {
    setLines((previous) => ({ ...previous, [tech]: previous[tech].map((line) => line.id === id
      ? { ...line, stages: line.stages.map((stage, i) => i === index ? { ...stage, [field]: value } : stage) }
      : line) }));
  }

  return { lines, addLine, removeLine, editStage };
}