const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const r = await fetch(`${PY}/certificates/${params.id}`, { cache: "no-store" });
  const data = await r.json();
  return Response.json(data, { status: r.status });
}


