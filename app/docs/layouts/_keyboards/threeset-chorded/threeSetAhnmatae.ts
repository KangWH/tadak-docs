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
    {keyCode: 'q', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: 'ㅿ', labelType: 'leading'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: 'ㆆ', labelType: 'leading'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: ';'}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: '\''}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}], topLabels: [{label: '/'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}], topLabels: [{label: '['}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: ']'}]},
    {keyCode: '[', bottomLabels: [{label: ','}], topLabels: [{label: '{'}]},
    {keyCode: ']', bottomLabels: [{label: '?'}], topLabels: [{label: '}'}]},
    {keyCode: '\\', bottomLabels: [{label: '\\'}], topLabels: [{label: '|'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: 'ㆁ', labelType: 'leading'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}], topLabels: [{label: 'ㆍ', labelType: 'vowel'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: ':'}]},
    {keyCode: '\'', bottomLabels: [{label: '.'}], topLabels: [{label: '\"'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅈ', labelType: 'trailing'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㄷ', labelType: 'trailing'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㆁ', labelType: 'trailing'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅿ', labelType: 'trailing'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}]},
    {keyCode: ',', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: '<'}]},
    {keyCode: '.', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: '>'}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㆆ', labelType: 'trailing'}]},
  ],
]

const { keys, unshifted } = keyPicker(hardware)

export const threeSetAhnmatae: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware, { narrowTopRow: true }),
  pad11: {
    rows: [
      [special('tab'), ...keys('q w e r t'), ...unshifted('y u i o p'), label([{label: ','}], [{label: '!'}]), special('delete', 1.75)],
      [special('caps', 1.25), ...keys('a s d f g h j k l'), ...unshifted(';'), label([{label: '.'}], [{label: '?'}]), special('return', 1.5)],
      [special('shift', 1.75), ...keys('z x c v b n m'), ...unshifted(', .'), ...keys('/'), special('shift', 2)],
    ],
  },
  pad9: {
    rows: [
      [...keys('q w e r t'), ...unshifted('y u i o p'), label([{label: ','}], [{label: '!'}]), special('delete', 1.5)],
      [empty(0.25), ...keys('a s d f g h j k l'), ...unshifted(';'), label([{label: '.'}], [{label: '?'}]), special('return', 1.25)],
      [special('shift'), ...keys('z x c v b n m'), ...unshifted(', .'), ...keys('/'), special('shift', 1.5)],
    ],
  },
  phone: {
    rows: [
      [...keys('q w e r t'), ...unshifted('y u i o p'), special('delete')],
      [empty(0.5), ...keys('a s d f g h j k l'), ...unshifted(';'), empty(0.5)],
      [special('shift'), ...keys('z x c v b n m'), ...unshifted(', .'), ...keys('/')],
    ],
  },
}
