import { domains } from './domains'
import { z } from 'zod'
const string = z.string().trim().min(1, 'Required').max(2000)
const url = z.url({ protocol: /^https?$/ })
const file = z.union([
  url,
  z.string().regex(/^(?:\.?\/?assets\/(?:images|resume|projects)\/[^/\\]+|\/api\/media\/[\w-]+)$/),
])
const list = z.array(string)
const link = z.object({ label: string, url, icon: z.string().optional() })
const role = z.object({ title: string, org: string, url: z.union([url, z.literal('')]).optional() })
const post = z.object({
  title: string,
  slug: z.string().regex(/^[A-Za-z0-9][\w-]{0,150}$/, 'Use letters, numbers and hyphens'),
  author: string,
  date: z.iso.date(),
  excerpt: string,
  readTime: string,
  tags: list,
  body: z
    .string()
    .max(500000)
    .refine((s) => s.trim().length > 0, 'Add Markdown text'),
  published: z.boolean(),
})
export const schema = z.object({
  hero: z.object({ eyebrow: string, words: list.min(1), line: string, photo: file, resume: file }),
  about: z.object({
    eyebrow: string,
    title: string,
    line: string,
    milestone: z.object({ mark: string, title: string, org: string, link: url }),
    info: z.array(z.object({ icon: string, text: string })).length(3),
  }),
  stats: z.array(z.object({ value: z.coerce.number().finite(), label: string })),
  skills: z.array(z.object({ id: string, label: string, items: list.min(1) })),
  projects: z.array(
    z.object({
      title: string,
      description: string,
      tags: list,
      category: z.enum(Object.keys(domains)),
      badge: z.enum(['', 'Core Project', 'Latest']).default(''),
      image: z.union([file, z.literal('')]).default(''),
      links: z.array(link),
    }),
  ),
  publications: z.array(z.object({ title: string, label: string, url })),
  externalArticles: z.array(z.object({ title: string, url })),
  gallery: z.array(z.object({ title: string, alt: string, image: file })),
  certs: z.array(z.object({ title: string, url, highlight: z.boolean().optional() })),
  education: role,
  experience: z.array(role),
  socials: z.array(link),
  profiles: z.array(z.object({ label: string, handle: string, url })),
  draftr: z.object({
    eyebrow: string,
    title: string,
    line: string,
    heading: string,
    body: string,
    url,
    cta: string,
    updates: list,
  }),
  contact: z.object({ email: z.email(), note: string }),
  posts: z
    .array(post)
    .refine(
      (a) => new Set(a.map((p) => p.slug.toLowerCase())).size === a.length,
      'Each article needs a unique slug',
    ),
})
export const asset = (s) => s.replace(/^(?:\.\/)?assets\//, '/assets/')
export function dateLabel(d) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(d))
}
