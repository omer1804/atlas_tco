export const FLOOR_BASE_WIDTH = 608;
export const FLOOR_HEIGHT = 150;
export const BELT_Y = 107; // Top rail meets the machine base, so the conveyor touches every station.
export const MACHINE_Y = 86;
const FLOOR_MARGIN = 32;
const REAR = 26;
const FRONT = 80;
const TURN = 62;
const AISLE = 28;

function planBay({ stations, operators }, stageIndex) {
  const gap = operators ? 90 + AISLE : 68;
  const span = (stations - 1) * gap;
  const halfSpan = span / 2 + 27;
  if (!operators) return { gap, halfSpan, minimum: span + 70 };

  // Leave two walking lanes between machines, with a clear return path at the front.
  const width = Math.max(span + 90, 76 + operators * 14);
  const edge = width / 2;
  let path = `M${-edge} ${FRONT}H${edge}V${REAR}`;
  for (let i = 1; i < stations; i++) {
    const middle = (stations / 2 - i) * gap;
    path += `H${middle + AISLE / 2}V${TURN}h-${AISLE}V${REAR}`;
  }
  path += `H${-edge}Z`;
  const distance = 2 * (width + FRONT - REAR + (stations - 1) * (TURN - REAR));
  return { gap, halfSpan, minimum: width + AISLE, patrol: { path, distance, start: edge + stageIndex * 32 } };
}

export function layoutFactoryFloor(stages) {
  const footprints = stages.map(planBay);
  const minimumWidth = footprints.reduce((sum, bay) => sum + bay.minimum, 2 * FLOOR_MARGIN);
  const width = Math.max(FLOOR_BASE_WIDTH, minimumWidth);
  const sparePerBay = (width - minimumWidth) / stages.length;
  let left = FLOOR_MARGIN;
  const bays = footprints.map(({ minimum, gap, halfSpan, patrol }) => {
    const bayWidth = minimum + sparePerBay;
    const bay = { left, width: bayWidth, center: left + bayWidth / 2, gap, halfSpan, patrol };
    left += bayWidth;
    return bay;
  });
  return { width, bays };
}