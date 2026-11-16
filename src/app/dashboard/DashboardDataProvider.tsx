"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { manufacturerCatalogue } from "@/data/manufacturer-catalogue";
import type { VehicleManufacturer } from "@/data/manufacturer-catalogue";
import { inferVehicleCategory } from "@/data/vehicle-categories";
import type { VehicleCategory, VehicleSpecifications } from "@/data/vehicle-categories";

export type DashboardVehicleStatus = "Available" | "Reserved" | "Sold";
export type VehicleCurrencyCode = "KES" | "USD" | "EUR" | "GBP" | "JPY" | "CNY" | "INR" | "AED" | "ZAR";
export type VehiclePhotoCategory =
  | "Exterior"
  | "360 exterior"
  | "Interior"
  | "Front exterior"
  | "Rear exterior"
  | "Left side"
  | "Right side"
  | "Interior dashboard"
  | "Front seats"
  | "Rear seats"
  | "Engine bay"
  | "Wheels and tyres"
  | "Visible defects or damage"
  | "Other";

export type VehiclePhoto = {
  id: string;
  vehicleId: string;
  url: string;
  originalFilename: string;
  uploadedAt: string;
  displayOrder: number;
  isPrimary: boolean;
  category: VehiclePhotoCategory;
  sizeBytes: number;
  storagePath?: string;
  sequenceId?: string;
  frameNumber?: number;
};

export type VehicleSellerInfo = {
  name?: string;
  dealershipName?: string;
  phone?: string;
  email?: string;
  location?: string;
};

export type VehicleTrustEvidence = {
  sellerDeclared?: string[];
  documentSupported?: string[];
  independentlyInspected?: string[];
  notYetVerified?: string[];
};

export type DashboardVehicle = {
  id: string;
  stock: string;
  make: string;
  model: string;
  year: number;
  mileageKm: number;
  transmission: string;
  fuelType: string;
  bodyType: string;
  category: VehicleCategory;
  specifications: VehicleSpecifications;
  description: string;
  location?: string;
  exteriorDetails?: string;
  interiorDetails?: string;
  seller?: VehicleSellerInfo;
  trustEvidence?: VehicleTrustEvidence;
  registrationNumber: string;
  price: { amount: number; currency: VehicleCurrencyCode };
  status: DashboardVehicleStatus;
  updated: string;
  tone: "blue" | "violet" | "silver";
  photos: VehiclePhoto[];
};

function demoPhoto(vehicleId: string, url: string, category: VehiclePhotoCategory = "Front exterior"): VehiclePhoto {
  return {
    id: `${vehicleId}-illustrative-photo`,
    vehicleId,
    url,
    originalFilename: "illustrative-stock-photo.webp",
    uploadedAt: "2026-11-15T00:00:00.000Z",
    displayOrder: 0,
    isPrimary: true,
    category,
    sizeBytes: 0,
  };
}

