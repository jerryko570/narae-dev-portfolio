export type Post = { title: string; url: string; date: string; category?: string; summary?: string }

const FEED = 'https://jerryko570.github.io/feed.xml'

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()

const pick = (block: string, re: RegExp) => {
  const m = block.match(re)
  return m ? decode(m[1]) : undefined
}

/** 블로그 Atom 피드에서 최신 글을 가져온다. 실패하면 빈 배열(페이지는 그대로 뜬다). */
export async function getLatestPosts(limit = 4): Promise<Post[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 60 * 60 * 6 } })
    if (!res.ok) return []
    const xml = await res.text()
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? []
    return entries.slice(0, limit).flatMap((e) => {
      const title = pick(e, /<title>([\s\S]*?)<\/title>/)
      const url = pick(e, /<link href="([^"]+)"/)
      const date = pick(e, /<published>([^<]+)<\/published>/)
      if (!title || !url || !date) return []
      return [{ title, url, date: date.slice(0, 10), category: pick(e, /<category term="([^"]+)"/), summary: pick(e, /<summary>([\s\S]*?)<\/summary>/) }]
    })
  } catch {
    return []
  }
}
