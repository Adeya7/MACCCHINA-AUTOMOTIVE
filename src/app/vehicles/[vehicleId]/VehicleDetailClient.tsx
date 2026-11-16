"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import VehicleImageViewer from "@/components/VehicleImageViewer";
import { useDashboardData } from "@/app/dashboard/DashboardDataProvider";
import type { DashboardVehicle, VehiclePhotoCategory } from "@/app/dashboard/DashboardDataProvider";
import { getVehicleCategoryGroup } from "@/data/vehicle-categories";
import { formatCurrency } from "@/lib/currency";
import { toMarketplaceVehicle } from "@/lib/marketplace-vehicle";
import styles from "./vehicle-detail.module.css";

const photoGroups: { title: string; categories: VehiclePhotoCategory[] }[] = [
  { title: "Exterior photographs", categories: ["Exterior", "Front exterior", "Rear exterior", "Left side", "Right side", "360 exterior"] },
  { title: "Interior & cabin photographs", categories: ["Interior", "Interior dashboard", "Front seats", "Rear seats"] },
  { title: "Mechanical & supporting photographs", categories: ["Engine bay", "Wheels and tyres", "Visible defects or damage", "Other"] },
];

const specificationLabels: Record<string, string> = {
  engineCapacityCc: "Engine capacity",
  enginePowerKw: "Engine power",
  drivetrain: "Drivetrain",
  seatingCapacity: "Seating capacity",
  bodyStyle: "Body style",
  grossVehicleWeightKg: "Gross vehicle weight",
  payloadCapacityKg: "Payload capacity",
  axleConfiguration: "Axle configuration",
  driveConfiguration: "Drive configuration",
  bodyConfiguration: "Body configuration",
  operatingHours: "Operating hours",
  equipmentType: "Equipment type",
  operatingCapacity: "Operating capacity",
  condition: "Condition disclosure",
  supportingDisclosures: "Supporting disclosures",
};

function formatSpecification(key: string, value: string | number) {
  if (key === "engineCapacityCc") return `${Number(value).toLocaleString("en-KE")} cc`;
  if (key === "enginePowerKw") return `${value} kW`;
  if (key === "grossVehicleWeightKg" || key === "payloadCapacityKg") return `${Number(value).toLocaleString("en-KE")} kg`;
  if (key === "seatingCapacity") return `${value} seats`;
  if (key === "operatingHours") return `${Number(value).toLocaleString("en-KE")} hours`;
  return String(value);
}

function usageLabel(vehicle: DashboardVehicle) {
  if (getVehicleCategoryGroup(vehicle.category) === "equipment") {
    const hours = vehicle.specifications.operatingHours;
    return typeof hours === "number" ? `${hours.toLocaleString("en-KE")} operating hours` : "Operating hours not supplied";
  }
  return `${vehicle.mileageKm.toLocaleString("en-KE")} km`;
}

function returnPath(vehicle: DashboardVehicle) {
  const group = getVehicleCategoryGroup(vehicle.category);
  return group === "commercial" ? "/commercial-vehicles" : group === "equipment" ? "/specialist-machinery" : "/#vehicles";
}

function TrustEvidence({ vehicle }: { vehicle: DashboardVehicle }) {
  const evidence = vehicle.trustEvidence;
  const rows = [
    ["Seller-declared information", evidence?.sellerDeclared],
    ["Document-supported information", evidence?.documentSupported],
    ["Independent inspection", evidence?.independentlyInspected],
    ["Not yet verified", evidence?.notYetVerified],
  ] as const;

  return <section className={styles.panel} aria-labelledby="trust-title">
    <div className={styles.panelHeading}><span className={styles.eyebrow}>VEHICLE TRUST</span><h2 id="trust-title">Information & evidence</h2><p>This record contains only the information shown below. The demonstration listing has no evidence attachments.</p></div>
    <dl className={styles.evidenceList}>{rows.map(([label, values]) => <div key={label}><dt>{label}</dt><dd>{values?.length ? values.join(" · ") : "Not supplied with this listing"}</dd></div>)}</dl>
    <p className={styles.caution}>No inspection, ownership, accident history, service record, guarantee or verification claim is made.</p>
  </section>;
}

