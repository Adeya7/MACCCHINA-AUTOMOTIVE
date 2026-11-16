import { findManufacturer } from "@/data/manufacturer-catalogue";
import type { VehicleManufacturer } from "@/data/manufacturer-catalogue";

type ManufacturerModelSelectorProps = {
  idPrefix: string;
  fieldClassName?: string;
  make: string;
  model: string;
  manufacturers: VehicleManufacturer[];
  onMakeChange: (make: string) => void;
  onModelChange: (model: string) => void;
};

export default function ManufacturerModelSelector({
  idPrefix,
  fieldClassName = "manufacturer-selector-field",
  make,
  model,
  manufacturers,
  onMakeChange,
  onModelChange,
}: ManufacturerModelSelectorProps) {
  const manufacturerListId = `${idPrefix}-manufacturers`;
  const modelListId = `${idPrefix}-models`;
  const selectedManufacturer = findManufacturer(make, manufacturers);

  return <>
    <div className={fieldClassName}>
      <label htmlFor={`${idPrefix}-make`}>Manufacturer <span>*</span></label>
      <input
        id={`${idPrefix}-make`}
        list={manufacturerListId}
        autoComplete="organization"
        value={make}
        onChange={(event) => {
          const value = event.target.value;
          const canonical = findManufacturer(value, manufacturers)?.name ?? value;
          if (canonical !== make) onModelChange("");
          onMakeChange(canonical);
        }}
        placeholder="Search or enter a manufacturer"
        required
      />
      <datalist id={manufacturerListId}>
        {manufacturers.map((manufacturer) => <option key={manufacturer.name} value={manufacturer.name}>{manufacturer.country}</option>)}
      </datalist>
    </div>
    <div className={fieldClassName}>
      <label htmlFor={`${idPrefix}-model`}>Model <span>*</span></label>
      <input
        id={`${idPrefix}-model`}
        list={modelListId}
        value={model}
        onChange={(event) => onModelChange(event.target.value)}
        placeholder={selectedManufacturer ? `Search or enter a ${selectedManufacturer.name} model` : "Search or enter a model"}
        required
      />
      <datalist id={modelListId}>
        {(selectedManufacturer?.models ?? []).map((item) => <option key={item} value={item} />)}
      </datalist>
      {make && !selectedManufacturer && <small>Custom manufacturer entry. You can add it to this demo catalogue below.</small>}
    </div>
  </>;
}
