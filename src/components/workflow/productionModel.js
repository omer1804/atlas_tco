export const MAX_STATIONS = 6;
export const MAX_OPERATORS = 12;

// [kind, label, shirts/hr per station, default operators, sprite]
export const TECHNOLOGIES = {
  dtg: {
    name: "DTG", description: "Direct-to-garment",
    models: [
      { id: "atlas", name: "Atlas MATRIX", stages: [
        ["printer", "Printer", 103, 1, "printer-atlas"], ["dryer", "Dryer", 120, 0, "dryer"],
      ] },
      { id: "apollo", name: "Kornit Apollo", stages: [
        ["printer", "Printer", 103, 1, "printer-apollo"],
      ] },
    ],
  },
  dtf: {
    name: "DTF", description: "Direct-to-film",
    models: [
      { id: "r2r", name: "R2R film", stages: [
        ["printer", "Printer", 80, 1, "printer-r2r"], ["shaker", "Shaker", 120, 0, "shaker"],
        ["cutting", "Cutting", 100, 1, "cutting"], ["sorting", "Sorting", 120, 1, "sorting"],
        ["pressing", "Pressing", 60, 1, "pressing"],
      ] },
    ],
  },
};

export function createLine(tech, modelId) {
  const models = TECHNOLOGIES[tech].models;
  const model = models.find((candidate) => candidate.id === modelId) ?? models[0];
  return {
    id: `${tech}-1`,
    tech,
    model: model.id,
    stages: model.stages.map(([kind, label, rate, operators, sprite]) =>
      ({ kind, label, rate, sprite: sprite ?? kind, stations: 1, operators })),
  };
}

export function stageCapacity(stage) {
  return stage.stations * stage.rate;
}

const EPSILON = 1e-7;

// Each station in a section takes the same amount of time. The next shirt starts
// when it arrives from upstream and the earliest of the parallel stations is free.
export function scheduleLine(line, duration) {
  let arrivals = null;
  return line.stages.map((stage) => {
    const parallel = stage.stations;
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

export function buildSchedules(lines, duration) {
  return Object.fromEntries(Object.entries(lines).map(([tech, line]) => [tech, scheduleLine(line, duration)]));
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

export function laborCost(operators, wage, seconds) {
  return operators * wage * (seconds / 3600);
}

export function shiftResults(lines, schedules, shiftDuration, shifts, wage) {
  function period(start, end) {
    return Object.fromEntries(Object.entries(lines).map(([tech, line]) => {
      const schedule = schedules[tech];
      const { shirts, operators } = summarizeLine(line, schedule, end);
      const alreadyFinished = start > 0 ? countByTime(schedule.at(-1), start) : 0;
      return [tech, { shirts: shirts - alreadyFinished, labor: laborCost(operators, wage, end - start) }];
    }));
  }

  const rows = shifts === 1 ? [] : Array.from({ length: shifts }, (_, index) => ({
    label: `Shift ${index + 1}`,
    values: period(index * shiftDuration, (index + 1) * shiftDuration),
  }));
  return [...rows, { label: "Total", values: period(0, shifts * shiftDuration), total: true }];
}

export const formatShirts = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format;
export const formatLabor = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format;

export function formatShiftTime(seconds) {
  const whole = Math.floor(seconds);
  return [Math.floor(whole / 3600), Math.floor((whole % 3600) / 60), whole % 60]
    .map((part) => String(part).padStart(2, "0")).join(":");
}