import { empty, keyPicker, label, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: '₩'}], topLabels: [{label: '~'}]},
    {keyCode: '1', bottomLabels: [{label: '1'}], topLabels: [{label: '!'}]},
    {keyCode: '2', bottomLabels: [{label: '2'}, {label: 'ㅈ', labelType: 'trailing'}], topLabels: [{label: '@'}]},
    {keyCode: '3', bottomLabels: [{label: '3'}, {label: 'ㄷ', labelType: 'trailing'}], topLabels: [{label: '#'}]},
    {keyCode: '4', bottomLabels: [{label: '4'}, {label: 'ㅍ', labelType: 'trailing'}], topLabels: [{label: '$'}]},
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
    {keyCode: 'q', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}, {label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: '「'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅢ', labelType: 'vowel'}, {label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: '」'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}, {label: 'ㄱ', labelType: 'trailing'}], topLabels: [{label: '『'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}, {label: 'ㅌ', labelType: 'trailing'}], topLabels: [{label: '』'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}, {label: 'ㅊ', labelType: 'trailing'}], topLabels: [{label: '□'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: '※'}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: '←'}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: '→'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}, {label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '―'}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}, {label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: '‘'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}, {label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: '’'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}, {label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: '“'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}, {label: 'ㅋ', labelType: 'trailing'}], topLabels: [{label: '”'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '○'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: '×'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: '·'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: '…'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '/'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: '\''}], topLabels: [{label: '\"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅖ', labelType: 'vowel'}, {label: 'ㅂ', labelType: 'trailing'}], topLabels: [{label: '〈'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㅒ', labelType: 'vowel'}, {label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: '〉'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}, {label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: '《'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}], topLabels: [{label: '》'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅋ', labelType: 'leading'}, {label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: '△'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: '❖'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: 'ㆍ', labelType: 'vowel'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '.'}, {label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted, shifted } = keyPicker(hardware)

export const chamShinThreeSetD: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [empty(1.25), ...unshifted('1 2 3 4 5 6 7 8 9 0'), empty(1.25)],
      [special('tab'), ...unshifted('q w e r t y u i o p'), special('delete', 1.5)],
      [special('caps', 1.25), ...unshifted('a s d f g h j k l ;'), special('return', 1.25)],
      [special('shift', 1.5), ...unshifted('z x c v b'), ...keys('n m'), shifted(',', [{label: '!'}]), shifted('.', [{label: '?'}]), ...unshifted('/'), special('shift')],
    ],
  },
  pad9: {
    rows: [
      [empty(0.75), ...unshifted('1 2 3 4 5 6 7 8 9 0'), empty(0.75)],
      [...unshifted('q w e r t y u i o p'), special('delete', 1.5)],
      [empty(0.25), ...unshifted('a s d f g h j k l ;'), special('return', 1.25)],
      [special('shift', 0.75), ...unshifted('z x c v b'), ...keys('n m'), shifted(',', [{label: '!'}]), shifted('.', [{label: '?'}]), ...unshifted('/'), special('shift', 0.75)],
    ],
  },
  phone: {
    narrowTopRow: true,
    rows: [
      [...unshifted('1 2 3 4 5 6 7 8 9 0')],
      [...unshifted('q w e r t y u i o p')],
      [...unshifted('a s d f g h j k l ;')],
      [special('shift'), ...unshifted('z x c v b'), ...keys('n m'), label([{label: 'ㅍ', labelType: 'leading'}, {label: 'ㅜ', labelType: 'vowel'}]), special('delete')],
    ],
  },
}
