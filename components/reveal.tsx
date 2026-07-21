"use client"

import { motion, type Variants } from "framer-motion"
import type { ReactNode } from "react"

type Direction = "up" | "down" | "left" | "right" | "none"

const OFFSET = 40

function offsetFor(direction: Direction) {
  switch (direction) {
    case "up":
      return { x: 0, y: OFFSET }
    case "down":
      return { x: 0, y: -OFFSET }
    case "left":
      return { x: OFFSET, y: 0 }
    case "right":
      return { x: -OFFSET, y: 0 }
    default:
      return { x: 0, y: 0 }
  }
}

export interface RevealProps {
  children: ReactNode
  /** Direction the element travels in from */
  direction?: Direction
  /** Delay in seconds before the animation starts */
  delay?: number
  className?: string
}

/**
 * Scroll-reveal wrapper. Fades + slides its children in from the given
 * direction the first time they enter the viewport. Respects reduced motion.
 */
export function Reveal({ children, direction = "up", delay = 0, className }: RevealProps) {
  const { x, y } = offsetFor(direction)

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const childVariants: Record<Direction, Variants> = {
  up: { hidden: { opacity: 0, y: OFFSET }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -OFFSET }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: OFFSET }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -OFFSET }, show: { opacity: 1, x: 0 } },
  none: { hidden: { opacity: 0 }, show: { opacity: 1 } },
}

export interface RevealGroupProps {
  children: ReactNode
  direction?: Direction
  /** Seconds between each child animating in */
  stagger?: number
  delay?: number
  className?: string
}

/**
 * Staggered container — each direct <RevealItem> child animates in sequence
 * as the group scrolls into view.
 */
export function RevealGroup({ children, stagger = 0.12, delay = 0, className }: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {children}
    </motion.div>
  )
}

export interface RevealItemProps {
  children: ReactNode
  direction?: Direction
  className?: string
}

/** A single staggered child. Must be used inside <RevealGroup>. */
export function RevealItem({ children, direction = "up", className }: RevealItemProps) {
  return (
    <motion.div
      className={className}
      variants={childVariants[direction]}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
