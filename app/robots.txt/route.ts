import { NextResponse } from "next/server";

const baseUrl = process.env.BASE_URL!;
export async function GET() {
  const content = `
User-agent: *
Disallow: /b5e8c5e0-9f42-7d6f-8401-5e7h2b6d8b00/
Disallow: /members/
Disallow: /footer/
Disallow: /checkout/
Disallow: /api/
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
  `.trim();

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
