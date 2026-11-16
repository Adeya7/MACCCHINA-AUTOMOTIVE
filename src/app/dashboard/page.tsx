import type { Metadata } from "next";
import Link from "next/link";
import { DashboardAnalytics, DashboardVehicleCountLabel, DashboardVehicleTable, DashboardMetrics } from "./DashboardVehicleOverview";
import { DashboardIcon } from "./DashboardShell";
import styles from "./dashboard.module.css";

export const metadata: Metadata = {
  title: "Dealership Dashboard | MACCHINA Automotive",
  description: "A demonstration workspace for MACCHINA Automotive dealership teams.",
};

const activity = [
  { icon: "inventory" as const, title: "Sample listing added", detail: "Toyota Corolla Cross Hybrid · Demo record", time: "Today", tone: "blue" },
  { icon: "passport" as const, title: "Trust Passport preview opened", detail: "Sample interaction · Demo record", time: "Earlier", tone: "violet" },
  { icon: "check" as const, title: "Demo vehicle status updated", detail: "Porsche Taycan 4S · Sample event", time: "Yesterday", tone: "green" },
];

function ActivityPanel() {
  return <section id="overview-activity" className={styles.panel}><div className={styles.panelHeader}><div><span className={styles.panelEyebrow}>SAMPLE EVENTS · ILLUSTRATIVE</span><h2>Recent activity</h2></div><a href="#enquiries" className={styles.panelAction}>Enquiry tools <DashboardIcon name="arrow" size={14} /></a></div><div className={styles.activityList}>{activity.map((item) => <article className={styles.activityItem} key={item.title}><span className={`${styles.activityIcon} ${styles[item.tone]}`}><DashboardIcon name={item.icon} size={16} /></span><div className={styles.activityCopy}><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.time}</time></article>)}</div><a href="#enquiries" className={styles.activityFooter}>Explore enquiry tools <DashboardIcon name="arrow" size={14} /></a></section>;
}

function PassportPanel() {
  return <section id="passports" className={`${styles.panel} ${styles.passportPanel}`}><div className={styles.panelHeader}><div><span className={styles.panelEyebrow}>TRUST, MADE VISIBLE</span><h2>Vehicle Trust Passports</h2></div><span className={styles.demoPill}>DEMO PREVIEW</span></div><div className={styles.passportSummary}><span className={styles.passportGraphic}><DashboardIcon name="passport" size={23} /></span><div><strong>Clarity behind every listing</strong><p>Review vehicle records and share a clearer picture with every buyer.</p></div></div><div className={styles.passportFoot}><span><DashboardVehicleCountLabel /></span><a href="#inventory">Explore inventory <DashboardIcon name="arrow" size={13} /></a></div></section>;
}

function EnquiriesPanel() {
  return <section id="enquiries" className={`${styles.panel} ${styles.enquiriesEmpty}`}><div className={styles.panelHeader}><div><span className={styles.panelEyebrow}>CUSTOMER RELATIONSHIPS</span><h2>Enquiries & response analytics</h2><p className={styles.panelDescription}>Live customer records are not connected in this demonstration.</p></div><span className={styles.placeholderLabel}>NOT CONNECTED</span></div><div className={styles.enquiryEmptyBody}><span className={styles.enquiryEmptyIcon}><DashboardIcon name="enquiries" size={21} /></span><div><strong>Customer enquiry tools are ready to connect</strong><p>Enquiry volume, response times and conversion trends will appear here when connected to dealership data.</p></div></div><div className={styles.panelNote}>No customer names or personal records are included in this demo workspace.</div></section>;
}

function SettingsPanel() {
  return <section id="settings" className={styles.settingsPanel}><span className={styles.settingsIcon}><DashboardIcon name="settings" size={18} /></span><div><strong>Settings preview</strong><p>Dealership preferences are not connected in this demonstration.</p></div><span className={styles.placeholderLabel}>NOT CONNECTED</span></section>;
}

function QuickActions() {
  return <div className={styles.quickActions}><Link className={styles.addAction} href="/dashboard/vehicles"><DashboardIcon name="plus" size={16} />Add vehicle</Link><a className={styles.secondaryAction} href="#enquiries">View enquiries <DashboardIcon name="arrow" size={15} /></a></div>;
}

export default function DashboardPage() {
  return <main id="overview" className={styles.dashboardMain}>
    <section className={styles.welcomePanel}><div><span className={styles.panelEyebrow}>MACCHINA AUTOMOTIVE / DEALERSHIP OVERVIEW</span><h2>Your workspace, in focus</h2><p>Review temporary demonstration inventory and explore the platform tools.</p></div><span className={styles.welcomeBadge}><span className={styles.demoDot} />DEMO WORKSPACE</span></section>
    <div className={styles.overviewToolbar}><div><span className={styles.demoPill}><span className={styles.demoDot} />DEMO DATA · RESETS ON FULL PAGE RELOAD</span></div><QuickActions /></div>
    <DashboardMetrics />
    <div className={styles.overviewGrid}><ActivityPanel /><PassportPanel /></div>
    <DashboardVehicleTable />
    <div className={styles.lowerGrid}><EnquiriesPanel /><DashboardAnalytics /></div>
    <SettingsPanel />
    <footer className={styles.dashboardFooter}><span>MACCHINA AUTOMOTIVE <b>·</b> DEMO WORKSPACE</span><span>Fictional demonstration data · No live records connected</span><Link href="/">Return to MACCHINA Automotive <DashboardIcon name="arrow" size={13} /></Link></footer>
  </main>;
}
