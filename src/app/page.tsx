"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { bodyTypeShowcase, dealerProfilePreviews } from "@/data/marketplace-homepage";
import { findManufacturer, homepageFeaturedManufacturers } from "@/data/manufacturer-catalogue";
import { VEHICLE_CATEGORIES } from "@/data/vehicle-categories";
import { useDashboardData } from "@/app/dashboard/DashboardDataProvider";
import { toMarketplaceVehicle } from "@/lib/marketplace-vehicle";
import type { MarketplaceVehicle } from "@/lib/marketplace-vehicle";
import { formatCurrency } from "@/lib/currency";
import styles from "./homepage.module.css";

type Filters = { make: string; model: string; minPrice: string; maxPrice: string; yearFrom: string; yearTo: string; category: string; bodyType: string; fuel: string; transmission: string; engineCc: string; drivetrain: string; bodyStyle: string; seating: string };
const emptyFilters: Filters = { make: "", model: "", minPrice: "", maxPrice: "", yearFrom: "", yearTo: "", category: "", bodyType: "", fuel: "", transmission: "", engineCc: "", drivetrain: "", bodyStyle: "", seating: "" };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "â†—" : "â†’"}</span>;
}

function Brand() {
  return <a href="#home" className={styles.brand} aria-label="MACCHINA Automotive home"><span className={styles.brandMark}>M</span><span>MACCHINA<small>AUTOMOTIVE</small></span></a>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`${styles.eyebrow} ${light ? styles.eyebrowLight : ""}`}><span />{children}</p>;
}

function VehicleSearch({ filters, onChange, onSearch, catalogue, vehicles }: { filters: Filters; onChange: (filters: Filters) => void; onSearch: (filters: Filters) => void; catalogue: ReturnType<typeof useDashboardData>["manufacturerCatalogue"]; vehicles: MarketplaceVehicle[] }) {
  const manufacturer = findManufacturer(filters.make, catalogue);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (filters.minPrice !== "" && filters.maxPrice !== "" && Number(filters.minPrice) > Number(filters.maxPrice)) {
      window.alert("Minimum price cannot be greater than maximum price.");
      return;
    }

    if (filters.yearFrom !== "" && filters.yearTo !== "" && Number(filters.yearFrom) > Number(filters.yearTo)) {
      window.alert("The starting year cannot be later than the ending year.");
      return;
    }

    onSearch(filters);
    document.getElementById("vehicles")?.scrollIntoView({ behavior: "smooth" });
  }
  return <form className={styles.searchForm} onSubmit={submit}>
    <label><span>Manufacturer</span><input list="marketplace-makes" value={filters.make} placeholder="Any make" onChange={(event) => onChange({ ...filters, make: event.target.value, model: "" })} /><datalist id="marketplace-makes">{catalogue.map((item) => <option key={item.name} value={item.name} />)}</datalist></label>
    <label><span>Model</span><input list="marketplace-models" value={filters.model} placeholder={manufacturer ? `Any ${manufacturer.name} model` : "Any model"} onChange={(event) => onChange({ ...filters, model: event.target.value })} /><datalist id="marketplace-models">{(manufacturer?.models ?? []).map((item) => <option key={item} value={item} />)}</datalist></label>
    <label><span>Minimum price Â· KSh</span><input type="number" min="0" step="1" inputMode="numeric" value={filters.minPrice} placeholder="No minimum" onChange={(event) => onChange({ ...filters, minPrice: event.target.value })} /></label>
    <label><span>Maximum price Â· KSh</span><input type="number" min="0" step="1" inputMode="numeric" value={filters.maxPrice} placeholder="No maximum" onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })} /></label>
    <label><span>Year from</span><input type="number" min="1886" max="2100" step="1" inputMode="numeric" value={filters.yearFrom} placeholder="Any year" onChange={(event) => onChange({ ...filters, yearFrom: event.target.value })} /></label>
    <label><span>Year to</span><input type="number" min="1886" max="2100" step="1" inputMode="numeric" value={filters.yearTo} placeholder="Any year" onChange={(event) => onChange({ ...filters, yearTo: event.target.value })} /></label>
    <label><span>Vehicle category</span><select value={filters.category} onChange={(event) => onChange({ ...filters, category: event.target.value })}><option value="">Any category</option>{VEHICLE_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
    <label><span>Fuel type</span><select value={filters.fuel} onChange={(event) => onChange({ ...filters, fuel: event.target.value })}><option value="">Any fuel type</option>{[...new Set(vehicles.map((vehicle) => vehicle.fuelType))].sort().map((fuel) => <option key={fuel}>{fuel}</option>)}</select></label>
    <label><span>Transmission</span><select value={filters.transmission} onChange={(event) => onChange({ ...filters, transmission: event.target.value })}><option value="">Any transmission</option>{[...new Set(vehicles.map((vehicle) => vehicle.transmission))].sort().map((transmission) => <option key={transmission}>{transmission}</option>)}</select></label>
    <label><span>Maximum engine capacity</span><select value={filters.engineCc} onChange={(event) => onChange({ ...filters, engineCc: event.target.value })}><option value="">Any recorded capacity</option>{[1000, 1500, 2000, 3000, 5000].map((capacity) => <option key={capacity} value={capacity}>{capacity.toLocaleString("en-KE")} cc</option>)}</select></label>
    <label><span>Drivetrain</span><input value={filters.drivetrain} onChange={(event) => onChange({ ...filters, drivetrain: event.target.value })} placeholder="e.g. AWD" /></label>
    <label><span>Body style</span><input value={filters.bodyStyle} onChange={(event) => onChange({ ...filters, bodyStyle: event.target.value })} placeholder="e.g. Estate" /></label>
    <label><span>Seating capacity</span><select value={filters.seating} onChange={(event) => onChange({ ...filters, seating: event.target.value })}><option value="">Any seats</option>{[2, 4, 5, 7, 8, 12, 14, 18, 30].map((seats) => <option key={seats}>{seats}</option>)}</select></label>
    <button className={styles.searchButton} type="submit">Find a vehicle <Arrow /></button>
  </form>;
}

