import type { Metadata } from "next";
import VehicleDetailClient from "./VehicleDetailClient";

export const metadata: Metadata = {
  title: "Vehicle Details | MACCHINA Automotive",
  description: "Review vehicle information and prepare a demonstration buyer enquiry with MACCHINA Automotive.",
};

export default async function VehicleDetailPage({ params }: { params: Promise<{ vehicleId: string }> }) {
  const { vehicleId } = await params;
  return <VehicleDetailClient vehicleId={vehicleId} />;
}