function SellerPanel({ vehicle }: { vehicle: DashboardVehicle }) {
  const seller = vehicle.seller;
  const hasSellerDetails = Boolean(seller && Object.values(seller).some(Boolean));

  return <section className={styles.panel} aria-labelledby="seller-title">
    <div className={styles.panelHeading}><span className={styles.eyebrow}>SELLER</span><h2 id="seller-title">Seller information</h2></div>
    {hasSellerDetails && seller ? <div className={styles.sellerDetails}>
      {seller.dealershipName && <strong>{seller.dealershipName}</strong>}
      {seller.name && <span>{seller.name}</span>}
      {seller.location && <span>{seller.location}</span>}
      {seller.phone && <a href={`tel:${seller.phone}`}>{seller.phone}</a>}
      {seller.email && <a href={`mailto:${seller.email}`}>{seller.email}</a>}
      <small>Seller details are supplied with this demo record; no identity or dealership verification is represented.</small>
    </div> : <div className={styles.emptySeller}><strong>No seller profile is linked to this demo record.</strong><p>Use the enquiry form to prepare a local demonstration message. It will not be delivered to a seller.</p></div>}
  </section>;
}

function EnquiryForm({ vehicle }: { vehicle: DashboardVehicle }) {
  const [prepared, setPrepared] = useState(false);
  const [contactError, setContactError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const contact = String(data.get("contact") ?? "").trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digits = contact.replace(/\D/g, "");
    const isPhone = digits.length >= 7 && /^[+\d\s().-]+$/.test(contact);
    if (!isEmail && !isPhone) {
      setContactError("Enter a valid email address or phone number.");
      return;
    }
    setContactError("");
    setPrepared(true);
  }

  return <section id="enquiry" className={`${styles.panel} ${styles.enquiryPanel}`} aria-labelledby="enquiry-title">
    <div className={styles.panelHeading}><span className={styles.eyebrow}>BUYER ENQUIRY · DEMONSTRATION ONLY</span><h2 id="enquiry-title">Ask about this vehicle</h2><p>Prepare an enquiry preview tied to this vehicle reference.</p></div>
    {prepared ? <div className={styles.confirmation} role="status"><span aria-hidden="true">✓</span><div><strong>Enquiry preview prepared</strong><p>Your message was not sent or stored. No dealership was notified.</p><small>Vehicle reference: {vehicle.stock}</small></div><button type="button" onClick={() => setPrepared(false)}>Edit message</button></div> : <form className={styles.enquiryForm} onSubmit={submit}>
      <label><span>Your name</span><input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Enter your name" /></label>
      <label><span>Email or phone</span><input name="contact" autoComplete="email" required maxLength={120} aria-describedby={contactError ? "contact-error" : "contact-hint"} placeholder="you@example.com or +254…" onChange={() => setContactError("")} />{contactError ? <small id="contact-error" className={styles.inputError}>{contactError}</small> : <small id="contact-hint">Use a valid email address or phone number.</small>}</label>
      <label className={styles.fullWidth}><span>Enquiry message</span><textarea name="message" required minLength={15} maxLength={1200} rows={5} placeholder="What would you like to know about this vehicle?" /></label>
      <label className={styles.fullWidth}><span>Vehicle reference</span><input name="vehicleReference" value={vehicle.stock} readOnly /></label>
      <p className={styles.formDisclosure}>Demonstration only. This form does not transmit, save or notify anyone. A future connected version would securely store the enquiry and notify the relevant dealership.</p>
      <button className={styles.primaryButton} type="submit">Prepare enquiry preview <span aria-hidden="true">→</span></button>
    </form>}
  </section>;
}

