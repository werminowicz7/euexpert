export default async function handler(req, res) {
  try {
    const feed = (req.query.feed || 'https://onipchenko.medium.com/feed').toString()
    const r = await fetch(feed, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!r.ok) {
      res.status(r.status).send(`Upstream error ${r.status}`)
      return
    }
    const xml = await r.text()
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300, stale-while-revalidate=60')
    res.status(200).send(xml)
  } catch (e) {
    res.status(500).send('Proxy error')
  }
}
