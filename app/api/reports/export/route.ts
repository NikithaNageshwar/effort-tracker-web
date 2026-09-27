import { NextRequest, NextResponse } from "next/server";
import { apiFetchBlob, ApiError } from "@/lib/api/client";

// The only reason this route exists: the browser never calls the backend
// directly (no NEXT_PUBLIC_ API URL, no way to attach the session's bearer
// token from client JS), so a plain <a href="...backend.../reports.xlsx">
// can't work. This route runs server-side, attaches the token from the
// session cookie, and streams the file back.
export async function GET(request: NextRequest) {
  const params = new URLSearchParams(request.nextUrl.search);
  const format = params.get("format") === "pdf" ? "pdf" : "xlsx";
  params.delete("format");

  try {
    const { blob, filename } = await apiFetchBlob(`/api/reports.${format}?${params.toString()}`);
    return new NextResponse(blob, {
      headers: {
        "Content-Type": blob.type || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 502;
    return NextResponse.json({ message: "Could not generate the export." }, { status });
  }
}
