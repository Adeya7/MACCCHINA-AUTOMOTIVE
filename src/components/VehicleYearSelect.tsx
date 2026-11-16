"use client";

import { getVehicleYears } from "@/lib/vehicle-years";

type VehicleYearSelectProps = {
  id: string;
  value: string;
  includeAllYears?: boolean;
  onChange: (year: string) => void;
};

export default function VehicleYearSelect({ id, value, includeAllYears = true, onChange }: VehicleYearSelectProps) {
  const years = getVehicleYears(new Date().getFullYear());

  return <select id={id} value={value} required={!includeAllYears} onChange={(event) => onChange(event.target.value)}>
    {includeAllYears && <option value="All Years">All Years</option>}
    {years.map((year) => <option key={year} value={year}>{year}</option>)}
  </select>;
}
