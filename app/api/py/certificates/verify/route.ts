import { NextRequest } from "next/server";

const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const r = await fetch(`${PY}/certificates/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  return Response.json(data, { status: r.status });
}


