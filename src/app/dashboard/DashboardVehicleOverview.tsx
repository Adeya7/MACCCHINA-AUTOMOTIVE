"use client";

import Link from "next/link";
import { formatCurrency } from "@/lib/currency";
import { getVehicleCategoryGroup } from "@/data/vehicle-categories";
import { useDashboardData } from "./DashboardDataProvider";
import { DashboardIcon } from "./DashboardShell";
import type { DashboardIconName } from "./DashboardShell";
import styles from "./dashboard.module.css";

function MetricCard({ label, value, note, icon, tint }: { label: string; value: string; note: string; icon: DashboardIconName; tint: string }) {
  return <article className={styles.metricCard}><div className={styles.metricTop}><span>{label}</span><span className={`${styles.metricIcon} ${styles[tint]}`}><DashboardIcon name={icon} size={17} /></span></div><div className={styles.metricValue}>{value}</div><div className={styles.metricNote}>{note}</div></article>;
}

function StatusBadge({ status, tone }: { status: string; tone: string }) {
  return <span className={`${styles.statusBadge} ${styles[tone]}`}><span />{status}</span>;
}

export function DashboardMetrics() {
  const { vehicles } = useDashboardData();
  const availableCount = vehicles.filter((vehicle) => vehicle.status === "Available").length;
  const soldCount = vehicles.filter((vehicle) => vehicle.status === "Sold").length;

  return <section className={styles.metrics} aria-label="Dealership summary">
    <MetricCard label="Total vehicles" value={String(vehicles.length)} note="Fictional demo records" icon="inventory" tint="blue" />
    <MetricCard label="Available vehicles" value={String(availableCount)} note="Available in demo inventory" icon="car" tint="green" />
    <MetricCard label="Vehicles sold" value={String(soldCount)} note="Sold in demo inventory" icon="check" tint="violet" />
    <MetricCard label="Customer enquiries" value="—" note="No CRM data connected" icon="enquiries" tint="amber" />
  </section>;
}

export function DashboardVehicleTable() {
  const { vehicles } = useDashboardData();

  return <section id="inventory" className={`${styles.panel} ${styles.listingsPanel}`}>
    <div className={styles.panelHeader}><div><span className={styles.panelEyebrow}>YOUR LATEST STOCK</span><h2>Recent vehicle listings</h2><p className={styles.panelDescription}>Fictional demonstration inventory for preview purposes.</p></div><Link className={styles.panelAction} href="/dashboard/vehicles">View inventory <DashboardIcon name="arrow" size={14} /></Link></div>
    <div className={styles.tableWrap}><table className={styles.vehicleTable}><thead><tr><th>VEHICLE</th><th>STOCK ID</th><th>STATUS</th><th>PRICE</th><th>UPDATED</th></tr></thead><tbody>{vehicles.slice(0, 6).map((vehicle) => {
      const primaryPhoto = vehicle.photos.find((photo) => photo.isPrimary) ?? vehicle.photos[0];

      const usage = getVehicleCategoryGroup(vehicle.category) === "equipment" ? `${vehicle.specifications.operatingHours ?? "Hours not supplied"} hours` : `${vehicle.mileageKm.toLocaleString("en-KE")} km`;
      return <tr key={vehicle.stock}>
        <td data-label="Vehicle"><div className={styles.vehicleCell}><span className={`${styles.vehicleThumb} ${styles[vehicle.tone]}`} style={primaryPhoto ? { backgroundImage: `url("${primaryPhoto.url}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} role={primaryPhoto ? "img" : undefined} aria-label={primaryPhoto ? `${primaryPhoto.url.startsWith("/images/demo/") ? "Illustrative stock photo" : "Dealership supplied photo"} for fictional ${vehicle.make} ${vehicle.model} listing` : undefined}>{!primaryPhoto && <DashboardIcon name="car" size={21} />}</span><span><strong>{vehicle.make} {vehicle.model}</strong><small>{vehicle.year} · {usage}</small></span></div></td>
        <td data-label="Stock ID" className={styles.stockId}>{vehicle.stock}</td>
        <td data-label="Status"><StatusBadge status={vehicle.status} tone={vehicle.status === "Available" ? "green" : vehicle.status === "Sold" ? "red" : "amber"} /></td>
        <td data-label="Price" className={styles.price}>{formatCurrency(vehicle.price.amount, vehicle.price.currency)}</td>
        <td data-label="Updated" className={styles.updated}>{vehicle.updated}</td>
      </tr>;
    })}</tbody></table></div>
    <div className={styles.tableFoot}><span><span className={styles.demoDot} />Demo listings · changes reset on full page reload</span><Link href="/dashboard/vehicles">See all vehicles <DashboardIcon name="arrow" size={14} /></Link></div>
  </section>;
}

export function DashboardAnalytics() {
  const { vehicles } = useDashboardData();
  const total = vehicles.length;
  const categories = [
    { label: "Available", tone: "blueBar", count: vehicles.filter((vehicle) => vehicle.status === "Available").length },
    { label: "Reserved", tone: "violetBar", count: vehicles.filter((vehicle) => vehicle.status === "Reserved").length },
    { label: "Sold", tone: "navyBar", count: vehicles.filter((vehicle) => vehicle.status === "Sold").length },
  ];
  const bodyTypes = [...new Set(vehicles.map((vehicle) => vehicle.category))].slice(0, 4).map((label) => ({
    label,
    count: vehicles.filter((vehicle) => vehicle.category === label).length,
  }));

  return <section id="analytics" className={styles.panel}><div className={styles.panelHeader}><div><span className={styles.panelEyebrow}>DEMO DATA ONLY</span><h2>Inventory performance</h2></div><span className={styles.demoPill}>FICTIONAL</span></div><div className={styles.chartCaption}><strong>Vehicle status mix</strong><span>Sample distribution</span></div><div className={styles.barList}>{categories.map((category) => {
    const percentage = total ? (category.count / total) * 100 : 0;
    return <div className={styles.barRow} key={category.label}><span>{category.label}</span><div className={styles.barTrack}><span className={`${styles.barFill} ${styles[category.tone]}`} style={{ width: `${percentage}%` }} /></div><strong>{Math.round(percentage)}%</strong></div>;
  })}</div><div className={styles.chartCaption}><strong>Vehicle category mix</strong><span>{total} sample listings</span></div><div className={styles.barList}>{bodyTypes.map((category) => <div className={styles.barRow} key={category.label}><span>{category.label}</span><div className={styles.barTrack}><span className={`${styles.barFill} ${styles.blueBar}`} style={{ width: `${total ? (category.count / total) * 100 : 0}%` }} /></div><strong>{category.count}</strong></div>)}</div><div className={styles.salesPlaceholder}><span>SALES ANALYTICS</span><strong>Not connected</strong><p>Revenue and sales trends require verified dealership records.</p></div><div className={styles.panelNote}>Inventory charts describe this fictional demo dataset only. No business results are represented.</div></section>;
}

export function DashboardVehicleCountLabel() {
  const { vehicles } = useDashboardData();
  return <>{vehicles.length} sample vehicle records</>;
}