const initialDemoVehicles = ([
  {
    id: "demo-mc-24018",
    stock: "MC-24018",
    make: "Mercedes-Benz",
    model: "E 300",
    year: 2022,
    mileageKm: 18420,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Saloon",
    description: "A well-presented executive saloon included as fictional demonstration stock.",
    registrationNumber: "",
    price: { amount: 7600000, currency: "KES" },
    status: "Available",
    updated: "Today",
    tone: "blue",
    photos: [demoPhoto("demo-mc-24018", "/images/demo/mercedes-demo.webp")],
  },
  {
    id: "demo-mc-24012",
    stock: "MC-24012",
    make: "BMW",
    model: "X5 xDrive40i",
    year: 2023,
    mileageKm: 12860,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    description: "A premium family SUV included as fictional demonstration stock.",
    registrationNumber: "",
    price: { amount: 11900000, currency: "KES" },
    status: "Reserved",
    updated: "Yesterday",
    tone: "violet",
    photos: [demoPhoto("demo-mc-24012", "/images/demo/bmw-demo.webp")],
  },
  {
    id: "demo-mc-23994",
    stock: "MC-23994",
    make: "Porsche",
    model: "Taycan 4S",
    year: 2022,
    mileageKm: 9240,
    transmission: "Automatic",
    fuelType: "Electric",
    bodyType: "Saloon",
    description: "An electric performance saloon included as fictional demonstration stock.",
    registrationNumber: "",
    price: { amount: 16800000, currency: "KES" },
    status: "Sold",
    updated: "12 Nov 2026",
    tone: "silver",
    photos: [demoPhoto("demo-mc-23994", "/images/demo/porsche-demo.webp")],
  },
  { id: "demo-mc-24024", stock: "MC-24024", make: "Toyota", model: "Corolla Cross Hybrid", year: 2024, mileageKm: 14600, transmission: "CVT", fuelType: "Hybrid", bodyType: "Crossover", description: "Fictional hybrid crossover listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 6150000, currency: "KES" }, status: "Available", updated: "Today", tone: "blue", photos: [demoPhoto("demo-mc-24024", "/images/demo/hero.webp")] },
  { id: "demo-mc-24025", stock: "MC-24025", make: "Honda", model: "Fit e:HEV", year: 2021, mileageKm: 38200, transmission: "CVT", fuelType: "Hybrid", bodyType: "Hatchback", description: "Fictional compact hybrid listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 2850000, currency: "KES" }, status: "Available", updated: "Yesterday", tone: "silver", photos: [demoPhoto("demo-mc-24025", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24026", stock: "MC-24026", make: "Nissan", model: "X-Trail e-POWER", year: 2023, mileageKm: 19100, transmission: "Automatic", fuelType: "Hybrid", bodyType: "SUV", description: "Fictional hybrid SUV listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 8350000, currency: "KES" }, status: "Reserved", updated: "Yesterday", tone: "violet", photos: [demoPhoto("demo-mc-24026", "/images/demo/mercedes-demo.webp")] },
  { id: "demo-mc-24027", stock: "MC-24027", make: "Mazda", model: "Mazda3 Sedan", year: 2020, mileageKm: 44800, transmission: "Automatic", fuelType: "Petrol", bodyType: "Saloon", description: "Fictional saloon listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 3650000, currency: "KES" }, status: "Available", updated: "10 Nov 2026", tone: "silver", photos: [demoPhoto("demo-mc-24027", "/images/demo/hero.webp")] },
  { id: "demo-mc-24028", stock: "MC-24028", make: "Mitsubishi", model: "L200 Double Cab", year: 2022, mileageKm: 28700, transmission: "Automatic", fuelType: "Diesel", bodyType: "Pickup truck", description: "Fictional commercial pickup listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 6950000, currency: "KES" }, status: "Available", updated: "09 Nov 2026", tone: "blue", photos: [demoPhoto("demo-mc-24028", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24029", stock: "MC-24029", make: "Ford", model: "Ranger Wildtrak", year: 2023, mileageKm: 22300, transmission: "Automatic", fuelType: "Diesel", bodyType: "Pickup truck", description: "Fictional commercial pickup listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 9250000, currency: "KES" }, status: "Reserved", updated: "08 Nov 2026", tone: "violet", photos: [demoPhoto("demo-mc-24029", "/images/demo/hero.webp")] },
  { id: "demo-mc-24030", stock: "MC-24030", make: "Hyundai", model: "Staria", year: 2022, mileageKm: 31700, transmission: "Automatic", fuelType: "Diesel", bodyType: "Van", description: "Fictional passenger van listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 7450000, currency: "KES" }, status: "Available", updated: "07 Nov 2026", tone: "silver", photos: [demoPhoto("demo-mc-24030", "/images/demo/mercedes-demo.webp")] },
  { id: "demo-mc-24031", stock: "MC-24031", make: "Kia", model: "Carnival", year: 2021, mileageKm: 35600, transmission: "Automatic", fuelType: "Diesel", bodyType: "Minivan", description: "Fictional family minivan listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 6750000, currency: "KES" }, status: "Sold", updated: "06 Nov 2026", tone: "blue", photos: [demoPhoto("demo-mc-24031", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24032", stock: "MC-24032", make: "BMW", model: "M4 Competition", year: 2022, mileageKm: 15400, transmission: "Automatic", fuelType: "Petrol", bodyType: "Coupe", description: "Fictional performance coupe listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 12800000, currency: "KES" }, status: "Available", updated: "05 Nov 2026", tone: "violet", photos: [demoPhoto("demo-mc-24032", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24033", stock: "MC-24033", make: "Porsche", model: "718 Boxster", year: 2021, mileageKm: 11700, transmission: "Automatic", fuelType: "Petrol", bodyType: "Convertible", description: "Fictional convertible listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 14100000, currency: "KES" }, status: "Available", updated: "04 Nov 2026", tone: "silver", photos: [demoPhoto("demo-mc-24033", "/images/demo/porsche-demo.webp")] },
  { id: "demo-mc-24034", stock: "MC-24034", make: "Tesla", model: "Model 3 Long Range", year: 2023, mileageKm: 12800, transmission: "Automatic", fuelType: "Electric", bodyType: "Electric vehicle", description: "Fictional electric vehicle listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 8750000, currency: "KES" }, status: "Reserved", updated: "03 Nov 2026", tone: "blue", photos: [demoPhoto("demo-mc-24034", "/images/demo/porsche-demo.webp")] },
  { id: "demo-mc-24035", stock: "MC-24035", make: "BYD", model: "Seal", year: 2024, mileageKm: 6800, transmission: "Automatic", fuelType: "Electric", bodyType: "Electric vehicle", description: "Fictional electric vehicle listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 7200000, currency: "KES" }, status: "Available", updated: "02 Nov 2026", tone: "silver", photos: [demoPhoto("demo-mc-24035", "/images/demo/hero.webp")] },
  { id: "demo-mc-24036", stock: "MC-24036", make: "Land Rover", model: "Defender 110", year: 2022, mileageKm: 26400, transmission: "Automatic", fuelType: "Diesel", bodyType: "Luxury SUV", description: "Fictional luxury SUV listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 16500000, currency: "KES" }, status: "Sold", updated: "01 Nov 2026", tone: "violet", photos: [demoPhoto("demo-mc-24036", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24037", stock: "MC-24037", make: "Volkswagen", model: "Golf GTI", year: 2021, mileageKm: 31500, transmission: "Automatic", fuelType: "Petrol", bodyType: "Hatchback", description: "Fictional hot hatch listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 4850000, currency: "KES" }, status: "Available", updated: "31 Oct 2026", tone: "blue", photos: [demoPhoto("demo-mc-24037", "/images/demo/mercedes-demo.webp")] },
  { id: "demo-mc-24038", stock: "MC-24038", make: "Isuzu", model: "N-Series NPR", year: 2020, mileageKm: 64200, transmission: "Manual", fuelType: "Diesel", bodyType: "Commercial truck", description: "Fictional commercial truck listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 5900000, currency: "KES" }, status: "Available", updated: "30 Oct 2026", tone: "silver", photos: [demoPhoto("demo-mc-24038", "/images/demo/hero.webp")] },
  { id: "demo-mc-24039", stock: "MC-24039", make: "Renault", model: "Kangoo E-Tech", year: 2023, mileageKm: 9900, transmission: "Automatic", fuelType: "Electric", bodyType: "Commercial van", description: "Fictional electric commercial van listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 6350000, currency: "KES" }, status: "Reserved", updated: "29 Oct 2026", tone: "blue", photos: [demoPhoto("demo-mc-24039", "/images/demo/mercedes-demo.webp")] },
  { id: "demo-mc-24040", stock: "MC-24040", make: "Toyota", model: "HiAce GL", year: 2019, mileageKm: 80200, transmission: "Manual", fuelType: "Diesel", bodyType: "Commercial van", description: "Fictional commercial passenger van listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 4450000, currency: "KES" }, status: "Sold", updated: "28 Oct 2026", tone: "silver", photos: [demoPhoto("demo-mc-24040", "/images/demo/bmw-demo.webp")] },
  { id: "demo-mc-24041", stock: "MC-24041", make: "Toyota", model: "GR Supra", year: 2022, mileageKm: 8900, transmission: "Automatic", fuelType: "Petrol", bodyType: "Sports car", description: "Fictional sports car listing for catalogue and inventory demonstrations.", registrationNumber: "", price: { amount: 9850000, currency: "KES" }, status: "Available", updated: "27 Oct 2026", tone: "violet", photos: [demoPhoto("demo-mc-24041", "/images/demo/hero.webp")] },
] satisfies Omit<DashboardVehicle, "category" | "specifications">[]).map((vehicle): DashboardVehicle => ({ ...vehicle, category: inferVehicleCategory(vehicle.bodyType), specifications: {} }));

type DashboardData = {
  vehicles: DashboardVehicle[];
  addVehicle: (vehicle: DashboardVehicle) => void;
  updateVehicle: (vehicleId: string, updates: Partial<Omit<DashboardVehicle, "id" | "stock">>) => void;
  updateVehicleStatus: (vehicleId: string, status: DashboardVehicleStatus) => void;
  manufacturerCatalogue: VehicleManufacturer[];
  addManufacturer: (manufacturer: VehicleManufacturer) => void;
  addManufacturerModel: (manufacturerName: string, model: string) => void;
  removeManufacturerModel: (manufacturerName: string, model: string) => void;
};

const DashboardDataContext = createContext<DashboardData | null>(null);

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  // Demo data is held in memory only. It resets on a full reload and is never uploaded.
  const [vehicles, setVehicles] = useState<DashboardVehicle[]>(() => initialDemoVehicles.map((vehicle) => ({ ...vehicle, price: { ...vehicle.price }, photos: vehicle.photos.map((photo) => ({ ...photo })) })));
  const [catalogue, setCatalogue] = useState<VehicleManufacturer[]>(() => manufacturerCatalogue.map((manufacturer) => ({ ...manufacturer, aliases: [...manufacturer.aliases], models: [...manufacturer.models] })));

  const addVehicle = useCallback((vehicle: DashboardVehicle) => {
    setVehicles((current) => [...current, vehicle]);
  }, []);

  const updateVehicle = useCallback((vehicleId: string, updates: Partial<Omit<DashboardVehicle, "id" | "stock">>) => {
    setVehicles((current) => current.map((vehicle) => vehicle.id === vehicleId ? { ...vehicle, ...updates, updated: "Just now" } : vehicle));
  }, []);

  const updateVehicleStatus = useCallback((vehicleId: string, status: DashboardVehicleStatus) => {
    updateVehicle(vehicleId, { status });
  }, [updateVehicle]);

  const addManufacturer = useCallback((manufacturer: VehicleManufacturer) => {
    setCatalogue((current) => current.some((item) => item.name.toLocaleLowerCase() === manufacturer.name.toLocaleLowerCase())
      ? current
      : [...current, { ...manufacturer, aliases: [...manufacturer.aliases], models: [...manufacturer.models] }]);
  }, []);

  const addManufacturerModel = useCallback((manufacturerName: string, model: string) => {
    setCatalogue((current) => current.map((manufacturer) => manufacturer.name === manufacturerName && !manufacturer.models.some((item) => item.toLocaleLowerCase() === model.toLocaleLowerCase())
      ? { ...manufacturer, models: [...manufacturer.models, model] }
      : manufacturer));
  }, []);

  const removeManufacturerModel = useCallback((manufacturerName: string, model: string) => {
    setCatalogue((current) => current.map((manufacturer) => manufacturer.name === manufacturerName
      ? { ...manufacturer, models: manufacturer.models.filter((item) => item !== model) }
      : manufacturer));
  }, []);

  const value = useMemo(() => ({ vehicles, addVehicle, updateVehicle, updateVehicleStatus, manufacturerCatalogue: catalogue, addManufacturer, addManufacturerModel, removeManufacturerModel }), [vehicles, addVehicle, updateVehicle, updateVehicleStatus, catalogue, addManufacturer, addManufacturerModel, removeManufacturerModel]);

  return <DashboardDataContext.Provider value={value}>{children}</DashboardDataContext.Provider>;
}

export function useDashboardData() {
  const context = useContext(DashboardDataContext);

  if (!context) {
    throw new Error("useDashboardData must be used within DashboardDataProvider.");
  }

  return context;
}
