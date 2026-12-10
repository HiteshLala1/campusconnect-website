"use client";

import React, { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { CheckCircle2, X } from "lucide-react";
import { CampusBriefsView } from "@/components/CampusBriefsView";
import { CareerHubView } from "@/components/CareerHubView";
import { Footer } from "@/components/Footer";
import { GigDetailView } from "@/components/GigDetailView";
import { MarketplaceHome } from "@/components/MarketplaceHome";
import {
  AuthModal,
  ContactSellerModal,
  OrderCheckoutModal,
} from "@/components/Modals";
import { Navbar } from "@/components/Navbar";
import { SellerDashboardView } from "@/components/SellerDashboardView";
import { SellerOnboardingWizard } from "@/components/SellerOnboardingWizard";
import {
  INITIAL_BRIEFS,
  INITIAL_GIGS,
  INITIAL_SEMINARS,
  INITIAL_WORKSHOPS,
} from "@/data/mockData";
import {
  BudgetFilter,
  CampusBrief,
  Category,
  DeliveryFilter,
  Gig,
  PricingTier,
  SellerOrder,
  SellerProfile,
  Seminar,
  University,
  UserProfile,
  ViewTab,
  Workshop,
} from "@/types/marketplace";

const STORAGE_USER_KEY = "campusconnect_user_v1";
const STORAGE_SELLER_PROFILE_KEY = "campusconnect_seller_profile_v1";
const STORAGE_USER_GIGS_KEY = "campusconnect_user_gigs_v1";
const STORAGE_SELLER_ORDERS_KEY = "campusconnect_seller_orders_v1";
const STORAGE_SYNC_EVENT = "campusconnect-storage-sync";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_SYNC_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_SYNC_EVENT, callback);
  };
}

function useLocalStorageValue<T>(key: string, fallback: T): [T, (val: T | null) => void] {
  const raw = useSyncExternalStore(
    subscribeStorage,
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null
  );

  const value = useMemo<T>(() => {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }, [raw, fallback]);

  const setValue = useCallback(
    (next: T | null) => {
      try {
        if (next === null) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, JSON.stringify(next));
        }
        window.dispatchEvent(new Event(STORAGE_SYNC_EVENT));
      } catch {
        // Ignore storage quota errors
      }
    },
    [key]
  );

  return [value, setValue];
}

const EMPTY_GIGS: Gig[] = [];
const EMPTY_ORDERS: SellerOrder[] = [];

