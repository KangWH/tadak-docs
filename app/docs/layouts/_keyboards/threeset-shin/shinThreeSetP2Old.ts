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
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㅑ', labelType: 'vowel'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}], topLabels: [{label: 'ㅐ', labelType: 'vowel'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅌ', labelType: 'trailing'}], topLabels: [{label: 'ㅓ', labelType: 'vowel'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅋ', labelType: 'trailing'}], topLabels: [{label: 'ㅕ', labelType: 'vowel'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: ' 〯', labelType: 'tone', requiresOldHangulFont: true}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: ' 〮', labelType: 'tone', requiresOldHangulFont: true}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}, {label: 'ㅡ', labelType: 'vowel'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}, {label: 'ㅜ', labelType: 'vowel'}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}, {label: 'ㆍ', labelType: 'vowel'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㅠ', labelType: 'vowel'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㅖ', labelType: 'vowel'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㅣ', labelType: 'vowel'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅍ', labelType: 'trailing'}], topLabels: [{label: 'ㅏ', labelType: 'vowel'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㄷ', labelType: 'trailing'}], topLabels: [{label: 'ㅡ', labelType: 'vowel'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '□'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: '\''}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: '"'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: '·'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: '/'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㆍ', labelType: 'vowel'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: 'ㅛ', labelType: 'vowel'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}], topLabels: [{label: 'ㅔ', labelType: 'vowel'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅈ', labelType: 'trailing'}], topLabels: [{label: 'ㅗ', labelType: 'vowel'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅊ', labelType: 'trailing'}], topLabels: [{label: 'ㅜ', labelType: 'vowel'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '―'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: '…'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '.'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅋ', labelType: 'leading'}, {label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted } = keyPicker(hardware)

export const shinThreeSetP2Old: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [special('tab'), ...keys('q w e r t'), ...unshifted('y u i o p'), label([{label: '\''}], [{label: '"'}]), special('delete', 1.75)],
      [special('caps', 1.25), ...keys('a s d f g'), ...unshifted("h j k l ; '"), special('return', 1.5)],
      [special('shift', 1.75), ...keys('z x c v b'), ...unshifted('n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), ...unshifted('/'), special('shift', 2)],
    ],
  },
  pad9: {
    rows: [
      [...keys('q w e r t'), ...unshifted('y u i o p'), label([{label: '\''}], [{label: '"'}]), special('delete', 1.5)],
      [empty(0.25), ...keys('a s d f g'), ...unshifted("h j k l ; '"), special('return', 1.25)],
      [special('shift'), ...keys('z x c v b'), ...unshifted('n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), ...unshifted('/'), special('shift', 1.5)],
    ],
  },
  phone: {
    rows: [
      [empty(0.5), ...keys('q w e r t'), ...unshifted('y u i o p'), empty(0.5)],
      [empty(0.5), ...keys('a s d f g'), ...unshifted('h j k l ;'), empty(0.5)],
      [special('shift'), ...keys('z x c v b'), ...unshifted("n m ' /"), special('delete')],
    ],
    spaceRowKey: label([{label: ' 〮', labelType: 'tone', requiresOldHangulFont: true}], [{label: ' 〯', labelType: 'tone', requiresOldHangulFont: true}]),
  },
}
