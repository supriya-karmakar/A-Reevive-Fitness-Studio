/**
 * Serverless proxy for live Google Reviews (Vercel / Netlify compatible).
 * Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in your hosting environment,
 * then set REVIEWS_FEED_URL = '/api/google-reviews' in src/data.js.
 */
export default async function handler(_req, res) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return res.status(501).json({ error: 'GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID env vars not configured.' });
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=rating,userRatingCount,reviews`;
    const upstream = await fetch(endpoint, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
      },
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Upstream Places API error' });
    }

    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=3600');
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ error: 'Failed to fetch live Google reviews' });
  }
}
