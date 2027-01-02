'use client'

import Keyboard, { type KeyLabel } from "./keyboard";
import { keyboardDevices, useKeyboardDevice, type KeyboardDevice } from "./keyboardDevice";
import VirtualKeyboard, { type VirtualKeyLabel } from "./virtualKeyboard";

export interface VirtualKeyboardLayout {
  rows: VirtualKeyLabel[][];
  /** 스페이스 바 오른쪽에 놓이는 키 */
  spaceRowKey?: VirtualKeyLabel;
  narrowTopRow?: boolean;
}

/** 한 배열의 기기별 키 배치. 지원하지 않는 기기는 생략합니다. */
export type KeyboardLayout = { hardware: KeyLabel[][] } & Partial<Record<Exclude<KeyboardDevice, 'hardware'>, VirtualKeyboardLayout>>

interface LayoutKeyboardProps {
  /** 저장할 이미지의 이름. 생략하면 바로 앞에 있는 제목을 사용합니다. */
  name?: string;
  layout: KeyboardLayout;
}

/** 선택한 기기에 맞는 배열을 표시합니다. */
export default function LayoutKeyboard({ name, layout }: LayoutKeyboardProps) {
  const { device } = useKeyboardDevice()

  const virtualLayout = device === 'hardware' ? undefined : layout[device]
  if (device !== 'hardware' && virtualLayout) {
    return (
      <VirtualKeyboard
        name={name}
        keyboardType={device}
        labelData={virtualLayout.rows}
        spaceRowKey={virtualLayout.spaceRowKey}
        narrowTopRow={virtualLayout.narrowTopRow}
      />
    )
  }

  return (
    <>
      <Keyboard name={name} labelData={layout.hardware} />
      {device !== 'hardware' && (
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          {keyboardDevices.find(item => item.id === device)!.label}에서는 지원하지 않는 배열이므로 하드웨어 키보드 배열을 표시합니다.
        </p>
      )}
    </>
  )
}