function VehicleCard({ vehicle }: { vehicle: MarketplaceVehicle }) {
  const usage = vehicle.mileageKm !== undefined ? `${vehicle.mileageKm.toLocaleString("en-KE")} km` : vehicle.operatingHours !== undefined ? `${vehicle.operatingHours.toLocaleString("en-KE")} hours` : "Usage not supplied";
  return <article className={styles.vehicleCard}>
    <Link className={styles.vehiclePhoto} href={`/vehicles/${vehicle.id}`} aria-label={`View fictional ${vehicle.year} ${vehicle.make} ${vehicle.model}`}>
      <Image src={vehicle.image} alt={vehicle.imageDescription} fill sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw" unoptimized={vehicle.image.startsWith("data:") || vehicle.image.startsWith("blob:")} />
      {vehicle.imageIsIllustrative && <span className={styles.photoDisclaimer}>Illustrative stock photo</span>}<span className={styles.photoArrow}><Arrow diagonal /></span>
    </Link>
    <div className={styles.vehicleDetails}><p className={styles.vehicleMeta}>{vehicle.year} <i aria-hidden="true">&middot;</i> {vehicle.category} <i aria-hidden="true">&middot;</i> {usage}</p><h3>{vehicle.make} <span>{vehicle.model}</span></h3><p className={styles.vehicleSpec}>{vehicle.fuelType} <i aria-hidden="true">&middot;</i> {vehicle.transmission}</p><div className={styles.vehiclePrice}><strong>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}</strong><Link href={`/vehicles/${vehicle.id}`}>View details <Arrow /></Link></div></div>
  </article>;
}

