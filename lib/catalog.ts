import catalogData from "@/data/catalog.json";
import {
  Activity,
  Database,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export const API_ICON_COMPONENTS = {
  Activity,
  Database,
  ShoppingBag,
} as const;

type ApiIconName = keyof typeof API_ICON_COMPONENTS;

const CATEGORY_LABELS: Record<string, string> = {
  sports: "스포츠",
  public: "공공 데이터",
  finance: "금융",
  location: "지도·위치",
  etc: "기타",
};

export type CatalogRecord = {
  slug: string;
  name: string;
  provider: string;
  description: string;
  category: string;
  icon: ApiIconName;
  available: boolean;
  tags?: string[];
  endpoints?: number;
  auth?: string;
  responseFormat?: string;
  pricing?: string;
  updatedAt?: string;
  recommended?: boolean;
  summary: string[];
};

type CatalogItem = Omit<CatalogRecord, "icon"> & {
  icon: LucideIcon;
};

export const CATALOG_RECORDS = catalogData as CatalogRecord[];

export const API_CATEGORIES = Array.from(
  new Set(CATALOG_RECORDS.map((item) => item.category)),
).map((slug) => ({
  slug,
  name: CATEGORY_LABELS[slug] ?? slug,
}));

export const API_CATALOG: CatalogItem[] = CATALOG_RECORDS.map(
  ({ icon, ...item }) => ({
    ...item,
    icon: API_ICON_COMPONENTS[icon] ?? API_ICON_COMPONENTS.Database,
  }),
);
