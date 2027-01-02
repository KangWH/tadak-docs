export type KeyboardImageTheme = 'light' | 'dark'

/** 저장되는 이미지의 긴 변 길이(px) */
const IMAGE_LONG_SIDE = 4096

interface TextLine {
  text: string;
  rect: DOMRect;
}

/** 텍스트 노드를 화면에 표시된 줄 단위로 나눕니다. */
function textLines(node: Text): TextLine[] {
  const range = document.createRange()
  range.selectNodeContents(node)
  if (range.getClientRects().length <= 1) {
    return [{ text: node.data, rect: range.getBoundingClientRect() }]
  }

  const ranges: { start: number; end: number; top: number }[] = []
  for (const { segment, index } of new Intl.Segmenter('ko').segment(node.data)) {
    range.setStart(node, index)
    range.setEnd(node, index + segment.length)
    const { top, width } = range.getBoundingClientRect()
    if (width === 0) continue
    const current = ranges.at(-1)
    if (current && Math.abs(current.top - top) < 1) {
      current.end = index + segment.length
    } else {
      ranges.push({ start: index, end: index + segment.length, top })
    }
  }
  return ranges.map(({ start, end }) => {
    range.setStart(node, start)
    range.setEnd(node, end)
    return { text: node.data.slice(start, end), rect: range.getBoundingClientRect() }
  })
}

function parseShadows(boxShadow: string) {
  // 색상 함수 안의 쉼표는 구분자로 취급하지 않습니다.
  return boxShadow.split(/,(?![^(]*\))/).flatMap(shadow => {
    const match = shadow.trim().match(/^(.+?) (-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px (-?[\d.]+)px$/)
    if (!match) return []
    const [x, y, blur, spread] = match.slice(2).map(Number)
    return [{ color: match[1], x, y, blur, spread }]
  })
}

function drawBox(ctx: CanvasRenderingContext2D, element: Element, origin: DOMRect, scale: number) {
  const style = getComputedStyle(element)
  const rect = element.getBoundingClientRect()
  const x = rect.left - origin.left
  const y = rect.top - origin.top
  const radius = parseFloat(style.borderTopLeftRadius) || 0

  const fill = (inset: number) => {
    ctx.beginPath()
    ctx.roundRect(x + inset, y + inset, rect.width - inset * 2, rect.height - inset * 2, Math.max(0, radius - inset))
    ctx.fill()
  }

  ctx.fillStyle = style.backgroundColor

  // 키보드 바깥쪽은 투명하게 남기기 위해, 키의 그림자만 그립니다.
  if (rect.width < origin.width) {
    for (const shadow of parseShadows(style.boxShadow)) {
      ctx.save()
      // 캔버스 그림자에는 scale()이 적용되지 않으므로 직접 곱합니다.
      ctx.shadowColor = shadow.color
      ctx.shadowOffsetX = shadow.x * scale
      ctx.shadowOffsetY = shadow.y * scale
      ctx.shadowBlur = shadow.blur * scale
      fill(-shadow.spread)
      ctx.restore()
    }
  }
  fill(0)
}

function drawText(ctx: CanvasRenderingContext2D, node: Text, origin: DOMRect) {
  const style = getComputedStyle(node.parentElement!)
  ctx.font = fontOf(style)
  ctx.fillStyle = style.color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  for (const { text, rect } of textLines(node)) {
    const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ctx.measureText(text)
    const x = rect.left - origin.left + rect.width / 2
    const y = rect.top - origin.top + (rect.height + ascent - descent) / 2
    ctx.fillText(text, x, y)
  }
}

function fontOf(style: CSSStyleDeclaration) {
  return `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
}

function visibleTextNodes(root: Element) {
  const nodes: Text[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (node.data.trim()) nodes.push(node)
  }
  return nodes
}

/**
 * 화면에 표시된 키보드를 PNG로 변환합니다.
 *
 * 키보드를 화면 밖에 복제하여 테마를 적용하고, 브라우저가 계산한 위치와 스타일을 캔버스에 옮겨 그립니다.
 */
export async function renderKeyboardImage(keyboard: HTMLElement, theme: KeyboardImageTheme): Promise<Blob> {
  // 일부 글꼴을 불러오지 못했더라도 화면과 같은 대체 글꼴로 그릴 수 있습니다.
  await Promise.allSettled(visibleTextNodes(keyboard).map(node =>
    document.fonts.load(fontOf(getComputedStyle(node.parentElement!)), node.data)
  ))

  const parent = keyboard.parentElement
  if (!parent) throw new Error('키보드가 화면에서 제거되었습니다.')

  const { width, height } = keyboard.getBoundingClientRect()
  const host = document.createElement('div')
  host.dataset.theme = theme
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText = 'position: fixed; top: 0; left: -10000px; pointer-events: none;'

  const clone = keyboard.cloneNode(true) as HTMLElement
  clone.style.width = `${width}px`
  clone.style.height = `${height}px`
  host.append(clone)

  const canvas = document.createElement('canvas')
  // 글꼴과 줄 간격을 그대로 상속하도록 원본과 같은 위치에 넣습니다.
  parent.append(host)
  try {
    const origin = clone.getBoundingClientRect()
    const scale = IMAGE_LONG_SIDE / Math.max(origin.width, origin.height)
    canvas.width = Math.round(origin.width * scale)
    canvas.height = Math.round(origin.height * scale)

    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('캔버스를 사용할 수 없습니다.')
    ctx.scale(scale, scale)

    for (const element of [clone, ...clone.querySelectorAll('*')]) {
      drawBox(ctx, element, origin, scale)
    }
    for (const node of visibleTextNodes(clone)) {
      drawText(ctx, node, origin)
    }
  } finally {
    host.remove()
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG를 만들지 못했습니다.')), 'image/png')
  })
}
