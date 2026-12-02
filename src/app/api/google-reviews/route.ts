import { NextRequest, NextResponse } from "next/server";
import { connection } from "next/server";

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhoto?: string;
  authorUrl?: string;
  rating: number;
  relativeTime: string;
  text: string;
  publishTime?: string;
}

export interface GoogleReviewsPayload {
  configured: boolean;
  placeId?: string;
  placeName: string;
  rating: number;
  totalReviews: number;
  googleMapsUrl?: string;
  fetchedAt: string;
  reviews: GoogleReviewItem[];
  error?: string;
}

async function fetchGooglePlacesReviews(
  placeId: string,
  apiKey: string
): Promise<GoogleReviewsPayload> {
  // 1. Try Google Places API (New v1)
  const v1Url = `https://places.googleapis.com/v1/places/${encodeURIComponent(
    placeId
  )}`;

  const v1Res = await fetch(v1Url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
    },
    cache: "no-store",
  });

  if (v1Res.ok) {
    const data = await v1Res.json();
    const rawReviews = Array.isArray(data.reviews) ? data.reviews : [];
    const reviews: GoogleReviewItem[] = rawReviews.map(
      (r: Record<string, unknown>, idx: number) => {
        const attr = (r.authorAttribution as Record<string, unknown>) || {};
        const textObj = (r.text as Record<string, unknown>) || {};
        const origTextObj = (r.originalText as Record<string, unknown>) || {};
        return {
          id: (r.name as string) || `g-v1-${idx}`,
          authorName: (attr.displayName as string) || "Google Customer",
          authorPhoto: (attr.photoUri as string) || undefined,
          authorUrl: (attr.uri as string) || undefined,
          rating: typeof r.rating === "number" ? r.rating : 5,
          relativeTime:
            (r.relativePublishTimeDescription as string) || "Recently",
          text:
            (textObj.text as string) ||
            (origTextObj.text as string) ||
            "Verified Google review.",
          publishTime: (r.publishTime as string) || undefined,
        };
      }
    );

    const displayNameObj =
      (data.displayName as Record<string, unknown>) || {};

    return {
      configured: true,
      placeId,
      placeName: (displayNameObj.text as string) || "Water Zone",
      rating: typeof data.rating === "number" ? data.rating : 5.0,
      totalReviews:
        typeof data.userRatingCount === "number"
          ? data.userRatingCount
          : reviews.length,
      googleMapsUrl:
        (data.googleMapsUri as string) ||
        `https://search.google.com/local/reviews?placeid=${encodeURIComponent(
          placeId
        )}`,
      fetchedAt: new Date().toISOString(),
      reviews,
    };
  }

  // 2. Fallback to Google Places Details API (Legacy)
  const legacyUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
    placeId
  )}&fields=name,rating,user_ratings_total,url,reviews&reviews_sort=newest&key=${encodeURIComponent(
    apiKey
  )}`;

  const legacyRes = await fetch(legacyUrl, {
    method: "GET",
    cache: "no-store",
  });

  const legacyData = await legacyRes.json();

  if (legacyData.status === "OK" && legacyData.result) {
    const resObj = legacyData.result;
    const rawReviews = Array.isArray(resObj.reviews) ? resObj.reviews : [];
    const reviews: GoogleReviewItem[] = rawReviews.map(
      (r: Record<string, unknown>, idx: number) => ({
        id: `g-legacy-${idx}-${r.time || ""}`,
        authorName: (r.author_name as string) || "Google Customer",
        authorPhoto: (r.profile_photo_url as string) || undefined,
        authorUrl: (r.author_url as string) || undefined,
        rating: typeof r.rating === "number" ? r.rating : 5,
        relativeTime:
          (r.relative_time_description as string) || "Recently",
        text: (r.text as string) || "Verified Google review.",
      })
    );

    return {
      configured: true,
      placeId,
      placeName: resObj.name || "Water Zone",
      rating: typeof resObj.rating === "number" ? resObj.rating : 5.0,
      totalReviews:
        typeof resObj.user_ratings_total === "number"
          ? resObj.user_ratings_total
          : reviews.length,
      googleMapsUrl:
        resObj.url ||
        `https://search.google.com/local/reviews?placeid=${encodeURIComponent(
          placeId
        )}`,
      fetchedAt: new Date().toISOString(),
      reviews,
    };
  }

  const v1ErrBody = await v1Res.text().catch(() => "");
  const errDetail =
    legacyData.error_message ||
    legacyData.status ||
    v1ErrBody ||
    "Unable to fetch Google Places reviews.";

  throw new Error(errDetail);
}

export async function GET(request: NextRequest) {
  // Opt into request-time rendering cleanly under Cache Components
  await connection();

  const searchParams = request.nextUrl.searchParams;
  const placeId =
    searchParams.get("placeId")?.trim() ||
    process.env.GOOGLE_PLACE_ID?.trim() ||
    "";
  const apiKey =
    searchParams.get("apiKey")?.trim() ||
    process.env.GOOGLE_PLACES_API_KEY?.trim() ||
    "";

  if (!placeId || !apiKey) {
    return NextResponse.json<GoogleReviewsPayload>({
      configured: false,
      placeName: "Water Zone",
      rating: 0,
      totalReviews: 0,
      fetchedAt: new Date().toISOString(),
      reviews: [],
      error: "MISSING_CREDENTIALS",
    });
  }

  try {
    const payload = await fetchGooglePlacesReviews(placeId, apiKey);
    return NextResponse.json<GoogleReviewsPayload>(payload, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    return NextResponse.json<GoogleReviewsPayload>(
      {
        configured: true,
        placeId,
        placeName: "Water Zone",
        rating: 0,
        totalReviews: 0,
        fetchedAt: new Date().toISOString(),
        reviews: [],
        error:
          err instanceof Error
            ? err.message
            : "Failed to fetch live Google Reviews.",
      },
      { status: 502 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: { placeId?: string; apiKey?: string } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const placeId =
    body.placeId?.trim() || process.env.GOOGLE_PLACE_ID?.trim() || "";
  const apiKey =
    body.apiKey?.trim() || process.env.GOOGLE_PLACES_API_KEY?.trim() || "";

  if (!placeId || !apiKey) {
    return NextResponse.json<GoogleReviewsPayload>({
      configured: false,
      placeName: "Water Zone",
      rating: 0,
      totalReviews: 0,
      fetchedAt: new Date().toISOString(),
      reviews: [],
      error: "MISSING_CREDENTIALS",
    });
  }

  try {
    const payload = await fetchGooglePlacesReviews(placeId, apiKey);
    return NextResponse.json<GoogleReviewsPayload>(payload, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    return NextResponse.json<GoogleReviewsPayload>(
      {
        configured: true,
        placeId,
        placeName: "Water Zone",
        rating: 0,
        totalReviews: 0,
        fetchedAt: new Date().toISOString(),
        reviews: [],
        error:
          err instanceof Error
            ? err.message
            : "Failed to fetch live Google Reviews.",
      },
      { status: 502 }
    );
  }
}
