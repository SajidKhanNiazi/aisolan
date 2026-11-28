"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import {
  Download,
  Smartphone,
  Share,
  PlusSquare,
  X,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const emptySubscribe = () => () => {};

function getIsStandaloneSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
    document.referrer.includes("android-app://")
  );
}

function getIsIosSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent.toLowerCase();
  return (
    /iphone|ipad|ipod/.test(ua) ||
    (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1)
  );
}

function getIsAndroidSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return /android/.test(window.navigator.userAgent.toLowerCase());
}

function getIsBannerDismissedSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  const dismissedTime = localStorage.getItem("bookzello_pwa_banner_dismissed");
  if (!dismissedTime) return false;
  const parsed = parseInt(dismissedTime, 10);
  return Number.isFinite(parsed) && Date.now() - parsed < 7 * 24 * 60 * 60 * 1000;
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installedByEvent, setInstalledByEvent] = useState(false);
  const [canPrompt, setCanPrompt] = useState(false);

  const isStandalone = useSyncExternalStore(emptySubscribe, getIsStandaloneSnapshot, () => false);
  const isIos = useSyncExternalStore(emptySubscribe, getIsIosSnapshot, () => false);
  const isAndroid = useSyncExternalStore(emptySubscribe, getIsAndroidSnapshot, () => false);
  const isInstalled = isStandalone || installedByEvent;

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Listen for Chrome / Android beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setCanPrompt(true);
    };

    const handleAppInstalled = () => {
      setInstalledByEvent(true);
      setDeferredPrompt(null);
      setCanPrompt(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const promptInstall = async (): Promise<"accepted" | "dismissed" | "ios_guide" | "manual_guide"> => {
    if (isInstalled) {
      return "dismissed";
    }

    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setInstalledByEvent(true);
          setDeferredPrompt(null);
          setCanPrompt(false);
          return "accepted";
        }
        return "dismissed";
      } catch {
        return "manual_guide";
      }
    }

    if (isIos) {
      return "ios_guide";
    }

    return "manual_guide";
  };

  return {
    isInstalled,
    isIos,
    isAndroid,
    canPrompt,
    promptInstall,
  };
}

/**
 * Modal dialog presenting step-by-step installation instructions for iOS Safari and other browsers
 */
export function PwaInstallModal({
  isOpen,
  onClose,
  isIos,
}: {
  isOpen: boolean;
  onClose: () => void;
  isIos: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/10 animate-in zoom-in-95 duration-150">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Install Bookzello</h3>
            <p className="text-xs text-slate-500">Fast access right from your phone</p>
          </div>
        </div>

        {isIos ? (
          <div className="space-y-3.5 text-xs text-slate-700">
            <p className="text-slate-600">
              Install Bookzello on your iPhone without the App Store:
            </p>
            <ol className="space-y-3 border-y border-slate-100 py-3.5">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  1
                </span>
                <div>
                  Tap the <strong className="font-semibold text-slate-900">Share button</strong>{" "}
                  <Share className="inline-block h-3.5 w-3.5 text-blue-600 -mt-0.5" /> in the bottom Safari toolbar.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  2
                </span>
                <div>
                  Scroll down the menu and tap{" "}
                  <strong className="font-semibold text-slate-900">Add to Home Screen</strong>{" "}
                  <PlusSquare className="inline-block h-3.5 w-3.5 text-slate-700 -mt-0.5" />.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  3
                </span>
                <div>
                  Tap <strong className="font-semibold text-slate-900">Add</strong> in the top-right corner.
                </div>
              </li>
            </ol>
            <div className="rounded-xl bg-slate-50 p-2.5 text-[11px] text-slate-500 flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Bookzello will launch as a standalone full-screen app.</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs text-slate-700">
            <p className="text-slate-600">
              To install Bookzello on your device:
            </p>
            <ol className="space-y-2.5 border-y border-slate-100 py-3">
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  1
                </span>
                <span>Open your browser menu (tap <strong>⋮</strong> in Chrome or Edge).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  2
                </span>
                <span>Select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                  3
                </span>
                <span>Confirm <strong>Install</strong>.</span>
              </li>
            </ol>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-blue-600 py-2.5 text-center text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

/**
 * Sidebar and Drawer CTA button
 */
export function PwaInstallSidebarButton({
  className = "",
}: {
  className?: string;
}) {
  const { isInstalled, isIos, promptInstall } = usePwaInstall();
  const [modalOpen, setModalOpen] = useState(false);

  // If already installed as PWA standalone, hide installation CTA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    const outcome = await promptInstall();
    if (outcome === "ios_guide" || outcome === "manual_guide") {
      setModalOpen(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full flex items-center justify-between gap-2.5 rounded-xl border border-blue-200/80 bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-blue-50/70 p-2.5 text-left text-xs font-medium text-slate-800 hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer group ${className}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-7 w-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
            <Download className="h-3.5 w-3.5" />
          </div>
          <div className="truncate">
            <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <span>Install Mobile App</span>
              <span className="inline-flex items-center rounded-full bg-blue-600/10 px-1.5 py-0.2 text-[9px] font-bold text-blue-700 uppercase">
                PWA
              </span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">
              {isIos ? "Add to Home Screen" : "Install on your phone"}
            </div>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5" />
      </button>

      <PwaInstallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        isIos={isIos}
      />
    </>
  );
}

/**
 * Mobile smart banner at the bottom or top of the dashboard for quick 1-tap installation
 */
export function PwaInstallMobileBanner() {
  const { isInstalled, isIos, promptInstall } = usePwaInstall();
  const [modalOpen, setModalOpen] = useState(false);
  const [dismissedNow, setDismissedNow] = useState(false);
  const isSuppressedInStorage = useSyncExternalStore(
    emptySubscribe,
    getIsBannerDismissedSnapshot,
    () => true
  );
  const isDismissed = isSuppressedInStorage || dismissedNow;

  if (isInstalled || isDismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissedNow(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("bookzello_pwa_banner_dismissed", Date.now().toString());
    }
  };

  const handleInstallClick = async () => {
    const outcome = await promptInstall();
    if (outcome === "ios_guide" || outcome === "manual_guide") {
      setModalOpen(true);
    }
  };

  return (
    <>
      <div className="lg:hidden mb-4 rounded-2xl border border-blue-200/90 bg-gradient-to-r from-blue-600 to-indigo-600 p-3.5 text-white shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-white/10 backdrop-blur-xs flex items-center justify-center shrink-0 border border-white/20">
              <Sparkles className="h-5 w-5 text-sky-200" />
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-xs leading-tight">Install Bookzello App</h4>
              <p className="text-[11px] text-blue-100 mt-0.5 line-clamp-1">
                {isIos ? "Add to Home Screen for fast mobile access" : "Install on your phone without app stores"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleInstallClick}
            className="flex-1 rounded-xl bg-white py-1.5 px-3 text-center text-xs font-bold text-blue-700 shadow-2xs hover:bg-blue-50 transition-colors"
          >
            {isIos ? "How to Add to iPhone" : "Install Now"}
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="rounded-xl bg-white/10 py-1.5 px-3 text-center text-xs font-medium text-white hover:bg-white/20 transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>

      <PwaInstallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        isIos={isIos}
      />
    </>
  );
}