export default function HomePage() {
  // Navigation & Mode State (Visitors start in clean Guest Mode)
  const [activeTab, setActiveTab] = useState<ViewTab>("explore");
  const [isSellerMode, setIsSellerMode] = useState(false);
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);

  // Marketplace Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All"
  );
  const [selectedUniversity, setSelectedUniversity] = useState<
    University | "All"
  >("All");
  const [selectedBudget, setSelectedBudget] = useState<BudgetFilter>("All");
  const [selectedDelivery, setSelectedDelivery] =
    useState<DeliveryFilter>("All");

  // User, Seller Profile & Custom Gigs persisted in localStorage
  const [currentUser, setCurrentUser] = useLocalStorageValue<UserProfile | null>(
    STORAGE_USER_KEY,
    null
  );
  const [sellerProfile, setSellerProfile] =
    useLocalStorageValue<SellerProfile | null>(
      STORAGE_SELLER_PROFILE_KEY,
      null
    );
  const [userGigs, setUserGigs] = useLocalStorageValue<Gig[]>(
    STORAGE_USER_GIGS_KEY,
    EMPTY_GIGS
  );
  const [sellerOrders, setSellerOrders] = useLocalStorageValue<SellerOrder[]>(
    STORAGE_SELLER_ORDERS_KEY,
    EMPTY_ORDERS
  );

  // Marketplace Catalog Data
  const [briefs, setBriefs] = useState<CampusBrief[]>(INITIAL_BRIEFS);
  const [workshops, setWorkshops] = useState<Workshop[]>(INITIAL_WORKSHOPS);
  const [seminars, setSeminars] = useState<Seminar[]>(INITIAL_SEMINARS);

  // Modals & Toast State
  const [authModalMode, setAuthModalMode] = useState<"signin" | "join" | null>(
    null
  );
  const [checkoutData, setCheckoutData] = useState<{
    gig: Gig;
    tier: PricingTier;
  } | null>(null);
  const [contactGig, setContactGig] = useState<Gig | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const allGigs = useMemo(() => {
    return [...userGigs, ...INITIAL_GIGS];
  }, [userGigs]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  // Filtered Gigs
  const filteredGigs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allGigs.filter((gig) => {
      if (selectedCategory !== "All" && gig.category !== selectedCategory) {
        return false;
      }
      if (
        selectedUniversity !== "All" &&
        gig.seller.university !== selectedUniversity
      ) {
        return false;
      }
      if (selectedBudget === "Under PKR 1,500" && gig.startingPrice >= 1500) {
        return false;
      }
      if (
        selectedBudget === "PKR 1,500–3,000" &&
        (gig.startingPrice < 1500 || gig.startingPrice > 3000)
      ) {
        return false;
      }
      if (selectedBudget === "PKR 3,000+" && gig.startingPrice <= 3000) {
        return false;
      }
      if (selectedDelivery === "24 Hours" && gig.deliveryDays > 1) {
        return false;
      }
      if (selectedDelivery === "3 Days" && gig.deliveryDays > 3) {
        return false;
      }
      if (q) {
        const haystack = [
          gig.title,
          gig.category,
          gig.seller.name,
          gig.seller.university,
          gig.seller.major,
          ...gig.seller.skills,
          gig.description,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    allGigs,
    searchQuery,
    selectedCategory,
    selectedUniversity,
    selectedBudget,
    selectedDelivery,
  ]);

  const handleSelectTab = (tab: ViewTab) => {
    setIsSellerMode(tab === "seller");
    setActiveTab(tab);
    setSelectedGig(null);
    window.scrollTo({ top: 0 });
  };

  // Clicking "Switch to Selling" opens the 3-step Wizard if no seller profile exists yet
  const handleToggleSellerMode = () => {
    if (isSellerMode || activeTab === "onboarding") {
      setIsSellerMode(false);
      setActiveTab("explore");
    } else if (!sellerProfile) {
      setIsSellerMode(false);
      setActiveTab("onboarding");
      setSelectedGig(null);
    } else {
      setIsSellerMode(true);
      setActiveTab("seller");
      setSelectedGig(null);
    }
    window.scrollTo({ top: 0 });
  };

  const handleStartSelling = () => {
    setSelectedGig(null);
    if (!sellerProfile) {
      setIsSellerMode(false);
      setActiveTab("onboarding");
    } else {
      setIsSellerMode(true);
      setActiveTab("seller");
    }
    window.scrollTo({ top: 0 });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedUniversity("All");
    setSelectedBudget("All");
    setSelectedDelivery("All");
  };

  // Auth Handlers (persisted in localStorage)
  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    if (user.role === "Student Seller") {
      if (!sellerProfile) {
        setIsSellerMode(false);
        setActiveTab("onboarding");
      } else {
        setIsSellerMode(true);
        setActiveTab("seller");
      }
    }
    showToast(`Welcome, ${user.name}!`);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    if (isSellerMode) {
      setIsSellerMode(false);
      setActiveTab("explore");
    }
    showToast("Signed out. Browsing in Guest Mode.");
  };

  // Onboarding Wizard Completion -> saves Seller Profile, User Session & First Gig to localStorage
  const handleCompleteOnboarding = (
    profile: SellerProfile,
    firstGig: Gig
  ) => {
    const nextGigs = [firstGig, ...userGigs];
    setSellerProfile(profile);
    setUserGigs(nextGigs);

    const syncedUser: UserProfile = {
      name: profile.fullName,
      email: profile.universityEmail,
      role: "Student Seller",
      university: profile.university,
      major: profile.majorAndSemester,
      avatarUrl: profile.avatarUrl,
    };
    setCurrentUser(syncedUser);

    setIsSellerMode(true);
    setActiveTab("seller");
    window.scrollTo({ top: 0 });
    showToast(
      `Welcome aboard, ${profile.fullName}! Your gig is now live in the Marketplace.`
    );
  };

  const handleCreateAdditionalGig = (newGig: Gig) => {
    const nextGigs = [newGig, ...userGigs];
    setUserGigs(nextGigs);
    showToast(`"${newGig.title}" published to Explore Gigs!`);
  };

  // Order & Briefs & Career Hub Handlers
  const handleConfirmOrder = (
    gig: Gig,
    tier: PricingTier,
    paymentMethod: string
  ) => {
    if (gig.isUserCreated) {
      const newOrder: SellerOrder = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        gigTitle: gig.title,
        buyerName: currentUser?.name || "Campus Buyer",
        buyerAffiliation: currentUser?.university || "Karachi Pilot",
        packageTier: tier.name,
        amountPKR: tier.price,
        dueIn: `${tier.deliveryDays}d`,
        status: "In Progress",
      };
      setSellerOrders([newOrder, ...sellerOrders]);
    }
    showToast(`Order placed via ${paymentMethod} with ${gig.seller.name}!`);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const nextOrders = sellerOrders.map((o) => {
      if (o.id !== orderId) return o;
      if (o.status === "In Progress") {
        return { ...o, status: "In Review" as const, dueIn: "Submitted" };
      }
      if (o.status === "In Review") {
        return { ...o, status: "Completed" as const, dueIn: "Delivered" };
      }
      return o;
    });
    setSellerOrders(nextOrders);
    showToast(`Order ${orderId} status updated.`);
  };

  const handleAddBrief = (brief: CampusBrief) => {
    setBriefs((prev) => [brief, ...prev]);
    showToast(`Brief "${brief.title}" published to Campus Briefs!`);
  };

  const handleSubmitProposal = (
    briefId: string,
    bidPKR: number,
    deliveryDays: number
  ) => {
    setBriefs((prev) =>
      prev.map((b) =>
        b.id === briefId
          ? {
              ...b,
              proposalsCount: b.proposalsCount + 1,
              proposalSubmitted: true,
            }
          : b
      )
    );
    showToast(
      `Proposal submitted for PKR ${bidPKR.toLocaleString()} (${deliveryDays}d delivery).`
    );
  };

  const handleEnrollWorkshop = (id: string) => {
    setWorkshops((prev) =>
      prev.map((w) =>
        w.id === id && !w.enrolled
          ? { ...w, enrolled: true, seatsLeft: Math.max(1, w.seatsLeft - 1) }
          : w
      )
    );
    showToast("Workshop seat reserved! Check your email for the campus pass.");
  };

  const handleRegisterSeminar = (id: string) => {
    setSeminars((prev) =>
      prev.map((s) =>
        s.id === id && !s.registered
          ? {
              ...s,
              registered: true,
              spotsRemaining: Math.max(1, s.spotsRemaining - 1),
            }
          : s
      )
    );
    showToast("Seminar registration confirmed!");
  };

  const handleBookReview = (
    track: string,
    university: University,
    slot: string
  ) => {
    showToast(
      `CV / Portfolio Review booked for ${track} (${university}) on ${slot}.`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activeTab !== "explore" || isSellerMode || selectedGig) {
            setIsSellerMode(false);
            setActiveTab("explore");
            setSelectedGig(null);
          }
        }}
        onSearchSubmit={() => {
          setIsSellerMode(false);
          setActiveTab("explore");
          setSelectedGig(null);
          const el = document.getElementById("marketplace-gigs");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        hasSellerProfile={Boolean(sellerProfile)}
        isSellerMode={isSellerMode}
        onToggleSellerMode={handleToggleSellerMode}
        currentUser={currentUser}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onSignOut={handleSignOut}
        briefsCount={briefs.length}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#0F1D3A] px-4 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-[#2CB5A0]/40">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2CB5A0]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-1 rounded p-0.5 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {selectedGig ? (
          <GigDetailView
            gig={selectedGig}
            onBack={() => setSelectedGig(null)}
            onOrderTier={(gig, tier) => setCheckoutData({ gig, tier })}
            onContactSeller={(gig) => setContactGig(gig)}
          />
        ) : activeTab === "onboarding" ? (
          <SellerOnboardingWizard
            currentUser={currentUser}
            onCancel={() => handleSelectTab("explore")}
            onComplete={handleCompleteOnboarding}
          />
        ) : (isSellerMode || activeTab === "seller") && sellerProfile ? (
          <SellerDashboardView
            sellerProfile={sellerProfile}
            sellerGigs={userGigs}
            orders={sellerOrders}
            onCreateGig={handleCreateAdditionalGig}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onViewGig={(gig) => {
              setIsSellerMode(false);
              setActiveTab("explore");
              setSelectedGig(gig);
              window.scrollTo({ top: 0 });
            }}
            onSwitchToBuying={() => handleSelectTab("explore")}
            onEditOnboarding={() => {
              setIsSellerMode(false);
              setActiveTab("onboarding");
              window.scrollTo({ top: 0 });
            }}
          />
        ) : activeTab === "briefs" ? (
          <CampusBriefsView
            briefs={briefs}
            onAddBrief={handleAddBrief}
            onSubmitProposal={(id, bid, days) =>
              handleSubmitProposal(id, bid, days)
            }
          />
        ) : activeTab === "career" ? (
          <CareerHubView
            workshops={workshops}
            seminars={seminars}
            onEnrollWorkshop={handleEnrollWorkshop}
            onRegisterSeminar={handleRegisterSeminar}
            onBookReview={(track, uni, slot) =>
              handleBookReview(track, uni, slot)
            }
          />
        ) : (
          <MarketplaceHome
            gigs={filteredGigs}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedUniversity={selectedUniversity}
            onSelectUniversity={setSelectedUniversity}
            selectedBudget={selectedBudget}
            onSelectBudget={setSelectedBudget}
            selectedDelivery={selectedDelivery}
            onSelectDelivery={setSelectedDelivery}
            onResetFilters={handleResetFilters}
            onOpenGig={(gig) => {
              setSelectedGig(gig);
              window.scrollTo({ top: 0 });
            }}
            onGoToBriefs={() => handleSelectTab("briefs")}
            onStartSelling={handleStartSelling}
          />
        )}
      </main>

      <Footer
        onSelectTab={handleSelectTab}
        onSelectCategory={setSelectedCategory}
        onSelectUniversity={setSelectedUniversity}
        onSwitchToSeller={handleStartSelling}
      />

      {/* Modals */}
      {checkoutData && (
        <OrderCheckoutModal
          gig={checkoutData.gig}
          tier={checkoutData.tier}
          onClose={() => setCheckoutData(null)}
          onConfirmOrder={(method) =>
            handleConfirmOrder(checkoutData.gig, checkoutData.tier, method)
          }
        />
      )}

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSuccess={handleAuthSuccess}
          onContinueAsGuest={() =>
            showToast("Browsing CampusConnect in Guest Mode.")
          }
        />
      )}

      {contactGig && (
        <ContactSellerModal
          gig={contactGig}
          onClose={() => setContactGig(null)}
          onSend={() =>
            showToast(
              `Message sent to ${contactGig.seller.name} (${contactGig.seller.university}).`
            )
          }
        />
      )}
    </div>
  );
}
