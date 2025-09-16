const PY = process.env.PYTHON_SERVICE_URL || "http://127.0.0.1:8765";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const r = await fetch(`${PY}/certificates/${params.id}/pdf`, { cache: "no-store" });
  const buf = await r.arrayBuffer();
  return new Response(Buffer.from(buf), {
    status: r.status,
    headers: {
      "Content-Type": r.headers.get("content-type") || "application/pdf",
      "Content-Disposition": `attachment; filename=${params.id}.pdf`
    }
  });
}


