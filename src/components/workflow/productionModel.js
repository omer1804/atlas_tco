export const MAX_LINES = 6;
export const MAX_STATIONS = 6;
export const MAX_OPERATORS = 12;

export const TECHNOLOGIES = {
  dtg: {
    name: "DTG", description: "Direct-to-garment",
    stages: [["printer", "Printer", 103, true], ["dryer", "Dryer", 120, false]],
  },
  dtf: {
    name: "DTF", description: "Direct-to-film",
    stages: [
      ["printer", "Printer", 80, true], ["shaker", "Shaker", 120, false],
      ["cutting", "Cutting", 100, true], ["sorting", "Sorting", 120, true],
      ["pressing", "Pressing", 60, true],
    ],
  },
};

export function createLine(tech, number) {
  return {
    id: `${tech}-${number}`, number,
    stages: TECHNOLOGIES[tech].stages.map(([kind, label, rate, staffed]) =>
      ({ kind, label, rate, staffed, stations: 1, operators: staffed ? 1 : 0 })),
  };
}

export function activeStations(stage) {
  return stage.staffed ? Math.min(stage.stations, stage.operators) : stage.stations;
}

export function stageCapacity(stage) {
  return activeStations(stage) * stage.rate;
}

const EPSILON = 1e-7;

// Each station in a section takes the same amount of time. The next shirt starts
// when it arrives from upstream and the earliest of the parallel stations is free.
export function scheduleLine(line, duration) {
  let arrivals = null;
  return line.stages.map((stage) => {
    const parallel = activeStations(stage);
    const departures = [];
    if (parallel > 0) {
      const cycle = 3600 / stage.rate;
      const availableJobs = arrivals?.length ?? Infinity;
      for (let i = 0; i < availableJobs; i++) {
        const stationFreeAt = i < parallel ? 0 : departures[i - parallel];
        const finishedAt = Math.max(arrivals?.[i] ?? 0, stationFreeAt) + cycle;
        if (finishedAt > duration + EPSILON) break;
        departures.push(finishedAt);
      }
    }
    arrivals = departures;
    return departures;
  });
}

function countByTime(timestamps, time) {
  let low = 0;
  let high = timestamps.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (timestamps[mid] <= time + EPSILON) low = mid + 1;
    else high = mid;
  }
  return low;
}

export function summarizeLine(line, schedule, elapsed) {
  const counts = schedule?.map((times) => countByTime(times, elapsed)) ?? [];
  const operators = line.stages.reduce((sum, stage) => sum + stage.operators, 0);
  return {
    counts,
    shirts: counts.at(-1) ?? 0,
    operators,
    capacity: Math.min(...line.stages.map(stageCapacity)),
  };
}

export const formatShirts = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format;
export const formatLabor = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format;

export function formatShiftTime(seconds) {
  const whole = Math.floor(seconds);
  return [Math.floor(whole / 3600), Math.floor((whole % 3600) / 60), whole % 60]
    .map((part) => String(part).padStart(2, "0")).join(":");
}