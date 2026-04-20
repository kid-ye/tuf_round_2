"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Interfaces ---

interface Step {
  id: string;
  label: string;
  percent: number;
}

interface MiniDashboardData {
  companyName: string;
  joinedDate: string;
  totalSeats: number;
  activeSeats: number;
  activeLast7Days: boolean;
}

interface ProgressData {
  title: string;
  percentage: number;
  steps: Step[];
}

interface DetailItem {
  id: string;
  label: string;
  value: string;
  isLink?: boolean;
}

interface NotificationData {
  appName: string;
  time: string;
  title: string;
  user: string;
  email: string;
  details: DetailItem[];
}

interface EnrichmentItem {
  id: string;
  label: string;
  value: string;
  highlight?: boolean;
}

interface EnrichmentData {
  badgeText: string;
  items: EnrichmentItem[];
}

interface CRMRow {
  id: string;
  company: string;
  seats: number;
  delta: number;
}

interface CRMData {
  title: string;
  rows: CRMRow[];
}

// --- SVG Icons (Lucide-style, strokeWidth 1.5) ---

const IconActivity = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const IconUsers = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconGlobe = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const IconMapPin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const IconTwitter = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);
const IconDollarSign = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconBell = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const IconUser = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const IconTrendingUp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);
const IconTrendingDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

const enrichmentIconMap: Record<string, React.ReactNode> = {
  website: <IconGlobe />,
  location: <IconMapPin />,
  employees: <IconUsers />,
  twitter: <IconTwitter />,
  funding: <IconDollarSign />,
  qualified: <IconCheck />,
};

const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.1 },
  },
};

// --- Subcomponents ---

