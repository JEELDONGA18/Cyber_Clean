const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function GET() {
  try {
    const r = await fetch(`${PY}/certificates`, { cache: "no-store" });
    const data = await r.json();
    return Response.json(data, { status: r.status });
  } catch (e: any) {
    return Response.json({ error: "Local agent unavailable" }, { status: 503 });
  }
}


