import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  LayoutDashboard,
  Scissors,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { HairSalonHeroVisual } from "@/components/marketing/hair-salon-hero-visual";
import {
  AiChatbotToDashboardPreview,
  AppointmentManagementPreview,
  CustomerCrmPreview,
  OnlineBookingPreview,
  StylistCalendarPreview,
} from "@/components/marketing/hair-salon-product-sections";
import {
  HairSalonFaqAccordion,
  type HairSalonFaqItem,
} from "@/components/marketing/hair-salon-faq-accordion";

export const metadata: Metadata = {
  title: {
    absolute: "Hair Salon Booking Software & AI Scheduling | Bookzello",
  },
  description:
    "Manage hair salon appointments, stylist availability and clients with Bookzello. Add an AI booking chatbot to your website. Try our 15-day free beta.",
  alternates: {
    canonical: "https://bookzello.com/hair-salon-booking-software",
  },
  openGraph: {
    title: "Hair Salon Booking Software & AI Scheduling | Bookzello",
    description:
      "Manage hair salon appointments, stylist availability and clients with Bookzello. Add an AI booking chatbot to your website. Try our 15-day free beta.",
    url: "https://bookzello.com/hair-salon-booking-software",
    siteName: "Bookzello",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://bookzello.com/icon-512.png",
        width: 512,
        height: 512,
        alt: "Bookzello Hair Salon Booking Software",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqData: HairSalonFaqItem[] = [
  {
    id: "what-is-hair-salon-booking-software",
    question: "What is hair salon booking software?",
    answer:
      "Hair salon booking software is a system for organizing client appointments, stylist availability, and online scheduling. Bookzello combines these functions with a salon dashboard and website booking assistant, so customers can book online while the salon manages appointment information in one place.",
  },
  {
    id: "how-does-online-booking-work",
    question: "How does online booking work for a hair salon?",
    answer:
      "The salon configures its services, staff, and availability. Customers then use the salon's online booking experience to select a service and available appointment time. Completed bookings become appointment records that the salon team can manage.",
  },
  {
    id: "add-online-booking-existing-website",
    question: "Can I add online booking to my existing hair salon website?",
    answer:
      "Yes. Bookzello offers an embeddable website booking assistant for supported websites. It connects the client booking journey with Bookzello's scheduling system, so a salon can add appointment booking without replacing its entire website.",
  },
  {
    id: "manage-multiple-hairstylists",
    question: "Can Bookzello manage multiple hairstylists?",
    answer:
      "Yes. Bookzello supports staff profiles and appointment availability management. Salons can configure their teams and schedules so appointment options reflect the professionals and services available.",
  },
  {
    id: "prevent-double-bookings",
    question: "Does Bookzello help prevent double bookings?",
    answer:
      "Bookzello's booking engine applies scheduling and availability safeguards when processing appointments. These controls help prevent conflicting bookings within the system, provided the salon's schedule and booking information are kept accurate.",
  },
  {
    id: "reschedule-or-cancel",
    question: "Can customers reschedule or cancel a hair appointment?",
    answer:
      "Bookzello includes supported appointment-management workflows for rescheduling and cancellation. The exact options depend on the booking state, permissions, and rules configured in the system.",
  },
  {
    id: "store-customer-appointment-history",
    question: "Does Bookzello store customer appointment history?",
    answer:
      "Yes. Bookzello includes customer profiles and appointment history in its salon dashboard. Authorized team members can review relevant customer records to support appointment management and day-to-day salon operations.",
  },
  {
    id: "is-bookzello-free",
    question: "Is Bookzello free for hair salons?",
    answer:
      "Bookzello is currently inviting eligible salon owners to explore the platform through a 15-day free beta program. Trial availability, included support, and any terms after the beta should be confirmed when applying.",
  },
  {
    id: "only-for-large-salons",
    question: "Is Bookzello only for large hair salons?",
    answer:
      "No. Bookzello's core booking tools are relevant to independent hairstylists, smaller salons, and teams that manage multiple professionals. Whether it is suitable for a particular salon depends on that business's scheduling and operational needs.",
  },
];

const comparisonRows = [
  {
    task: "Accept appointment requests",
    traditional: "Calls, messages, or staff entry",
    bookzello: "Online booking page and website booking assistant",
  },
  {
    task: "Check appointment availability",
    traditional: "Manually review the diary",
    bookzello: "Availability-based booking process",
  },
  {
    task: "Manage stylist schedules",
    traditional: "Separate notes or calendars",
    bookzello: "Staff scheduling and dashboard",
  },
  {
    task: "Review upcoming appointments",
    traditional: "Search the diary or messages",
    bookzello: "Appointment calendar",
  },
  {
    task: "Access customer visit history",
    traditional: "Manually maintained records",
    bookzello: "Customer profiles and appointment history",
  },
  {
    task: "Manage booking changes",
    traditional: "Update records manually",
    bookzello: "Supported cancellation and rescheduling workflows",
  },
  {
    task: "Connect bookings to a website",
    traditional: "Separate contact or request process",
    bookzello: "Embeddable AI booking assistant",
  },
];

export default function HairSalonBookingSoftwarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://bookzello.com/#organization",
        name: "Bookzello",
        url: "https://bookzello.com/",
        logo: {
          "@type": "ImageObject",
          "@id": "https://bookzello.com/#logo",
          url: "https://bookzello.com/icon-512.png",
          width: 512,
          height: 512,
          caption: "Bookzello Logo",
        },
        sameAs: [
          "https://www.instagram.com/bookzello/",
          "https://web.facebook.com/profile.php?id=61595843493664",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://bookzello.com/#website",
        url: "https://bookzello.com/",
        name: "Bookzello",
        description:
          "Online salon booking software, staff scheduling, and appointment management for beauty and wellness businesses.",
        publisher: {
          "@id": "https://bookzello.com/#organization",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://bookzello.com/#software",
        name: "Bookzello Hair Salon Booking Software",
        url: "https://bookzello.com/hair-salon-booking-software",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Hair salon booking software that connects an online booking page and AI website booking assistant with stylist schedules, appointment records, and customer profiles.",
        featureList: [
          "Online salon booking page",
          "Embeddable AI website booking assistant",
          "Hairstylist schedule and availability management",
          "Shared salon appointment dashboard",
          "Customer profiles and appointment history",
        ],
        publisher: {
          "@id": "https://bookzello.com/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://bookzello.com/hair-salon-booking-software#webpage",
        url: "https://bookzello.com/hair-salon-booking-software",
        name: "Hair Salon Booking Software & AI Scheduling | Bookzello",
        description:
          "Manage hair salon appointments, stylist availability and clients with Bookzello. Add an AI booking chatbot to your website. Try our 15-day free beta.",
        isPartOf: {
          "@id": "https://bookzello.com/#website",
        },
        about: {
          "@id": "https://bookzello.com/#software",
        },
        publisher: {
          "@id": "https://bookzello.com/#organization",
        },
        breadcrumb: {
          "@id": "https://bookzello.com/hair-salon-booking-software#breadcrumb",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://bookzello.com/hair-salon-booking-software#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://bookzello.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hair Salon Booking Software",
            item: "https://bookzello.com/hair-salon-booking-software",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="w-full bg-white text-[#102344] font-body selection:bg-[#DCEAFF] selection:text-[#102344]">
        {/* ========================================================= */}
        {/* SECTION 1 — HERO                                          */}
        {/* ========================================================= */}
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#F4F8FF]/70 to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#DCEAFF]">
          {/* Soft blue radial accents */}
          <div
            className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#DCEAFF]/80 blur-3xl -z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-[#2457D6]/10 blur-3xl -z-10"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-10 lg:gap-10 items-center">
              {/* Left Column: Copy & CTAs (shown first on mobile) */}
              <div className="space-y-5 text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2457D6]/20 bg-white px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#2457D6] shadow-2xs">
                  <span>
                    ONLINE BOOKING · AI WEBSITE ASSISTANT · SALON DASHBOARD
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#102344] leading-[1.15]">
                  Hair Salon Booking Software with AI-Powered Appointments
                </h1>

                <p className="text-lg sm:text-xl font-semibold text-[#2457D6] leading-snug">
                  Make online booking easier for your clients and appointment
                  management simpler for your team.
                </p>

                <div className="space-y-3 text-base text-slate-700 leading-relaxed">
                  <p>
                    Give your hair salon a convenient way to accept appointments
                    online. With Bookzello, clients can book through your
                    salon&apos;s website booking assistant or dedicated booking
                    page, while your team manages services, stylist
                    availability, appointments, and customer information from
                    one dashboard.
                  </p>
                  <p>
                    Spend less time switching between messages, calendars, and
                    appointment records—and more time focusing on your clients.
                  </p>
                </div>

                {/* CTAs */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2457D6] hover:bg-[#1d46b0] px-7 py-3.5 text-base font-bold text-white shadow-md shadow-[#2457D6]/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 min-h-[48px]"
                  >
                    <span>Try Bookzello Free for 15 Days</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2457D6]/25 bg-white hover:bg-[#F4F8FF] px-6 py-3.5 text-base font-semibold text-[#102344] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 min-h-[48px]"
                  >
                    <span>See How It Works</span>
                  </Link>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-sm font-medium text-slate-600">
                    Explore the booking experience during our limited beta
                    program.
                  </p>
                  <p className="text-xs font-semibold text-[#2457D6]">
                    Online Appointments · AI Website Booking Chatbot · Stylist
                    Scheduling · Customer Records
                  </p>
                  <p className="text-xs text-slate-500">
                    15-day beta access for eligible salons · No fictional
                    ratings or customer counts
                  </p>
                </div>
              </div>

              {/* Right Column: Connected Chatbot -> Dashboard Visual */}
              <div className="w-full">
                <HairSalonHeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION A — HOW BOOKZELLO WORKS                           */}
        {/* ========================================================= */}
        <section
          id="how-it-works"
          className="w-full py-16 sm:py-20 bg-white border-b border-slate-100"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block rounded-full bg-[#F4F8FF] border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                How It Works
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                How Does Bookzello Work for Hair Salons?
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Bookzello is hair salon booking software that connects the
                client booking experience with the salon&apos;s appointment
                management dashboard. You set up the services you offer,
                configure your team&apos;s availability, and give clients an
                online way to request and complete bookings.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Instead of manually collecting every appointment request and
                entering details into a separate calendar, Bookzello helps
                organize the process around a shared booking system.
              </p>
            </div>

            {/* 3 Connected Step Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2457D6] text-white font-bold text-sm">
                      1
                    </span>
                    <Scissors
                      className="h-5 w-5 text-[#2457D6]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#102344]">
                    Step 1: Add Your Salon Services and Hairstylists
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Start by creating your salon profile and adding the services
                    clients can book.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    For example, your service menu could include:
                  </p>
                  <ul className="space-y-1.5 rounded-xl border border-[#DCEAFF] bg-white p-3.5 text-sm text-[#102344] font-medium">
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#18A77B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Women&apos;s Haircut — 45 minutes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#18A77B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Men&apos;s Haircut — 30 minutes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#18A77B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Blow-Dry and Styling — 40 minutes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#18A77B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Hair Coloring Consultation — 30 minutes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#18A77B] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Hair Treatment — 60 minutes</span>
                    </li>
                  </ul>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    These are illustrative service names and durations. Each
                    salon can configure its own offerings according to its
                    actual services.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Assign appropriate staff members, configure working hours,
                    and manage the availability of the professionals who provide
                    each service.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2457D6] text-white font-bold text-sm">
                      2
                    </span>
                    <Globe
                      className="h-5 w-5 text-[#2457D6]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#102344]">
                    Step 2: Let Clients Book Hair Appointments Online
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Share your Bookzello booking page or add its website booking
                    assistant to your salon&apos;s existing website.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Clients can explore booking options, select a service, and
                    choose an available appointment time based on your
                    salon&apos;s configured booking rules.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    This gives customers a convenient alternative to calling the
                    salon whenever they need to arrange an appointment.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2457D6] text-white font-bold text-sm">
                      3
                    </span>
                    <LayoutDashboard
                      className="h-5 w-5 text-[#2457D6]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#102344]">
                    Step 3: Manage Appointments from Your Dashboard
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Once an appointment is created, it becomes part of your
                    salon&apos;s booking records.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Your team can review appointments, manage the calendar,
                    access customer details, and handle supported rescheduling
                    or cancellation actions from Bookzello.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    The website booking experience and management dashboard use
                    the same underlying booking system, helping the team work
                    from consistent appointment information.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2457D6] hover:bg-[#1d46b0] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-[#2457D6]/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 min-h-[48px]"
              >
                <span>Start Your 15-Day Free Beta</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION B — ONLINE HAIR SALON BOOKING                     */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-[#F4F8FF]/60 border-b border-[#DCEAFF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block rounded-full bg-white border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                  Online Booking
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                  Let Clients Book Hair Appointments Online
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  Today&apos;s clients often prefer to check booking options at
                  a convenient time rather than wait for a phone conversation.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  A hair salon online booking system makes the appointment
                  process more accessible. Customers can view the available
                  booking experience on their phones or computers and arrange a
                  visit without requiring salon staff to manually enter every
                  request.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello supports online appointment booking through a salon
                  booking page and an embeddable website assistant.
                </p>
              </div>

              <div className="lg:col-span-6">
                <OnlineBookingPreview />
              </div>
            </div>

            {/* 3 Highlighted Detail Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  A Booking Experience Built Around Your Services
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Different hair appointments require different amounts of time.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  A quick haircut is not the same as a long styling appointment
                  or a color consultation. Bookzello allows salons to configure
                  services and their durations so scheduling can reflect the
                  time required for each appointment.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  This helps the booking experience stay aligned with the
                  salon&apos;s actual service menu.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  Availability Based on Your Working Hours
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Online booking should follow the availability your salon has
                  configured.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello uses scheduling and staff availability rules to
                  determine which appointment options can be offered. Instead of
                  presenting clients with arbitrary times, the system checks the
                  booking requirements against the salon&apos;s configured
                  schedule.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  One Booking Record for the Team
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  A successful online booking becomes an appointment record that
                  staff can manage.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  This gives the salon a shared place to review booked services,
                  appointment times, assigned professionals, and customer
                  information.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  For a small salon, that can mean fewer disconnected records
                  and less confusion about who is booked, which service is
                  requested, and when the appointment begins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION C — AI BOOKING CHATBOT                            */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8FF] border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI Website Assistant</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                Add an AI Booking Chatbot to Your Hair Salon Website
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Your salon website can do more than display your services and
                contact information. It can help clients book appointments.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Bookzello includes an AI-powered website booking assistant
                designed to guide customers through the appointment booking
                process.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                A client visiting your website can interact with the assistant
                to explore booking options, while Bookzello connects the
                experience to your salon&apos;s scheduling information.
              </p>
            </div>

            {/* Signature Chatbot-to-Dashboard Visual */}
            <AiChatbotToDashboardPreview />

            {/* Example & Supporting Explanations */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#102344]">
                  Example: A Client Wants a Haircut
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Imagine a customer opens your salon&apos;s website and wants
                  an appointment.
                </p>
                <div className="rounded-xl border border-[#DCEAFF] bg-white p-3.5 space-y-1.5 text-sm text-[#102344]">
                  <p>
                    <strong>Client:</strong> &ldquo;I&apos;d like to book a
                    haircut.&rdquo;
                  </p>
                  <p>
                    <strong>Booking assistant:</strong> &ldquo;I can help you
                    find an appointment. Which available service would you
                    like?&rdquo;
                  </p>
                  <p>
                    <strong>Client:</strong> &ldquo;A haircut.&rdquo;
                  </p>
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  The assistant guides the customer through the supported
                  booking steps, including available scheduling options.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  When the booking is completed, the appointment is managed
                  through the Bookzello salon dashboard.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  This is an illustrative conversation, not a transcript of an
                  actual customer interaction. The exact assistant wording and
                  booking steps depend on the live product.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#102344]">
                  Why Add a Booking Assistant to Your Website?
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  A website may attract visitors who are interested in your
                  salon but do not want to call immediately.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Providing an appointment booking assistant gives those
                  visitors an additional way to take action.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  It can also help salon owners turn an existing website into a
                  more useful booking channel without replacing the entire
                  website.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#102344]">
                  One System Behind the Booking Assistant and Dashboard
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  The important part is not simply having a chatbot on the
                  website.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  It is connecting the booking experience with the same
                  scheduling system used by your team.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello is designed around that connection: website booking,
                  appointment availability, and dashboard management are part of
                  the same workflow.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2457D6] hover:bg-[#1d46b0] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-[#2457D6]/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 min-h-[48px]"
              >
                <span>Add Online Booking to Your Salon Website</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION D — HAIRSTYLIST SCHEDULING                        */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-[#F4F8FF]/60 border-b border-[#DCEAFF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block rounded-full bg-white border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                Stylist Scheduling
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                Manage Hairstylist Schedules and Availability
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                A salon appointment calendar becomes more useful when it
                accounts for the people providing the services.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                A hair salon may have several stylists with different working
                hours, specializations, or appointment schedules. Managing their
                availability is essential to providing realistic booking
                options.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Bookzello gives salon teams a way to organize staff profiles and
                configure appointment availability.
              </p>
            </div>

            <StylistCalendarPreview />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  Keep Stylist Schedules Organized
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Salon managers can work with a shared appointment calendar
                  instead of relying on separate notebooks, messages, or
                  personal reminders.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  The dashboard helps the team review appointments in the
                  context of its configured schedule.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  Reduce Conflicting Appointment Times
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  An online booking system should not allow the same
                  professional to be booked for overlapping appointments that
                  violate the scheduling rules.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello&apos;s booking engine applies availability and
                  booking-conflict safeguards when processing appointments.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Staff should still keep their configured schedules accurate,
                  particularly when handling walk-ins, unexpected absences, or
                  changes outside the platform.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-3 shadow-2xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#2457D6]">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#102344]">
                  Handle Changes without Losing Track
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Appointment plans sometimes change.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  A client might request another time, or a stylist may need to
                  adjust their schedule.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello supports appointment-management workflows so
                  authorized users can handle supported booking changes while
                  maintaining appointment records.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  The available actions remain subject to the salon&apos;s
                  booking rules and staff permissions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION E — APPOINTMENT MANAGEMENT                        */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <AppointmentManagementPreview />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                <span className="inline-block rounded-full bg-[#F4F8FF] border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                  Appointment Management
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                  Keep Every Hair Salon Appointment Organized
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  When appointments arrive through different channels, salon
                  owners need one reliable place to manage them.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello brings supported online and manually managed
                  bookings into the salon&apos;s dashboard.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-[20px] border border-slate-200/80 bg-[#F4F8FF]/40 p-6 space-y-2.5">
                <h3 className="text-lg font-bold text-[#102344]">
                  View Appointments in Your Calendar
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  The appointment calendar helps your team understand upcoming
                  salon activity.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  You can use it to review scheduled visits, recognize busy
                  periods, and keep track of the work assigned to your
                  professionals.
                </p>
              </div>

              <div className="rounded-[20px] border border-slate-200/80 bg-[#F4F8FF]/40 p-6 space-y-2.5">
                <h3 className="text-lg font-bold text-[#102344]">
                  Check Appointment Details
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Each booking can include useful operational details, such as
                  the customer, selected service, appointment time, and assigned
                  staff member.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Instead of searching through messages to find basic booking
                  information, the team can access the relevant appointment
                  record.
                </p>
              </div>

              <div className="rounded-[20px] border border-slate-200/80 bg-[#F4F8FF]/40 p-6 space-y-2.5">
                <h3 className="text-lg font-bold text-[#102344]">
                  Manage Booking Status
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Not every appointment follows the same path.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Some are confirmed, some are completed, and others may be
                  canceled or marked as no-shows according to the available
                  system workflows.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Keeping those statuses organized makes the calendar and
                  customer history more useful.
                </p>
              </div>

              <div className="rounded-[20px] border border-slate-200/80 bg-[#F4F8FF]/40 p-6 space-y-2.5">
                <h3 className="text-lg font-bold text-[#102344]">
                  Support Appointment Changes
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  If a customer needs to reschedule or cancel, supported
                  Bookzello appointment-management flows can handle those
                  changes.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  A consistent booking system helps keep the dashboard aligned
                  with the current appointment state.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION F — CUSTOMER CRM                                  */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-[#F4F8FF]/60 border-b border-[#DCEAFF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block rounded-full bg-white border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                  Customer Profiles
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                  Understand Your Clients with Hair Salon Customer Profiles
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  Booking software is not only about filling a calendar. It also
                  helps a salon maintain useful information about the clients it
                  serves.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello includes customer-management functionality that
                  connects customer profiles with their appointment records.
                </p>
              </div>

              <div className="lg:col-span-6">
                <CustomerCrmPreview />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                <h3 className="text-lg font-bold text-[#102344]">
                  Review Previous and Upcoming Visits
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Customer profiles can provide appointment history, making it
                  easier to see previous services and upcoming bookings.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  For example, when a regular customer books again, the salon
                  can review their earlier appointment records instead of
                  starting entirely from scratch.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                <h3 className="text-lg font-bold text-[#102344]">
                  Keep Internal Customer Notes
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Authorized salon owners and managers can maintain internal
                  customer notes for operational use.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  These notes can help with legitimate service preferences or
                  visit-related information. Salon staff should only record
                  details that are necessary, appropriate, and permitted under
                  applicable privacy requirements.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                <h3 className="text-lg font-bold text-[#102344]">
                  Understand Completed Visits
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello&apos;s customer-management features include
                  completed-visit information and estimated service value based
                  on completed appointment records.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Estimated service value is not the same as confirmed payment
                  collected, so it should not be presented as a verified revenue
                  or accounting total.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                <h3 className="text-lg font-bold text-[#102344]">
                  Keep Customer Records Organized by Salon
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  For a booking platform used by multiple businesses, customer
                  information must remain associated with the correct salon.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello uses business-specific access controls designed to
                  keep customer records separated between salon workspaces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION G — SALON USE CASES                               */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-block rounded-full bg-[#F4F8FF] border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                Who It&apos;s For
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                Built for Independent Hairstylists and Hair Salon Teams
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Hair salon businesses vary in size and daily workflow.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Bookzello&apos;s appointment management approach is relevant to
                several common setups.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <UserCheck
                  className="h-6 w-6 text-[#2457D6]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#102344]">
                  Independent Hairstylists
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  If you manage appointments yourself, a clear online booking
                  page and calendar can help organize upcoming visits.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Clients have a place to arrange appointments, while you have
                  one dashboard to review your schedule.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <Scissors
                  className="h-6 w-6 text-[#2457D6]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#102344]">
                  Small Hair Salons
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  A small team may need to manage several professionals while
                  keeping the booking process easy for customers.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello allows the salon to configure services, staff, and
                  working hours so clients can book around available
                  appointments.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <Users
                  className="h-6 w-6 text-[#2457D6]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#102344]">
                  Growing Hair Salon Teams
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  As the team grows, shared booking information becomes
                  increasingly important.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Keeping customer records, appointments, and staff availability
                  together can make day-to-day coordination simpler.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#2457D6]/15 bg-[#F4F8FF]/50 p-6 space-y-3">
                <Globe
                  className="h-6 w-6 text-[#2457D6]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#102344]">
                  Salons with an Existing Website
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  If your salon already has a website, Bookzello&apos;s
                  embeddable booking assistant is especially relevant.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  You can introduce online appointment booking as part of your
                  existing customer journey instead of depending exclusively on
                  phone calls or separate messaging conversations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION H — COMPARISON & WHY CHOOSE BOOKZELLO             */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-[#F4F8FF]/60 border-b border-[#DCEAFF]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Comparison Table */}
            <div className="space-y-6">
              <div className="max-w-3xl mx-auto text-center space-y-3">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                  Bookzello vs. Traditional Hair Salon Appointment Books
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  A paper diary or manually maintained spreadsheet can work for
                  a small number of appointments.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  However, as bookings and staff schedules become more complex,
                  salon owners may prefer a connected booking system.
                </p>
              </div>

              <div className="overflow-x-auto rounded-[20px] border border-[#2457D6]/15 bg-white shadow-xs">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F4F8FF]">
                      <th
                        scope="col"
                        className="px-5 py-4 text-sm font-bold text-[#102344]"
                      >
                        Daily task
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-sm font-bold text-slate-600"
                      >
                        Traditional manual approach
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-sm font-bold text-[#2457D6]"
                      >
                        Bookzello
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
                    {comparisonRows.map((row) => (
                      <tr key={row.task} className="hover:bg-[#F4F8FF]/40">
                        <td className="px-5 py-3.5 font-semibold text-[#102344]">
                          {row.task}
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">
                          {row.traditional}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#102344]">
                          {row.bookzello}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-center text-base text-slate-700 max-w-3xl mx-auto leading-relaxed">
                The right approach depends on how your salon works. Bookzello is
                intended for teams that want a more connected online booking and
                appointment-management experience.
              </p>
            </div>

            {/* Why Choose Bookzello */}
            <div className="space-y-8">
              <div className="max-w-3xl mx-auto text-center space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102344]">
                  Why Choose Bookzello for Hair Salon Booking?
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  Bookzello focuses on a practical idea: connect the customer
                  booking journey with the salon&apos;s day-to-day scheduling
                  system.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                  <h3 className="text-lg font-bold text-[#102344]">
                    An Online Booking Channel for Your Website
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Make your existing salon website more useful by offering
                    customers a way to book appointments through an integrated
                    assistant.
                  </p>
                </div>

                <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                  <h3 className="text-lg font-bold text-[#102344]">
                    One Dashboard for Appointment Management
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Review bookings, work with staff availability, and access
                    customer records without operating a separate system for
                    each task.
                  </p>
                </div>

                <div className="rounded-[20px] border border-[#2457D6]/15 bg-white p-6 space-y-2.5 shadow-2xs">
                  <h3 className="text-lg font-bold text-[#102344]">
                    A Clear Experience for Salon Teams
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    A booking platform should make daily work understandable.
                  </p>
                  <p className="text-base text-slate-700 leading-relaxed">
                    Bookzello brings together the core information salon teams
                    need to manage their appointments and customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION I — BETA CONVERSION                               */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[24px] bg-gradient-to-br from-[#102344] via-[#1B3A7A] to-[#2457D6] p-8 sm:p-12 text-white shadow-xl shadow-[#102344]/15 space-y-6">
              <div className="space-y-3 max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#DCEAFF]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Start with a Free Beta Trial</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                  Start Your 15-Day Free Bookzello Beta
                </h2>
                <p className="text-base text-[#DCEAFF] leading-relaxed">
                  We are inviting salon businesses to explore Bookzello during a
                  15-day free beta period.
                </p>
                <p className="text-base text-[#DCEAFF] leading-relaxed">
                  This gives eligible salon owners an opportunity to test the
                  booking workflow, see how it fits their operations, and share
                  feedback as we continue improving the platform.
                </p>
                <p className="text-base text-white/95 leading-relaxed">
                  See how Bookzello could fit into your hair salon&apos;s daily
                  booking process.
                </p>
                <p className="text-base text-white/95 leading-relaxed">
                  Explore the online booking experience, configure your salon
                  services, review the appointment dashboard, and try the
                  website booking assistant.
                </p>
                <p className="text-base text-white/95 leading-relaxed">
                  During the beta, we are looking for feedback from salon owners
                  and teams who want a straightforward way to manage online
                  appointments.
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-5 sm:p-6 space-y-3">
                <p className="text-sm font-bold uppercase tracking-wider text-[#DCEAFF]">
                  What you can explore:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-white">
                  {[
                    "Setting up your salon's services and staff",
                    "Configuring bookable working hours",
                    "Accepting online appointment bookings",
                    "Trying the website AI booking assistant",
                    "Managing appointments and customer records",
                    "Sharing feedback about the experience",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="h-5 w-5 text-[#18A77B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-1">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F4F8FF] px-8 py-4 text-base font-bold text-[#102344] shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px] w-full sm:w-auto"
                >
                  <span>Try Bookzello Free for 15 Days</span>
                  <ArrowRight className="h-4 w-4 text-[#2457D6]" aria-hidden="true" />
                </Link>
                <p className="text-xs text-[#DCEAFF]/85">
                  Beta access and onboarding are subject to current program
                  availability. Confirm any post-trial terms before joining.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION J — FAQ                                           */}
        {/* ========================================================= */}
        <section
          id="faq"
          className="w-full py-16 sm:py-20 bg-[#F4F8FF]/60 border-t border-b border-[#DCEAFF]"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-3">
              <span className="inline-block rounded-full bg-white border border-[#DCEAFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                FAQ
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
                Frequently Asked Questions About Hair Salon Booking Software
              </h2>
            </div>

            <HairSalonFaqAccordion items={faqData} />
          </div>
        </section>

        {/* ========================================================= */}
        {/* CONTEXTUAL INTERNAL LINKS                                 */}
        {/* ========================================================= */}
        <section className="w-full py-12 bg-white border-b border-slate-100">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[20px] border border-[#DCEAFF] bg-[#F4F8FF]/60 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-1 max-w-xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2457D6]">
                  Explore Related Bookzello Solutions
                </p>
                <p className="text-base text-slate-700">
                  Compare Bookzello across salon management, barbershop
                  scheduling, and spa booking workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/"
                  className="rounded-full border border-[#2457D6]/20 bg-white px-4 py-2 text-sm font-semibold text-[#102344] hover:border-[#2457D6] hover:text-[#2457D6] transition-colors"
                >
                  Bookzello Homepage
                </Link>
                <Link
                  href="/salon-management-software"
                  className="rounded-full border border-[#2457D6]/20 bg-white px-4 py-2 text-sm font-semibold text-[#102344] hover:border-[#2457D6] hover:text-[#2457D6] transition-colors"
                >
                  Salon Management Software
                </Link>
                <Link
                  href="/barbershop-booking-software"
                  className="rounded-full border border-[#2457D6]/20 bg-white px-4 py-2 text-sm font-semibold text-[#102344] hover:border-[#2457D6] hover:text-[#2457D6] transition-colors"
                >
                  Barbershop Booking Software
                </Link>
                <Link
                  href="/spa-booking-software"
                  className="rounded-full border border-[#2457D6]/20 bg-white px-4 py-2 text-sm font-semibold text-[#102344] hover:border-[#2457D6] hover:text-[#2457D6] transition-colors"
                >
                  Spa Booking Software
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION K — CLOSING CTA                                   */}
        {/* ========================================================= */}
        <section className="w-full py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102344]">
              Make Hair Salon Booking Simpler with Bookzello
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Give clients a convenient way to book appointments and give your
              team one place to manage the schedule.
            </p>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              From online booking and hairstylist availability to appointment
              records and customer profiles, Bookzello helps connect the
              important parts of your salon&apos;s booking workflow.
            </p>
            <div className="pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2457D6] hover:bg-[#1d46b0] px-8 py-4 text-base font-bold text-white shadow-md shadow-[#2457D6]/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 min-h-[48px] w-full sm:w-auto"
              >
                <span>Try Bookzello Free for 15 Days</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-sm text-slate-600">
              Make your salon website a more useful place for customers to book
              their next visit.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

