import { NextResponse } from "next/server";
import { getCareerStats } from "../../../../lib/careerStats";

// Always retrieve current career statistics
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Retrieve career statistics from the shared system
    const careerStats = await getCareerStats();

    // Return statistics to the Historian
    return NextResponse.json(
      {
        success: true,
        stats: careerStats,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "CFFL Historian career stats error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve career statistics.",
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
