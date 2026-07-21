import type { Block } from "@/lib/blog"
import { ProseList } from "@/components/prose"

/** Renders an array of content Blocks (shared by blog articles and landing pages). */
export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return <p key={i}>{block.text}</p>
          case "h3":
            return <h3 key={i}>{block.text}</h3>
          case "ul":
            return <ProseList key={i} items={block.items} />
          case "ol":
            return (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            )
          default:
            return null
        }
      })}
    </>
  )
}
