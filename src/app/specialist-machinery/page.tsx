import type { Metadata } from "next";
import CommercialVehicleDiscovery from "@/app/commercial-vehicles/CommercialVehicleDiscovery";

export const metadata: Metadata = {
  title: "Specialist Machinery | MACCHINA Automotive",
  description: "Browse construction equipment and agricultural machinery in the MACCHINA Automotive marketplace demonstration.",
};

export default function SpecialistMachineryPage() {
  return <CommercialVehicleDiscovery group="equipment" />;
}
