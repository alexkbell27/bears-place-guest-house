import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// AI model-training / dataset crawlers.
const AI_TRAINING_BOTS = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Claude-Web',
  'CCBot',
  'Google-Extended', // Gemini training opt-out; does NOT affect Google Search
  'Applebot-Extended', // Apple AI training opt-out; does NOT affect Applebot/Siri search
  'meta-externalagent',
  'FacebookBot',
  'Bytespider',
  'Amazonbot',
  'cohere-ai',
  'cohere-training-data-crawler',
  'Diffbot',
  'AI2Bot',
  'Ai2Bot-Dolma',
  'omgili',
  'omgilibot',
  'ImagesiftBot',
  'PanguBot',
  'Timpibot',
  'Webzio-Extended',
]

// AI search / assistant fetchers. Blocking these keeps the site out of answers in
// ChatGPT search, Perplexity, Claude, etc. Move entries out of this list if you'd
// rather be recommended there (e.g. "guest house in Kona").
const AI_ASSISTANT_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'meta-externalfetcher',
  'MistralAI-User',
  'YouBot',
  'DuckAssistBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: [...AI_TRAINING_BOTS, ...AI_ASSISTANT_BOTS], disallow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
