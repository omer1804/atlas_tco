export const FLOOR_BASE_WIDTH = 608;
export const FLOOR_HEIGHT = 150;
export const BELT_Y = 107; // Top rail meets the machine base, so the conveyor touches every station.
export const MACHINE_Y = 86;

const FLOOR_MARGIN = 26;
const REAR = 26;
const FRONT = 78;
const MACHINE_HALF = 27;
const DRYER_GAP = 58; // The dryer sits right beside the printer.
const PRINTER_GAP = 62; // A second printer goes on the far side of the dryer.
const STATION_GAP = 74;

function patrol(width) {
  const edge = width / 2 - 6;
  return {
    path: `M${-edge} ${FRONT}H${edge}V${REAR}H${-edge}Z`,
    distance: 2 * (2 * edge + FRONT - REAR),
    start: edge,
  };
}

// A dryer mounted on the printer line shares the printer's bay: the crew walks
// between the two machines and no conveyor runs between them.
function groupStages(stages) {
  const groups = [];
  stages.forEach((stage, index) => {
    const last = groups.at(-1);
    if (last?.kinds.length === 1 && last.kinds[0] === "printer" && stage.kind === "dryer") {
      last.indexes.push(index);
      last.kinds.push(stage.kind);
    } else {
      groups.push({ indexes: [index], kinds: [stage.kind] });
    }
  });
  return groups;
}

function planGroup({ indexes, kinds }, stages) {
  const slots = {};
  let reach;
  if (kinds.length === 2) {
    const [printer, dryer] = indexes.map((index) => stages[index]);
    slots[indexes[1]] = Array.from({ length: dryer.stations },
      (_, i) => (i - (dryer.stations - 1) / 2) * DRYER_GAP);
    const beside = (dryer.stations - 1) * DRYER_GAP / 2 + DRYER_GAP;
    slots[indexes[0]] = Array.from({ length: printer.stations }, (_, i) =>
      (i % 2 === 0 ? -1 : 1) * (beside + Math.floor(i / 2) * PRINTER_GAP));
    reach = Math.max(...indexes.flatMap((index) => slots[index].map(Math.abs)), MACHINE_HALF);
  } else {
    const stage = stages[indexes[0]];
    slots[indexes[0]] = Array.from({ length: stage.stations },
      (_, i) => (i - (stage.stations - 1) / 2) * STATION_GAP);
    reach = Math.max(...slots[indexes[0]].map(Math.abs), 0) + MACHINE_HALF;
  }
  const crewed = indexes.some((index) => stages[index].operators > 0);
  return { slots, crewed, reach, width: 2 * reach + (crewed ? 56 : 28) };
}

export function layoutFactoryFloor(stages) {
  const groups = groupStages(stages);
  const plans = groups.map((group) => planGroup(group, stages));
  const minimumWidth = plans.reduce((sum, plan) => sum + plan.width, 2 * FLOOR_MARGIN);
  const width = Math.max(FLOOR_BASE_WIDTH, minimumWidth);
  const sparePerGroup = (width - minimumWidth) / groups.length;
  let left = FLOOR_MARGIN;
  const bays = [];
  groups.forEach((group, index) => {
    const plan = plans[index];
    const bayWidth = plan.width + sparePerGroup;
    const bay = {
      left,
      width: bayWidth,
      center: left + bayWidth / 2,
      halfSpan: plan.reach,
      slots: plan.slots,
      patrol: plan.crewed ? patrol(2 * plan.reach + 40) : null,
    };
    group.indexes.forEach((stageIndex) => { bays[stageIndex] = bay; });
    left += bayWidth;
  });
  return { width, bays };
}