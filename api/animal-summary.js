export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { messages } = req.body || {};
    if (!messages) return res.status(200).json({ text: "" });

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.3
      })
    });

    if (!r.ok) {
      console.error(await r.text());
      return res.status(200).json({ text: "" });
    }

    const d = await r.json();
    const text = d?.choices?.[0]?.message?.content || "";

    return res.status(200).json({ text });
  } catch (e) {
    console.error(e);
    return res.status(200).json({ text: "" });
  }
}
