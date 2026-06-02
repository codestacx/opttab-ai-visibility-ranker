import { NextResponse } from "next/server";
import { getCategoryVisibility } from "@/lib/data-service";
import type { DashboardFilters } from "@/lib/types";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters = Object.fromEntries(searchParams.entries()) as Partial<DashboardFilters>;

  return NextResponse.json(getCategoryVisibility(filters));
}
