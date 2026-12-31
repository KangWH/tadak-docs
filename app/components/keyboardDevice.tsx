'use client'

import { createContext, useContext, useEffect, useState } from "react"

export const keyboardDevices = [
  { id: "hardware", label: "하드웨어 키보드" },
  { id: "pad13", label: "iPad 13인치" },
  { id: "pad11", label: "iPad 11인치" },
  { id: "pad9", label: "iPad 9인치" },
  { id: "phone", label: "iPhone" },
] as const

export type KeyboardDevice = (typeof keyboardDevices)[number]["id"]

const STORAGE_KEY = 'tadak-keyboard-device'

type KeyboardDeviceContextValue = {
  device: KeyboardDevice;
  setDevice: (device: KeyboardDevice) => void;
}

const KeyboardDeviceContext = createContext<KeyboardDeviceContextValue | null>(null)

function isKeyboardDevice(value: string | null): value is KeyboardDevice {
  return keyboardDevices.some((item) => item.id === value)
}

export function KeyboardDeviceProvider({ children }: { children: React.ReactNode }) {
  const [device, setDeviceState] = useState<KeyboardDevice>('hardware')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isKeyboardDevice(stored)) {
      setDeviceState(stored)
    }
  }, [])

  const setDevice = (next: KeyboardDevice) => {
    setDeviceState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <KeyboardDeviceContext.Provider value={{ device, setDevice }}>
      {children}
    </KeyboardDeviceContext.Provider>
  )
}

export function useKeyboardDevice() {
  const value = useContext(KeyboardDeviceContext);
  if (!value) {
    throw new Error('useKeyboardDevice는 KeyboardDeviceProvider 안에서만 사용할 수 있습니다.')
  }
  return value
}

export function KeyboardDevicePicker() {
  const { device, setDevice } = useKeyboardDevice()

  const [ isExpanded, setIsOpened ] = useState(false)

  return (
    <div className={`w-full mx-auto px-4 py-2 fixed bottom-0 ${isExpanded ? 'z-1' : ''} left-1/2 -translate-x-1/2 flex flex-col lg:flex-row items-center justify-center bg-gradient-to-b from-white/0 via-white dark:from-black/0 dark:via-black ${isExpanded ? 'via-10% lg:via-30%' : 'via-30%'} to-white dark:to-black`}>
      <div className="hidden lg:block">레이아웃 방식:</div>
      {keyboardDevices.map(item => {
        const selected = device === item.id
        const shown = isExpanded || selected
        return (
          <div
            key={item.id}
            className={`grid transition-[grid-template-rows,opacity] lg:transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none ${shown ? 'grid-rows-[1fr] lg:grid-cols-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] lg:grid-rows-[1fr] lg:grid-cols-[0fr] opacity-0'}`}
            aria-hidden={!shown}
          >
            <div className={`-my-6 p-8 lg:-mx-6 overflow-hidden`}>
              <div className="flex flex-row items-baseline gap-x-2">
                <span className={`whitespace-nowrap ${selected || 'text-transparent select-none'} transition-colors duration-500 lg:hidden`} aria-hidden={!selected}>레이아웃 방식:</span>
                <button
                  type="button"
                  tabIndex={shown ? 0 : -1}
                  onClick={() => {
                    if (isExpanded) setDevice(item.id)
                    setIsOpened(!isExpanded)
                  }}
                  className={`px-4 py-1 lg:py-2 flex flex-row gap-x-2 items-baseline whitespace-nowrap ${selected && isExpanded ? 'bg-zinc-900 dark:bg-white text-white dark:text-black' : 'bg-white dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800'} rounded-full shadow-lg transition-colors duration-500`}
                >
                  <span>{item.label}</span>
                  {selected && (
                    <div className={`${isExpanded ? 'rotate-180 lg:rotate-270' : 'lg:rotate-90'} transition-transform duration-500`}>⌃</div>
                  )}
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
