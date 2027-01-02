import { empty, keyPicker, label, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: 'ㆆ', labelType: 'trailing'}], topLabels: [{label: 'ㆁ', labelType: 'trailing'}]},
    {keyCode: '1', bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㅈ', labelType: 'trailing'}]},
    {keyCode: '2', bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: 'ㅿ', labelType: 'trailing'}]},
    {keyCode: '3', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}], topLabels: [{label: '#'}]},
    {keyCode: '4', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}], topLabels: [{label: '$'}]},
    {keyCode: '5', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: '%'}]},
    {keyCode: '6', bottomLabels: [{label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: '^'}]},
    {keyCode: '7', bottomLabels: [{label: 'ㅖ', labelType: 'vowel'}], topLabels: [{label: '&'}]},
    {keyCode: '8', bottomLabels: [{label: 'ㅢ', labelType: 'vowel'}], topLabels: [{label: '*'}]},
    {keyCode: '9', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '('}]},
    {keyCode: '0', bottomLabels: [{label: 'ㅋ', labelType: 'leading'}], topLabels: [{label: ')'}]},
    {keyCode: '-', bottomLabels: [{label: '-'}], topLabels: [{label: '_'}]},
    {keyCode: '=', bottomLabels: [{label: '='}], topLabels: [{label: '+'}]},
  ],
  [
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㅌ', labelType: 'trailing'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: 'ㅋ', labelType: 'trailing'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}], topLabels: [{label: ';'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: ' 〯', labelType: 'tone', requiresOldHangulFont: true}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: ' 〮', labelType: 'tone', requiresOldHangulFont: true}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: 'ᅔᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: 'ᅕᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㄷ', labelType: 'trailing'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㄶ', labelType: 'trailing'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}], topLabels: [{label: 'ㄺ', labelType: 'trailing'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}], topLabels: [{label: 'ㄲ', labelType: 'trailing'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}], topLabels: [{label: 'ㆍ', labelType: 'vowel'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '\''}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: 'ㆁ', labelType: 'leading'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: 'ᅎᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: 'ᅐᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: '"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㅊ', labelType: 'trailing'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}], topLabels: [{label: 'ㅄ', labelType: 'trailing'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}], topLabels: [{label: 'ㄻ', labelType: 'trailing'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: 'ㅀ', labelType: 'trailing'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '!'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: 'ㅿ', labelType: 'leading'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: 'ㆆ', labelType: 'leading'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: 'ᄼᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: '.', bottomLabels: [{label: '.'}], topLabels: [{label: 'ᄾᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted } = keyPicker(hardware)

export const threeSet393: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware),
  pad11: {
    rows: [
      [...keys('` 1 2 3 4 5 6 7 8 9 0 -'), special('delete')],
      [special('tab', 1.25), ...keys('q w e r t y u i o p'), special('return', 1.75)],
      [special('caps', 1.5), ...keys("a s d f g h j k l ; '"), empty(0.5)],
      [special('shift', 2), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  pad9: {
    rows: [
      [...keys('` 1 2 3 4 5 6 7 8 9 0'), special('delete')],
      [empty(0.5), ...keys('q w e r t y u i o p'), special('return', 1.5)],
      [empty(0.75), ...keys("a s d f g h j k l ; '"), empty(0.25)],
      [special('shift'), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  phone: {
    rows: [
      [...keys('` 1 2'), ...unshifted('3 4 5 6 7 8 9 0')],
      [empty(1 / 3), ...keys('q w e r'), ...unshifted('t'), ...keys('y u i o p'), empty(2 / 3)],
      [empty(2 / 3), ...keys('a s d f g'), ...unshifted('h'), ...keys('j k l'), ...unshifted(';'), empty(1 / 3)],
      [special('shift'), ...keys('z x c v'), ...unshifted('b'), ...keys('n m'), label([{label: 'ㅌ', labelType: 'leading'}], [{label: 'ᄼᅠ', labelType: 'leading', requiresOldHangulFont: true}]), label([{label: 'ㅗ', labelType: 'vowel'}], [{label: 'ᄾᅠ', labelType: 'leading', requiresOldHangulFont: true}]), special('delete')],
    ],
  },
}