const FeatureCard = ({
  title,
  subtitle,
  bgClass,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  bgClass: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    variants={cardVariant}
    className={`group relative overflow-hidden border border-black p-8 transition-colors duration-100 hover:bg-black hover:text-white ${bgClass} ${className}`}
  >
    <div className="relative z-10 w-full md:w-4/5 lg:w-2/3 mb-8">
      <h2 className="text-2xl font-bold mb-2 leading-tight">{title}</h2>
      {subtitle && <p className="text-sm leading-relaxed opacity-70">{subtitle}</p>}
    </div>
    <div className="relative z-0 h-full w-full">{children}</div>
  </motion.div>
);

const MiniDashboardCard = ({ data }: { data: MiniDashboardData }) => (
  <div className="bg-white border border-black p-5 w-64">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-black flex items-center justify-center text-white text-xs font-bold tracking-widest">
        ||||
      </div>
      <div>
        <div className="font-semibold text-black text-sm">{data.companyName}</div>
        <div className="text-xs text-[#525252]">Joined {data.joinedDate}</div>
      </div>
    </div>
    <div className="space-y-3 text-sm">
      {[
        { label: "Total seats", value: data.totalSeats },
        { label: "Active seats", value: data.activeSeats },
        { label: "Active last 7 days", value: data.activeLast7Days ? "True" : "False" },
      ].map(({ label, value }) => (
        <div key={label} className="flex justify-between items-center text-[#525252]">
          <span className="flex items-center gap-2">
            <IconActivity />
            {label}
          </span>
          <span className="font-medium text-black">{value}</span>
        </div>
      ))}
    </div>
  </div>
);

const ProgressCard = ({ data }: { data: ProgressData }) => (
  <div className="bg-white border border-black p-5 w-60">
    <div className="text-sm font-medium text-[#525252] mb-1">{data.title}</div>
    <div className="text-3xl font-bold text-black mb-6">{data.percentage}%</div>
    <div className="space-y-3 text-xs text-[#525252]">
      {data.steps.map((step) => (
        <div key={step.id} className="flex justify-between items-center">
          <span className="w-28 truncate">{step.label}</span>
          <div className="bg-[#E5E5E5] h-1.5 w-20 overflow-hidden">
            <div className="bg-black h-full" style={{ width: `${step.percent}%` }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const NotificationCard = ({ data }: { data: NotificationData }) => (
  <div className="bg-white border border-black p-6 max-w-sm mx-auto left-0 right-0 absolute top-24">
    <div className="flex items-center gap-2 text-xs font-semibold text-[#525252] mb-4">
      <div className="w-5 h-5 bg-black flex items-center justify-center text-white text-[10px]">
        {data.appName.charAt(0)}
      </div>
      <span className="text-black">{data.appName}</span>
      <span className="text-[#525252] font-normal">APP {data.time}</span>
    </div>
    <div className="mb-5">
      <div className="font-bold text-black text-sm flex items-center gap-2">
        <IconBell /> {data.title}
      </div>
      <div className="text-sm text-[#525252] pl-5 mt-1 flex items-center gap-1.5">
        <IconUser />
        {data.user}{" "}
        <a
          href="#"
          className="text-black underline hover:no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-black focus-visible:outline-offset-2"
        >
          {data.email}
        </a>
      </div>
    </div>
    <div className="border-l-2 border-black pl-4 ml-5 grid grid-cols-2 gap-y-4 gap-x-3 text-xs">
      {data.details.map((detail) => (
        <div key={detail.id} className="flex flex-col gap-0.5">
          <div className="font-semibold text-black">{detail.label}:</div>
          {detail.isLink ? (
            <a
              href="#"
              className="text-black underline hover:no-underline truncate focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-black focus-visible:outline-offset-2"
            >
              {detail.value}
            </a>
          ) : (
            <div className="text-[#525252] truncate">{detail.value}</div>
          )}
        </div>
      ))}
    </div>
  </div>
);

const EnrichmentCard = ({ data }: { data: EnrichmentData }) => (
  <div className="bg-white border border-black p-6 absolute mt-4 w-11/12 md:max-w-xs">
    <div className="absolute -top-6 -right-4 w-12 h-12 bg-white border border-black flex items-center justify-center">
      <div className="w-8 h-8 bg-black flex items-center justify-center text-white text-[10px] font-bold tracking-widest">
        ||||
      </div>
    </div>
    <div className="text-xs font-bold text-black flex items-center gap-1.5 mb-5 uppercase tracking-widest">
      <IconCheck /> {data.badgeText}
    </div>
    <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-xs">
      {data.items.map((item) => (
        <div key={item.id} className="flex items-center gap-2">
          <span className="text-black">{enrichmentIconMap[item.id] ?? <IconCheck />}</span>
          <div className="flex flex-col">
            <span className="text-[#525252] text-[10px] uppercase font-medium tracking-wider">
              {item.label}
            </span>
            <span className={`font-medium truncate max-w-[80px] text-black ${item.highlight ? "font-bold" : ""}`}>
              {item.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CRMTableCard = ({ data }: { data: CRMData }) => (
  <div className="bg-white border border-black p-5 absolute bottom-6 right-6 w-3/4 max-w-[280px]">
    <div className="flex justify-between items-center mb-4 pb-3 border-b border-black">
      <span className="font-bold text-sm text-black">{data.title}</span>
      <div className="flex gap-1.5">
        <IconTrendingUp />
        <IconTrendingDown />
      </div>
    </div>
    <table className="w-full text-xs text-left">
      <thead className="text-[#525252]">
        <tr>
          <th className="pb-3 font-medium uppercase tracking-wider text-[10px]">Company</th>
          <th className="pb-3 font-medium uppercase tracking-wider text-[10px]">Active seats</th>
        </tr>
      </thead>
      <tbody className="text-black">
        {data.rows.map((row) => (
          <tr key={row.id} className="border-t border-[#E5E5E5]">
            <td className="py-2.5 flex items-center gap-2 px-1">
              <div className="w-4 h-4 bg-black border border-black" />
              <span className="font-medium">{row.company}</span>
            </td>
            <td className="py-2.5 px-1 font-medium">
              {row.seats}
              <span className="ml-1.5 text-[#525252]">
                ({row.delta > 0 ? "+" : ""}{row.delta})
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// --- Data ---

const dashboardData: MiniDashboardData = {
  companyName: "Intercom",
  joinedDate: "9 Feb 2023",
  totalSeats: 50,
  activeSeats: 22,
  activeLast7Days: true,
};

const progressData: ProgressData = {
  title: "Company activation",
  percentage: 40,
  steps: [
    { id: "signed-up", label: "Signed up", percent: 100 },
    { id: "setup", label: "Setup", percent: 80 },
    { id: "aha-moment", label: "Aha moment", percent: 60 },
    { id: "activated", label: "Activated", percent: 40 },
    { id: "active", label: "Active", percent: 80 },
  ],
};

const notificationData: NotificationData = {
  appName: "June",
  time: "10:36 AM",
  title: "Qualified signup",
  user: "Eoghan McCabe",
  email: "eoghan@intercom.io",
  details: [
    { id: "company-name", label: "Company name", value: "Intercom" },
    { id: "location", label: "Location", value: "Dublin, Ireland" },
    { id: "role", label: "Role", value: "CTO & Co-Founder" },
    { id: "company-website", label: "Company website", value: "intercom.io", isLink: true },
    { id: "company-size", label: "Company size", value: "800" },
    { id: "linkedin", label: "LinkedIn", value: "View profile", isLink: true },
    { id: "funding-amount", label: "Funding amount", value: "33M" },
    { id: "crunchbase", label: "Crunchbase", value: "View company", isLink: true },
  ],
};

const enrichmentData: EnrichmentData = {
  badgeText: "Enriched with AI",
  items: [
    { id: "website", label: "Website", value: "intercom.io" },
    { id: "location", label: "Location", value: "Dublin, IE" },
    { id: "employees", label: "Employees", value: "800" },
    { id: "twitter", label: "Twitter", value: "@intercom" },
    { id: "funding", label: "Funding", value: "$241M" },
    { id: "qualified", label: "Qualified", value: "true", highlight: true },
  ],
};

const crmData: CRMData = {
  title: "CRM",
  rows: [
    { id: "intercom", company: "Intercom", seats: 22, delta: 3 },
    { id: "amie", company: "Amie", seats: 20, delta: -2 },
  ],
};

// --- Section ---

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 md:px-8 lg:px-12 bg-white border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs uppercase tracking-widest text-[#525252] font-medium mb-12">
          What we automate
        </p>

        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 relative"
        >
          <FeatureCard
            title="We automatically generate reports for each of your customers"
            bgClass="bg-white min-h-[460px]"
          >
            <div className="absolute right-0 top-32 flex flex-col md:flex-row gap-6 mr-[-20px] md:mr-[-80px] pointer-events-none">
              <div className="relative z-10 w-full md:w-auto mt-4 md:mt-24 ml-4 md:ml-0">
                <ProgressCard data={progressData} />
              </div>
              <div className="relative z-20 w-full md:w-auto -mt-10 md:mt-0 ml-10 md:ml-0">
                <MiniDashboardCard data={dashboardData} />
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Automatic enrichment"
            subtitle="Automatically enrich your customers profiles and their users powered by GPT"
            bgClass="bg-white min-h-[380px] md:mt-16"
          >
            <div className="relative h-64 md:h-full mt-8 md:mt-0 pointer-events-none">
              <EnrichmentCard data={enrichmentData} />
            </div>
          </FeatureCard>

          <FeatureCard
            title="Celebrate milestones"
            subtitle="Instant alerts and weekly digests to keep your team aligned and celebrate wins"
            bgClass="bg-white min-h-[500px]"
          >
            <div className="relative h-64 md:h-full mt-4 pointer-events-none">
              <NotificationCard data={notificationData} />
            </div>
          </FeatureCard>

          <FeatureCard
            title="Integrated with your CRM"
            subtitle="Connect June to your CRM and sync product usage data with your CS and sales teams"
            bgClass="bg-white min-h-[400px] md:mt-[-50px]"
          >
            <CRMTableCard data={crmData} />
          </FeatureCard>

          <div className="col-span-1 md:col-span-2 flex flex-wrap items-center gap-4 pt-6 pb-2">
            <div className="flex flex-wrap gap-3">
              <span className="bg-white border border-black px-3 py-1.5 flex items-center gap-1.5 text-[10px] font-semibold text-black uppercase tracking-widest">
                <IconActivity /> Last seen
                <span className="border border-black px-1.5 py-0.5 ml-1">today</span>
              </span>
              <span className="bg-white border border-black px-3 py-1.5 flex items-center gap-1.5 text-[10px] font-semibold text-black uppercase tracking-widest">
                <IconCheck /> Activated
                <span className="border border-black px-1.5 py-0.5 ml-1">true</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="italic text-[#525252] text-lg font-serif tracking-wide whitespace-nowrap -rotate-3 inline-block">
                Also done for you
              </span>
              <svg width="40" height="40" viewBox="0 0 100 60" fill="none" className="stroke-[#525252] stroke-[3px] mt-2">
                <path d="M10 10 Q 30 50, 80 40" strokeLinecap="round" />
                <path d="M60 25 L 85 40 L 70 55" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
