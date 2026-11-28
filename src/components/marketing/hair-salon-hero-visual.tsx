"use client";

import React, { useState } from "react";
import {
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Scissors,
  ShieldCheck,
  Sparkles,
  User,
  ArrowRight,
  Check,
} from "lucide-react";

type HeroViewMode = "connected" | "chatbot" | "dashboard";

export function HairSalonHeroVisual() {
  const [viewMode, setViewMode] = useState<HeroViewMode>("connected");
  const [selectedSlot, setSelectedSlot] = useState<string>("2:15 PM");

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none motion-safe:animate-[fadeIn_0.5s_ease-out]">
      {/* Soft blue radial aura */}
      <div
        className="absolute -top-8 -right-6 h-72 w-72 rounded-full bg-[#DCEAFF]/80 blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-8 -left-6 h-64 w-64 rounded-full bg-[#2457D6]/10 blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Product Showcase Frame */}
      <div className="rounded-[20px] border border-[#2457D6]/15 bg-white/95 backdrop-blur-md shadow-[0_20px_50px_-12px_rgba(16,35,68,0.14)] overflow-hidden">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-[#F4F8FF] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2457D6] text-white shadow-xs">
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#102344] leading-tight">
                Booking Journey
              </p>
              <p className="text-[11px] text-slate-500 leading-tight">
                Connected workflow · Illustrative salon data
              </p>
            </div>
          </div>

          {/* Interactive View Switcher */}
          <div
            className="inline-flex items-center rounded-full bg-white p-0.5 border border-[#2457D6]/15 shadow-2xs"
            role="tablist"
            aria-label="Hero product preview mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "connected"}
              onClick={() => setViewMode("connected")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                viewMode === "connected"
                  ? "bg-[#2457D6] text-white"
                  : "text-slate-600 hover:text-[#102344]"
              }`}
            >
              Connected
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "chatbot"}
              onClick={() => setViewMode("chatbot")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                viewMode === "chatbot"
                  ? "bg-[#2457D6] text-white"
                  : "text-slate-600 hover:text-[#102344]"
              }`}
            >
              Chatbot
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "dashboard"}
              onClick={() => setViewMode("dashboard")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                viewMode === "dashboard"
                  ? "bg-[#2457D6] text-white"
                  : "text-slate-600 hover:text-[#102344]"
              }`}
            >
              Dashboard
            </button>
          </div>
        </div>

        {/* Body: Connected Chatbot -> Dashboard */}
        <div className="p-4 sm:p-5 bg-gradient-to-b from-white to-[#F4F8FF]/60">
          <div
            className={`grid gap-4 ${
              viewMode === "connected"
                ? "grid-cols-1 sm:grid-cols-2 items-stretch"
                : "grid-cols-1"
            }`}
          >
            {/* Left Card: Website Chatbot */}
            {(viewMode === "connected" || viewMode === "chatbot") && (
              <div className="rounded-2xl border border-[#2457D6]/15 bg-white p-3.5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCEAFF] text-[#2457D6]">
                        <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold text-[#102344]">
                        Website chatbot
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#18A77B]/10 px-2 py-0.5 text-[10px] font-semibold text-[#18A77B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#18A77B]" />
                      Online
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    {/* Client message */}
                    <div className="flex justify-end">
                      <div className="rounded-2xl rounded-tr-xs bg-[#2457D6] px-3 py-2 text-white max-w-[88%] shadow-2xs">
                        I&apos;d like a haircut appointment.
                      </div>
                    </div>

                    {/* Assistant reply */}
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-tl-xs bg-[#F4F8FF] border border-[#DCEAFF] px-3 py-2 text-[#102344] max-w-[92%]">
                        <p className="font-medium">
                          Let&apos;s find an available time.
                        </p>
                        <p className="mt-1 text-[11px] text-slate-600">
                          Women&apos;s Haircut (45 min) · Today with Elena
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {["1:30 PM", "2:15 PM", "4:00 PM"].map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`rounded-lg px-2 py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                                selectedSlot === slot
                                  ? "bg-[#2457D6] text-white border-[#2457D6]"
                                  : "bg-white text-[#102344] border-slate-200 hover:border-[#2457D6]/50"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Synced with salon schedule</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#2457D6]">
                    <span>Website</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    <span>Booking</span>
                  </span>
                </div>
              </div>
            )}

            {/* Right Card: Salon Dashboard */}
            {(viewMode === "connected" || viewMode === "dashboard") && (
              <div className="rounded-2xl border border-[#2457D6]/15 bg-white p-3.5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCEAFF] text-[#2457D6]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold text-[#102344]">
                        Salon dashboard
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEAFF] px-2 py-0.5 text-[10px] font-semibold text-[#2457D6]">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Conflict-checked
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {/* Appointment Record */}
                    <div className="rounded-xl border border-[#18A77B]/30 bg-[#18A77B]/5 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#18A77B]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Appointment recorded
                        </span>
                        <span className="text-[11px] font-semibold text-[#102344]">
                          {selectedSlot}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-[#102344]">
                        Women&apos;s Haircut · 45 minutes
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3 w-3 text-[#2457D6]" aria-hidden="true" />
                          Elena (Stylist)
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#2457D6]" aria-hidden="true" />
                          Website Assistant
                        </span>
                      </div>
                    </div>

                    {/* Stylist Availability Mini-Rows */}
                    <div className="rounded-xl border border-slate-100 bg-[#F4F8FF]/70 p-2.5 space-y-1.5">
                      <p className="text-[11px] font-semibold text-[#102344]">
                        Stylist availability
                      </p>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-700 font-medium">Elena · Haircut</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#18A77B]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                          Slot reserved
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-700 font-medium">Marcus · Styling</span>
                        <span className="text-slate-500">Available 3:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>One shared booking record</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#2457D6]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Dashboard
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Flow Strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCEAFF] bg-white px-3.5 py-2 text-[11px] font-medium text-[#102344]">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#F4F8FF] px-2 py-0.5 font-semibold text-[#2457D6]">
                Website
              </span>
              <ArrowRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
              <span className="rounded-md bg-[#F4F8FF] px-2 py-0.5 font-semibold text-[#2457D6]">
                Booking
              </span>
              <ArrowRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
              <span className="rounded-md bg-[#18A77B]/10 px-2 py-0.5 font-semibold text-[#18A77B]">
                Dashboard
              </span>
            </div>
            <span className="text-slate-500">
              Same underlying booking system
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

