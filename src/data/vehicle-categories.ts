export const VEHICLE_CATEGORIES = [
  "Passenger cars",
  "SUVs and crossovers",
  "Pickup trucks",
  "Light commercial vehicles",
  "Medium-duty trucks",
  "Heavy-duty trucks and lorries",
  "Tractor units and prime movers",
  "Vans and minibuses",
  "Buses and coaches",
  "Construction equipment",
  "Agricultural machinery",
  "Special-purpose vehicles",
] as const;

export type VehicleCategory = (typeof VEHICLE_CATEGORIES)[number];
export type VehicleCategoryGroup = "passenger" | "commercial" | "equipment";
export type VehicleSpecificationKey =
  | "engineCapacityCc" | "enginePowerKw" | "drivetrain" | "seatingCapacity" | "bodyStyle"
  | "grossVehicleWeightKg" | "payloadCapacityKg" | "axleConfiguration" | "driveConfiguration" | "bodyConfiguration"
  | "operatingHours" | "equipmentType" | "operatingCapacity" | "condition" | "supportingDisclosures";
export type VehicleSpecificationValue = string | number;
export type VehicleSpecifications = Partial<Record<VehicleSpecificationKey, VehicleSpecificationValue>>;

export type VehicleSpecificationField = {
  key: VehicleSpecificationKey;
  label: string;
  unit?: string;
  inputType: "text" | "number" | "textarea";
  required?: boolean;
  hint?: string;
};

const passengerFields: VehicleSpecificationField[] = [
  { key: "engineCapacityCc", label: "Engine capacity", unit: "cc", inputType: "number" },
  { key: "enginePowerKw", label: "Engine power", unit: "kW", inputType: "number" },
  { key: "drivetrain", label: "Drivetrain", inputType: "text", hint: "For example, FWD, RWD or AWD." },
  { key: "bodyStyle", label: "Body style", inputType: "text" },
  { key: "seatingCapacity", label: "Seating capacity", unit: "seats", inputType: "number" },
];

const commercialFields: VehicleSpecificationField[] = [
  { key: "grossVehicleWeightKg", label: "Gross vehicle weight", unit: "kg", inputType: "number" },
  { key: "payloadCapacityKg", label: "Payload capacity", unit: "kg", inputType: "number" },
  { key: "engineCapacityCc", label: "Engine capacity", unit: "cc", inputType: "number" },
  { key: "enginePowerKw", label: "Engine power", unit: "kW", inputType: "number" },
  { key: "axleConfiguration", label: "Axle configuration", inputType: "text", hint: "For example, 4×2 or 6×4." },
  { key: "driveConfiguration", label: "Drive configuration", inputType: "text" },
  { key: "bodyConfiguration", label: "Body configuration", inputType: "text", hint: "For example, dropside, box or tipper." },
];

const equipmentFields: VehicleSpecificationField[] = [
  { key: "equipmentType", label: "Equipment type", inputType: "text" },
  { key: "operatingHours", label: "Operating hours", unit: "hours", inputType: "number" },
  { key: "engineCapacityCc", label: "Engine capacity", unit: "cc", inputType: "number" },
  { key: "enginePowerKw", label: "Engine power", unit: "kW", inputType: "number" },
  { key: "operatingCapacity", label: "Operating capacity", inputType: "text", hint: "State the measurement unit, such as tonnes or cubic metres." },
  { key: "condition", label: "Condition description", inputType: "textarea", hint: "Document observed condition; this is not an independent inspection." },
  { key: "supportingDisclosures", label: "Supporting disclosures", inputType: "textarea", hint: "Add source documents or limitations. Do not imply independent verification." },
];

const commercialCategories = new Set<VehicleCategory>([
  "Pickup trucks", "Light commercial vehicles", "Medium-duty trucks", "Heavy-duty trucks and lorries",
  "Tractor units and prime movers", "Vans and minibuses", "Buses and coaches", "Special-purpose vehicles",
]);
const equipmentCategories = new Set<VehicleCategory>(["Construction equipment", "Agricultural machinery"]);

export function getVehicleCategoryGroup(category: VehicleCategory): VehicleCategoryGroup {
  if (commercialCategories.has(category)) return "commercial";
  if (equipmentCategories.has(category)) return "equipment";
  return "passenger";
}

export function getVehicleSpecificationFields(category: VehicleCategory) {
  const group = getVehicleCategoryGroup(category);
  return group === "commercial" ? commercialFields : group === "equipment" ? equipmentFields : passengerFields;
}

export function inferVehicleCategory(bodyType: string): VehicleCategory {
  const normalized = bodyType.toLocaleLowerCase();
  if (normalized.includes("pickup")) return "Pickup trucks";
  if (normalized.includes("commercial truck") || normalized.includes("truck")) return "Medium-duty trucks";
  if (normalized.includes("commercial van")) return "Light commercial vehicles";
  if (normalized.includes("van") || normalized.includes("minivan")) return "Vans and minibuses";
  if (normalized.includes("suv") || normalized.includes("crossover")) return "SUVs and crossovers";
  return "Passenger cars";
}

export function isValid360FrameCount(count: number) {
  return count === 24 || count === 36 || count === 48;
}
