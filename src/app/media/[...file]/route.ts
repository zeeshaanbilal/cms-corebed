import { uploadPath } from "@/lib/media";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string[] }> },
) {
  const path = uploadPath((await params).file);
  if (!path) return new Response(null, { status: 404 });
  const res = await fetch(
    "https://cms.corebed.com/wp-content/uploads/" + path,
    { redirect: "manual", signal: AbortSignal.timeout(10000) },
  ).catch(() => null);
  const type = res?.headers.get("content-type")?.split(";")[0] ?? "";
  if (!res?.ok || !/^image\/(jpeg|png|webp|gif|avif)$/i.test(type))
    return new Response(null, { status: 404 });
  return new Response(res.body, {
    headers: {
      "Content-Type": type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
