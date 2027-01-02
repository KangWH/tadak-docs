import type { KeyLabel, KeyLabelEntry } from "@/app/components/keyboard";
import type { KeyboardLayout, VirtualKeyboardLayout } from "@/app/components/layoutKeyboard";
import type { SpecialKeyType, VirtualKeyLabel } from "@/app/components/virtualKeyboard";

export type { KeyboardLayout, KeyLabel, VirtualKeyLabel };

/** 글자가 없는 특수 키 */
export function special(type: SpecialKeyType, width?: number): VirtualKeyLabel {
  return { content: { kind: 'special', labelData: type }, width }
}

/** 키가 없는 빈 공간 */
export function empty(width?: number): VirtualKeyLabel {
  return { content: { kind: 'empty' }, width }
}

/** 하드웨어 배열에 없는 키 */
export function label(bottomLabels: KeyLabelEntry[], topLabels?: KeyLabelEntry[]): VirtualKeyLabel {
  return { content: { kind: 'label', labelData: { bottomLabels, topLabels } } }
}

/**
 * 하드웨어 배열의 키를 가상 키보드에서 다시 쓰기 위한 함수를 만듭니다.
 *
 * `codes`에는 하드웨어 배열의 `keyCode`를 공백으로 구분하여 적습니다.
 */
export function keyPicker(hardware: KeyLabel[][]) {
  const byCode = new Map(hardware.flat().map(key => [key.keyCode, key]))

  const pick = (code: string) => {
    const key = byCode.get(code)
    if (!key) throw new Error(`하드웨어 배열에 '${code}' 키가 없습니다.`)
    return key
  }
  const toVirtualKey = (labelData: KeyLabel): VirtualKeyLabel => ({
    keyCode: labelData.keyCode,
    content: { kind: 'label', labelData },
  })

  return {
    /** 하드웨어 배열과 같은 키 */
    keys: (codes: string) => codes.split(' ').map(code => toVirtualKey(pick(code))),
    /** 윗글쇠 글자가 없는 키 */
    unshifted: (codes: string) => codes.split(' ').map(code => toVirtualKey({ ...pick(code), topLabels: undefined })),
    /** 윗글쇠 글자만 하드웨어 배열과 다른 키 */
    shifted: (code: string, topLabels: KeyLabelEntry[]) => toVirtualKey({ ...pick(code), topLabels }),
  }
}

/** 13인치 iPad의 기본 배열. 키 구성이 하드웨어 키보드와 같습니다. */
export function standardPad13(hardware: KeyLabel[][], options?: { narrowTopRow?: boolean }): VirtualKeyboardLayout {
  const { keys } = keyPicker(hardware)
  return {
    narrowTopRow: options?.narrowTopRow,
    rows: [
      [...keys("` 1 2 3 4 5 6 7 8 9 0 - ="), special('delete', 1.5)],
      [special('tab', 1.5), ...keys("q w e r t y u i o p [ ] \\")],
      [special('caps', 1.75), ...keys("a s d f g h j k l ; '"), special('return', 1.75)],
      [special('shift', 2.25), ...keys("z x c v b n m , . /"), special('shift', 2.25)],
    ],
  }
}