export default function Home() {
  const { vehicles: inventoryVehicles, manufacturerCatalogue } = useDashboardData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [formFilters, setFormFilters] = useState<Filters>(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState<Filters>(emptyFilters);
  const marketplaceVehicles = useMemo(() => inventoryVehicles.map(toMarketplaceVehicle).filter((vehicle): vehicle is MarketplaceVehicle => vehicle !== null), [inventoryVehicles]);
  const vehicles = useMemo(() => marketplaceVehicles.filter((vehicle) => {
    const make = findManufacturer(appliedFilters.make, manufacturerCatalogue)?.name ?? appliedFilters.make;
    return (!make || vehicle.make.toLowerCase() === make.toLowerCase())
      && (!appliedFilters.model || `${vehicle.make} ${vehicle.model}`.toLowerCase().includes(appliedFilters.model.toLowerCase()))
      && (appliedFilters.minPrice === "" || vehicle.price.amount >= Number(appliedFilters.minPrice))
      && (appliedFilters.maxPrice === "" || vehicle.price.amount <= Number(appliedFilters.maxPrice))
      && (appliedFilters.yearFrom === "" || vehicle.year >= Number(appliedFilters.yearFrom))
      && (appliedFilters.yearTo === "" || vehicle.year <= Number(appliedFilters.yearTo))
      && (!appliedFilters.category || vehicle.category === appliedFilters.category)
      && (!appliedFilters.bodyType || vehicle.bodyType === appliedFilters.bodyType)
      && (!appliedFilters.fuel || vehicle.fuelType === appliedFilters.fuel)
      && (!appliedFilters.transmission || vehicle.transmission === appliedFilters.transmission)
      && (!appliedFilters.engineCc || (typeof vehicle.specifications.engineCapacityCc === "number" && vehicle.specifications.engineCapacityCc <= Number(appliedFilters.engineCc)))
      && (!appliedFilters.drivetrain || String(vehicle.specifications.drivetrain ?? "").toLowerCase().includes(appliedFilters.drivetrain.toLowerCase()))
      && (!appliedFilters.bodyStyle || String(vehicle.specifications.bodyStyle ?? "").toLowerCase().includes(appliedFilters.bodyStyle.toLowerCase()))
      && (!appliedFilters.seating || Number(vehicle.specifications.seatingCapacity) === Number(appliedFilters.seating));
  }), [appliedFilters, marketplaceVehicles, manufacturerCatalogue]);

  function selectMake(make: string) {
    const next = { ...emptyFilters, make };
    setFormFilters(next);
    setAppliedFilters(next);
    document.getElementById("vehicles")?.scrollIntoView({ behavior: "smooth" });
  }
  function selectCategory(category: string) {
    const next = { ...emptyFilters, bodyType: category };
    setFormFilters(next);
    setAppliedFilters(next);
    document.getElementById("vehicles")?.scrollIntoView({ behavior: "smooth" });
  }

  return <main id="home" className={styles.home}>
    <div className={styles.announcement}><span />A MORE CONSIDERED WAY TO MOVE <i /><a href="#trust">Discover the Vehicle Trust Passport <Arrow /></a></div>
    <header className={styles.header}><div className={styles.navInner}><Brand /><nav className={styles.desktopNav} aria-label="Main navigation"><a href="#home" aria-current="page">Home</a><a href="#vehicles">Browse vehicles</a><a href="/commercial-vehicles">Trucks & commercial</a><a href="/specialist-machinery">Specialist machinery</a><a href="#trust">Trust Passport</a><a href="#about">About</a></nav><a href="/dashboard" className={styles.dealerLink}>Dealer workspace <Arrow diagonal /></a><button className={styles.menuButton} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen((open) => !open)} type="button"><span>{menuOpen ? "Close" : "Menu"}</span><b aria-hidden="true">{menuOpen ? "Ã—" : "â˜°"}</b></button></div>{menuOpen && <nav className={styles.mobileNav} id="mobile-nav" aria-label="Mobile navigation">{[["Home", "#home"], ["Browse vehicles", "#vehicles"], ["Trucks & commercial", "/commercial-vehicles"], ["Specialist machinery", "/specialist-machinery"], ["Trust Passport", "#trust"], ["About", "#about"], ["Dealer workspace", "/dashboard"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<Arrow /></a>)}</nav>}</header>

    <section className={styles.hero} aria-labelledby="hero-title"><div className={styles.heroPhoto}><Image src="/images/demo/hero.webp" alt="Illustrative sports car in a contemporary showroom, not a marketplace listing" fill priority sizes="100vw" /></div><div className={styles.heroOverlay} /><div className={styles.heroInner}><Eyebrow light>THE NEXT STANDARD IN AUTOMOTIVE RETAIL</Eyebrow><h1 id="hero-title">Move with<br /><em>confidence.</em></h1><p>A clearer way to discover your next vehicle. Explore considered listings and the information behind every journey.</p><div className={styles.heroActions}><a href="#vehicles" className={styles.primaryButton}>Explore vehicles <Arrow /></a><a href="#trust" className={styles.heroTextLink}>The Trust Passport <Arrow diagonal /></a></div><div className={styles.heroFoot}><span>01 <i>/ 04</i></span><b>ILLUSTRATIVE PHOTOGRAPHY</b><span>BUILT FOR KENYA. READY FOR THE WORLD.</span></div></div><div className={styles.heroCaption}>MACCHINA AUTOMOTIVE <span>Â·</span> 2026</div></section>

    <section className={styles.finder} aria-labelledby="finder-title"><div className={styles.finderHeading}><div><Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow><h2 id="finder-title">Find your <em>drive.</em></h2></div><p>Search the demonstration catalogue<br />with the details that matter to you.</p></div><VehicleSearch filters={formFilters} onChange={setFormFilters} onSearch={setAppliedFilters} catalogue={manufacturerCatalogue} vehicles={marketplaceVehicles} /></section>

    <section id="vehicles" className={styles.featured} aria-labelledby="vehicles-title"><div className={styles.sectionHead}><div><Eyebrow>THE MACCHINA SELECTION</Eyebrow><h2 id="vehicles-title">Considered vehicles.<br /><em>Clear information.</em></h2></div><p>Fictional demonstration listings<br />priced in Kenyan shillings.</p></div><div className={styles.resultsLine}><span>{vehicles.length.toString().padStart(2, "0")} DEMONSTRATION VEHICLES</span>{Object.values(appliedFilters).some(Boolean) && <button type="button" onClick={() => { setFormFilters(emptyFilters); setAppliedFilters(emptyFilters); }}>Clear filters <Arrow /></button>}</div>{vehicles.length ? <div className={styles.vehicleGrid}>{vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div> : <div className={styles.emptyResults}><h3>No demonstration vehicles match those filters.</h3><p>Try another manufacturer, model, year, price or category.</p><button className={styles.outlineButton} onClick={() => { setFormFilters(emptyFilters); setAppliedFilters(emptyFilters); }} type="button">Clear all filters</button></div>}<p className={styles.demoNote}>All vehicles, specifications and prices shown are fictional. Photography is illustrative stock imagery and does not depict the listed demonstration vehicle.</p></section>

    <section className={styles.discovery} aria-label="Explore the catalogue"><div className={styles.discoveryIntro}><Eyebrow>MAKE IT YOURS</Eyebrow><h2>A world of ways<br /><em>to get there.</em></h2><p>Start with the marque you know, or browse by the shape of your next journey.</p><a className={styles.textAction} href="/commercial-vehicles">Explore trucks & commercial vehicles <Arrow /></a><br /><a className={styles.textAction} href="/specialist-machinery">Browse specialist machinery <Arrow /></a></div><div className={styles.marques}><div className={styles.subhead}><h3>Browse by manufacturer</h3><span>01 â€” 02</span></div><div className={styles.marqueList}>{homepageFeaturedManufacturers.map((make, i) => <button type="button" key={make} onClick={() => selectMake(make)}><small>0{i + 1}</small><strong>{make}</strong><Arrow diagonal /></button>)}</div></div><div className={styles.bodyTypes}><div className={styles.subhead}><h3>Browse by body type</h3><span>SELECT A CATEGORY</span></div><div className={styles.bodyTypeGrid}>{bodyTypeShowcase.map((body) => <button className={styles.bodyType} type="button" key={body.value} onClick={() => selectCategory(body.value)}><span className={styles.bodyPhoto}><Image src={body.image} alt={body.imageAlt} fill sizes="(max-width: 680px) 100vw, 25vw" /></span><span className={styles.bodyText}><strong>{body.label}</strong><small>{body.description}</small><Arrow diagonal /></span></button>)}</div></div></section>

    <section className={styles.dealers} aria-labelledby="dealers-title"><div className={styles.dealerIntro}><Eyebrow light>FOR THE PROFESSIONALS BEHIND EVERY SALE</Eyebrow><h2 id="dealers-title">A better way<br />to <em>do business.</em></h2><p>A dedicated dealership workspace designed to bring inventory, enquiries and vehicle information into clearer view.</p><a href="/dashboard" className={styles.lightButton}>Explore dealer workspace <Arrow /></a></div><div className={styles.dealerPreviews}>{dealerProfilePreviews.map((item) => <article key={item.index}><small>{item.index} <i>/</i> {item.marker}</small><h3>{item.title}</h3><p>{item.detail}</p><span>ILLUSTRATIVE PRODUCT PREVIEW</span></article>)}</div></section>

    <section id="trust" className={styles.trust}><div className={styles.trustCopy}><Eyebrow>INTRODUCING THE VEHICLE TRUST PASSPORT</Eyebrow><h2>Know more<br />before <em>you move.</em></h2><p>A vehicleâ€™s story deserves a clearer place. The MACCHINA Vehicle Trust Passport is designed to bring documented vehicle information together in an understandable format.</p><a href="/dashboard" className={styles.textAction}>Explore the dealer workspace <Arrow /></a><small>Passport fields shown are illustrative examples. No inspection or vehicle condition claims are implied.</small></div><div className={styles.passportPreview}><div className={styles.passportTop}><span className={styles.passportMark}>M</span><span>ILLUSTRATIVE FORMAT</span></div><div className={styles.passportVehicle}><span>VEHICLE TRUST PASSPORT</span><h3>Vehicle record preview</h3><p>Example information categories</p></div><div className={styles.passportRows}>{[["Identity & specifications", "Example field"], ["Ownership documents", "Example field"], ["Service records", "Example field"]].map(([title, label]) => <div key={title}><span className={styles.passportDot} /><strong>{title}</strong><small>{label}</small><Arrow diagonal /></div>)}</div><div className={styles.passportBottom}>MACCHINA AUTOMOTIVE <span>DEMONSTRATION</span></div></div></section>

    <section className={styles.viewing} aria-labelledby="viewing-title"><div className={styles.viewingIntro}><Eyebrow>SEE MORE OF EVERY ANGLE</Eyebrow><h2 id="viewing-title">A closer look,<br /><em>when it matters.</em></h2><p>Where a genuine multi-frame exterior sequence is available, buyers can rotate through the vehicle interactively. Standard photography remains clearly presented when it is not.</p><a className={styles.textAction} href="#vehicles">Explore the demonstration catalogue <Arrow /></a></div><div className={styles.viewingSteps}><div className={styles.viewingSignal} aria-hidden="true"><span>360?</span><i /><i /><i /></div><ol><li><b>01</b><span><strong>Captured in sequence</strong><small>Dedicated frames show successive exterior angles.</small></span></li><li><b>02</b><span><strong>Move through the frames</strong><small>Drag with a pointer or touch to inspect the available views.</small></span></li><li><b>03</b><span><strong>Only when supplied</strong><small>No single photograph is represented as a rotating view.</small></span></li></ol><p>360? imagery is not included in the current demonstration inventory.</p></div></section>

    <section id="about" className={styles.why}><div className={styles.whyLead}><Eyebrow>BUILT AROUND WHAT MATTERS</Eyebrow><h2>Good retail begins<br />with <em>understanding.</em></h2><p>MACCHINA Automotive connects vehicle discovery with practical tools for the people who make automotive retail work.</p></div><div className={styles.principles}><article><span>01</span><h3>For vehicle buyers</h3><p>Explore a searchable catalogue and understand what information is available as you consider your next vehicle.</p><a href="#vehicles">Discover vehicles <Arrow /></a></article><article><span>02</span><h3>For dealerships</h3><p>Use a dedicated workspace concept for presenting inventory and organising buyer enquiries.</p><a href="/dashboard">Open dealer workspace <Arrow /></a></article><article><span>03</span><h3>For better-informed decisions</h3><p>Bring documented vehicle information into a clearer view through the Trust Passport concept.</p><a href="#trust">Explore the Passport <Arrow /></a></article></div></section>

    <section className={styles.closing}><Eyebrow light>THE ROAD AHEAD, MADE CLEARER</Eyebrow><h2>Find your next<br /><em>with confidence.</em></h2><a href="#vehicles" className={styles.lightButton}>Explore demonstration vehicles <Arrow /></a></section>

    <footer className={styles.footer}><div className={styles.footerTop}><div><Brand /><p>A more considered automotive experience.</p></div><div className={styles.footerLinks}><div><strong>Discover</strong><a href="#vehicles">Browse vehicles</a><a href="/commercial-vehicles">Trucks & commercial vehicles</a><a href="/specialist-machinery">Specialist machinery</a><a href="#trust">Vehicle Trust Passport</a><a href="#about">About MACCHINA</a></div><div><strong>For dealerships</strong><a href="/dashboard">Dealer workspace</a><a href="/dashboard/vehicles">Vehicle inventory</a><a href="/dashboard">Customer enquiries</a></div><div><strong>Company</strong><a href="#about">MACCHINA Automotive</a><span>XABBY Innovation Technologies Limited</span></div></div></div><div className={styles.footerBottom}><span>Â© 2026 XABBY Innovation Technologies Limited</span><span>MACCHINA AUTOMOTIVE <i>Â·</i> A MACCHINA TECHNOLOGIES PRODUCT</span><a href="#home">Back to top â†‘</a></div></footer>

  </main>;
}
