const schema = {
  endpoint: {
    method: 'string',
    path: 'string',
    params: 'array',
    response: 'object',
    version: 'string',
  },
};
const safeHttps = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
};
export function validateEntries(posts) {
  const slugs = new Set(posts.map((p) => p.slug));
  if (slugs.size !== posts.length) throw new Error('Duplicate entry slug.');
  for (const post of posts) {
    const m = post.metadata,
      fields = schema[m.kind];
    if (!fields) throw new Error('Unknown content kind.');
    for (const [key, type] of Object.entries(fields)) {
      const value = m[key];
      const ok =
        type === 'number'
          ? Number.isFinite(value)
          : type === 'strings'
            ? Array.isArray(value) &&
              value.every((v) => typeof v === 'string' && v.trim())
            : type === 'array'
              ? Array.isArray(value)
              : type === 'object'
                ? value && typeof value === 'object' && !Array.isArray(value)
                : typeof value === 'string' && value.trim();
      if (!ok) throw new Error('Invalid ' + key + ' for ' + post.slug);
    }
    if (m.related?.some((s) => !slugs.has(s) || s === post.slug))
      throw new Error('Invalid related entry.');
    if (
      !['GET', 'POST'].includes(m.method) ||
      !/^\/[a-z0-9_/-]+$/.test(m.path) ||
      m.params.some(
        (p) =>
          typeof p.name !== 'string' ||
          typeof p.type !== 'string' ||
          typeof p.required !== 'boolean' ||
          typeof p.description !== 'string',
      )
    )
      throw new Error('Invalid endpoint contract.');
  }

  return posts;
}
