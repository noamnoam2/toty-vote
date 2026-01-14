// Next.js API Route - Proxy to Google Apps Script
// This bypasses CORS issues and keeps the Apps Script URL secret

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.formation || !body.picks) {
      return Response.json(
        { ok: false, error: "Missing formation/picks" },
        { status: 400 }
      );
    }

    // Get Apps Script URL from environment variable
    const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
    
    if (!APPS_SCRIPT_URL) {
      console.error("APPS_SCRIPT_URL environment variable is not set");
      return Response.json(
        { ok: false, error: "Server configuration error" },
        { status: 500 }
      );
    }
    
    // Forward to Google Apps Script
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    // Return response
    return Response.json(data, {
      status: response.ok ? 200 : response.status,
    });
  } catch (error) {
    console.error("Error in vote API route:", error);
    return Response.json(
      { ok: false, error: String(error.message || error) },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS preflight
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "3600",
    },
  });
}
