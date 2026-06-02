import { NextResponse } from "next/server";
import { getPromptEvidence } from "@/lib/data-service";
import type { DashboardFilters } from "@/lib/types";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters = Object.fromEntries(searchParams.entries()) as Partial<DashboardFilters> & {
    brandId?: string;
  };

  return NextResponse.json(getPromptEvidence(filters));
}
