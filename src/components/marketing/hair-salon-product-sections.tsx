"use client";

import React, { useState } from "react";
import {
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Scissors,
  ShieldCheck,
  User,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const SAMPLE_SERVICES = [
  { name: "Women's Haircut", duration: "45 minutes", stylist: "Elena" },
  { name: "Men's Haircut", duration: "30 minutes", stylist: "Marcus" },
  { name: "Blow-Dry and Styling", duration: "40 minutes", stylist: "Sofia" },
  { name: "Hair Coloring Consultation", duration: "30 minutes", stylist: "Elena" },
  { name: "Hair Treatment", duration: "60 minutes", stylist: "Sofia" },
];

export function OnlineBookingPreview() {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState("10:30 AM");

  const activeService = SAMPLE_SERVICES[selectedServiceIdx];

  return (
    <div className="rounded-[20px] border border-[#2457D6]/15 bg-white shadow-[0_14px_36px_-10px_rgba(16,35,68,0.1)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F4F8FF] px-4 py-3">
        <div className="flex items-center gap-2">
          <Scissors className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#102344]">
            Bookzello Online Booking Page
          </span>
        </div>
        <span className="rounded-full bg-white border border-[#2457D6]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#2457D6]">
          Synthetic Preview
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Service Selection */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            1. Select Hair Salon Service
          </p>
          <div className="space-y-1.5">
            {SAMPLE_SERVICES.map((service, idx) => {
              const isSelected = idx === selectedServiceIdx;
              return (
                <button
                  key={service.name}
                  type="button"
                  onClick={() => setSelectedServiceIdx(idx)}
                  className={`w-full flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#2457D6] bg-[#F4F8FF] text-[#102344] shadow-2xs"
                      : "border-slate-200/80 bg-white text-slate-700 hover:border-[#2457D6]/40"
                  }`}
                >
                  <span className="font-semibold">{service.name}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                      isSelected
                        ? "bg-[#2457D6] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {service.duration}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Working Hours Availability */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            2. Available Times ({activeService.stylist})
          </p>
          <div className="grid grid-cols-3 gap-2">
            {["10:30 AM", "1:15 PM", "3:45 PM"].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(slot)}
                className={`rounded-xl border py-2 text-xs font-semibold transition-all cursor-pointer ${
                  selectedTime === slot
                    ? "border-[#2457D6] bg-[#2457D6] text-white"
                    : "border-slate-200 bg-white text-[#102344] hover:border-[#2457D6]/40"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Shared Booking Record Preview */}
        <div className="rounded-xl border border-[#18A77B]/30 bg-[#18A77B]/5 p-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold text-[#18A77B] flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ready for Dashboard Record
            </p>
            <p className="text-xs font-semibold text-[#102344] mt-0.5">
              {activeService.name} ({activeService.duration}) · {selectedTime}
            </p>
          </div>
          <span className="text-[11px] font-semibold text-slate-600">
            {activeService.stylist}
          </span>
        </div>
      </div>
    </div>
  );
}

export function AiChatbotToDashboardPreview() {
  return (
    <div className="rounded-[20px] border border-[#2457D6]/20 bg-white shadow-[0_18px_45px_-12px_rgba(16,35,68,0.12)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F4F8FF] px-4 py-3">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#102344]">
            Website AI Booking Assistant → Salon Dashboard
          </span>
        </div>
        <span className="rounded-full bg-[#DCEAFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2457D6]">
          Illustrative conversation
        </span>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center bg-gradient-to-br from-white via-white to-[#F4F8FF]/70">
        {/* Chat Panel */}
        <div className="rounded-2xl border border-slate-200/80 bg-[#F4F8FF]/60 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#102344] border-b border-slate-200/70 pb-2">
            <span>Salon Website Assistant</span>
            <span className="text-[11px] text-[#18A77B]">Connected</span>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-end">
              <div className="rounded-2xl rounded-tr-xs bg-[#2457D6] text-white px-3.5 py-2 max-w-[85%] shadow-2xs">
                <span className="block text-[10px] uppercase tracking-wider text-white/75 mb-0.5">
                  Client
                </span>
                &ldquo;I&apos;d like to book a haircut.&rdquo;
              </div>
            </div>

            <div className="flex justify-start">
              <div className="rounded-2xl rounded-tl-xs bg-white border border-[#DCEAFF] text-[#102344] px-3.5 py-2 max-w-[90%] shadow-2xs">
                <span className="block text-[10px] uppercase tracking-wider text-[#2457D6] font-semibold mb-0.5">
                  Booking assistant
                </span>
                &ldquo;I can help you find an appointment. Which available service would you like?&rdquo;
              </div>
            </div>

            <div className="flex justify-end">
              <div className="rounded-2xl rounded-tr-xs bg-[#2457D6] text-white px-3.5 py-2 max-w-[85%] shadow-2xs">
                <span className="block text-[10px] uppercase tracking-wider text-white/75 mb-0.5">
                  Client
                </span>
                &ldquo;A haircut.&rdquo;
              </div>
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex md:flex-col items-center justify-center gap-1.5 py-1">
          <div className="h-8 w-8 rounded-full bg-[#DCEAFF] text-[#2457D6] flex items-center justify-center shadow-2xs motion-safe:animate-pulse">
            <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2457D6]">
            Same System
          </span>
        </div>

        {/* Dashboard Appointment Card */}
        <div className="rounded-2xl border border-[#2457D6]/20 bg-white p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-[#102344] flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2457D6]" aria-hidden="true" />
              Bookzello Salon Dashboard
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#18A77B]/10 px-2 py-0.5 text-[10px] font-bold text-[#18A77B]">
              <Check className="h-3 w-3" aria-hidden="true" />
              Confirmed
            </span>
          </div>

          <div className="rounded-xl bg-[#F4F8FF] border border-[#DCEAFF] p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#102344]">
                Women&apos;s Haircut
              </span>
              <span className="text-[11px] font-semibold text-[#2457D6]">
                45 min
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3 text-[#2457D6]" aria-hidden="true" />
                <span>Stylist: Elena</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-[#2457D6]" aria-hidden="true" />
                <span>2:15 PM</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Website booking, appointment availability, and dashboard management are part of the same workflow.
          </p>
        </div>
      </div>
    </div>
  );
}

export function StylistCalendarPreview() {
  const stylists = [
    {
      name: "Elena",
      role: "Senior Stylist",
      hours: "9:00 AM – 5:30 PM",
      slots: [
        { time: "10:00 AM", label: "Women's Haircut (45m)", status: "Booked" },
        { time: "11:30 AM", label: "Color Consultation (30m)", status: "Booked" },
        { time: "2:15 PM", label: "Open slot", status: "Available" },
      ],
    },
    {
      name: "Marcus",
      role: "Hairstylist",
      hours: "10:00 AM – 6:30 PM",
      slots: [
        { time: "10:30 AM", label: "Men's Haircut (30m)", status: "Booked" },
        { time: "12:00 PM", label: "Break", status: "Blocked" },
        { time: "3:00 PM", label: "Open slot", status: "Available" },
      ],
    },
    {
      name: "Sofia",
      role: "Styling & Treatments",
      hours: "9:30 AM – 6:00 PM",
      slots: [
        { time: "9:30 AM", label: "Blow-Dry & Styling (40m)", status: "Booked" },
        { time: "1:00 PM", label: "Hair Treatment (60m)", status: "Booked" },
        { time: "4:00 PM", label: "Open slot", status: "Available" },
      ],
    },
  ];

  return (
    <div className="rounded-[20px] border border-[#2457D6]/15 bg-white shadow-[0_14px_36px_-10px_rgba(16,35,68,0.1)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F4F8FF] px-4 py-3">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#102344]">
            Team Schedule &amp; Stylist Availability
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#18A77B]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#18A77B]">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          Booking conflict safeguards active
        </span>
      </div>

      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {stylists.map((stylist) => (
          <div
            key={stylist.name}
            className="rounded-2xl border border-slate-200/80 bg-[#F4F8FF]/40 p-3.5 space-y-2.5"
          >
            <div className="border-b border-slate-200/70 pb-2">
              <p className="text-sm font-bold text-[#102344]">{stylist.name}</p>
              <p className="text-[11px] text-slate-500">
                {stylist.role} · {stylist.hours}
              </p>
            </div>
            <div className="space-y-2">
              {stylist.slots.map((slot) => (
                <div
                  key={`${stylist.name}-${slot.time}`}
                  className={`rounded-xl border px-2.5 py-2 text-xs ${
                    slot.status === "Booked"
                      ? "border-[#2457D6]/20 bg-white text-[#102344]"
                      : slot.status === "Available"
                      ? "border-[#18A77B]/30 bg-[#18A77B]/5 text-[#18A77B]"
                      : "border-slate-200 bg-slate-100/80 text-slate-500"
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold text-[11px]">
                    <span>{slot.time}</span>
                    <span>{slot.status}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium truncate">
                    {slot.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppointmentManagementPreview() {
  const appointments = [
    {
      time: "10:00 AM",
      client: "Claire M.",
      service: "Women's Haircut (45m)",
      stylist: "Elena",
      status: "Completed",
      badgeClass: "bg-[#18A77B]/10 text-[#18A77B] border-[#18A77B]/20",
    },
    {
      time: "1:00 PM",
      client: "Hannah R.",
      service: "Hair Treatment (60m)",
      stylist: "Sofia",
      status: "Confirmed",
      badgeClass: "bg-[#DCEAFF] text-[#2457D6] border-[#2457D6]/20",
    },
    {
      time: "2:30 PM",
      client: "David K.",
      service: "Men's Haircut (30m)",
      stylist: "Marcus",
      status: "Canceled",
      badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    },
  ];

  return (
    <div className="rounded-[20px] border border-[#2457D6]/15 bg-white shadow-[0_14px_36px_-10px_rgba(16,35,68,0.1)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F4F8FF] px-4 py-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#102344]">
            Appointment Records &amp; Statuses
          </span>
        </div>
        <span className="text-[11px] font-medium text-slate-500">
          Illustrative view
        </span>
      </div>

      <div className="p-4 space-y-2.5">
        {appointments.map((appt) => (
          <div
            key={`${appt.time}-${appt.client}`}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#2457D6]">
                  {appt.time}
                </span>
                <span className="text-xs font-bold text-[#102344]">
                  {appt.client}
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {appt.service} · Stylist: {appt.stylist}
              </p>
            </div>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${appt.badgeClass}`}
            >
              {appt.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CustomerCrmPreview() {
  return (
    <div className="rounded-[20px] border border-[#2457D6]/15 bg-white shadow-[0_14px_36px_-10px_rgba(16,35,68,0.1)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F4F8FF] px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#102344]">
            Salon Customer Profile
          </span>
        </div>
        <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
          Synthetic sample record
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCEAFF] text-[#2457D6] font-bold text-sm">
              CM
            </div>
            <div>
              <p className="text-sm font-bold text-[#102344]">Claire M.</p>
              <p className="text-xs text-slate-500">
                Workspace-isolated customer profile
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#F4F8FF] border border-[#DCEAFF] px-2.5 py-1 text-[11px] font-semibold text-[#2457D6]">
            3 Completed Visits
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Visit History
          </p>
          <div className="rounded-xl border border-slate-200/80 bg-[#F4F8FF]/50 px-3 py-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#102344]">
              Women&apos;s Haircut · Elena
            </span>
            <span className="text-[#18A77B] font-semibold">Completed</span>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#102344]">
              Blow-Dry and Styling · Sofia
            </span>
            <span className="text-[#2457D6] font-semibold">Upcoming</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCEAFF] bg-[#F4F8FF] p-3 space-y-1">
          <p className="text-[11px] font-bold text-[#102344] flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-[#2457D6]" aria-hidden="true" />
            Internal Salon Notes
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Prefers afternoon appointments for Blow-Dry and Styling.
          </p>
        </div>
      </div>
    </div>
  );
}

