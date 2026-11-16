import type { DashboardVehicle } from "@/app/dashboard/DashboardDataProvider";
import { getVehicleCategoryGroup } from "@/data/vehicle-categories";
import type { VehicleCategory, VehicleSpecifications } from "@/data/vehicle-categories";
import type { VehicleCurrencyCode } from "@/app/dashboard/DashboardDataProvider";

export type MarketplaceVehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  price: { amount: number; currency: VehicleCurrencyCode };
  mileageKm?: number;
  operatingHours?: number;
  transmission: string;
  fuelType: string;
  bodyType: string;
  category: VehicleCategory;
  specifications: VehicleSpecifications;
  image: string;
  imageDescription: string;
  imageIsIllustrative: boolean;
  photos: DashboardVehicle["photos"];
};

/** Only available, photo-documented records are exposed to the public demo catalogue. */
export function toMarketplaceVehicle(vehicle: DashboardVehicle): MarketplaceVehicle | null {
  if (vehicle.status !== "Available") return null;
  const photos = [...vehicle.photos].sort((a, b) => a.displayOrder - b.displayOrder);
  const primaryPhoto = photos.find((photo) => photo.isPrimary) ?? photos[0];
  if (!primaryPhoto) return null;
  const isEquipment = getVehicleCategoryGroup(vehicle.category) === "equipment";
  const illustrative = primaryPhoto.url.startsWith("/images/demo/");
  return {
    id: vehicle.id,
    make: vehicle.make,
    model: vehicle.model,
    year: vehicle.year,
    price: vehicle.price,
    mileageKm: isEquipment ? undefined : vehicle.mileageKm,
    operatingHours: typeof vehicle.specifications.operatingHours === "number" ? vehicle.specifications.operatingHours : undefined,
    transmission: vehicle.transmission,
    fuelType: vehicle.fuelType,
    bodyType: vehicle.bodyType,
    category: vehicle.category,
    specifications: vehicle.specifications,
    image: primaryPhoto.url,
    imageDescription: illustrative ? `Illustrative stock photograph, not the listed fictional ${vehicle.make} ${vehicle.model}.` : `${primaryPhoto.category} photograph supplied with this fictional demonstration listing.`,
    imageIsIllustrative: illustrative,
    photos,
  };
}

