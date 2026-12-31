'use client'

import { useEffect, useId, useRef, useState } from "react"
import { renderKeyboardImage, type KeyboardImageTheme } from "./keyboardImage"

interface KeyboardFrameProps {
  /** 저장할 이미지의 이름. 생략하면 바로 앞에 있는 제목을 사용합니다. */
  name?: string;
  className: string;
  children: React.ReactNode;
}

const themes: { id: KeyboardImageTheme; label: string }[] = [
  { id: 'light', label: '라이트' },
  { id: 'dark', label: '다크' },
]

function precedingHeading(element: HTMLElement) {
  const headings = element.closest('article')?.querySelectorAll('h2, h3, h4') ?? []
  return Array.from(headings)
    .filter(heading => heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING)
    .at(-1)?.textContent
}

function canShareImage() {
  return window.matchMedia('(pointer: coarse)').matches
    && !!navigator.canShare?.({ files: [new File([], 'keyboard.png', { type: 'image/png' })] })
}

function canCopyImage() {
  return typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write
}

function download(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export default function KeyboardFrame({ name, className, children }: KeyboardFrameProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const keyboardRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const id = useId()

  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState<KeyboardImageTheme>('light')
  const [supports, setSupports] = useState({ copy: false, share: false })
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isOpen) return

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const toggle = () => {
    if (!isOpen) {
      setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      setSupports({ copy: canCopyImage(), share: canShareImage() })
      setMessage('')
    }
    setIsOpen(!isOpen)
  }

  const createFile = async () => {
    const keyboard = keyboardRef.current!
    const title = name ?? precedingHeading(keyboard) ?? '키보드'
    const themeLabel = themes.find(item => item.id === theme)!.label
    const fileName = `${title.trim().replace(/[\\/:*?"<>|]/g, '-')} (${themeLabel}).png`
    return new File([await renderKeyboardImage(keyboard, theme)], fileName, { type: 'image/png' })
  }

  const run = async (action: () => Promise<void>, doneMessage: string) => {
    setIsBusy(true)
    setMessage('')
    try {
      await action()
      setMessage(doneMessage)
    } catch (error) {
      // 사용자가 공유 창을 닫은 경우는 오류가 아닙니다.
      if (error instanceof DOMException && error.name === 'AbortError') return
      console.error(error)
      setMessage('이미지를 내보내지 못했습니다.')
    } finally {
      setIsBusy(false)
    }
  }

  const save = () => run(async () => download(await createFile()), '저장을 시작했습니다.')
  // Safari에서는 클릭 직후에 write()를 호출해야 하므로, 완성된 이미지 대신 Promise를 넘깁니다.
  const copy = () => run(() => navigator.clipboard.write([new ClipboardItem({ 'image/png': createFile() })]), '복사했습니다.')
  const share = () => run(async () => navigator.share({ files: [await createFile()] }), '')

  const actionClass = "w-full px-3 py-1.5 text-left rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 disabled:opacity-50"

  return (
    <div ref={rootRef} className="group relative w-fit max-w-full">
      <div className="-mx-4 -mt-4 p-4 flex flex-row overflow-x-auto">
        <div ref={keyboardRef} className={className}>{children}</div>
      </div>

      <button
        ref={buttonRef}
        type="button"
        aria-label="키보드 이미지 저장 메뉴"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={toggle}
        className={`absolute -top-1.5 -right-2 size-7 flex items-center justify-center bg-white dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded-full shadow-md ring-1 ring-black/10 dark:ring-white/15 transition-opacity ${isOpen ? '' : 'pointer-fine:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
          <circle cx="3" cy="8" r="1.4" />
          <circle cx="8" cy="8" r="1.4" />
          <circle cx="13" cy="8" r="1.4" />
        </svg>
      </button>

      {isOpen && (
        <div
          id={id}
          role="group"
          aria-label="키보드 이미지 저장"
          className="absolute top-7.5 -right-2 z-10 w-52 p-2 text-sm bg-white dark:bg-zinc-900 rounded-xl shadow-lg ring-1 ring-black/10 dark:ring-white/15"
        >
          <fieldset className="mb-1 p-1 flex flex-row bg-gray-100 dark:bg-zinc-800 rounded-lg">
            <legend className="sr-only">이미지 테마</legend>
            {themes.map(item => (
              <label key={item.id} className="flex-1 py-0.5 text-center rounded-md cursor-pointer has-checked:bg-white dark:has-checked:bg-zinc-600 has-checked:shadow-sm has-focus-visible:outline-2">
                <input
                  type="radio"
                  name={`${id}-theme`}
                  className="sr-only"
                  checked={theme === item.id}
                  onChange={() => setTheme(item.id)}
                />
                {item.label}
              </label>
            ))}
          </fieldset>
          <button type="button" disabled={isBusy} onClick={save} className={actionClass}>PNG로 저장</button>
          {supports.copy && <button type="button" disabled={isBusy} onClick={copy} className={actionClass}>이미지 복사</button>}
          {supports.share && <button type="button" disabled={isBusy} onClick={share} className={actionClass}>공유…</button>}
          <div role="status" className="px-3 text-xs text-gray-500 dark:text-zinc-400">{message}</div>
        </div>
      )}
    </div>
  )
}
