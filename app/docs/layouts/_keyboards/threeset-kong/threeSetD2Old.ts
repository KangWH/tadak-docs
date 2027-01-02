import { empty, keyPicker, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: '₩'}], topLabels: [{label: '~'}]},
    {keyCode: '1', bottomLabels: [{label: 'ㅋ', labelType: 'trailing'}], topLabels: [{label: '!'}]},
    {keyCode: '2', bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: '@'}]},
    {keyCode: '3', bottomLabels: [{label: 'ㅌ', labelType: 'trailing'}], topLabels: [{label: '#'}]},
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
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅿ', labelType: 'trailing'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㄺ', labelType: 'trailing'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: 'ㅂ', labelType: 'trailing'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}], topLabels: [{label: 'ㅊ', labelType: 'trailing'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: '\''}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: ' 〮', labelType: 'tone', requiresOldHangulFont: true}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: 'ᅔᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: 'ᅕᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㆁ', labelType: 'trailing'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㆆ', labelType: 'trailing'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}], topLabels: [{label: 'ㅎ', labelType: 'trailing'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}], topLabels: [{label: 'ㅈ', labelType: 'trailing'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '"'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: 'ㆁ', labelType: 'leading'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: 'ᅎᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: 'ᅐᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: '/'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㄻ', labelType: 'trailing'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㆍ', labelType: 'vowel'}], topLabels: [{label: 'ㄱ', labelType: 'trailing'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}], topLabels: [{label: 'ㄷ', labelType: 'trailing'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '<'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '>'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: 'ㅿ', labelType: 'leading'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: 'ㆆ', labelType: 'leading'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: 'ᄼᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: '.', bottomLabels: [{label: '.'}], topLabels: [{label: 'ᄾᅠ', labelType: 'leading', requiresOldHangulFont: true}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted, shifted } = keyPicker(hardware)

export const threeSetD2Old: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware),
  pad11: {
    rows: [
      [empty(0.5), ...keys('1 2 3 4 5 6 7 8 9 0 -'), special('delete', 1.25)],
      [special('tab'), ...keys('q w e r t y u i o p'), special('return', 1.75)],
      [special('caps', 1.25), ...keys("a s d f g h j k l ; '"), empty(0.5)],
      [special('shift', 1.75), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  pad9: {
    rows: [
      [...keys('1 2 3 4 5 6 7 8 9 0 -'), special('delete')],
      [empty(0.5), ...keys('q w e r t y u i o p'), special('return', 1.5)],
      [empty(0.75), ...keys("a s d f g h j k l ; '"), empty(0.25)],
      [special('shift'), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  phone: {
    rows: [
      [empty(0.5), ...unshifted('1 2 3 4 5 6 7 8 9 0'), empty(0.5)],
      [empty(0.5), ...keys('q w e r t'), ...unshifted('y'), ...keys('u i o'), ...unshifted('p'), empty(0.5)],
      [empty(0.5), ...keys('a s d f g'), ...unshifted('h'), ...keys('j k l'), ...unshifted(';'), empty(0.5)],
      [special('shift'), ...keys('z x c v'), ...unshifted('b'), ...keys('n m'), shifted("'", [{label: 'ᄼᅠ', labelType: 'leading', requiresOldHangulFont: true}]), shifted('/', [{label: 'ᄾᅠ', labelType: 'leading', requiresOldHangulFont: true}]), special('delete')],
    ],
  },
}
