import type { Story } from '../lib/types';

export const CATEGORIES = ['All', 'Research', 'Industry', 'Models', 'Policy', 'AIOps', 'Open Source'] as const;

const PALETTES: [string, string, string][] = [
  ['#1a0533', '#4c1d95', '#7c3aed'],
  ['#0a2240', '#0e4d8a', '#0284c7'],
  ['#2d0a2e', '#831843', '#ec4899'],
  ['#0d2400', '#166534', '#16a34a'],
  ['#1c1200', '#78350f', '#d97706'],
  ['#000f40', '#1e3a8a', '#3b82f6'],
];

const EMOJIS = ['🧠', '⚡', '🤖', '🚀', '💡', '🔬', '📡', '🌐'];

/** Curated fallback — mirrors glancer-ai/src/data/newsData.js */
export const FALLBACK_STORIES: Story[] = [
  { id: 'f1', title: 'Anthropic Publishes Latest Frontier Model Research & Safety Evaluations', excerpt: "Anthropic's newsroom covers the latest Claude model family releases, interpretability research, and safety evaluations across coding, reasoning, and alignment benchmarks.", url: 'https://www.anthropic.com/news', source: 'Anthropic', category: 'Research', date: 'Jun 24, 2026', readMin: 6, emoji: '🧠', colors: PALETTES[0] },
  { id: 'f2', title: 'The Latest AI Funding, Startups & Industry Moves', excerpt: 'TechCrunch tracks venture funding rounds, acquisitions, and the business of artificial intelligence as capital pours into infrastructure and foundation model labs.', url: 'https://techcrunch.com/category/artificial-intelligence/', source: 'TechCrunch', category: 'Industry', date: 'Jun 22, 2026', readMin: 4, emoji: '💰', colors: PALETTES[1] },
  { id: 'f3', title: 'Google DeepMind Research Blog: Advances in Reasoning & Multimodality', excerpt: 'DeepMind shares breakthroughs across Gemini, mathematical reasoning, scientific discovery, and the frontier of general-purpose AI systems.', url: 'https://deepmind.google/discover/blog/', source: 'Google DeepMind', category: 'Models', date: 'Jun 21, 2026', readMin: 5, emoji: '⚡', colors: PALETTES[2] },
  { id: 'f4', title: 'EU AI Act Implementation: What Enterprises Need to Know Now', excerpt: 'Regulators and industry groups publish guidance on high-risk AI systems, transparency obligations, and compliance timelines for global tech firms.', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai', source: 'EU Digital', category: 'Policy', date: 'Jun 20, 2026', readMin: 7, emoji: '⚖️', colors: PALETTES[3] },
  { id: 'f5', title: 'OpenAI DevDay: New APIs, Agents & Production AI Patterns', excerpt: 'OpenAI announces developer tooling for agents, realtime voice, and enterprise deployment patterns used by leading AI-native startups.', url: 'https://openai.com/news', source: 'OpenAI', category: 'Industry', date: 'Jun 19, 2026', readMin: 5, emoji: '🤖', colors: PALETTES[4] },
  { id: 'f6', title: 'AIOps in 2026: From Alert Storms to Autonomous Remediation', excerpt: 'How SRE teams use ML-driven correlation, LLM runbooks, and eBPF telemetry to cut MTTR and tame noisy monitoring stacks.', url: 'https://glancerai.com/blogs', source: 'Glancer AI', category: 'AIOps', date: 'Jun 18, 2026', readMin: 6, emoji: '📡', colors: PALETTES[5] },
  { id: 'f7', title: 'Meta Llama 4: Open Weights Push the Frontier Forward', excerpt: 'Meta AI releases updated open-weight models with stronger coding and multilingual performance, fueling the open-source LLM ecosystem.', url: 'https://ai.meta.com/blog/', source: 'Meta AI', category: 'Models', date: 'Jun 17, 2026', readMin: 5, emoji: '🦙', colors: PALETTES[0] },
  { id: 'f8', title: 'Kubernetes + eBPF: The New Default for Cloud Observability', excerpt: 'CNCF projects and vendors converge on eBPF-native metrics, traces, and security signals without sidecar sprawl.', url: 'https://www.cncf.io/blog/', source: 'CNCF', category: 'Open Source', date: 'Jun 16, 2026', readMin: 6, emoji: '☸️', colors: PALETTES[1] },
  { id: 'f9', title: 'NVIDIA GTC Highlights: Inference at Scale & Agentic AI Infra', excerpt: 'New GPU platforms, NIM microservices, and partner integrations aimed at production AI workloads and real-time inference.', url: 'https://nvidianews.nvidia.com/', source: 'NVIDIA', category: 'Industry', date: 'Jun 15, 2026', readMin: 4, emoji: '🚀', colors: PALETTES[2] },
  { id: 'f10', title: 'Microsoft Build: Copilot Everywhere & Azure AI Studio Updates', excerpt: 'Microsoft expands Copilot across Windows, GitHub, and Dynamics while shipping new eval and safety tools in Azure AI Studio.', url: 'https://blogs.microsoft.com/blog/tag/ai/', source: 'Microsoft', category: 'Industry', date: 'Jun 14, 2026', readMin: 5, emoji: '💼', colors: PALETTES[3] },
];

export { PALETTES, EMOJIS };