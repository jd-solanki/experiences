import { readFile } from 'node:fs/promises'

// Plain text for agents that read pages without a browser: PageCode's modal is not in the HTML.
// Runs only in dev and prerender, so the source files are always on disk.
export default defineEventHandler(async (event) => {
  const page = getRouterParam(event, 'page') ?? ''
  if (!/^[a-z-]+$/.test(page)) throw createError({ statusCode: 404 })

  const pagePath = `app/pages/index/${page}.vue`
  const source = await readFile(pagePath, 'utf8').catch(() => {
    throw createError({ statusCode: 404 })
  })

  // The page's own `?raw` imports are the file list its modal shows.
  const paths = [...source.matchAll(/from '~\/(.+)\?raw'/g)].map(([, path]) => `app/${path}`)
  const blocks = await Promise.all(
    [pagePath, ...paths].map(
      async (path) =>
        `## ${path}\n\n\`\`\`\`${path.split('.').pop()}\n${await readFile(path, 'utf8')}\`\`\`\``,
    ),
  )

  setHeader(event, 'content-type', 'text/markdown; charset=utf-8')
  return `${blocks.join('\n\n')}\n`
})
