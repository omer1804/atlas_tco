export const FLOOR_BASE_WIDTH = 608;
export const MACHINE_GAP = 68;
const FLOOR_MARGIN = 44;

export function layoutFactoryFloor(stages) {
  const footprints = stages.map(({ stations, operators }) => {
    const machineSpan = (stations - 1) * MACHINE_GAP;
    const patrolWidth = Math.max(machineSpan + 82, 68 + operators * 14);
    return { patrolWidth, minimum: operators ? patrolWidth + 30 : machineSpan + 70 };
  });
  const minimumWidth = footprints.reduce((sum, bay) => sum + bay.minimum, 2 * FLOOR_MARGIN);
  const width = Math.max(FLOOR_BASE_WIDTH, minimumWidth);
  const sparePerBay = (width - minimumWidth) / stages.length;
  let left = FLOOR_MARGIN;
  const bays = footprints.map(({ minimum, patrolWidth }) => {
    const bayWidth = minimum + sparePerBay;
    const bay = { left, width: bayWidth, center: left + bayWidth / 2, patrolWidth };
    left += bayWidth;
    return bay;
  });
  return { width, bays };
}