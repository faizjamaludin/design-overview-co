import { CodeBlock } from './code-block'

const sources = import.meta.glob<string>(['/src/components/{ui,shared,access-levels}/*.{ts,tsx}', '/src/examples/layout/parts.tsx'], { query: '?raw', import: 'default', eager: true })

/** The component's source file, copied from constructos-fe. `path` is relative to `src/components`. */
export function SourceCode({ path }: { path: string }) {
  const source = sources[path.startsWith('../') ? `/src/${path.slice(3)}` : `/src/components/${path}`]
  if (!source) throw new Error(`Source "${path}" not found in src/components`)
  return <CodeBlock code={source} className="my-6 [&_pre]:max-h-96" />
}
