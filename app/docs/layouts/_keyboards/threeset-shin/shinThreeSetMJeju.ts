import { empty, keyPicker, label, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: '₩'}], topLabels: [{label: '~'}]},
    {keyCode: '1', bottomLabels: [{label: '1'}], topLabels: [{label: '!'}]},
    {keyCode: '2', bottomLabels: [{label: '2'}], topLabels: [{label: '@'}]},
    {keyCode: '3', bottomLabels: [{label: '3'}], topLabels: [{label: '#'}]},
    {keyCode: '4', bottomLabels: [{label: '4'}], topLabels: [{label: '$'}]},
    {keyCode: '5', bottomLabels: [{label: '5'}], topLabels: [{label: '%'}]},
    {keyCode: '6', bottomLabels: [{label: '6'}], topLabels: [{label: '^'}]},
    {keyCode: '7', bottomLabels: [{label: '7'}], topLabels: [{label: '&'}]},
    {keyCode: '8', bottomLabels: [{label: '8'}], topLabels: [{label: '*'}]},
    {keyCode: '9', bottomLabels: [{label: '9'}], topLabels: [{label: '('}]},
    {keyCode: '0', bottomLabels: [{label: '0'}], topLabels: [{label: ')'}]},
    {keyCode: '-', bottomLabels: [{label: '-'}], topLabels: [{label: '_'}]},
    {keyCode: '=', bottomLabels: [{label: '='}], topLabels: [{label: '+'}]},
  ],
  [
    {keyCode: 'q', bottomLabels: [{label: 'ㅒ', labelType: 'vowel'}], topLabels: [{label: 'ㅅ', labelType: 'trailing'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: 'ㄹ', labelType: 'trailing'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: 'ㅂ', labelType: 'trailing'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅈ', labelType: 'trailing'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}], topLabels: [{label: 'ㅋ', labelType: 'trailing'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: 'ᆢ', labelType: 'vowel', requiresOldHangulFont: true}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: '※'}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: 'ㆍ', labelType: 'vowel'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: 'ㅜ', labelType: 'vowel'}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}], topLabels: [{label: 'ㅗ', labelType: 'vowel'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: 'ㅇ', labelType: 'trailing'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㅢ', labelType: 'vowel'}], topLabels: [{label: 'ㄴ', labelType: 'trailing'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}], topLabels: [{label: 'ㅆ', labelType: 'trailing'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}], topLabels: [{label: 'ㅌ', labelType: 'trailing'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}], topLabels: [{label: 'ㄷ', labelType: 'trailing'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '《'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: '》'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: '·'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: ';'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: '/'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅖ', labelType: 'vowel'}], topLabels: [{label: 'ㅁ', labelType: 'trailing'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}], topLabels: [{label: 'ㄱ', labelType: 'trailing'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}], topLabels: [{label: 'ㅎ', labelType: 'trailing'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: 'ㅊ', labelType: 'trailing'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '\''}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: '"'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '.'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅋ', labelType: 'leading'}, {label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted } = keyPicker(hardware)

export const shinThreeSetMJeju: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [special('tab'), ...keys('q w e r t y'), ...unshifted('u'), ...keys('i o p'), label([{label: '\''}], [{label: '"'}]), special('delete', 1.75)],
      [special('caps', 1.25), ...keys('a s d f g'), ...unshifted("h j k l ; '"), special('return', 1.5)],
      [special('shift', 1.75), ...keys('z x c v b'), ...unshifted('n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), ...unshifted('/'), special('shift', 2)],
    ],
  },
  pad9: {
    rows: [
      [...keys('q w e r t y'), ...unshifted('u'), ...keys('i o p'), label([{label: '\''}], [{label: '"'}]), special('delete', 1.5)],
      [empty(0.25), ...keys('a s d f g'), ...unshifted("h j k l ; '"), special('return', 1.25)],
      [special('shift'), ...keys('z x c v b'), ...unshifted('n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), ...unshifted('/'), special('shift', 1.5)],
    ],
  },
  phone: {
    rows: [
      [empty(0.5), ...keys('q w e r t y'), ...unshifted('u'), ...keys('i o p'), empty(0.5)],
      [empty(0.5), ...keys('a s d f g'), ...unshifted('h j k l ;'), empty(0.5)],
      [special('shift'), ...keys('z x c v b'), ...unshifted("n m ' /"), special('delete')],
    ],
  },
}
