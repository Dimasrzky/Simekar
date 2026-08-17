import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const STATIC_FILE = /\.(?:png|jpg|jpeg|svg|gif|ico|css|js|map|mp4|webm|woff2?)$/;

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api") || pathname.startsWith("/_next") || STATIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  // Dijalankan di background (tidak menunggu/tidak memblokir response halaman).
  event.waitUntil(logVisit(ip, pathname, request.headers.get("user-agent") ?? ""));

  return NextResponse.next();
}

async function logVisit(ip: string, path: string, userAgent: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey || ip === "unknown") return;

  let geo: { kota?: string; region?: string; negara?: string; latitude?: number; longitude?: number } = {};
  const geoApiKey = process.env.IP_GEOLOCATION_API_KEY;
  if (geoApiKey) {
    try {
      // Ganti sesuai provider geolokasi IP pilihanmu (ipapi.co, ipinfo.io, dst).
      const res = await fetch(`https://ipapi.co/${ip}/json/?key=${geoApiKey}`);
      if (res.ok) {
        const data = await res.json();
        geo = {
          kota: data.city,
          region: data.region,
          negara: data.country_name,
          latitude: data.latitude,
          longitude: data.longitude,
        };
      }
    } catch {
      // Lookup gagal: tetap catat kunjungan tanpa data geolokasi.
    }
  }

  await fetch(`${supabaseUrl}/rest/v1/page_visits`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      apikey: serviceKey,
      authorization: `Bearer ${serviceKey}`,
    },
    body: JSON.stringify({
      ip_address: ip,
      path,
      user_agent: userAgent,
      kota: geo.kota,
      region: geo.region,
      negara: geo.negara,
      latitude: geo.latitude,
      longitude: geo.longitude,
    }),
  }).catch(() => {});
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
