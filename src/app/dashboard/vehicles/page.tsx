import type { Metadata } from "next";
import VehicleInventoryClient from "./VehicleInventoryClient";

export const metadata: Metadata = {
  title: "Vehicle Inventory | MACCHINA Automotive",
  description: "Manage fictional demonstration vehicles in the MACCHINA Automotive dealership workspace.",
};

export default function VehicleInventoryPage() {
  return <VehicleInventoryClient />;
}
