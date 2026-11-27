import { Link } from 'react-router-dom'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

/** The outline of the button. All four are hand-drawn and irregular, and stretch to fit any button size. */
export type ButtonShape = 'wobbly' | 'egg' | 'torn' | 'crayon'
/** The colours: primary is the main yellow call to action, accent is cobalt, white is a quiet secondary, outline is for dark backgrounds. */
export type ButtonTone = 'primary' | 'accent' | 'white' | 'outline'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

// Shapes are drawn on a 100 x 40 canvas. The outline stays the same thickness however wide the button is.
function tornEdge(): string {
  let seed = 11
  const next = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const point = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`
  const top = Array.from({ length: 25 }, (_, i) => point(2 + (96 * i) / 24, 2 + next() * 3.5))
  const bottom = Array.from({ length: 25 }, (_, i) => point(2 + (96 * (24 - i)) / 24, 35 + next() * 3.5))
  return `M${[...top, '98.5,12', '97.5,26', ...bottom, '1.5,26', '2.5,12'].join('L')}Z`
}

const SHAPES: Record<ButtonShape, { outline: string; sketch?: string }> = {
  wobbly: {
    outline:
      'M3,6 C20,2 40,5 60,3 S92,2 97,7 C98.5,15 96,25 97.5,34 C80,38 60,36 40,38 S12,37 3,34 C1.5,24 4.5,14 3,6Z',
  },
  egg: {
    outline: 'M12,9 C26,1 56,2 82,4 C99,6 100,27 90,35 C70,41 35,38 15,36 C-1,33 -2,15 12,9Z',
  },
  torn: { outline: tornEdge() },
  crayon: {
    outline: 'M3,7 C22,3 45,6 70,3 S94,3 97,8 C99,16 95,26 97,34 C72,37 48,34 26,37 S6,36 3,33 C1,24 5,14 3,7Z',
    sketch: 'M5,5 C24,2 47,8 72,5 S95,5 98,10 C100,18 93,24 96,32 C70,40 46,33 24,38 S6,37 2,31 C0,22 7,12 5,5Z',
  },
}

interface ButtonOwnProps {
  shape?: ButtonShape
  tone?: ButtonTone
  size?: ButtonSize
  /** true fills the width. 'mobile' fills it on small screens only. */
  block?: boolean | 'mobile'
  className?: string
  children: ReactNode
}

type LinkProps = ButtonOwnProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'className' | 'children'
  >
type NativeProps = ButtonOwnProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children'
  >
export type ButtonProps = LinkProps | NativeProps

/**
 * The one button used across the site. Renders a link (internal paths use the router), or a real button when there is no href.
 * Shape defaults to wobbly.
 */
export default function Button(props: ButtonProps) {
  const { shape = 'wobbly', tone = 'primary', size = 'md', block, className, children, ...rest } = props
  const classes = [
    'btn font-sans font-extrabold',
    `btn--${shape}`,
    `btn--${tone}`,
    `btn--${size}`,
    block === true ? 'btn--block' : block === 'mobile' ? 'btn--block-mobile' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const { outline, sketch } = SHAPES[shape]
  const content = (
    <>
      <svg className="btn__shape" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={outline} />
        {sketch && <path className="btn__sketch" d={sketch} />}
      </svg>
      <span className="btn__label">{children}</span>
    </>
  )

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<LinkProps, keyof ButtonOwnProps>
    return href.startsWith('/') ? (
      <Link to={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    ) : (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } = rest as Omit<NativeProps, keyof ButtonOwnProps>
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
