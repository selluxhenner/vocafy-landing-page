import type { Block } from "@/lib/blog"

/** Renders an array of content blocks (shared by blog articles and the SEO pages). */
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
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )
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
