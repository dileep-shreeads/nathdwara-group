"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  Award,
  BookOpen,
  Building2,
  Bus,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Download,
  Edit,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Home,
  IndianRupee,
  Info,
  Layers,
  Megaphone,
  Percent,
  Plus,
  RefreshCw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import {
  Badge,
  Button,
  Card,
  Field,
  Input,
  PageHeader,
  Select,
  toast,
} from "@/components/dashboard/ui";
import { inr, inrCompact } from "@/lib/demo/selectors";

interface CourseFeeConfig {
  id: string;
  name: string;
  level: string;
  tuitionFee: number;
  labFee: number;
  cautionDeposit: number;
  examFee: number;
  seats: number;
  installmentsAllowed: boolean;
}

interface HostelFeeConfig {
  type: string;
  annualFee: number;
  messIncluded: boolean;
  occupancy: string;
}

interface TransportRouteConfig {
  route: string;
  stops: string;
  annualFee: number;
}

interface CollegeContentData {
  tagline: string;
  aboutText: string;
  established: number;
  principalName: string;
  principalQualification: string;
  principalMessage: string;
  officialEmail: string;
  helplinePhone: string;
  campusAddress: string;
  courses: CourseFeeConfig[];
  hostel: HostelFeeConfig[];
  transport: TransportRouteConfig[];
  scholarshipSJE: boolean;
  meritWaiverPercent: number;
  girlChildConcessionPercent: number;
  lateFeeDailyFine: number;
}

