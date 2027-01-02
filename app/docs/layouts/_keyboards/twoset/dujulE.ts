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
    {keyCode: 'q', bottomLabels: [{label: 'ㅂ', labelType: 'consonant'}], topLabels: [{label: 'ㅃ', labelType: 'consonant'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅈ', labelType: 'consonant'}], topLabels: [{label: 'ㅉ', labelType: 'consonant'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㄷ', labelType: 'consonant'}], topLabels: [{label: 'ㄸ', labelType: 'consonant'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅎ', labelType: 'consonant'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅅ', labelType: 'consonant'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅑ', labelType: 'vowel'}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: ';'}]},
    {keyCode: '[', bottomLabels: [{label: '['}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: ']'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅁ', labelType: 'consonant'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'consonant'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅇ', labelType: 'consonant'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㄱ', labelType: 'consonant'}], topLabels: [{label: 'ㄲ', labelType: 'consonant'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㄹ', labelType: 'consonant'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: '\''}], topLabels: [{label: '"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅋ', labelType: 'consonant'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㅌ', labelType: 'consonant'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅊ', labelType: 'consonant'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅆ', labelType: 'consonant'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅍ', labelType: 'consonant'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}], topLabels: [{label: 'ㅖ', labelType: 'vowel'}]},
    {keyCode: ',', bottomLabels: [{label: ','}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: '.'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: '/'}], topLabels: [{label: '?'}]},
  ],
]

const { keys, unshifted } = keyPicker(hardware)

export const dujulE: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [special('tab'), ...keys('q w e r t y u i o'), ...unshifted('p'), special('delete', 1.25)],
      [special('caps', 1.25), ...keys('a s d f g h j k l'), ...unshifted(';'), special('return')],
      [special('shift', 1.75), ...keys('z x c v b n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), special('shift', 1.5)],
    ],
  },
  pad9: {
    rows: [
      [...keys('q w e r t y u i o'), ...unshifted('p'), special('delete', 1.5)],
      [empty(0.25), ...keys('a s d f g h j k l'), ...unshifted(';'), special('return', 1.25)],
      [special('shift'), ...keys('z x c v b n m'), label([{label: ','}], [{label: '!'}]), label([{label: '.'}], [{label: '?'}]), special('shift', 1.5)],
    ],
  },
  phone: {
    rows: [
      [...keys('q w e r t y u i o'), ...unshifted('p')],
      [...keys('a s d f g h j k l'), ...unshifted(';')],
      [special('shift', 1.3), empty(0.2), ...keys('z x c v b n m'), empty(0.2), special('delete', 1.3)],
    ],
  },
}
