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
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}, {label: 'ㅊ', labelType: 'trailing'}], topLabels: [{label: '↔'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}, {label: 'ㅍ', labelType: 'trailing'}], topLabels: [{label: '↑'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}, {label: 'ㅈ', labelType: 'trailing'}], topLabels: [{label: '♡'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}, {label: 'ㅝ', labelType: 'vowel'}], topLabels: [{label: '☆'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}, {label: 'ㅒ', labelType: 'vowel'}], topLabels: [{label: '◎'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: '×'}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '○'}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: '〈'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: '〉'}]},
    {keyCode: 'p', bottomLabels: [{label: '.'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}, {label: 'ㅀ', labelType: 'trailing'}], topLabels: [{label: '←'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}, {label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: '↓'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}, {label: 'ㅚ', labelType: 'vowel'}], topLabels: [{label: '→'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}, {label: 'ㅘ', labelType: 'vowel'}], topLabels: [{label: '△'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}, {label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: '▽'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: '□'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: '기호'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: '※'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: '·'}]},
    {keyCode: ';', bottomLabels: [{label: '종⇧', labelType: 'trailing'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: '\''}], topLabels: [{label: '\"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}, {label: 'ㄷ', labelType: 'trailing'}], topLabels: [{label: '『'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}, {label: 'ㅋ', labelType: 'trailing'}], topLabels: [{label: '』'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}, {label: 'ㅖ', labelType: 'vowel'}], topLabels: [{label: '「'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}, {label: 'ㅛ', labelType: 'vowel'}], topLabels: [{label: '」'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}, {label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: '°'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '―'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: '…'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '중⇧', labelType: 'vowel'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: '/'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, shifted } = keyPicker(hardware)

export const threeSetSemoE: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [special('tab'), ...keys('q w e r t y u i o p'), special('delete', 1.25)],
      [special('caps', 1.25), ...keys('a s d f g h j k l ;'), special('return')],
      [special('shift', 1.75), ...keys('z x c v b n m'), shifted(',', [{label: '!'}]), shifted('.', [{label: '?'}]), special('shift', 1.5)],
    ],
  },
  pad9: {
    rows: [
      [...keys('q w e r t y u i o p'), special('delete', 1.5)],
      [empty(0.25), ...keys('a s d f g h j k l ;'), special('return', 1.25)],
      [special('shift'), ...keys('z x c v b n m'), shifted(',', [{label: '!'}]), shifted('.', [{label: '?'}]), special('shift', 1.5)],
    ],
  },
  phone: {
    rows: [
      [empty(0.5), label([{label: 'ㅅ', labelType: 'trailing'}], [{label: 'ㅊ', labelType: 'trailing'}]), label([{label: 'ㅂ', labelType: 'trailing'}], [{label: 'ㅍ', labelType: 'trailing'}]), label([{label: 'ㄹ', labelType: 'trailing'}], [{label: 'ㅈ', labelType: 'trailing'}]), label([{label: 'ㅓ', labelType: 'vowel'}], [{label: 'ㅝ', labelType: 'vowel'}]), label([{label: 'ㅕ', labelType: 'vowel'}], [{label: 'ㅒ', labelType: 'vowel'}]), label([{label: 'ㅁ', labelType: 'leading'}]), label([{label: 'ㄴ', labelType: 'leading'}]), label([{label: 'ㄷ', labelType: 'leading'}], [{label: 'ㅌ', labelType: 'leading'}]), label([{label: 'ㅂ', labelType: 'leading'}], [{label: 'ㅍ', labelType: 'leading'}]), empty(0.5)],
      [empty(0.5), label([{label: 'ㅇ', labelType: 'trailing'}], [{label: 'ㅌ', labelType: 'trailing'}]), label([{label: 'ㄴ', labelType: 'trailing'}], [{label: 'ㅎ', labelType: 'trailing'}]), label([{label: 'ㅣ', labelType: 'vowel'}]), label([{label: 'ㅏ', labelType: 'vowel'}]), label([{label: 'ㅡ', labelType: 'vowel'}], [{label: 'ㅑ', labelType: 'vowel'}]), label([{label: 'ㅎ', labelType: 'leading'}]), label([{label: 'ㅇ', labelType: 'leading'}]), label([{label: 'ㄱ', labelType: 'leading'}], [{label: 'ㅋ', labelType: 'leading'}]), label([{label: 'ㅈ', labelType: 'leading'}], [{label: 'ㅊ', labelType: 'leading'}]), empty(0.5)],
      [special('shift', 1.3), empty(0.2), label([{label: 'ㅁ', labelType: 'trailing'}], [{label: 'ㄷ', labelType: 'trailing'}]), label([{label: 'ㄱ', labelType: 'trailing'}], [{label: 'ㅋ', labelType: 'trailing'}]), label([{label: 'ㅔ', labelType: 'vowel'}], [{label: 'ㅖ', labelType: 'vowel'}]), label([{label: 'ㅗ', labelType: 'vowel'}], [{label: 'ㅛ', labelType: 'vowel'}]), label([{label: 'ㅜ', labelType: 'vowel'}], [{label: 'ㅠ', labelType: 'vowel'}]), label([{label: 'ㅅ', labelType: 'leading'}]), label([{label: 'ㄹ', labelType: 'leading'}]), empty(0.2), special('delete', 1.3)],
    ],
  },
}
