import { useState } from "react";
import { createLine } from "@/components/workflow/productionModel";

export default function useFactoryLines() {
  const [lines, setLines] = useState(() => ({ dtg: createLine("dtg"), dtf: createLine("dtf") }));

  function editStage(tech, index, field, value) {
    setLines((previous) => {
      const line = previous[tech];
      const stages = line.stages.map((stage, i) => i === index ? { ...stage, [field]: value } : stage);
      return { ...previous, [tech]: { ...line, stages } };
    });
  }

  return { lines, editStage };
}