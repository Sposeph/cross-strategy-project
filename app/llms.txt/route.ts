import { stegaClean } from 'next-sanity'
import { client } from '@/sanity/lib/client'
import { blogFeedQuery, homePageQuery, siteSettingsQuery } from '@/sanity/lib/queries'
import type { FaqData, HomePageData, SiteSettingsData } from '@/sanity/types'
import { FALLBACK_FAQS } from '@/lib/fallbacks'
import { SITE_URL } from '@/lib/site'

export const revalidate = 3600

interface FeedPost {
  title: string
  slug: string
  excerpt?: string
}

// Keeps each entry on one markdown line.
function flatten(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export async function GET() {
  const settings: SiteSettingsData = stegaClean((await client.fetch(siteSettingsQuery)) ?? {})
  const ownerName = settings.ownerName ?? '[Owner Name]'
  const tagline =
    settings.footerTagline ??
    'Retail placement consulting for Amazon and DTC brands seeking shelf space at major US retailers.'

  let posts: FeedPost[] = []
  try {
    posts = stegaClean((await client.fetch<FeedPost[]>(blogFeedQuery)) ?? [])
  } catch {
    posts = []
  }

  let faqs: FaqData[] = FALLBACK_FAQS
  try {
    const home = stegaClean(await client.fetch<HomePageData | null>(homePageQuery))
    if (home?.faqs?.length) faqs = home.faqs
  } catch {
    faqs = FALLBACK_FAQS
  }

  const lines = [
    `# ${ownerName}`,
    '',
    `> ${tagline}`,
    '',
    '## Key Facts',
    `- ${ownerName} is a retail placement consultant for Amazon and DTC brands.`,
    '- 240+ brands placed on retail shelves.',
    '- 1,200+ retail doors.',
    '- $180M+ in retail revenue generated for client brands.',
    '- Major US retailers served include Walmart, Target, Whole Foods, Costco, Kroger, CVS, Walgreens, and Sprouts.',
    '- Serves brands across the United States.',
    '',
    '## Services',
    '- Retail Buyer Introductions: Direct introductions to buyers at Walmart, Target, Whole Foods, Costco, and other major retailers.',
    '- Retail Pitch Deck Development: Category analysis, margin modeling, and buyer-ready pitch materials.',
    '- Purchase Order Management: End-to-end support from first buyer meeting through first re-order.',
    '',
    '## Pages',
    `- [Home](${SITE_URL}/): Retail placement consulting for Amazon and DTC brands seeking shelf space at major US retailers.`,
    `- [About](${SITE_URL}/about): About ${ownerName.replace(/\.$/, '')}.`,
    `- [Blog](${SITE_URL}/blog): Retail insights, tactics, and frameworks.`,
    '',
    '## FAQ',
    ...faqs.flatMap((f) => [`### ${flatten(f.question)}`, flatten(f.answer), '']),
    '## Contact',
    `- [Contact form](${SITE_URL}/#contact): Send a message about retail placement for your brand.`,
    ...(settings.calendarUrl ? [`- [Book a strategy call](${settings.calendarUrl})`] : []),
    '',
    '## Blog Posts',
    ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})${p.excerpt ? `: ${flatten(p.excerpt)}` : ''}`),
    '',
    '## Optional',
    `- [RSS feed](${SITE_URL}/blog/feed.xml): Latest blog posts.`,
  ]

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
