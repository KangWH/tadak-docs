import { empty, keyPicker, label, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: '₩'}], topLabels: [{label: '~'}]},
    {keyCode: '1', bottomLabels: [{label: 'ㅿ', labelType: 'trailing'}, {label: 'ᅟᅠퟗ', labelType: 'trailing', requiresOldHangulFont: true}], topLabels: [{label: '!'}]},
    {keyCode: '2', bottomLabels: [{label: 'ㆁ', labelType: 'trailing'}, {label: 'ㆆ', labelType: 'trailing'}], topLabels: [{label: '@'}]},
    {keyCode: '3', bottomLabels: [{label: 'ㅭ', labelType: 'trailing'}], topLabels: [{label: '#'}]},
    {keyCode: '4', bottomLabels: [{label: 'ㄽ', labelType: 'trailing'}, {label: 'ㅽ', labelType: 'trailing'}], topLabels: [{label: '$'}]},
    {keyCode: '5', bottomLabels: [{label: 'ㆉ', labelType: 'vowel'}], topLabels: [{label: '%'}]},
    {keyCode: '6', bottomLabels: [{label: 'ㆌ', labelType: 'vowel'}], topLabels: [{label: '^'}]},
    {keyCode: '7', bottomLabels: [{label: 'ㆎ', labelType: 'vowel'}], topLabels: [{label: '&'}]},
    {keyCode: '8', bottomLabels: [{label: 'ㅿ', labelType: 'leading'}, {label: 'ꥶᅠ', labelType: 'leading', requiresOldHangulFont: true}], topLabels: [{label: '*'}]},
    {keyCode: '9', bottomLabels: [{label: 'ㆀ', labelType: 'leading'}], topLabels: [{label: '('}]},
    {keyCode: '0', bottomLabels: [{label: 'ㅄ', labelType: 'leading'}, {label: 'ᅋᅠ', labelType: 'leading', requiresOldHangulFont: true}], topLabels: [{label: ')'}]},
    {keyCode: '-', bottomLabels: [{label: '-'}], topLabels: [{label: '_'}]},
    {keyCode: '=', bottomLabels: [{label: '='}], topLabels: [{label: '+'}]},
  ],
  [
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}, {label: 'ㅊ', labelType: 'trailing'}, {label: 'ㅼ', labelType: 'trailing'}], topLabels: [{label: '↔'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}, {label: 'ㅍ', labelType: 'trailing'}, {label: 'ㅸ', labelType: 'trailing'}], topLabels: [{label: '↑'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}, {label: 'ㅈ', labelType: 'trailing'}, {label: 'ㅪ', labelType: 'trailing'}], topLabels: [{label: '♡'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}, {label: 'ㅝ', labelType: 'vowel'}, {label: 'ᅟᅺ', labelType: 'vowel', requiresOldHangulFont: true}], topLabels: [{label: '☆'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}, {label: 'ㅒ', labelType: 'vowel'}, {label: 'ᅟᅽ', labelType: 'vowel', requiresOldHangulFont: true}], topLabels: [{label: '◎'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}, {label: 'ㅱ', labelType: 'leading'}], topLabels: [{label: ' 〯', requiresOldHangulFont: true}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: ' 〮', requiresOldHangulFont: true}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}, {label: 'ㅦ', labelType: 'leading'}], topLabels: [{label: '〈'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}, {label: 'ㅸ', labelType: 'leading'}], topLabels: [{label: '〉'}]},
    {keyCode: 'p', bottomLabels: [{label: '.'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}, {label: 'ㅀ', labelType: 'trailing'}, {label: 'ㆄ', labelType: 'trailing'}], topLabels: [{label: '←'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}, {label: 'ㅎ', labelType: 'trailing'}, {label: 'ㅦ', labelType: 'trailing'}], topLabels: [{label: '↓'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}, {label: 'ㅚ', labelType: 'vowel'}, {label: 'ᅟᆜ', labelType: 'vowel', requiresOldHangulFont: true}], topLabels: [{label: '→'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}, {label: 'ㅘ', labelType: 'vowel'}], topLabels: [{label: '△'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}, {label: 'ㅑ', labelType: 'vowel'}, {label: 'ᅟힺ', labelType: 'vowel', requiresOldHangulFont: true}], topLabels: [{label: '▽'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}, {label: 'ㆆ', labelType: 'leading'}], topLabels: [{label: '□'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}, {label: 'ㆁ', labelType: 'leading'}], topLabels: [{label: '기호'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}, {label: 'ㅷ', labelType: 'leading'}], topLabels: [{label: '※'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}, {label: 'ㆄ', labelType: 'leading'}], topLabels: [{label: '·'}]},
    {keyCode: ';', bottomLabels: [{label: '종⇧', labelType: 'trailing'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: '\''}], topLabels: [{label: '\"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}, {label: 'ㄷ', labelType: 'trailing'}, {label: 'ㅱ', labelType: 'trailing'}], topLabels: [{label: '『'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}, {label: 'ㅋ', labelType: 'trailing'}, {label: 'ㅺ', labelType: 'trailing'}], topLabels: [{label: '』'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}, {label: 'ㅖ', labelType: 'vowel'}], topLabels: [{label: '「'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}, {label: 'ㅛ', labelType: 'vowel'}, {label: 'ᅟᅸ', labelType: 'vowel', requiresOldHangulFont: true}], topLabels: [{label: '」'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}, {label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: '°'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '―'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}, {label: 'ᄛᅠ', labelType: 'leading', requiresOldHangulFont: true}], topLabels: [{label: '…'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '중⇧', labelType: 'vowel'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: '/'}], topLabels: [{label: '?'}]},
  ],
]

const { keys } = keyPicker(hardware)

export const threeSetSemoEOld: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware),
  pad11: {
    rows: [
      [empty(0.5), ...keys('1 2 3 4 5 6 7 8 9 0'), special('delete', 1.5)],
      [special('tab'), ...keys('q w e r t y u i o p'), special('return')],
      [special('caps', 1.25), ...keys('a s d f g h j k l ;'), empty(0.5)],
      [special('shift', 1.75), ...keys('z x c v b n m , . /'), empty(0.25)],
    ],
  },
  pad9: {
    rows: [
      [...keys('1 2 3 4 5 6 7 8 9 0'), special('delete', 1.25)],
      [empty(0.25), ...keys('q w e r t y u i o p'), special('return')],
      [empty(0.75), ...keys('a s d f g h j k l ;'), empty(0.5)],
      [special('shift', 1.25), ...keys('z x c v b n m , . /')],
    ],
  },
  phone: {
    rows: [
      [label([{label: 'ㅿ', labelType: 'trailing'}]), label([{label: 'ㆁ', labelType: 'trailing'}]), label([{label: 'ㅭ', labelType: 'trailing'}]), label([{label: 'ㄽ', labelType: 'trailing'}]), label([{label: 'ㆉ', labelType: 'vowel'}]), label([{label: 'ㆌ', labelType: 'vowel'}]), label([{label: 'ㆎ', labelType: 'vowel'}]), label([{label: 'ㅿ', labelType: 'leading'}]), label([{label: 'ㆀ', labelType: 'leading'}]), label([{label: 'ㅄ', labelType: 'leading'}])],
      [empty(0.5), label([{label: 'ㅅ', labelType: 'trailing'}], [{label: 'ㅊ', labelType: 'trailing'}]), label([{label: 'ㅂ', labelType: 'trailing'}], [{label: 'ㅍ', labelType: 'trailing'}]), label([{label: 'ㄹ', labelType: 'trailing'}], [{label: 'ㅈ', labelType: 'trailing'}]), label([{label: 'ㅓ', labelType: 'vowel'}], [{label: 'ㅝ', labelType: 'vowel'}]), label([{label: 'ㅕ', labelType: 'vowel'}], [{label: 'ㅒ', labelType: 'vowel'}]), label([{label: 'ㅁ', labelType: 'leading'}]), label([{label: 'ㄴ', labelType: 'leading'}]), label([{label: 'ㄷ', labelType: 'leading'}], [{label: 'ㅌ', labelType: 'leading'}]), label([{label: 'ㅂ', labelType: 'leading'}], [{label: 'ㅍ', labelType: 'leading'}]), empty(0.5)],
      [empty(0.5), label([{label: 'ㅇ', labelType: 'trailing'}], [{label: 'ㅌ', labelType: 'trailing'}]), label([{label: 'ㄴ', labelType: 'trailing'}], [{label: 'ㅎ', labelType: 'trailing'}]), label([{label: 'ㅣ', labelType: 'vowel'}]), label([{label: 'ㅏ', labelType: 'vowel'}], [{label: 'ㆍ', labelType: 'vowel'}]), label([{label: 'ㅡ', labelType: 'vowel'}], [{label: 'ㅑ', labelType: 'vowel'}]), label([{label: 'ㅎ', labelType: 'leading'}], [{label: 'ㆆ', labelType: 'leading'}]), label([{label: 'ㅇ', labelType: 'leading'}], [{label: 'ㆁ', labelType: 'leading'}]), label([{label: 'ㄱ', labelType: 'leading'}], [{label: 'ㅋ', labelType: 'leading'}]), label([{label: 'ㅈ', labelType: 'leading'}], [{label: 'ㅊ', labelType: 'leading'}]), empty(0.5)],
      [special('shift', 1.3), empty(0.2), label([{label: 'ㅁ', labelType: 'trailing'}], [{label: 'ㄷ', labelType: 'trailing'}]), label([{label: 'ㄱ', labelType: 'trailing'}], [{label: 'ㅋ', labelType: 'trailing'}]), label([{label: 'ㅔ', labelType: 'vowel'}], [{label: 'ㅖ', labelType: 'vowel'}]), label([{label: 'ㅗ', labelType: 'vowel'}], [{label: 'ㅛ', labelType: 'vowel'}]), label([{label: 'ㅜ', labelType: 'vowel'}], [{label: 'ㅠ', labelType: 'vowel'}]), label([{label: 'ㅅ', labelType: 'leading'}]), label([{label: 'ㄹ', labelType: 'leading'}]), empty(0.2), special('delete', 1.3)],
    ],
    spaceRowKey: label([{label: ' 〮', labelType: 'tone', requiresOldHangulFont: true}], [{label: ' 〯', labelType: 'tone', requiresOldHangulFont: true}]),
  },
}
