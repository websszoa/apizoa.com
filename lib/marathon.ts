import marathons2026 from "@/data/marathons/marathons_2026.json";
import marathons2027 from "@/data/marathons/marathons_2027.json";

export type Marathon = {
  id: string;
  slug: string;
  name: string;
  description: string;
  info: {
    type: string;
    scale: number | null;
    site: string | null;
    park: string | null;
    souvenir: string | null;
    program: string | null;
    memo: string | null;
  };
  event: {
    startDate: string;
    endDate: string;
    startTime: string | null;
    endTime: string | null;
  };
  registration: {
    startDate: string | null;
    endDate: string | null;
    startTime: string | null;
    endTime: string | null;
    price: Record<string, number | string>;
  };
  location: {
    country: string;
    region: string;
    venue: string | null;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
  };
  hosts: {
    organizer: string | null;
    manager: string | null;
    sponsor: string | null;
    phone: string | null;
    email: string | null;
    instagram: string | null;
  };
};

type RawMarathon = Omit<
  Marathon,
  "id" | "info" | "event" | "registration" | "location"
> & {
  id?: string | null;
  info: Omit<Marathon["info"], "site" | "program"> & {
    site?: string | null;
    program?: string | string[] | null;
  };
  event: Omit<Marathon["event"], "endDate"> & {
    endDate: string | null;
    site?: string | null;
    schedule?: Record<string, string> | null;
  };
  registration: Omit<Marathon["registration"], "price"> & {
    price: Record<string, number | string> | null;
  };
  location: Omit<Marathon["location"], "region"> & {
    region: string | null;
  };
};

const rawMarathons = [
  ...marathons2026,
  ...marathons2027,
] as unknown as RawMarathon[];

export const MARATHONS: Marathon[] = rawMarathons.map((item) => ({
  ...item,
  id: item.id ?? item.slug,
  info: {
    ...item.info,
    site: item.info.site ?? item.event.site ?? null,
    program: Array.isArray(item.info.program)
      ? item.info.program.join(", ")
      : (item.info.program ?? null),
  },
  event: {
    ...item.event,
    endDate: item.event.endDate ?? item.event.startDate,
  },
  registration: {
    ...item.registration,
    price: item.registration.price ?? {},
  },
  location: {
    ...item.location,
    region: item.location.region ?? "지역 미정",
  },
}));

export const MARATHON_API_URL = "https://apizoa.com/api/v1/marathons";

export type MarathonApiResponse = {
  success: true;
  count: number;
  data: Marathon[];
  meta: {
    requestedAt: string;
    nextCursor: null;
  };
};

export type MarathonFilters = {
  year?: string;
  month?: string;
  region?: string;
  distance?: string;
  query?: string;
};

export async function getMarathons(
  filters: MarathonFilters = {},
): Promise<MarathonApiResponse> {
  const normalizedQuery = filters.query?.trim().toLowerCase();
  const normalizedRegion = filters.region?.trim().toLowerCase();
  const normalizedDistance = filters.distance?.trim().toLowerCase();

  const data = MARATHONS.filter((item) => {
    const [year, month] = item.event.startDate.split("-");
    const searchable = [
      item.name,
      item.description,
      item.info.type,
      item.location.region,
      item.location.venue,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const courses = Object.keys(item.registration.price)
      .join(" ")
      .toLowerCase();

    return (
      (!filters.year || filters.year === year) &&
      (!filters.month || Number(filters.month) === Number(month)) &&
      (!normalizedRegion ||
        item.location.region.toLowerCase().includes(normalizedRegion)) &&
      (!normalizedDistance || courses.includes(normalizedDistance)) &&
      (!normalizedQuery || searchable.includes(normalizedQuery))
    );
  });

  return {
    success: true,
    count: data.length,
    data,
    meta: { requestedAt: new Date().toISOString(), nextCursor: null },
  };
}

export function getMarathon(id: string) {
  return MARATHONS.find((item) => item.id === id || item.slug === id);
}
