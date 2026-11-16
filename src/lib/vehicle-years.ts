export const MIN_VEHICLE_YEAR = 1980;

/** Returns all supported model years, newest first, through the next calendar year. */
export function getVehicleYears(currentYear: number): number[] {
  return Array.from(
    { length: Math.max(0, currentYear + 2 - MIN_VEHICLE_YEAR) },
    (_, index) => currentYear + 1 - index,
  );
}
