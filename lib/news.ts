import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Story } from './types';
import { FALLBACK_STORIES, PALETTES, EMOJIS } from '../constants/fallback';

const CACHE_KEY = 'glancer_shorts_news_v1';
const CACHE_TTL = 12 * 60 * 60 * 1000;
const GLANCER_PROXY = 'https://glancerai.com/api/proxy?url=';

const FEEDS = [
  { url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', source: 'The Verge' },
  { url: 'https://venturebeat.com/category/ai/feed/', source: 'VentureBeat' },
  { url: 'https://www.wired.com/feed/tag/ai/latest/rss', source: 'Wired' },
  { url: 'https://arstechnica.com/ai/feed/', source: 'Ars Technica' },
  { url: 'https://www.artificialintelligence-news.com/feed/', source: 'AI News' },
  { url: 'https://techcrunch.com/category/artificial-intelligence/feed/', source: 'TechCrunch' },
];

function stripHtml(html = '') {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatDate(d: string) {
  const date = new Date(d);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function proxyImage(url?: string | null, width = 800) {
  if (!url) return null;
  let u = url.trim();
  if (u.startsWith('//')) u = 'https:' + u;
  if (!u.startsWith('http')) return null;
  return `https://wsrv.nl/?url=${encodeURIComponent(u)}&w=${width}&output=webp&q=80`;
}

function normalize(item: Record<string, unknown>, i: number, source: string): Story {
  const html = String(item.content || item.description || '');
  const text = stripHtml(html);
  const image = (item.image || item.thumbnail || null) as string | null;
  return {
    id: String(item.guid || item.link || `live-${i}-${source}`),
    title: stripHtml(String(item.title || 'Untitled')),
    excerpt: text.length > 200 ? text.slice(0, 197) + '…' : text || 'Tap to read the full story.',
    url: String(item.link || ''),
    source,
    category: source,
    date: formatDate(String(item.pubDate || '')),
    readMin: Math.max(2, Math.round((text.split(' ').length || 200) / 200)),
    emoji: EMOJIS[i % EMOJIS.length],
    colors: PALETTES[i % PALETTES.length],
    image: proxyImage(image),
    live: true,
  };
}

async function timedFetch(url: string, ms = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

async function fetchRss2Json(feed: { url: string; source: string }) {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
  const res = await timedFetch(endpoint, 8000);
  if (!res.ok) throw new Error(`rss2json ${res.status}`);
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('bad feed');
  return data.items.map((it: Record<string, unknown>, i: number) => normalize(it, i, feed.source));
}

async function fetchViaGlancerProxy(feed: { url: string; source: string }) {
  const res = await timedFetch(GLANCER_PROXY + encodeURIComponent(feed.url), 10000);
  if (!res.ok) throw new Error('proxy fail');
  const xml = await res.text();
  const items: Story[] = [];
  const blocks = xml.match(/<item[\s\S]*?<\/item>|<entry[\s\S]*?<\/entry>/gi) || [];
  blocks.slice(0, 8).forEach((block, i) => {
    const title = stripHtml((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = (block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1]?.trim()
      || (block.match(/<link[^>]+href="([^"]+)"/i) || [])[1] || '';
    const desc = (block.match(/<description[^>]*>([\s\S]*?)<\/description>/i) || [])[1]
      || (block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i) || [])[1] || '';
    const pub = (block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1]
      || (block.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i) || [])[1] || '';
    if (!title) return;
    const text = stripHtml(desc);
    items.push({
      id: link || `proxy-${feed.source}-${i}`,
      title,
      excerpt: text.length > 200 ? text.slice(0, 197) + '…' : text || 'Tap to read more.',
      url: link,
      source: feed.source,
      category: feed.source,
      date: formatDate(pub),
      readMin: Math.max(2, Math.round(text.split(' ').length / 200) || 3),
      emoji: EMOJIS[i % EMOJIS.length],
      colors: PALETTES[i % PALETTES.length],
      live: true,
    });
  });
  return items;
}

async function fetchFeed(feed: { url: string; source: string }) {
  try {
    return await fetchRss2Json(feed);
  } catch {
    return await fetchViaGlancerProxy(feed);
  }
}

export async function fetchStories(limit = 30): Promise<{ stories: Story[]; live: boolean }> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (raw) {
      const { ts, stories } = JSON.parse(raw);
      if (Date.now() - ts < CACHE_TTL && Array.isArray(stories) && stories.length) {
        return { stories, live: true };
      }
    }
  } catch { /* ignore */ }

  try {
    const settled = await Promise.allSettled(FEEDS.map(fetchFeed));
    const merged = settled
      .filter((r): r is PromiseFulfilledResult<Story[]> => r.status === 'fulfilled')
      .flatMap((r) => r.value)
      .filter((s) => s.title && s.url);

    if (!merged.length) throw new Error('no feeds');

    const seen = new Set<string>();
    const unique = merged.filter((s) => {
      const k = s.title.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    const stories = unique.slice(0, limit);
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), stories }));
    return { stories, live: true };
  } catch {
    return { stories: FALLBACK_STORIES, live: false };
  }
}