// Initial Mock Content and Fee Structures for each College
const INITIAL_COLLEGE_CONFIGS: Record<string, CollegeContentData> = {
  niet: {
    tagline: "Premier AICTE Approved Engineering & Technology Institute in Mewar",
    aboutText:
      "Nathdwara Institute of Engineering & Technology (NIET) offers undergraduate B.Tech courses in CSE, AI & Data Science, Civil, Mechanical, and Electrical Engineering affiliated to Rajasthan Technical University (RTU), Kota.",
    established: 2010,
    principalName: "Dr. K. S. Sharma",
    principalQualification: "Ph.D. in Computer Science (IIT Roorkee), M.Tech",
    principalMessage:
      "Welcome to NIET. Our mission is to produce industry-ready engineering professionals through immersive laboratory experiments, industry internships, and ethical technical education.",
    officialEmail: "principal.niet@ngi.edu.in",
    helplinePhone: "+91 95713 45444",
    campusAddress: "NIET Block, Bhanasol–Gadwara Road, Upali Odan, Nathdwara 313301",
    courses: [
      { id: "c-1", name: "B.Tech Computer Science & Engineering", level: "UG", tuitionFee: 78000, labFee: 8000, cautionDeposit: 5000, examFee: 3500, seats: 120, installmentsAllowed: true },
      { id: "c-2", name: "B.Tech Artificial Intelligence & Data Science", level: "UG", tuitionFee: 82000, labFee: 10000, cautionDeposit: 5000, examFee: 3500, seats: 60, installmentsAllowed: true },
      { id: "c-3", name: "B.Tech Civil Engineering", level: "UG", tuitionFee: 65000, labFee: 7000, cautionDeposit: 5000, examFee: 3500, seats: 60, installmentsAllowed: true },
      { id: "c-4", name: "B.Tech Mechanical Engineering", level: "UG", tuitionFee: 65000, labFee: 7000, cautionDeposit: 5000, examFee: 3500, seats: 60, installmentsAllowed: true },
      { id: "c-5", name: "Polytechnic Diploma in Mechanical", level: "Diploma", tuitionFee: 35000, labFee: 4000, cautionDeposit: 3000, examFee: 2000, seats: 60, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Triple Sharing (Non-AC)", annualFee: 65000, messIncluded: true, occupancy: "3 Students" },
      { type: "Double Sharing (AC Premium)", annualFee: 85000, messIncluded: true, occupancy: "2 Students" },
      { type: "Single Deluxe Room", annualFee: 110000, messIncluded: true, occupancy: "1 Student" },
    ],
    transport: [
      { route: "Udaipur City Shuttle", stops: "Delhi Gate, Sukher, Chetak Circle, Amberi", annualFee: 24000 },
      { route: "Rajnagar & Kankroli", stops: "JK Tyre Gate, Bus Stand, Dwar Kankroli", annualFee: 15000 },
      { route: "Nathdwara Local", stops: "Shrinathji Temple, Bus Stand, 100 Feet Road", annualFee: 10000 },
      { route: "Mavli & Fatehnagar", stops: "Mavli Junction, Fatehnagar Chauraha", annualFee: 22000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 15,
    girlChildConcessionPercent: 10,
    lateFeeDailyFine: 50,
  },
  nibm: {
    tagline: "Leading Biotechnology, Computer Applications, Science & Teacher Training Hub",
    aboutText:
      "Nathdwara Institute of Biotechnology & Management (NIBM) is affiliated to Mohanlal Sukhadia University (MLSU), Udaipur and NCTE Jaipur, delivering BCA, B.Sc, M.Sc, and Integrated 4-Year B.Ed courses.",
    established: 2012,
    principalName: "Dr. Vikram Singh Rawat",
    principalQualification: "Ph.D. in Biotechnology, Post-Doc (JNU)",
    principalMessage:
      "At NIBM, we blend research excellence with pedagogical rigor. Our laboratories are recognized across south Rajasthan for botanical and biochemical inquiry.",
    officialEmail: "principal.nibm@ngi.edu.in",
    helplinePhone: "+91 98292 34138",
    campusAddress: "NIBM Academic Block, Upali Odan, Nathdwara, Rajasthan 313301",
    courses: [
      { id: "c-10", name: "BCA (Bachelor of Computer Applications)", level: "UG", tuitionFee: 36000, labFee: 4000, cautionDeposit: 3000, examFee: 2500, seats: 60, installmentsAllowed: true },
      { id: "c-11", name: "B.Sc. (PCM / BZC)", level: "UG", tuitionFee: 28000, labFee: 5000, cautionDeposit: 3000, examFee: 2500, seats: 120, installmentsAllowed: true },
      { id: "c-12", name: "B.Sc. B.Ed. 4-Year Integrated (PTET)", level: "Integrated", tuitionFee: 27000, labFee: 3000, cautionDeposit: 2500, examFee: 2000, seats: 50, installmentsAllowed: true },
      { id: "c-13", name: "B.A. B.Ed. 4-Year Integrated (PTET)", level: "Integrated", tuitionFee: 27000, labFee: 2000, cautionDeposit: 2500, examFee: 2000, seats: 50, installmentsAllowed: true },
      { id: "c-14", name: "M.Sc. Chemistry / Zoology / Mathematics", level: "PG", tuitionFee: 38000, labFee: 6000, cautionDeposit: 4000, examFee: 3000, seats: 40, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Boys Hostel (Non-AC)", annualFee: 60000, messIncluded: true, occupancy: "3 Sharing" },
      { type: "Girls Hostel (Deluxe Wing)", annualFee: 68000, messIncluded: true, occupancy: "2 Sharing" },
    ],
    transport: [
      { route: "Udaipur & Sukher", stops: "Paras Circle, Sukher Bypass", annualFee: 24000 },
      { route: "Kankroli & Rajsamand", stops: "Court Chauraha, Bus Stand", annualFee: 15000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 20,
    girlChildConcessionPercent: 12,
    lateFeeDailyFine: 30,
  },
  nlc: {
    tagline: "Bar Council of India Approved Center for Legal Studies & Advocacy",
    aboutText:
      "Nathdwara Law College (NLC) delivers 3-Year LL.B degree programs affiliated to MLSU Udaipur and Dr. B.R. Ambedkar Law University, Jaipur with active moot courts and legal aid outreach.",
    established: 2014,
    principalName: "Adv. Rajesh Porwal",
    principalQualification: "LL.M, Former Public Prosecutor",
    principalMessage:
      "Justice, ethics, and rigorous statutory interpretation form the bedrock of legal education at NLC. Our students regularly train with senior advocates in district and high courts.",
    officialEmail: "law.college@ngi.edu.in",
    helplinePhone: "+91 94141 88921",
    campusAddress: "NLC Wing, NGI Campus, Upali Odan, Nathdwara 313301",
    courses: [
      { id: "c-20", name: "LL.B. 3-Year Professional Degree", level: "UG Professional", tuitionFee: 32000, labFee: 3000, cautionDeposit: 3000, examFee: 2500, seats: 120, installmentsAllowed: true },
      { id: "c-21", name: "Diploma in Cyber Law & IPR", level: "Diploma", tuitionFee: 18000, labFee: 2000, cautionDeposit: 2000, examFee: 1500, seats: 30, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Standard Non-AC Hostel", annualFee: 58000, messIncluded: true, occupancy: "2 Sharing" },
    ],
    transport: [
      { route: "Udaipur Daily Shuttle", stops: "City Station, Ayad, Sukher", annualFee: 24000 },
      { route: "Nathdwara & Kankroli", stops: "Rajnagar, Nathdwara Chauraha", annualFee: 14000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 10,
    girlChildConcessionPercent: 10,
    lateFeeDailyFine: 40,
  },
  "ayurved-nursing": {
    tagline: "Affiliated to Dr. S.R. Rajasthan Ayurved University, Jodhpur",
    aboutText:
      "Nathdwara College of Ayurved Nursing (NCAN) trains qualified nursing and panchakarma specialists with attached herbal demonstration gardens and clinical hospital tie-ups.",
    established: 2015,
    principalName: "Prof. S. N. Trivedi",
    principalQualification: "M.D. (Ayurveda), B.Sc Nursing",
    principalMessage:
      "Ayurvedic healthcare represents holistic patient well-being. We empower nursing graduates to serve with technical proficiency and compassion.",
    officialEmail: "ayurved.nursing@ngi.edu.in",
    helplinePhone: "+91 95713 45444",
    campusAddress: "NCAN Herbal Wing, Upali Odan, Nathdwara 313301",
    courses: [
      { id: "c-30", name: "B.Sc Ayurveda Nursing (4 Years)", level: "UG", tuitionFee: 55000, labFee: 7000, cautionDeposit: 4000, examFee: 3000, seats: 60, installmentsAllowed: true },
      { id: "c-31", name: "Diploma in Ayurvedic Pharmacy", level: "Diploma", tuitionFee: 30000, labFee: 4000, cautionDeposit: 3000, examFee: 2000, seats: 40, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Girls Nursing Hostel (Mandatory Clinical)", annualFee: 65000, messIncluded: true, occupancy: "2 Sharing" },
    ],
    transport: [
      { route: "District Hospital Shuttle", stops: "Nathdwara Govt Hospital, Rajsamand RK Hospital", annualFee: 16000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 10,
    girlChildConcessionPercent: 15,
    lateFeeDailyFine: 30,
  },
  vdsms: {
    tagline: "Medical Sciences, Paramedical & State Skilling Mission Center",
    aboutText:
      "Vallabh Darshan Society for Medical Science (VDSMS) delivers RPM Council approved paramedical and diagnostic courses including DMLT and healthcare skilling programs.",
    established: 2016,
    principalName: "Dr. Meenakshi Dave",
    principalQualification: "MBBS, MD (Pathology)",
    principalMessage:
      "Paramedical staff form the backbone of clinical diagnostics. VDSMS equips students with hands-on diagnostic automation experience.",
    officialEmail: "vdsms.medical@ngi.edu.in",
    helplinePhone: "+91 98292 34138",
    campusAddress: "VDSMS Medical Wing, Upali Odan, Nathdwara 313301",
    courses: [
      { id: "c-40", name: "DMLT (Diploma in Medical Lab Technology)", level: "Diploma", tuitionFee: 42000, labFee: 6000, cautionDeposit: 3000, examFee: 2500, seats: 50, installmentsAllowed: true },
      { id: "c-41", name: "Diploma in Radiation Technology", level: "Diploma", tuitionFee: 48000, labFee: 8000, cautionDeposit: 4000, examFee: 2500, seats: 40, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Paramedical Campus Hostel", annualFee: 60000, messIncluded: true, occupancy: "3 Sharing" },
    ],
    transport: [
      { route: "Local & Suburbs Shuttle", stops: "Udaipur North, Nathdwara, Rajnagar", annualFee: 18000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 10,
    girlChildConcessionPercent: 10,
    lateFeeDailyFine: 40,
  },
  npiti: {
    tagline: "NCVT New Delhi & Directorate General of Training (DGT) Approved ITI",
    aboutText:
      "Nathdwara Private Industrial Training Institute (NPITI) prepares craftspeople and industrial technicians in Electrician and Fitter trades with 100% industrial placement record.",
    established: 2011,
    principalName: "Er. Ramesh Soni",
    principalQualification: "B.E. (Mechanical), DGT Certified Master Trainer",
    principalMessage:
      "Skilling India begins at the workshop bench. Our trainees operate genuine lathe, CNC, and transformer gear to secure immediate technical appointments.",
    officialEmail: "iti.nathdwara@ngi.edu.in",
    helplinePhone: "+91 95713 45444",
    campusAddress: "NPITI Industrial Training Complex, Upali Odan, Nathdwara 313301",
    courses: [
      { id: "c-50", name: "NCVT Electrician Trade (2 Years)", level: "Vocational", tuitionFee: 24000, labFee: 3000, cautionDeposit: 2000, examFee: 1500, seats: 80, installmentsAllowed: true },
      { id: "c-51", name: "NCVT Fitter Trade (2 Years)", level: "Vocational", tuitionFee: 24000, labFee: 3000, cautionDeposit: 2000, examFee: 1500, seats: 80, installmentsAllowed: true },
    ],
    hostel: [
      { type: "Trainee Hostel", annualFee: 50000, messIncluded: true, occupancy: "4 Sharing" },
    ],
    transport: [
      { route: "Industrial Corridor Route", stops: "Mavli, Relmagra Mining Hub, Nathdwara", annualFee: 14000 },
    ],
    scholarshipSJE: true,
    meritWaiverPercent: 15,
    girlChildConcessionPercent: 20,
    lateFeeDailyFine: 20,
  },
};

export default function CollegeContentManagerPage() {
  const { user, state } = useDashboard();
  const collegesList = state.colleges;

  // Selected College ID (locked for college_admin, selectable for super_admin)
  const [activeCollegeId, setActiveCollegeId] = useState<string>(user.collegeId ?? "niet");
  const [activeTab, setActiveTab] = useState<"fees" | "identity" | "leadership" | "hostel_bus">("fees");

  // Local state for all configs
  const [configs, setConfigs] = useState<Record<string, CollegeContentData>>(INITIAL_COLLEGE_CONFIGS);
  const currentConfig = configs[activeCollegeId] ?? INITIAL_COLLEGE_CONFIGS.niet;
  const currentCollegeMeta = collegesList.find((c) => c.id === activeCollegeId) ?? collegesList[0];

  // Fee updater helper
  const updateCourseFee = (courseId: string, field: keyof CourseFeeConfig, value: number | boolean) => {
    setConfigs((prev) => {
      const coll = prev[activeCollegeId];
      if (!coll) return prev;
      const updatedCourses = coll.courses.map((crs) =>
        crs.id === courseId ? { ...crs, [field]: value } : crs
      );
      return {
        ...prev,
        [activeCollegeId]: { ...coll, courses: updatedCourses },
      };
    });
  };

  const handleSaveAll = () => {
    toast(`Fee structure & content saved for ${currentCollegeMeta.shortName}! (Demo state updated)`);
  };

  return (
    <>
      <PageHeader
        title="College Content & Fees Manager"
        description="Manage constituent college public identity, official desk message, and the crucial fee structures, hostel, transport, and scholarship quotas."
        actions={
          <div className="flex items-center gap-2">
            <Link
              href={`/${activeCollegeId}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-primary hover:bg-soft transition"
            >
              <span>View Live College Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Button onClick={handleSaveAll}>
              <Save className="h-4 w-4" /> Save Content Changes
            </Button>
          </div>
        }
      />

      {/* College Switcher Banner */}
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-royal p-5 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-white/10 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
              Active Managing Institute
            </span>
            <h2 className="text-xl font-bold">
              {currentCollegeMeta.name} ({currentCollegeMeta.shortName})
            </h2>
            <p className="text-xs text-white/70 mt-0.5">
              {currentCollegeMeta.category} &bull; {currentCollegeMeta.affiliation} &bull; Estd. {currentConfig.established}
            </p>
          </div>

          {!user.collegeId && (
            <div className="w-full md:w-72 shrink-0">
              <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                Switch Managing College:
              </label>
              <Select
                value={activeCollegeId}
                onChange={(e) => setActiveCollegeId(e.target.value)}
                options={collegesList.map((c) => ({
                  value: c.id,
                  label: `${c.shortName} — ${c.name}`,
                }))}
                className="bg-white/15 text-white border-white/20 font-semibold text-xs"
              />
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4">
          <button
            onClick={() => setActiveTab("fees")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === "fees"
                ? "bg-accent text-primary shadow-md"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <IndianRupee className="w-3.5 h-3.5" />
            <span>Fees & Finance Structure (Important)</span>
            <span className="ml-1 rounded-full bg-red-600 px-1.5 py-0.2 text-[9px] text-white font-extrabold uppercase animate-pulse">
              Crucial
            </span>
          </button>

          <button
            onClick={() => setActiveTab("identity")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === "identity"
                ? "bg-accent text-primary shadow-md"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Profile & Approvals</span>
          </button>

          <button
            onClick={() => setActiveTab("leadership")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === "leadership"
                ? "bg-accent text-primary shadow-md"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Principal Message & Desk</span>
          </button>

          <button
            onClick={() => setActiveTab("hostel_bus")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === "hostel_bus"
                ? "bg-accent text-primary shadow-md"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Hostel & Bus Routes</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: FEES & FINANCIAL MANAGEMENT (THE USER HIGHLIGHTED CONTAINER) */}
      {/* ========================================================================= */}
      {activeTab === "fees" && (
        <div className="space-y-6">
          {/* Important Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 shadow-sm">
            <Coins className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div className="space-y-1">
              <span className="font-bold text-amber-950 uppercase tracking-wider text-[11px] block">
                Official Tuition & College Fee Matrix (Session 2026-27)
              </span>
              <p className="text-amber-800">
                Fee amounts edited here dictate admission invoices, offline receipts, fee payment slips, and portal installment schedules for {currentCollegeMeta.name}. Design preview active without database commits.
              </p>
            </div>
          </div>

          {/* Course-wise Tuition Fee Table Container */}
          <Card
            padded={false}
            title={`Course Tuition & Academic Fees — ${currentCollegeMeta.shortName}`}
            description="Manage annual tuition, practical lab charges, caution money, and exam fees per program."
            actions={
              <Button size="sm" variant="ghost" onClick={handleSaveAll}>
                <Save className="w-3.5 h-3.5 mr-1" /> Quick Save
              </Button>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b border-line bg-soft text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Course / Programme</th>
                    <th className="px-5 py-3">Level</th>
                    <th className="px-5 py-3 text-right">Annual Tuition (₹)</th>
                    <th className="px-5 py-3 text-right">Lab Fee (₹)</th>
                    <th className="px-5 py-3 text-right">Caution Deposit (₹)</th>
                    <th className="px-5 py-3 text-right">Total 1st Year (₹)</th>
                    <th className="px-5 py-3 text-center">Installments</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {currentConfig.courses.map((crs) => {
                    const total = crs.tuitionFee + crs.labFee + crs.cautionDeposit + crs.examFee;
                    return (
                      <tr key={crs.id} className="hover:bg-soft/50 transition">
                        <td className="px-5 py-3">
                          <span className="font-semibold text-primary block">{crs.name}</span>
                          <span className="text-[11px] text-slate-400">Intake: {crs.seats} Approved Seats</span>
                        </td>
                        <td className="px-5 py-3">
                          <Badge tone="blue">{crs.level}</Badge>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <input
                            type="number"
                            value={crs.tuitionFee}
                            onChange={(e) =>
                              updateCourseFee(crs.id, "tuitionFee", Number(e.target.value))
                            }
                            className="w-24 rounded-lg border border-line px-2.5 py-1 text-right text-xs font-semibold focus:border-primary focus:outline-none bg-white"
                          />
                        </td>
                        <td className="px-5 py-3 text-right">
                          <input
                            type="number"
                            value={crs.labFee}
                            onChange={(e) =>
                              updateCourseFee(crs.id, "labFee", Number(e.target.value))
                            }
                            className="w-20 rounded-lg border border-line px-2 py-1 text-right text-xs font-medium focus:border-primary focus:outline-none bg-white"
                          />
                        </td>
                        <td className="px-5 py-3 text-right">
                          <input
                            type="number"
                            value={crs.cautionDeposit}
                            onChange={(e) =>
                              updateCourseFee(crs.id, "cautionDeposit", Number(e.target.value))
                            }
                            className="w-20 rounded-lg border border-line px-2 py-1 text-right text-xs font-medium focus:border-primary focus:outline-none bg-white"
                          />
                        </td>
                        <td className="px-5 py-3 text-right font-bold text-primary tabular-nums">
                          {inr(total)}
                        </td>
                        <td className="px-5 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={crs.installmentsAllowed}
                            onChange={(e) =>
                              updateCourseFee(crs.id, "installmentsAllowed", e.target.checked)
                            }
                            className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Scholarship & Concessions Container */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card padded title="Government Schemes (SJE)" description="State welfare fee reimbursements">
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-700 block">Rajasthan SJE Portal Link</span>
                  <span className="text-[11px] text-slate-500">Auto-verify SC/ST/OBC non-creamy layer</span>
                </div>
                <input
                  type="checkbox"
                  checked={currentConfig.scholarshipSJE}
                  onChange={(e) =>
                    setConfigs((prev) => ({
                      ...prev,
                      [activeCollegeId]: { ...currentConfig, scholarshipSJE: e.target.checked },
                    }))
                  }
                  className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                />
              </div>
            </Card>

            <Card padded title="Merit Scholarship Quota" description="Score-based tuition fee waiver">
              <div className="mt-3">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Tuition Waiver for 85%+ Marks (%):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={currentConfig.meritWaiverPercent}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, meritWaiverPercent: Number(e.target.value) },
                      }))
                    }
                    className="w-20 rounded-lg border border-line px-2.5 py-1 text-xs font-bold"
                  />
                  <span className="text-xs text-slate-500 font-bold">% Discount</span>
                </div>
              </div>
            </Card>

            <Card padded title="Beti Bachao Concession" description="Girl child educational encouragement">
              <div className="mt-3">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Special Concession (%):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={currentConfig.girlChildConcessionPercent}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, girlChildConcessionPercent: Number(e.target.value) },
                      }))
                    }
                    className="w-20 rounded-lg border border-line px-2.5 py-1 text-xs font-bold"
                  />
                  <span className="text-xs text-slate-500 font-bold">% Concession</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Installment Deadlines & Late Fee Settings */}
          <Card padded title="Installment Schedule & Fine Rules" description="Standard payment deadline milestones">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-soft p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Milestone 1</span>
                <span className="text-xs font-bold text-primary block mt-0.5">50% at Admission Allotment</span>
                <span className="text-[11px] text-slate-500">Seat confirmation deposit</span>
              </div>
              <div className="rounded-xl border border-line bg-soft p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Milestone 2</span>
                <span className="text-xs font-bold text-primary block mt-0.5">25% before Odd Semester</span>
                <span className="text-[11px] text-slate-500">Deadline: 15 November</span>
              </div>
              <div className="rounded-xl border border-line bg-soft p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Milestone 3</span>
                <span className="text-xs font-bold text-primary block mt-0.5">25% before Even Semester</span>
                <span className="text-[11px] text-slate-500">Deadline: 15 March</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-slate-700">Late Payment Daily Penalty:</label>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-primary">₹</span>
                  <input
                    type="number"
                    value={currentConfig.lateFeeDailyFine}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, lateFeeDailyFine: Number(e.target.value) },
                      }))
                    }
                    className="w-16 rounded-lg border border-line px-2 py-1 text-xs font-bold"
                  />
                  <span className="text-[11px] text-slate-500">per day after due date</span>
                </div>
              </div>

              <Button onClick={handleSaveAll}>
                <Check className="w-3.5 h-3.5 mr-1" /> Save All Fee Settings
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PROFILE & APPROVALS */}
      {/* ========================================================================= */}
      {activeTab === "identity" && (
        <Card padded title="College Identity & Institutional Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="College Full Name">
              {(id) => <Input id={id} defaultValue={currentCollegeMeta.name} />}
            </Field>

            <Field label="Short Name / Code">
              {(id) => <Input id={id} defaultValue={`${currentCollegeMeta.shortName} (${currentCollegeMeta.id.toUpperCase()})`} />}
            </Field>

            <Field label="Category / Discipline">
              {(id) => <Input id={id} defaultValue={currentCollegeMeta.category} />}
            </Field>

            <Field label="University Affiliation & Approvals">
              {(id) => <Input id={id} defaultValue={currentCollegeMeta.affiliation} />}
            </Field>

            <div className="sm:col-span-2">
              <Field label="Official Tagline">
                {(id) => (
                  <Input
                    id={id}
                    value={currentConfig.tagline}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, tagline: e.target.value },
                      }))
                    }
                  />
                )}
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="About College (Overview Paragraph)">
                {(id) => (
                  <textarea
                    id={id}
                    rows={3}
                    value={currentConfig.aboutText}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, aboutText: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-line p-2.5 text-xs text-slate-700 focus:border-primary focus:outline-none"
                  />
                )}
              </Field>
            </div>

            <Field label="Official Helpdesk Email">
              {(id) => (
                <Input
                  id={id}
                  value={currentConfig.officialEmail}
                  onChange={(e) =>
                    setConfigs((prev) => ({
                      ...prev,
                      [activeCollegeId]: { ...currentConfig, officialEmail: e.target.value },
                    }))
                  }
                />
              )}
            </Field>

            <Field label="Helpline Telephone">
              {(id) => (
                <Input
                  id={id}
                  value={currentConfig.helplinePhone}
                  onChange={(e) =>
                    setConfigs((prev) => ({
                      ...prev,
                      [activeCollegeId]: { ...currentConfig, helplinePhone: e.target.value },
                    }))
                  }
                />
              )}
            </Field>
          </div>

          <div className="mt-5 pt-4 border-t border-line flex justify-end">
            <Button onClick={handleSaveAll}>
              <Save className="w-3.5 h-3.5 mr-1" /> Update College Profile
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PRINCIPAL & LEADERSHIP MESSAGE */}
      {/* ========================================================================= */}
      {activeTab === "leadership" && (
        <Card padded title="Principal Desk & Leadership Note">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Principal / Dean Name">
              {(id) => (
                <Input
                  id={id}
                  value={currentConfig.principalName}
                  onChange={(e) =>
                    setConfigs((prev) => ({
                      ...prev,
                      [activeCollegeId]: { ...currentConfig, principalName: e.target.value },
                    }))
                  }
                />
              )}
            </Field>

            <Field label="Academic Qualifications">
              {(id) => (
                <Input
                  id={id}
                  value={currentConfig.principalQualification}
                  onChange={(e) =>
                    setConfigs((prev) => ({
                      ...prev,
                      [activeCollegeId]: { ...currentConfig, principalQualification: e.target.value },
                    }))
                  }
                />
              )}
            </Field>

            <div className="sm:col-span-2">
              <Field label="Official Welcome Message to Students">
                {(id) => (
                  <textarea
                    id={id}
                    rows={4}
                    value={currentConfig.principalMessage}
                    onChange={(e) =>
                      setConfigs((prev) => ({
                        ...prev,
                        [activeCollegeId]: { ...currentConfig, principalMessage: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-line p-2.5 text-xs text-slate-700 focus:border-primary focus:outline-none"
                  />
                )}
              </Field>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-line flex justify-end">
            <Button onClick={handleSaveAll}>
              <Save className="w-3.5 h-3.5 mr-1" /> Update Principal Desk
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: HOSTEL & BUS ROUTES */}
      {/* ========================================================================= */}
      {activeTab === "hostel_bus" && (
        <div className="space-y-6">
          {/* Hostel Rates */}
          <Card padded title="Hostel Accommodation Options" description="Room types, mess charges, and annual fees">
            <div className="grid gap-3 sm:grid-cols-3">
              {currentConfig.hostel.map((h, i) => (
                <div key={i} className="rounded-xl border border-line bg-soft p-4">
                  <span className="text-xs font-bold text-primary block">{h.type}</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">{h.occupancy} &bull; Mess Included</span>
                  <div className="mt-3 pt-2 border-t border-line flex items-baseline justify-between">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Annual:</span>
                    <span className="text-sm font-bold text-primary tabular-nums">{inr(h.annualFee)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Transport Routes */}
          <Card padded title="Bus Routes & Transportation Passes" description="Annual bus pass tariffs across districts">
            <div className="grid gap-3 sm:grid-cols-2">
              {currentConfig.transport.map((t, i) => (
                <div key={i} className="rounded-xl border border-line bg-soft p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                      <Bus className="w-3.5 h-3.5 text-amber-600" />
                      {t.route}
                    </span>
                    <span className="text-xs font-bold text-primary tabular-nums">{inr(t.annualFee)}/yr</span>
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-1.5">{t.stops}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
