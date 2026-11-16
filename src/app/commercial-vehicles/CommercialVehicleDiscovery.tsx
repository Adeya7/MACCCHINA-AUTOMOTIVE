"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { useDashboardData } from "@/app/dashboard/DashboardDataProvider";
import { toMarketplaceVehicle } from "@/lib/marketplace-vehicle";
import type { MarketplaceVehicle } from "@/lib/marketplace-vehicle";
import { manufacturerCatalogue } from "@/data/manufacturer-catalogue";
import { getVehicleCategoryGroup, VEHICLE_CATEGORIES } from "@/data/vehicle-categories";
import type { VehicleCategoryGroup } from "@/data/vehicle-categories";
import { formatCurrency } from "@/lib/currency";
import styles from "./commercial-vehicles.module.css";

type DiscoveryFilters = { category: string; make: string; model: string; price: string; year: string; fuel: string; transmission: string; grossWeight: string; payload: string; axle: string; engineCc: string; enginePower: string; driveConfiguration: string; bodyConfiguration: string; operatingHours: string; equipmentType: string; operatingCapacity: string; condition: string };
const defaultFilters: DiscoveryFilters = { category: "", make: "", model: "", price: "", year: "", fuel: "", transmission: "", grossWeight: "", payload: "", axle: "", engineCc: "", enginePower: "", driveConfiguration: "", bodyConfiguration: "", operatingHours: "", equipmentType: "", operatingCapacity: "", condition: "" };

function matchesBand(value: string | number | undefined, band: string, thresholds: [number, number]) {
  if (!band) return true;
  if (value === undefined || value === "") return false;
  const amount = Number(value);
  if (!Number.isFinite(amount)) return false;
  return band === "low" ? amount < thresholds[0] : band === "mid" ? amount >= thresholds[0] && amount <= thresholds[1] : amount > thresholds[1];
}

