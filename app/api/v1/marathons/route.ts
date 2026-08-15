import type { NextRequest } from "next/server";

import { getMarathons } from "@/lib/marathon";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const response = await getMarathons({
    year: searchParams.get("year") ?? undefined,
    month: searchParams.get("month") ?? undefined,
    region: searchParams.get("region") ?? undefined,
    distance: searchParams.get("distance") ?? undefined,
    query: searchParams.get("query") ?? undefined,
  });

  return Response.json(response);
}
