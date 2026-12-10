export type University =
  | "IBA"
  | "SZABIST"
  | "FAST"
  | "LUMS"
  | "KU"
  | "NUST"
  | "Other";

export type Category =
  | "Graphic Design & Flyers"
  | "Society Video Editing"
  | "Canva Presentations"
  | "UI/UX (Figma)"
  | "Social Media Marketing"
  | "Coding & Web"
  | "Excel & Data Analytics";

export type ViewTab = "explore" | "briefs" | "career" | "onboarding" | "seller";

export type DeliveryFilter = "All" | "24 Hours" | "3 Days";

export type BudgetFilter =
  | "All"
  | "Under PKR 1,500"
  | "PKR 1,500–3,000"
  | "PKR 3,000+";

export interface PricingTier {
  name: "Basic" | "Standard" | "Premium";
  title: string;
  price: number;
  deliveryDays: number;
  revisions: string;
  description: string;
  features: string[];
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerRole: string;
  universityOrOrg: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  externalLink?: string;
}

export type ThumbnailStyle =
  | "reel"
  | "flyer"
  | "figma"
  | "canva"
  | "excel"
  | "web"
  | "social"
  | "brand"
  | "pitch"
  | "analytics";

export interface Gig {
  id: string;
  title: string;
  category: Category;
  thumbnailStyle: ThumbnailStyle;
  coverImageUrl?: string;
  accentLabel: string;
  galleryLabels: string[];
  seller: {
    name: string;
    initials: string;
    avatarColor: string;
    avatarUrl?: string;
    university: University;
    major: string;
    year: string;
    bio: string;
    completedGigs: number;
    responseTime: string;
    skills: string[];
    verified: boolean;
  };
  portfolio?: PortfolioItem[];
  rating: number;
  reviewCount: number;
  startingPrice: number;
  deliveryDays: number;
  description: string;
  deliverables: string[];
  tiers: {
    Basic: PricingTier;
    Standard: PricingTier;
    Premium: PricingTier;
  };
  reviews: Review[];
  isUserCreated?: boolean;
}

export interface SellerProfile {
  fullName: string;
  avatarUrl?: string;
  university: University;
  majorAndSemester: string;
  universityEmail: string;
  bio: string;
  primaryCategory: Category;
  skills: string[];
  experienceLevel: "Beginner" | "Intermediate" | "Advanced";
  portfolio: PortfolioItem[];
  completedAt: string;
}

export interface CampusBrief {
  id: string;
  title: string;
  posterName: string;
  posterType: "University Society" | "Classmate" | "Local Business";
  university: University | "Karachi Local";
  category: Category;
  budget: number;
  deadline: string;
  postedAt: string;
  description: string;
  skills: string[];
  proposalsCount: number;
  proposalSubmitted?: boolean;
}

export interface Workshop {
  id: string;
  title: string;
  track: string;
  instructor: string;
  partnerOrg: string;
  campusFormat: string;
  date: string;
  duration: string;
  feePKR: number;
  seatsLeft: number;
  bannerImageUrl: string;
  highlights: string[];
  enrolled?: boolean;
}

export interface Seminar {
  id: string;
  title: string;
  industry: "Finance & Banking" | "FMCG & Marketing" | "Tech, Coding & AI";
  sponsor: string;
  speaker: string;
  speakerRole: string;
  venue: string;
  dateTime: string;
  spotsRemaining: number;
  registered?: boolean;
}

export interface SellerOrder {
  id: string;
  gigTitle: string;
  buyerName: string;
  buyerAffiliation: string;
  packageTier: "Basic" | "Standard" | "Premium";
  amountPKR: number;
  dueIn: string;
  status: "In Progress" | "In Review" | "Completed";
}

export interface UserProfile {
  name: string;
  email: string;
  role: "Buyer" | "Student Seller";
  university?: University;
  major?: string;
  avatarUrl?: string;
}
