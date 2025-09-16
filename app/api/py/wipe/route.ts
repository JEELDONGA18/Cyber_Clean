import { NextRequest } from "next/server";

const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const r = await fetch(`${PY}/wipe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await r.text();
    let data: any = {};
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return Response.json(data, { status: r.status });
  } catch (e: any) {
    return Response.json({ error: "Local agent unavailable", details: String(e) }, { status: 503 });
  }
}