function SimilarVehicles({ current }: { current: DashboardVehicle }) {
  const { vehicles } = useDashboardData();
  const recommendations = useMemo(() => vehicles
    .filter((vehicle) => vehicle.id !== current.id && vehicle.status === "Available" && vehicle.photos.length > 0)
    .map((vehicle) => ({ vehicle, sameCategory: vehicle.category === current.category, sameGroup: getVehicleCategoryGroup(vehicle.category) === getVehicleCategoryGroup(current.category) }))
    .filter((entry) => entry.sameCategory || entry.sameGroup)
    .sort((a, b) => Number(b.sameCategory) - Number(a.sameCategory)
      || Number(b.vehicle.make === current.make) - Number(a.vehicle.make === current.make)
      || Math.abs(a.vehicle.price.amount - current.price.amount) - Math.abs(b.vehicle.price.amount - current.price.amount))
    .slice(0, 3), [current.category, current.id, current.make, current.price.amount, vehicles]);

  if (!recommendations.length) return null;
  return <section className={styles.similarSection} aria-labelledby="similar-title"><div className={styles.sectionTitle}><div><span className={styles.eyebrow}>CONTINUE EXPLORING</span><h2 id="similar-title">Similar vehicles</h2></div><Link href={returnPath(current)}>Browse this category <span aria-hidden="true">→</span></Link></div><div className={styles.similarGrid}>{recommendations.map(({ vehicle }) => {
    const listing = toMarketplaceVehicle(vehicle);
    if (!listing) return null;
    return <Link className={styles.similarCard} key={vehicle.id} href={`/vehicles/${vehicle.id}`}><div className={styles.similarImage}><Image src={listing.image} alt={listing.imageDescription} fill sizes="(max-width: 680px) 85vw, 30vw" /></div><div className={styles.similarCopy}><small>{vehicle.year} <span aria-hidden="true">·</span> {vehicle.category}</small><strong>{vehicle.make} {vehicle.model}</strong><span>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}</span></div></Link>;
  })}</div></section>;
}

