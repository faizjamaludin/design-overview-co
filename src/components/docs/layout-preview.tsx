import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { LayoutSlug } from '@/preview/layouts'
import { CodeBlock } from './code-block'

const sources = import.meta.glob<string>('/src/examples/layout/*.tsx', { query: '?raw', import: 'default', eager: true })

const WIDTH = 1280
const HEIGHT = 800

/** A desktop-sized page scaled to fit the article, with its source and a full-page link. */
export function LayoutPreview({ slug, title }: { slug: LayoutSlug; title: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      // A hidden tab reports 0; keep the last real size
      if (entry.contentRect.width) setScale(entry.contentRect.width / WIDTH)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const href = `/preview/layout/${slug}`

  return (
    <div className="my-6 space-y-3">
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <div ref={frame} className="mt-3 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)]">
          <TabsContent value="preview">
            <div style={{ height: HEIGHT * scale }} className="overflow-hidden">
              <iframe
                src={href}
                title={`${title} preview`}
                loading="lazy"
                width={WIDTH}
                height={HEIGHT}
                style={{ transform: `scale(${scale})`, transformOrigin: 'top left', border: 0 }}
              />
            </div>
          </TabsContent>
          <TabsContent value="code">
            <CodeBlock code={sources[`/src/examples/layout/${slug}.tsx`]} bare className="[&_pre]:max-h-96" />
          </TabsContent>
        </div>
      </Tabs>
      <Button asChild variant="outline" size="sm">
        <a href={href} target="_blank" rel="noreferrer">
          View full page <ExternalLink size={14} />
        </a>
      </Button>
    </div>
  )
}
