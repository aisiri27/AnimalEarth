export default async function handler(req, res) {
  const { query } = req.query;

  if (!query) {
    return res.status(200).json({ photos: [] });
  }

  try {
    const r = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5`,
      {
        headers: {
          Authorization: process.env.PEXELS_API_KEY
        }
      }
    );

    if (!r.ok) {
      console.error("Pexels error:", await r.text());
      return res.status(200).json({ photos: [] });
    }

    const d = await r.json();
    return res.status(200).json(d);
  } catch (e) {
    console.error("Image API error:", e);
    return res.status(200).json({ photos: [] });
  }
}