export default function VehicleDetailClient({ vehicleId }: { vehicleId: string }) {
  const { vehicles } = useDashboardData();
  const vehicle = vehicles.find((item) => item.id === vehicleId);

  if (!vehicle) return <main className={styles.page}><header className={styles.topbar}><Link className={styles.brand} href="/" aria-label="MACCHINA Automotive home"><span>M</span><b>MACCHINA<small>AUTOMOTIVE</small></b></Link></header><section className={styles.notFound}><span className={styles.eyebrow}>VEHICLE RECORD UNAVAILABLE</span><h1>This listing is not available.</h1><p>The record may have been removed or its temporary demo data may have reset after a page reload.</p><Link className={styles.primaryButton} href="/#vehicles">Return to vehicle listings <span aria-hidden="true">→</span></Link></section></main>;

  const group = getVehicleCategoryGroup(vehicle.category);
  const backHref = returnPath(vehicle);
  const backLabel = group === "commercial" ? "Trucks & commercial" : group === "equipment" ? "Specialist machinery" : "Vehicle marketplace";
  const specs = Object.entries(vehicle.specifications).filter(([, value]) => value !== undefined && value !== "");
  const mechanicalKeys = new Set(["engineCapacityCc", "enginePowerKw"]);
  const hasEngineInfo = specs.some(([key]) => mechanicalKeys.has(key));
  const photoCategories = new Set(vehicle.photos.map((photo) => photo.category));
  const exteriorPhotos = photoGroups[0].categories.filter((category) => photoCategories.has(category));
  const interiorPhotos = photoGroups[1].categories.filter((category) => photoCategories.has(category));
  const sellerLocation = vehicle.location ?? vehicle.seller?.location;
  const isIllustrative = vehicle.photos.some((photo) => photo.url.startsWith("/images/demo/"));

  return <main className={styles.page}>
    <header className={styles.topbar}><Link className={styles.brand} href="/" aria-label="MACCHINA Automotive home"><span>M</span><b>MACCHINA<small>AUTOMOTIVE</small></b></Link><Link className={styles.topbarAction} href="/dashboard">Dealer workspace <span aria-hidden="true">↗</span></Link></header>
    <div className={styles.container}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={backHref}>{backLabel}</Link><span>/</span><span aria-current="page">{vehicle.make} {vehicle.model}</span></nav>
      <section className={styles.vehicleHeading}>
        <div><span className={styles.eyebrow}>{vehicle.category.toUpperCase()} <i aria-hidden="true">·</i> FICTIONAL DEMONSTRATION LISTING</span><h1>{vehicle.year} {vehicle.make} <em>{vehicle.model}</em></h1><p>{vehicle.stock} <span aria-hidden="true">·</span> {vehicle.category}{sellerLocation && <> <span aria-hidden="true">·</span> {sellerLocation}</>}</p></div>
        <div className={`${styles.status} ${styles[`status${vehicle.status}`]}`}><span />{vehicle.status}</div>
      </section>

      <div className={styles.heroGrid}>
        <section className={styles.galleryPanel} aria-label={`${vehicle.make} ${vehicle.model} photography`}><VehicleImageViewer photos={vehicle.photos} vehicleName={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} className={styles.gallery} /><p className={styles.photoNote}>{isIllustrative ? "Illustrative demo photography. Images do not show this fictional listing vehicle." : "Photographs supplied with this fictional demonstration listing."}</p></section>
        <aside className={styles.offerPanel} aria-label="Vehicle price and actions"><div className={styles.priceLabel}>DEMONSTRATION PRICE</div><div className={styles.price}>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}</div><div className={styles.offerRule} /><div className={styles.offerSummary}><span>Year</span><strong>{vehicle.year}</strong><span>{group === "equipment" ? "Usage" : "Mileage"}</span><strong>{usageLabel(vehicle)}</strong><span>Transmission</span><strong>{vehicle.transmission || "Not supplied"}</strong><span>Fuel / power</span><strong>{vehicle.fuelType || "Not supplied"}</strong></div>{hasEngineInfo && <div className={styles.offerEngine}><span>ENGINE INFORMATION</span><strong>{specs.filter(([key]) => mechanicalKeys.has(key)).map(([key, value]) => formatSpecification(key, value as string | number)).join(" · ")}</strong></div>}<a href="#enquiry" className={styles.primaryButton}>Enquire about this vehicle <span aria-hidden="true">→</span></a><p className={styles.offerFootnote}>Enquiries are not sent or stored in this demonstration.</p></aside>
      </div>

      <div className={styles.detailsGrid}>
        <div className={styles.primaryDetails}>
          <section className={styles.panel} aria-labelledby="overview-title"><div className={styles.panelHeading}><span className={styles.eyebrow}>VEHICLE OVERVIEW</span><h2 id="overview-title">At a glance</h2></div><dl className={styles.specGrid}>
            <div><dt>Manufacturer</dt><dd>{vehicle.make}</dd></div><div><dt>Model</dt><dd>{vehicle.model}</dd></div><div><dt>Manufacturing year</dt><dd>{vehicle.year}</dd></div><div><dt>Vehicle category</dt><dd>{vehicle.category}</dd></div><div><dt>{group === "equipment" ? "Operating hours" : "Mileage"}</dt><dd>{usageLabel(vehicle)}</dd></div><div><dt>Transmission</dt><dd>{vehicle.transmission || "Not supplied"}</dd></div><div><dt>Fuel / power type</dt><dd>{vehicle.fuelType || "Not supplied"}</dd></div>
            {specs.filter(([key]) => key !== "operatingHours").map(([key, value]) => <div key={key}><dt>{specificationLabels[key] ?? key}</dt><dd>{formatSpecification(key, value as string | number)}</dd></div>)}
          </dl></section>
          <section className={styles.panel} aria-labelledby="description-title"><div className={styles.panelHeading}><span className={styles.eyebrow}>LISTING DETAILS</span><h2 id="description-title">Description</h2></div><p className={styles.description}>{vehicle.description || "No vehicle description has been supplied with this listing."}</p></section>
          <section className={styles.panel} aria-labelledby="details-title"><div className={styles.panelHeading}><span className={styles.eyebrow}>EXTERIOR & INTERIOR</span><h2 id="details-title">Details on record</h2></div><div className={styles.detailNotes}><div><h3>Exterior</h3>{vehicle.exteriorDetails ? <p>{vehicle.exteriorDetails}</p> : <p>No separate exterior details supplied.</p>}{exteriorPhotos.length > 0 && <small>Photo groups: {exteriorPhotos.join(", ")}</small>}</div><div><h3>Interior & cabin</h3>{vehicle.interiorDetails ? <p>{vehicle.interiorDetails}</p> : <p>No separate interior details supplied.</p>}{interiorPhotos.length > 0 && <small>Photo groups: {interiorPhotos.join(", ")}</small>}</div></div></section>
          <SellerPanel vehicle={vehicle} />
        </div>
        <aside className={styles.secondaryDetails}><TrustEvidence vehicle={vehicle} /><EnquiryForm vehicle={vehicle} /></aside>
      </div>
      <SimilarVehicles current={vehicle} />
    </div>
    <div className={styles.mobileEnquiry}><a href="#enquiry">Enquire about this vehicle <span aria-hidden="true">→</span></a></div>
    <footer className={styles.footer}><Link href={backHref}>← Back to {backLabel}</Link><span>Fictional demonstration listing · Prices shown in KES</span><Link href="/">MACCHINA Automotive</Link></footer>
  </main>;
}
