import type { Metadata } from "next";
import CommercialVehicleDiscovery from "./CommercialVehicleDiscovery";

export const metadata: Metadata = {
  title: "Trucks & Commercial Vehicles | MACCHINA Automotive",
  description: "Search fictional truck, pickup and commercial vehicle listings in the MACCHINA Automotive demonstration catalogue.",
};

export default function CommercialVehiclesPage() {
  return <CommercialVehicleDiscovery />;
}