export default function CommercialVehicleDiscovery({ group = "commercial" }: { group?: VehicleCategoryGroup }) {
  const [filters, setFilters] = useState<DiscoveryFilters>(defaultFilters);
  const [quickType, setQuickType] = useState<"all" | "trucks" | "work-vehicles">("all");
  const { vehicles: inventoryVehicles } = useDashboardData();
  const isEquipment = group === "equipment";
  const categoryOptions = VEHICLE_CATEGORIES.filter((category) => getVehicleCategoryGroup(category) === group);
  const availableVehicles = useMemo(() => inventoryVehicles.map(toMarketplaceVehicle).filter((vehicle): vehicle is MarketplaceVehicle => vehicle !== null && getVehicleCategoryGroup(vehicle.category) === group), [group, inventoryVehicles]);
  const results = useMemo(() => availableVehicles.filter((vehicle) => {
    const specs = vehicle.specifications ?? {};
    const isTruck = ["Medium-duty trucks", "Heavy-duty trucks and lorries", "Tractor units and prime movers"].includes(vehicle.category);
    const matchesQuickType = quickType === "all" || (quickType === "trucks" ? isTruck : !isTruck);
    return matchesQuickType
      && (!filters.category || vehicle.category === filters.category)
      && (!filters.make || vehicle.make === filters.make)
      && (!filters.model || `${vehicle.make} ${vehicle.model}`.toLowerCase().includes(filters.model.toLowerCase()))
      && (!filters.price || vehicle.price.amount <= Number(filters.price))
      && (!filters.year || vehicle.year === Number(filters.year))
      && (!filters.fuel || vehicle.fuelType === filters.fuel)
      && (!filters.transmission || vehicle.transmission === filters.transmission)
      && matchesBand(specs.grossVehicleWeightKg, filters.grossWeight, [7500, 18000])
      && matchesBand(specs.payloadCapacityKg, filters.payload, [1500, 7500])
      && (!filters.axle || String(specs.axleConfiguration ?? "").toLowerCase().includes(filters.axle.toLowerCase()))
      && matchesBand(specs.operatingHours, filters.operatingHours, [1000, 5000])
      && (!filters.engineCc || (typeof specs.engineCapacityCc === "number" && specs.engineCapacityCc <= Number(filters.engineCc)))
      && matchesBand(specs.enginePowerKw, filters.enginePower, [150, 300])
      && (!filters.equipmentType || String(specs.equipmentType ?? "").toLowerCase().includes(filters.equipmentType.toLowerCase()))
      && (!filters.operatingCapacity || String(specs.operatingCapacity ?? "").toLowerCase().includes(filters.operatingCapacity.toLowerCase()))
      && (!filters.driveConfiguration || String(specs.driveConfiguration ?? "").toLowerCase().includes(filters.driveConfiguration.toLowerCase()))
      && (!filters.bodyConfiguration || String(specs.bodyConfiguration ?? "").toLowerCase().includes(filters.bodyConfiguration.toLowerCase()))
      && (!filters.condition || String(specs.condition ?? "").toLowerCase().includes(filters.condition.toLowerCase()));
  }), [availableVehicles, filters, quickType]);
  const options = {
    makes: [...new Set(availableVehicles.map((vehicle) => vehicle.make))].sort(),
    years: [...new Set(availableVehicles.map((vehicle) => vehicle.year))].sort((a, b) => b - a),
    fuels: [...new Set(availableVehicles.map((vehicle) => vehicle.fuelType))].sort(),
    transmissions: [...new Set(availableVehicles.map((vehicle) => vehicle.transmission))].sort(),
  };


  function updateFilter(key: keyof DiscoveryFilters, event: ChangeEvent<HTMLSelectElement | HTMLInputElement>) {
    setFilters((current) => ({ ...current, [key]: event.target.value }));
  }

  return <main className={styles.page}>
    <header className={styles.header}><Link className={styles.brand} href="/" aria-label="MACCHINA Automotive home"><span>M</span><strong>MACCHINA<small>AUTOMOTIVE</small></strong></Link><nav aria-label="Commercial vehicle navigation"><Link href="/">Passenger marketplace</Link><a href="#catalogue">Commercial catalogue</a><Link href="/dashboard/vehicles">Dealer inventory</Link></nav><Link className={styles.dealerButton} href="/dashboard">Dealer workspace <span>↗</span></Link></header>
    <section className={styles.hero}><div className={styles.heroImage}><Image src="/images/demo/hero.webp" alt="Illustrative vehicle photography; no commercial listing is shown" fill priority sizes="100vw" /></div><div className={styles.heroShade} /><div className={styles.heroCopy}><p>MACCHINA AUTOMOTIVE <i>/</i> {isEquipment ? "SPECIALIST MACHINERY" : "COMMERCIAL VEHICLES"}</p><h1>{isEquipment ? <>Built for<br /><em>the work ahead.</em></> : <>Ready for<br /><em>the work ahead.</em></>}</h1><span>{isEquipment ? "Discover a future-ready catalogue for construction, agricultural and specialist equipment." : "Search pickups, trucks, vans and commercial vehicles. A focused discovery experience for the vehicles that keep business moving."}</span><a href="#catalogue">Browse {isEquipment ? "machinery" : "commercial"} listings <b>↓</b></a></div><span className={styles.heroDisclaimer}>ILLUSTRATIVE STOCK PHOTO · NOT A LISTING VEHICLE</span></section>
    <section id="catalogue" className={styles.catalogue}>
      <div className={styles.catalogueIntro}><div><p className={styles.eyebrow}>{isEquipment ? "SPECIALIST EQUIPMENT DISCOVERY" : "COMMERCIAL VEHICLE DISCOVERY"}</p><h2>Find the right<br /><em>{isEquipment ? "working machine." : "kind of capability."}</em></h2></div><p>{isEquipment ? "Browse construction equipment and agricultural machinery by equipment type and documented operating details." : "Browse a dedicated commercial catalogue, or narrow your search by category and available vehicle details."}</p></div>
      {!isEquipment && <div className={styles.quickTypes} role="group" aria-label="Quick commercial vehicle filters"><button type="button" aria-pressed={quickType === "all"} onClick={() => setQuickType("all")}>All commercial vehicles</button><button type="button" aria-pressed={quickType === "trucks"} onClick={() => setQuickType("trucks")}>Trucks & lorries</button><button type="button" aria-pressed={quickType === "work-vehicles"} onClick={() => setQuickType("work-vehicles")}>Pickups, vans & buses</button></div>}
      <div className={styles.filterPanel} aria-label="Filter commercial vehicles">
        <label><span>Vehicle category</span><select value={filters.category} onChange={(event) => updateFilter("category", event)}><option value="">All {isEquipment ? "equipment" : "commercial"} categories</option>{categoryOptions.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label><span>Manufacturer</span><select value={filters.make} onChange={(event) => updateFilter("make", event)}><option value="">All manufacturers</option>{manufacturerCatalogue.filter((make) => options.makes.includes(make.name)).map((make) => <option key={make.name}>{make.name}</option>)}{options.makes.filter((make) => !manufacturerCatalogue.some((item) => item.name === make)).map((make) => <option key={make}>{make}</option>)}</select></label>
        <label><span>Model</span><input value={filters.model} onChange={(event) => updateFilter("model", event)} placeholder="Any model" /></label>
        <label><span>Maximum price · KES</span><select value={filters.price} onChange={(event) => updateFilter("price", event)}><option value="">Any price</option><option value="5000000">KSh 5 million</option><option value="10000000">KSh 10 million</option><option value="20000000">KSh 20 million</option><option value="50000000">KSh 50 million</option></select></label>
        <label><span>Year</span><select value={filters.year} onChange={(event) => updateFilter("year", event)}><option value="">Any year</option>{options.years.map((year) => <option key={year}>{year}</option>)}</select></label>
        <label><span>Fuel type</span><select value={filters.fuel} onChange={(event) => updateFilter("fuel", event)}><option value="">Any fuel type</option>{options.fuels.map((fuel) => <option key={fuel}>{fuel}</option>)}</select></label>
        <label><span>Transmission</span><select value={filters.transmission} onChange={(event) => updateFilter("transmission", event)}><option value="">Any transmission</option>{options.transmissions.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label><span>Maximum engine capacity</span><select value={filters.engineCc} onChange={(event) => updateFilter("engineCc", event)}><option value="">Any recorded capacity</option>{[2000, 3000, 5000, 8000, 12000].map((capacity) => <option key={capacity} value={capacity}>{capacity.toLocaleString("en-KE")} cc</option>)}</select></label>
        <label><span>Engine power</span><select value={filters.enginePower} onChange={(event) => updateFilter("enginePower", event)}><option value="">Any recorded power</option><option value="low">Under 150 kW</option><option value="mid">150–300 kW</option><option value="high">Over 300 kW</option></select></label>
        {isEquipment ? <><label><span>Equipment type</span><input value={filters.equipmentType} onChange={(event) => updateFilter("equipmentType", event)} placeholder="e.g. Excavator" /></label><label><span>Operating hours</span><select value={filters.operatingHours} onChange={(event) => updateFilter("operatingHours", event)}><option value="">Any recorded hours</option><option value="low">Under 1,000 hours</option><option value="mid">1,000–5,000 hours</option><option value="high">Over 5,000 hours</option></select></label><label><span>Operating capacity</span><input value={filters.operatingCapacity} onChange={(event) => updateFilter("operatingCapacity", event)} placeholder="e.g. 20 tonnes" /></label><label><span>Condition disclosure</span><input value={filters.condition} onChange={(event) => updateFilter("condition", event)} placeholder="Search documented condition" /></label></> : <><label><span>Gross vehicle weight</span><select value={filters.grossWeight} onChange={(event) => updateFilter("grossWeight", event)}><option value="">Any recorded GVW</option><option value="low">Under 7,500 kg</option><option value="mid">7,500–18,000 kg</option><option value="high">Over 18,000 kg</option></select></label><label><span>Payload capacity</span><select value={filters.payload} onChange={(event) => updateFilter("payload", event)}><option value="">Any recorded payload</option><option value="low">Under 1,500 kg</option><option value="mid">1,500–7,500 kg</option><option value="high">Over 7,500 kg</option></select></label><label><span>Axle configuration</span><input value={filters.axle} onChange={(event) => updateFilter("axle", event)} placeholder="e.g. 6×4" /></label><label><span>Drive configuration</span><input value={filters.driveConfiguration} onChange={(event) => updateFilter("driveConfiguration", event)} placeholder="Search configuration" /></label><label><span>Body configuration</span><input value={filters.bodyConfiguration} onChange={(event) => updateFilter("bodyConfiguration", event)} placeholder="e.g. Dropside or tipper" /></label></>}
        <button type="button" className={styles.clearButton} onClick={() => { setFilters(defaultFilters); setQuickType("all"); }}>Reset filters</button>
      </div>
      <div className={styles.resultsHeading}><span>{results.length} FICTIONAL DEMONSTRATION LISTINGS</span><p>Technical details appear only when supplied in the demo record.</p></div>
      {results.length ? <div className={styles.cards}>{results.map((vehicle) => <article className={styles.card} key={vehicle.id}><Link className={styles.cardImage} href={`/vehicles/${vehicle.id}`} aria-label={`View demo ${vehicle.category}: ${vehicle.make} ${vehicle.model}`}><Image src={vehicle.image} alt={vehicle.imageDescription} fill sizes="(max-width: 650px) 100vw, (max-width: 1050px) 50vw, 33vw" unoptimized={vehicle.image.startsWith("data:") || vehicle.image.startsWith("blob:")} />{vehicle.imageIsIllustrative && <span>ILLUSTRATIVE PHOTO</span>}<b>↗</b></Link><div className={styles.cardCopy}><small>{vehicle.category.toUpperCase()} <i>·</i> FICTIONAL DEMO</small><h3>{vehicle.make} <em>{vehicle.model}</em></h3><p>{vehicle.year} <i>·</i> {vehicle.mileageKm !== undefined ? `${vehicle.mileageKm.toLocaleString("en-KE")} km` : vehicle.operatingHours !== undefined ? `${vehicle.operatingHours.toLocaleString("en-KE")} hours` : "Usage not supplied"} <i>·</i> {vehicle.fuelType} <i>·</i> {vehicle.transmission}</p><div><strong>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}</strong><Link href={`/vehicles/${vehicle.id}`}>View details <span aria-hidden="true">&#8594;</span></Link></div></div></article>)}</div> : <div className={styles.empty}><h3>{isEquipment && inventoryVehicles.some((vehicle) => getVehicleCategoryGroup(vehicle.category) === "equipment") ? "No specialist machinery listings have been added." : "No demo listings match these filters."}</h3><p>Some specification fields are absent from current demonstration records. MACCHINA does not estimate missing weights, payloads, operating hours or axle configurations.</p><button type="button" onClick={() => { setFilters(defaultFilters); setQuickType("all"); }}>Clear filters</button></div>}
      <p className={styles.disclosure}>Fictional demonstration inventory only. Prices are shown in Kenyan shillings. Stock photography is illustrative and does not show the listed vehicle. No independent inspection, condition, payload or vehicle-history claim is made.</p>
    </section>
    <footer className={styles.footer}><Link href="/">← Return to MACCHINA Automotive</Link><span>XABBY Innovation Technologies Limited · MACCHINA Technologies</span></footer>
  </main>;
}
