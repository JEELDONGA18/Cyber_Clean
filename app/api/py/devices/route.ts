const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function GET() {
  try {
    const r = await fetch(`${PY}/devices`, { cache: "no-store" });
    const text = await r.text();
    let data: any = {};
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return Response.json(data, { status: r.status });
  } catch (err: any) {
    return Response.json(
      { error: "Local agent unavailable", hint: `Start uvicorn at ${PY}`, details: String(err) },
      { status: 503 }
    );
  }
}


