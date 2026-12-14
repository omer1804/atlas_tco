export const FLOOR_BASE_WIDTH = 608;
export const BELT_Y = 146;
export const MACHINE_Y = 90;
const FLOOR_MARGIN = 32;
const REAR = 37;
const FRONT = 116; // Feet and shadows end at 129, above the belt's top rail at 133.
const TURN = 84;
const AISLE = 28;

function planBay({ stations, operators }, stageIndex) {
  const gap = operators ? 90 + AISLE : 68;
  const span = (stations - 1) * gap;
  if (!operators) return { gap, minimum: span + 70 };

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
  return { gap, minimum: width + AISLE, patrol: { path, distance, start: edge + stageIndex * 32 } };
}

export function layoutFactoryFloor(stages) {
  const footprints = stages.map(planBay);
  const minimumWidth = footprints.reduce((sum, bay) => sum + bay.minimum, 2 * FLOOR_MARGIN);
  const width = Math.max(FLOOR_BASE_WIDTH, minimumWidth);
  const sparePerBay = (width - minimumWidth) / stages.length;
  let left = FLOOR_MARGIN;
  const bays = footprints.map(({ minimum, gap, patrol }) => {
    const bayWidth = minimum + sparePerBay;
    const bay = { left, width: bayWidth, center: left + bayWidth / 2, gap, patrol };
    left += bayWidth;
    return bay;
  });
  return { width, bays };
}