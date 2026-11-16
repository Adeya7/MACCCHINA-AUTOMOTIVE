"use client";

import { Suspense, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { formatCurrency } from "@/lib/currency";
import { MIN_VEHICLE_YEAR } from "@/lib/vehicle-years";
import VehicleYearSelect from "@/components/VehicleYearSelect";
import ManufacturerModelSelector from "@/components/ManufacturerModelSelector";
import ManufacturerCatalogueManager from "./ManufacturerCatalogueManager";
import { normalizeCatalogueName } from "@/data/manufacturer-catalogue";
import { getVehicleCategoryGroup, getVehicleSpecificationFields, isValid360FrameCount, VEHICLE_CATEGORIES } from "@/data/vehicle-categories";
import type { VehicleCategory, VehicleSpecificationKey } from "@/data/vehicle-categories";
import VehicleImageViewer from "@/components/VehicleImageViewer";
import { useDashboardData } from "../DashboardDataProvider";
import type { DashboardVehicle, DashboardVehicleStatus, VehicleCurrencyCode, VehiclePhoto, VehiclePhotoCategory } from "../DashboardDataProvider";
import type { DashboardIconName } from "../DashboardShell";
import { DashboardIcon } from "../DashboardShell";
import dashboardStyles from "../dashboard.module.css";
import styles from "./vehicles.module.css";

type VehicleFormValues = {
  make: string;
  model: string;
  year: string;
  mileageKm: string;
  priceAmount: string;
  currency: VehicleCurrencyCode;
  transmission: string;
  fuelType: string;
  bodyType: string;
  category: VehicleCategory;
  specifications: DashboardVehicle["specifications"];
  description: string;
  registrationNumber: string;
  status: DashboardVehicleStatus;
};

const PHOTO_CATEGORIES: VehiclePhotoCategory[] = [
  "Exterior", "Front exterior", "Rear exterior", "Left side", "Right side", "Interior", "Interior dashboard",
  "Front seats", "Rear seats", "Engine bay", "Wheels and tyres", "Visible defects or damage", "Other",
];
const MAX_STANDARD_PHOTOS = 30;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_PHOTO_BYTES = 100 * 1024 * 1024;

function emptyForm(): VehicleFormValues {
  return { make: "", model: "", year: "2022", mileageKm: "", priceAmount: "", currency: "KES", transmission: "Automatic", fuelType: "Petrol", bodyType: "Saloon", category: "Passenger cars", specifications: {}, description: "", registrationNumber: "", status: "Available" };
}

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `demo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return reject(new Error("The selected image could not be previewed."));
      const image = new Image();
      image.onload = () => resolve(reader.result as string);
      image.onerror = () => reject(new Error(`${file.name} is not a displayable image.`));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("The selected image could not be previewed."));
    reader.readAsDataURL(file);
  });
}

function normalizePhotos(photos: VehiclePhoto[]): VehiclePhoto[] {
  const primaryIndex = Math.max(0, photos.findIndex((photo) => photo.isPrimary));
  const normalized = photos.map((photo, index) => ({ ...photo, displayOrder: index, isPrimary: index === primaryIndex }));
  const frameGroups = new Map<string, VehiclePhoto[]>();
  normalized.forEach((photo) => {
    if (photo.sequenceId) frameGroups.set(photo.sequenceId, [...(frameGroups.get(photo.sequenceId) ?? []), photo]);
  });
  for (const frames of frameGroups.values()) frames.forEach((photo, index) => { photo.frameNumber = index + 1; });
  return normalized;
}

function nextStockCode(vehicles: DashboardVehicle[]) {
  const highest = vehicles.reduce((max, vehicle) => Math.max(max, Number(vehicle.stock.match(/MC-(\d+)/)?.[1] ?? 24000)), 24000);
  return `MC-${highest + 1}`;
}

function vehicleName(vehicle: DashboardVehicle) {
  return `${vehicle.make} ${vehicle.model}`;
}

function StatCard({ label, count, tint }: { label: string; count: number; tint: string }) {
  const icon: DashboardIconName = label === "Total vehicles" ? "inventory" : label === "Available" ? "car" : label === "Reserved" ? "clock" : "check";
  return <article className={dashboardStyles.metricCard}><div className={dashboardStyles.metricTop}><span>{label}</span><span className={`${dashboardStyles.metricIcon} ${dashboardStyles[tint]}`}><DashboardIcon name={icon} size={17} /></span></div><div className={dashboardStyles.metricValue}>{count}</div><div className={dashboardStyles.metricNote}>Fictional demo inventory</div></article>;
}

function StatusBadge({ status }: { status: DashboardVehicleStatus }) {
  const tone = status === "Available" ? "available" : status === "Reserved" ? "reserved" : "sold";
  return <span className={`${styles.statusBadge} ${styles[tone]}`}><span />{status}</span>;
}

function PhotoCard({ photo, index, count, onCategory, onPrimary, onMove, onRemove, onReplace }: {
  photo: VehiclePhoto;
  index: number;
  count: number;
  onCategory: (category: VehiclePhotoCategory) => void;
  onPrimary: () => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
  onReplace: (file: File | undefined, input: HTMLInputElement) => void;
}) {
  return <article className={styles.photoCard}>
    <div className={styles.photoPreview} role="img" aria-label={`${photo.category} photo preview`} style={{ backgroundImage: `url("${photo.url}")` }}>
      {photo.isPrimary && <span className={styles.primaryTag}>COVER PHOTO</span>}
      {photo.url.startsWith("/images/demo/") && <span className={styles.illustrativePhoto}>ILLUSTRATIVE DEMO PHOTO</span>}
    </div>
    <div className={styles.photoDetails}>
      {photo.sequenceId ? <span className={styles.fieldLabel}>360° exterior · frame {photo.frameNumber} of {count}</span> : <><label className={styles.fieldLabel} htmlFor={`category-${photo.id}`}>Photo category</label>
      <select id={`category-${photo.id}`} value={photo.category} onChange={(event) => onCategory(event.target.value as VehiclePhotoCategory)}>{PHOTO_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></>}
      <span className={styles.photoFilename} title={photo.originalFilename}>{photo.originalFilename}</span>
      <div className={styles.photoActions}>
        <button type="button" className={styles.photoAction} onClick={onPrimary} disabled={photo.isPrimary}>Make cover</button>
        <label className={styles.photoAction}>Replace<input className={styles.visuallyHiddenFile} type="file" accept="image/*" aria-label={`Replace ${photo.originalFilename}`} onChange={(event) => onReplace(event.currentTarget.files?.[0], event.currentTarget)} /></label>
        <button type="button" className={styles.photoAction} onClick={() => onMove(-1)} disabled={index === 0} aria-label={`Move ${photo.originalFilename} earlier`}>↑</button>
        <button type="button" className={styles.photoAction} onClick={() => onMove(1)} disabled={index === count - 1} aria-label={`Move ${photo.originalFilename} later`}>↓</button>
        <button type="button" className={`${styles.photoAction} ${styles.removeAction}`} onClick={onRemove}>{photo.sequenceId ? "Remove 360 sequence" : "Remove"}</button>
      </div>
    </div>
  </article>;
}

export default function VehicleInventoryClient() {
  const { vehicles, addVehicle, updateVehicle, updateVehicleStatus, manufacturerCatalogue } = useDashboardData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [makeFilter, setMakeFilter] = useState("All manufacturers");
  const [grossWeightFilter, setGrossWeightFilter] = useState("Any gross weight");
  const [operatingHoursFilter, setOperatingHoursFilter] = useState("Any operating hours");
  const [yearFilter, setYearFilter] = useState("All Years");
  const [bodyFilter, setBodyFilter] = useState("All body types");
  const [fuelFilter, setFuelFilter] = useState("All fuel types");
  const [transmissionFilter, setTransmissionFilter] = useState("All transmissions");
  const [mileageFilter, setMileageFilter] = useState("Any mileage");
  const [priceFilter, setPriceFilter] = useState("Any price");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftId, setDraftId] = useState("");
  const [form, setForm] = useState<VehicleFormValues>(emptyForm);
  const [draftPhotos, setDraftPhotos] = useState<VehiclePhoto[]>([]);
  const [photoCategory, setPhotoCategory] = useState<VehiclePhotoCategory>("Exterior");
  const [formError, setFormError] = useState("");
  const [feedback, setFeedback] = useState("");

  const availableCount = vehicles.filter((vehicle) => vehicle.status === "Available").length;
  const reservedCount = vehicles.filter((vehicle) => vehicle.status === "Reserved").length;
  const soldCount = vehicles.filter((vehicle) => vehicle.status === "Sold").length;
  const filteredVehicles = useMemo(() => {
    const query = normalizeCatalogueName(search.trim());
    return vehicles.filter((vehicle) => {
      const matchesSearch = !query || normalizeCatalogueName(`${vehicle.make} ${vehicle.model}`).includes(query);
      const matchesStatus = statusFilter === "All statuses" || vehicle.status === statusFilter;
      const matchesCategory = categoryFilter === "All categories" || vehicle.category === categoryFilter;
      const matchesMake = makeFilter === "All manufacturers" || vehicle.make === makeFilter;
      const grossWeight = Number(vehicle.specifications.grossVehicleWeightKg);
      const matchesGrossWeight = grossWeightFilter === "Any gross weight" || (grossWeight > 0 && grossWeightFilter === "Under 7,500 kg" && grossWeight < 7500) || (grossWeight > 0 && grossWeightFilter === "7,500–18,000 kg" && grossWeight >= 7500 && grossWeight <= 18000) || (grossWeight > 0 && grossWeightFilter === "Over 18,000 kg" && grossWeight > 18000);
      const operatingHours = Number(vehicle.specifications.operatingHours);
      const matchesOperatingHours = operatingHoursFilter === "Any operating hours" || (operatingHoursFilter === "Under 1,000 hours" && operatingHours > 0 && operatingHours < 1000) || (operatingHoursFilter === "1,000–5,000 hours" && operatingHours >= 1000 && operatingHours <= 5000) || (operatingHoursFilter === "Over 5,000 hours" && operatingHours > 5000);
      const matchesYear = yearFilter === "All Years" || vehicle.year === Number(yearFilter);
      const matchesBody = bodyFilter === "All body types" || vehicle.bodyType === bodyFilter;
      const matchesFuel = fuelFilter === "All fuel types" || vehicle.fuelType === fuelFilter;
      const matchesTransmission = transmissionFilter === "All transmissions" || vehicle.transmission === transmissionFilter;
      const matchesMileage = mileageFilter === "Any mileage" || (mileageFilter === "Under 25,000 km" && vehicle.mileageKm < 25000) || (mileageFilter === "25,000–60,000 km" && vehicle.mileageKm >= 25000 && vehicle.mileageKm <= 60000) || (mileageFilter === "Over 60,000 km" && vehicle.mileageKm > 60000);
      const matchesPrice = priceFilter === "Any price" || (priceFilter === "Under KSh 5 million" && vehicle.price.currency === "KES" && vehicle.price.amount < 5000000) || (priceFilter === "KSh 5–10 million" && vehicle.price.currency === "KES" && vehicle.price.amount >= 5000000 && vehicle.price.amount <= 10000000) || (priceFilter === "Over KSh 10 million" && vehicle.price.currency === "KES" && vehicle.price.amount > 10000000);
      return matchesSearch && matchesStatus && matchesCategory && matchesMake && matchesGrossWeight && matchesOperatingHours && matchesYear && matchesBody && matchesFuel && matchesTransmission && matchesMileage && matchesPrice;
    });
  }, [vehicles, search, statusFilter, categoryFilter, makeFilter, grossWeightFilter, operatingHoursFilter, yearFilter, bodyFilter, fuelFilter, transmissionFilter, mileageFilter, priceFilter]);

  const existingSequence = draftPhotos.find((photo) => photo.category === "360 exterior" && photo.sequenceId)?.sequenceId;
  const sequenceFrames = existingSequence ? draftPhotos.filter((photo) => photo.sequenceId === existingSequence).sort((a, b) => (a.frameNumber ?? 0) - (b.frameNumber ?? 0)) : [];
  const sequenceValid = sequenceFrames.length === 0 || (isValid360FrameCount(sequenceFrames.length) && sequenceFrames.every((photo, index) => photo.frameNumber === index + 1));
  const categoryGroup = getVehicleCategoryGroup(form.category);
  const specificationFields = getVehicleSpecificationFields(form.category);

  function openAddForm() {
    setEditingId(null);
    setDraftId(createId());
    setForm(emptyForm());
    setDraftPhotos([]);
    setFormError("");
    setFeedback("");
    setFormOpen(true);
  }

  function openEditForm(vehicle: DashboardVehicle) {
    setEditingId(vehicle.id);
    setDraftId(vehicle.id);
    setForm({ make: vehicle.make, model: vehicle.model, year: String(vehicle.year), mileageKm: String(vehicle.mileageKm), priceAmount: String(vehicle.price.amount), currency: vehicle.price.currency, transmission: vehicle.transmission, fuelType: vehicle.fuelType, bodyType: vehicle.bodyType, category: vehicle.category, specifications: { ...vehicle.specifications }, description: vehicle.description, registrationNumber: vehicle.registrationNumber, status: vehicle.status });
    setDraftPhotos(normalizePhotos(vehicle.photos.map((photo) => ({ ...photo }))));
    setFormError("");
    setFeedback("");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setDraftPhotos([]);
    setFormError("");
  }

  function updateField<K extends keyof VehicleFormValues>(field: K, value: VehicleFormValues[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function updateSpecification(key: VehicleSpecificationKey, value: string, inputType: "text" | "number" | "textarea") {
    const parsed: string | number = inputType === "number" && value !== "" ? Number(value) : value;
    setForm((current) => ({ ...current, specifications: { ...current.specifications, [key]: parsed } }));
  }

  async function addPhotos(files: FileList | null, input: HTMLInputElement, category: VehiclePhotoCategory) {
    if (!files?.length) return;
    const selected = Array.from(files);
    const currentSize = draftPhotos.reduce((total, photo) => total + photo.sizeBytes, 0);
    const selectedSize = selected.reduce((total, file) => total + file.size, 0);

    const standardPhotoCount = draftPhotos.filter((photo) => photo.category !== "360 exterior").length;
    if (standardPhotoCount + selected.length > MAX_STANDARD_PHOTOS) {
      setFormError(`A vehicle can have up to ${MAX_STANDARD_PHOTOS} standard photos in this demo.`);
      input.value = "";
      return;
    }
    if (selected.some((file) => !file.type.startsWith("image/"))) {
      setFormError("Choose image files only.");
      input.value = "";
      return;
    }
    if (selected.some((file) => file.size > MAX_PHOTO_BYTES) || currentSize + selectedSize > MAX_TOTAL_PHOTO_BYTES) {
      setFormError("Each photo must be 5 MB or smaller, with a 100 MB total per vehicle.");
      input.value = "";
      return;
    }

    try {
      const newPhotos = await Promise.all(selected.map(async (file, offset) => ({
        id: createId(),
        vehicleId: draftId,
        url: await readImage(file),
        originalFilename: file.name,
        uploadedAt: new Date().toISOString(),
        displayOrder: draftPhotos.length + offset,
        isPrimary: draftPhotos.length === 0 && offset === 0,
        category,
        sizeBytes: file.size,
      })));
      setDraftPhotos((current) => normalizePhotos([...current, ...newPhotos]));
      setFormError("");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The selected images could not be previewed.");
    } finally {
      input.value = "";
    }
  }

  async function add360Sequence(files: FileList | null, input: HTMLInputElement) {
    if (!files?.length) return;
    const selected = Array.from(files);
    const fileNumbers = selected.map((file) => ({ file, match: file.name.match(/(\d+)(?=\.[^.]+$)/)?.[1] }));
    if (selected.length && fileNumbers.some((item) => item.match) && fileNumbers.some((item) => !item.match)) {
      setFormError("Use filenames with a frame number on every image, or select all frames in the intended order.");
      input.value = "";
      return;
    }
    const ordered = fileNumbers.some((item) => item.match)
      ? fileNumbers.sort((a, b) => Number(a.match) - Number(b.match))
      : fileNumbers;
    if (ordered.some((item, index) => index > 0 && Boolean(item.match) && item.match === ordered[index - 1].match)) {
      setFormError("Frame filenames must have unique numbers so the rotation order is clear.");
      input.value = "";
      return;
    }
    const selectedFiles = ordered.map(({ file }) => file);
    if (!isValid360FrameCount(selectedFiles.length)) {
      setFormError("A 360° exterior sequence must contain exactly 24, 36 or 48 frames.");
      input.value = "";
      return;
    }
    if (existingSequence) {
      setFormError("Remove the current 360° sequence before adding its replacement.");
      input.value = "";
      return;
    }
    if (selectedFiles.some((file) => !file.type.startsWith("image/"))) {
      setFormError("A 360° sequence can contain image files only.");
      input.value = "";
      return;
    }
    const totalSize = draftPhotos.reduce((total, photo) => total + photo.sizeBytes, 0) + selectedFiles.reduce((total, file) => total + file.size, 0);
    if (selectedFiles.some((file) => file.size > MAX_PHOTO_BYTES) || totalSize > MAX_TOTAL_PHOTO_BYTES) {
      setFormError("Each frame must be 5 MB or smaller and all vehicle photos must total 100 MB or less.");
      input.value = "";
      return;
    }
    try {
      const sequenceId = createId();
      const frames = await Promise.all(selectedFiles.map(async (file, index): Promise<VehiclePhoto> => ({
        id: createId(), vehicleId: draftId, url: await readImage(file), originalFilename: file.name,
        uploadedAt: new Date().toISOString(), displayOrder: draftPhotos.length + index,
        isPrimary: draftPhotos.length === 0 && index === 0, category: "360 exterior", sizeBytes: file.size,
        sequenceId, frameNumber: index + 1,
      })));
      setDraftPhotos((current) => normalizePhotos([...current, ...frames]));
      setFormError("");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The selected 360° frames could not be displayed.");
    } finally {
      input.value = "";
    }
  }

  async function replacePhoto(photoId: string, file: File | undefined, input: HTMLInputElement) {
    if (!file) return;
    const photo = draftPhotos.find((item) => item.id === photoId);
    if (!file.type.startsWith("image/")) {
      setFormError("Choose an image file to replace this photo.");
      input.value = "";
      return;
    }
    const totalSize = draftPhotos.reduce((total, item) => total + item.sizeBytes, 0) - (photo?.sizeBytes ?? 0) + file.size;
    if (file.size > MAX_PHOTO_BYTES || totalSize > MAX_TOTAL_PHOTO_BYTES) {
      setFormError("Each photo must be 5 MB or smaller, with a 100 MB total per vehicle.");
      input.value = "";
      return;
    }

    try {
      const url = await readImage(file);
      setDraftPhotos((current) => current.map((item) => item.id === photoId ? { ...item, url, originalFilename: file.name, sizeBytes: file.size, uploadedAt: new Date().toISOString() } : item));
      setFormError("");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "The selected image could not be previewed.");
    } finally {
      input.value = "";
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const year = Number(form.year);
    const mileageKm = Number(form.mileageKm);
    const amount = Number(form.priceAmount);

    if (!form.make.trim() || !form.model.trim()) {
      setFormError("Enter both a vehicle make and model.");
      return;
    }
    if (!Number.isInteger(year) || year < MIN_VEHICLE_YEAR || year > new Date().getFullYear() + 1) {
      setFormError("Enter a valid year of manufacture.");
      return;
    }
    if (categoryGroup !== "equipment" && (!Number.isInteger(mileageKm) || mileageKm < 0)) {
      setFormError("Mileage must be a whole number of kilometres, zero or greater.");
      return;
    }
    if (!sequenceValid) {
      setFormError("The 360° sequence must contain a complete 24, 36 or 48-frame set in order.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0 || (form.currency === "KES" && !Number.isInteger(amount))) {
      setFormError(form.currency === "KES" ? "Enter a positive whole-shilling price." : "Enter a valid price greater than zero.");
      return;
    }

    const vehicleFields = {
      make: form.make.trim(),
      model: form.model.trim(),
      year,
      mileageKm: categoryGroup === "equipment" ? 0 : mileageKm,
      transmission: form.transmission,
      fuelType: form.fuelType,
      bodyType: form.bodyType,
      category: form.category,
      specifications: form.specifications,
      description: form.description.trim(),
      registrationNumber: form.registrationNumber.trim(),
      price: { amount, currency: form.currency },
      status: form.status,
      photos: normalizePhotos(draftPhotos.map((photo) => ({ ...photo, vehicleId: draftId }))),
    };

    if (editingId) {
      updateVehicle(editingId, vehicleFields);
      setFeedback(`${form.make.trim()} ${form.model.trim()} updated in this demo session.`);
    } else {
      const newVehicle: DashboardVehicle = { ...vehicleFields, id: draftId, stock: nextStockCode(vehicles), updated: "Just now", tone: "blue" };
      addVehicle(newVehicle);
      setFeedback(`${form.make.trim()} ${form.model.trim()} added to the demo inventory.`);
    }

    setFormOpen(false);
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("All statuses");
    setYearFilter("All Years");
    setBodyFilter("All body types");
    setCategoryFilter("All categories");
    setMakeFilter("All manufacturers");
    setGrossWeightFilter("Any gross weight");
    setOperatingHoursFilter("Any operating hours");
    setFuelFilter("All fuel types");
    setTransmissionFilter("All transmissions");
    setMileageFilter("Any mileage");
    setPriceFilter("Any price");
  }

  const hasActiveFilters = search || statusFilter !== "All statuses" || categoryFilter !== "All categories" || makeFilter !== "All manufacturers" || grossWeightFilter !== "Any gross weight" || operatingHoursFilter !== "Any operating hours" || yearFilter !== "All Years" || bodyFilter !== "All body types" || fuelFilter !== "All fuel types" || transmissionFilter !== "All transmissions" || mileageFilter !== "Any mileage" || priceFilter !== "Any price";

  return <main className={styles.inventoryPage}>
    <div className={styles.pageIntro}><div><span className={styles.eyebrow}>INVENTORY MANAGEMENT</span><h2>Vehicle inventory</h2><p>Manage the vehicles shown in this fictional dealership workspace.</p></div><button className={styles.primaryButton} type="button" onClick={openAddForm}><DashboardIcon name="plus" size={16} />Add vehicle</button></div>

    <div className={styles.demoNotice} role="note"><span className={styles.noticeMark}>i</span><span>Demo workspace. Listings and photo previews are temporary and reset on a full page reload. Built-in stock photos are illustrative only and do not depict the fictional listed vehicles. Uploaded previews stay in this browser session and are not sent to cloud storage.</span></div>

    <ManufacturerCatalogueManager />

    {feedback && <div className={styles.feedback} role="status"><DashboardIcon name="check" size={16} />{feedback}</div>}

    <section className={`${dashboardStyles.metrics} ${styles.inventoryStats}`} aria-label="Vehicle inventory totals">
      <StatCard label="Total vehicles" count={vehicles.length} tint="blue" />
      <StatCard label="Available" count={availableCount} tint="green" />
      <StatCard label="Reserved" count={reservedCount} tint="amber" />
      <StatCard label="Sold" count={soldCount} tint="violet" />
    </section>

    {formOpen && <section className={styles.formPanel} aria-labelledby="vehicle-form-title">
      <div className={styles.formHeading}><div><span className={styles.eyebrow}>{editingId ? "UPDATE DEMO RECORD" : "NEW DEMO RECORD"}</span><h3 id="vehicle-form-title">{editingId ? "Edit vehicle" : "Add a vehicle"}</h3><p>Fields marked required must be completed before this demo record is added to the shared inventory.</p></div><button className={styles.closeButton} type="button" onClick={closeForm}>Close</button></div>
      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.formGrid}>
          <ManufacturerModelSelector idPrefix="vehicle" fieldClassName={styles.field} make={form.make} model={form.model} manufacturers={manufacturerCatalogue} onMakeChange={(value) => updateField("make", value)} onModelChange={(value) => updateField("model", value)} />
          <div className={styles.field}><label htmlFor="vehicle-category">Vehicle category <span>*</span></label><select id="vehicle-category" required value={form.category} onChange={(event) => { const category = event.target.value as VehicleCategory; setForm((current) => ({ ...current, category, bodyType: category, specifications: {} })); }}><optgroup label="Passenger vehicles">{VEHICLE_CATEGORIES.filter((category) => getVehicleCategoryGroup(category) === "passenger").map((category) => <option key={category}>{category}</option>)}</optgroup><optgroup label="Commercial vehicles">{VEHICLE_CATEGORIES.filter((category) => getVehicleCategoryGroup(category) === "commercial").map((category) => <option key={category}>{category}</option>)}</optgroup><optgroup label="Machinery">{VEHICLE_CATEGORIES.filter((category) => getVehicleCategoryGroup(category) === "equipment").map((category) => <option key={category}>{category}</option>)}</optgroup></select><span className={styles.fieldHint}>Category selection controls the specifications shown below.</span></div>
          <div className={styles.field}><label htmlFor="vehicle-year">Year <span>*</span></label><Suspense fallback={<select id="vehicle-year" value={form.year} disabled><option>{form.year}</option></select>}><VehicleYearSelect id="vehicle-year" includeAllYears={false} value={form.year} onChange={(year) => updateField("year", year)} /></Suspense></div>
          {categoryGroup !== "equipment" && <div className={styles.field}><label htmlFor="vehicle-mileage">Mileage (km) <span>*</span></label><input id="vehicle-mileage" required type="number" inputMode="numeric" min="0" step="1" value={form.mileageKm} onChange={(event) => updateField("mileageKm", event.target.value)} placeholder="e.g. 42000" /></div>}
          <div className={styles.field}><label htmlFor="vehicle-price">Price <span>*</span></label><input id="vehicle-price" required type="number" inputMode="decimal" min="0.01" step={form.currency === "KES" ? "1" : "0.01"} value={form.priceAmount} onChange={(event) => updateField("priceAmount", event.target.value)} placeholder="Enter numeric amount" /></div>
          <div className={styles.field}><label htmlFor="vehicle-currency">Currency <span>*</span></label><select id="vehicle-currency" value={form.currency} onChange={(event) => updateField("currency", event.target.value as VehicleCurrencyCode)}><option value="KES">KES · Kenyan shilling (default)</option><option value="USD">USD · US dollar</option><option value="EUR">EUR · Euro</option><option value="GBP">GBP · Pound sterling</option><option value="JPY">JPY · Japanese yen</option><option value="CNY">CNY · Chinese yuan</option><option value="INR">INR · Indian rupee</option><option value="AED">AED · UAE dirham</option><option value="ZAR">ZAR · South African rand</option></select></div>
          {categoryGroup !== "equipment" && <><div className={styles.field}><label htmlFor="vehicle-transmission">Transmission</label><input id="vehicle-transmission" value={form.transmission} onChange={(event) => updateField("transmission", event.target.value)} placeholder="e.g. Automatic or manual" /></div><div className={styles.field}><label htmlFor="vehicle-fuel">Fuel type</label><input id="vehicle-fuel" value={form.fuelType} onChange={(event) => updateField("fuelType", event.target.value)} placeholder="e.g. Diesel, hybrid or electric" /></div></>}
          {specificationFields.map((field) => <div className={`${styles.field} ${field.inputType === "textarea" ? styles.fullWidth : ""}`} key={field.key}><label htmlFor={`spec-${field.key}`}>{field.label}{field.unit && <small>({field.unit})</small>}</label>{field.inputType === "textarea" ? <textarea id={`spec-${field.key}`} rows={3} value={String(form.specifications[field.key] ?? "")} onChange={(event) => updateSpecification(field.key, event.target.value, field.inputType)} placeholder={field.hint ?? "Optional, documented details"} /> : <input id={`spec-${field.key}`} type={field.inputType} min={field.inputType === "number" ? "0" : undefined} step={field.inputType === "number" ? "any" : undefined} value={String(form.specifications[field.key] ?? "")} onChange={(event) => updateSpecification(field.key, event.target.value, field.inputType)} placeholder={field.hint ?? "Optional"} />}{field.hint && field.inputType === "textarea" && <span className={styles.fieldHint}>{field.hint}</span>}</div>)}
          <div className={styles.field}><label htmlFor="vehicle-body">Body style or configuration</label><input id="vehicle-body" value={form.bodyType} onChange={(event) => updateField("bodyType", event.target.value)} placeholder="e.g. Saloon, tipper, tractor" /></div>
          <div className={styles.field}><label htmlFor="vehicle-status">Availability status <span>*</span></label><select id="vehicle-status" value={form.status} onChange={(event) => updateField("status", event.target.value as DashboardVehicleStatus)}><option>Available</option><option>Reserved</option><option>Sold</option></select></div>
          <div className={`${styles.field} ${styles.fullWidth}`}><label htmlFor="vehicle-registration">Registration details <small>Optional</small></label><input id="vehicle-registration" value={form.registrationNumber} onChange={(event) => updateField("registrationNumber", event.target.value)} placeholder="Add a registration number if appropriate" /></div>
          <div className={`${styles.field} ${styles.fullWidth}`}><label htmlFor="vehicle-description">Description</label><textarea id="vehicle-description" rows={4} maxLength={1200} value={form.description} onChange={(event) => updateField("description", event.target.value)} placeholder="Add documented vehicle details for dealership staff and future marketplace listings." /><span className={styles.fieldHint}>Use verified vehicle information. Demo descriptions are not checked against vehicle records.</span></div>
        </div>

        <section className={styles.photoSection} aria-labelledby="vehicle-photos-heading">
          <div className={styles.photoSectionHeading}><div><h4 id="vehicle-photos-heading">Vehicle photography</h4><p>Standard photos and validated 360° sequences stay in this browser session only. Numbered frame filenames sort ascending; without frame numbers, the selected file order is used.</p></div><span className={styles.photoCount}>{draftPhotos.filter((photo) => photo.category !== "360 exterior").length} stills · {sequenceFrames.length} frames</span></div>
          <div className={styles.uploadActions}>
            <label className={styles.filterField}><span>Photo group</span><select value={photoCategory} onChange={(event) => setPhotoCategory(event.target.value as VehiclePhotoCategory)}>{PHOTO_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className={styles.uploadButton}><DashboardIcon name="plus" size={15} />Choose photos<input className={styles.visuallyHiddenFile} type="file" accept="image/*" multiple disabled={draftPhotos.filter((photo) => photo.category !== "360 exterior").length >= MAX_STANDARD_PHOTOS} onChange={(event: ChangeEvent<HTMLInputElement>) => void addPhotos(event.currentTarget.files, event.currentTarget, photoCategory)} /></label>
            <label className={styles.uploadButton}><DashboardIcon name="car" size={15} />Use camera<input className={styles.visuallyHiddenFile} type="file" accept="image/*" capture="environment" disabled={draftPhotos.filter((photo) => photo.category !== "360 exterior").length >= MAX_STANDARD_PHOTOS} onChange={(event: ChangeEvent<HTMLInputElement>) => void addPhotos(event.currentTarget.files, event.currentTarget, photoCategory)} /></label>
            <label className={styles.uploadButton}><DashboardIcon name="inventory" size={15} />Add 360° sequence<input className={styles.visuallyHiddenFile} type="file" accept="image/*" multiple disabled={Boolean(existingSequence)} aria-label="Choose 24, 36 or 48 ordered 360 degree exterior image frames" onChange={(event: ChangeEvent<HTMLInputElement>) => void add360Sequence(event.currentTarget.files, event.currentTarget)} /></label>
            <span className={styles.uploadLimit}>Stills: 30 maximum · 360°: 24, 36 or 48 frames · 5 MB each · 100 MB total</span>
          </div>
          {existingSequence && <><p className={sequenceValid ? styles.fieldHint : styles.formError} role={sequenceValid ? undefined : "alert"}>{sequenceValid ? `Complete ${sequenceFrames.length}-frame rotation loaded. Drag the preview or use the rotation controls.` : "The 360° sequence is incomplete and will only be available as still photos."}</p><VehicleImageViewer photos={draftPhotos} vehicleName={`${form.make} ${form.model}`} /></>}
          {draftPhotos.length > 0 ? <div className={styles.photoGrid}>{draftPhotos.map((photo, index) => <PhotoCard key={photo.id} photo={photo} index={index} count={photo.sequenceId ? sequenceFrames.length : draftPhotos.length} onCategory={(category) => setDraftPhotos((current) => current.map((item) => item.id === photo.id ? { ...item, category } : item))} onPrimary={() => setDraftPhotos((current) => normalizePhotos(current.map((item) => ({ ...item, isPrimary: item.id === photo.id }))))} onMove={(direction) => setDraftPhotos((current) => { const target = index + direction; if (target < 0 || target >= current.length) return current; const next = [...current]; [next[index], next[target]] = [next[target], next[index]]; return normalizePhotos(next); })} onRemove={() => setDraftPhotos((current) => normalizePhotos(current.filter((item) => photo.sequenceId ? item.sequenceId !== photo.sequenceId : item.id !== photo.id)))} onReplace={(file, input) => void replacePhoto(photo.id, file, input)} />)}</div> : <div className={styles.emptyPhotos}><DashboardIcon name="car" size={22} /><span>No vehicle photos selected.</span><small>Add photographs or a complete 360° sequence to preview them here.</small></div>}
        </section>

        {formError && <p className={styles.formError} role="alert">{formError}</p>}
        <div className={styles.formFooter}><span>Changes are temporary and will reset on a full reload.</span><div><button type="button" className={styles.cancelButton} onClick={closeForm}>Cancel</button><button type="submit" className={styles.primaryButton}><DashboardIcon name="check" size={15} />{editingId ? "Update demo vehicle" : "Add demo vehicle"}</button></div></div>
      </form>
    </section>}

    <section className={styles.listPanel} aria-labelledby="vehicle-list-heading">
      <div className={styles.listHeading}><div><span className={styles.eyebrow}>YOUR STOCK</span><h3 id="vehicle-list-heading">Vehicle listings <span>{filteredVehicles.length}</span></h3><p>All records below are fictional demonstration data.</p></div><div className={styles.listActions}><label className={styles.searchBox}><DashboardIcon name="inventory" size={16} /><span className={styles.visuallyHidden}>Search make or model</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search make or model" /></label></div></div>
      <div className={styles.filters}>
        <label className={styles.filterField}><span>Status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option><option>Available</option><option>Reserved</option><option>Sold</option></select></label>
        <label className={styles.filterField}><span>Vehicle category</span><select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option>All categories</option>{VEHICLE_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className={styles.filterField}><span>Manufacturer</span><select value={makeFilter} onChange={(event) => setMakeFilter(event.target.value)}><option>All manufacturers</option>{[...new Set(vehicles.map((vehicle) => vehicle.make))].sort().map((make) => <option key={make}>{make}</option>)}</select></label>
        <label className={styles.filterField}><span>Year</span><Suspense fallback={<select value="All Years" disabled><option>All Years</option></select>}><VehicleYearSelect id="vehicle-year-filter" value={yearFilter} onChange={setYearFilter} /></Suspense></label>
        <label className={styles.filterField}><span>Gross vehicle weight</span><select value={grossWeightFilter} onChange={(event) => setGrossWeightFilter(event.target.value)}><option>Any gross weight</option><option>Under 7,500 kg</option><option>7,500–18,000 kg</option><option>Over 18,000 kg</option></select></label>
        <label className={styles.filterField}><span>Operating hours</span><select value={operatingHoursFilter} onChange={(event) => setOperatingHoursFilter(event.target.value)}><option>Any operating hours</option><option>Under 1,000 hours</option><option>1,000–5,000 hours</option><option>Over 5,000 hours</option></select></label>
        <label className={styles.filterField}><span>Body type</span><select value={bodyFilter} onChange={(event) => setBodyFilter(event.target.value)}><option>All body types</option>{[...new Set(vehicles.map((vehicle) => vehicle.bodyType))].sort().map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className={styles.filterField}><span>Fuel type</span><select value={fuelFilter} onChange={(event) => setFuelFilter(event.target.value)}><option>All fuel types</option>{[...new Set(vehicles.map((vehicle) => vehicle.fuelType))].sort().map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className={styles.filterField}><span>Transmission</span><select value={transmissionFilter} onChange={(event) => setTransmissionFilter(event.target.value)}><option>All transmissions</option>{[...new Set(vehicles.map((vehicle) => vehicle.transmission))].sort().map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className={styles.filterField}><span>Mileage</span><select value={mileageFilter} onChange={(event) => setMileageFilter(event.target.value)}><option>Any mileage</option><option>Under 25,000 km</option><option>25,000–60,000 km</option><option>Over 60,000 km</option></select></label>
        <label className={styles.filterField}><span>Price</span><select value={priceFilter} onChange={(event) => setPriceFilter(event.target.value)}><option>Any price</option><option>Under KSh 5 million</option><option>KSh 5–10 million</option><option>Over KSh 10 million</option></select></label>
        {hasActiveFilters && <button className={styles.clearFilters} type="button" onClick={clearFilters}>Clear filters</button>}
      </div>

      {filteredVehicles.length > 0 ? <div className={styles.vehicleList}>{filteredVehicles.map((vehicle) => {
        const primaryPhoto = vehicle.photos.find((photo) => photo.isPrimary) ?? vehicle.photos[0];
        const usage = getVehicleCategoryGroup(vehicle.category) === "equipment"
          ? `${vehicle.specifications.operatingHours ?? "Hours not supplied"} operating hours`
          : `${vehicle.mileageKm.toLocaleString("en-KE")} km`;
        return <article className={styles.vehicleCard} key={vehicle.id}>
          <div className={`${styles.vehicleCover} ${!primaryPhoto ? styles.coverPlaceholder : ""}`} style={primaryPhoto ? { backgroundImage: `url("${primaryPhoto.url}")` } : undefined} role={primaryPhoto ? "img" : undefined} aria-label={primaryPhoto ? `Illustrative stock photo for fictional ${vehicleName(vehicle)} listing` : undefined}>{primaryPhoto?.originalFilename === "illustrative-stock-photo.webp" && <span className={styles.illustrativePhoto}>ILLUSTRATIVE PHOTO</span>}{!primaryPhoto && <><DashboardIcon name="car" size={28} /><span>NO PHOTO</span></>}</div>
          <div className={styles.vehicleInfo}><div className={styles.vehicleTitle}><div><span className={styles.stockLabel}>{vehicle.stock} · {vehicle.year}</span><h4>{vehicleName(vehicle)}</h4><p>{vehicle.category} · {usage} · {vehicle.transmission} · {vehicle.fuelType}</p></div><StatusBadge status={vehicle.status} /></div>
            <div className={styles.vehicleBottom}><div className={styles.vehiclePrice}>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}<small>{vehicle.photos.length} photo{vehicle.photos.length === 1 ? "" : "s"} · Updated {vehicle.updated.toLocaleLowerCase()}</small></div><div className={styles.vehicleActions}><label className={styles.statusControl}><span className={styles.visuallyHidden}>Status for {vehicleName(vehicle)}</span><select value={vehicle.status} onChange={(event) => { const status = event.target.value as DashboardVehicleStatus; updateVehicleStatus(vehicle.id, status); setFeedback(`${vehicleName(vehicle)} status changed to ${status}.`); }}><option>Available</option><option>Reserved</option><option>Sold</option></select></label><button className={styles.editButton} type="button" onClick={() => openEditForm(vehicle)}><DashboardIcon name="check" size={14} />Edit</button></div></div>
          </div>
        </article>;
      })}</div> : <div className={styles.emptyResults}><DashboardIcon name="inventory" size={24} /><h4>No vehicles match these filters</h4><p>Try another search or clear the filters to see all demo listings.</p><button className={styles.secondaryButton} type="button" onClick={clearFilters}>Clear filters</button></div>}
    </section>
  </main>;
}
