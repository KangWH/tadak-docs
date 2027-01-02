import { empty, keyPicker, special, standardPad13, type KeyboardLayout, type KeyLabel } from "../keys";

const hardware: KeyLabel[][] = [
  [
    {keyCode: '`', bottomLabels: [{label: '*'}], topLabels: [{label: '※'}]},
    {keyCode: '1', bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㄲ', labelType: 'trailing'}]},
    {keyCode: '2', bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: 'ㄺ', labelType: 'trailing'}]},
    {keyCode: '3', bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}], topLabels: [{label: 'ㅈ', labelType: 'trailing'}]},
    {keyCode: '4', bottomLabels: [{label: 'ㅛ', labelType: 'vowel'}], topLabels: [{label: 'ㄿ', labelType: 'trailing'}]},
    {keyCode: '5', bottomLabels: [{label: 'ㅠ', labelType: 'vowel'}], topLabels: [{label: 'ㄾ', labelType: 'trailing'}]},
    {keyCode: '6', bottomLabels: [{label: 'ㅑ', labelType: 'vowel'}], topLabels: [{label: '='}]},
    {keyCode: '7', bottomLabels: [{label: 'ㅖ', labelType: 'vowel'}], topLabels: [{label: '“'}]},
    {keyCode: '8', bottomLabels: [{label: 'ㅢ', labelType: 'vowel'}], topLabels: [{label: '”'}]},
    {keyCode: '9', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '\''}]},
    {keyCode: '0', bottomLabels: [{label: 'ㅋ', labelType: 'leading'}], topLabels: [{label: '~'}]},
    {keyCode: '-', bottomLabels: [{label: ')'}], topLabels: [{label: ';'}]},
    {keyCode: '=', bottomLabels: [{label: '>'}], topLabels: [{label: '+'}]},
  ],
  [
    {keyCode: 'q', bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]},
    {keyCode: 'w', bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㅌ', labelType: 'trailing'}]},
    {keyCode: 'e', bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: 'ㄵ', labelType: 'trailing'}]},
    {keyCode: 'r', bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅀ', labelType: 'trailing'}]},
    {keyCode: 't', bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}], topLabels: [{label: 'ㄽ', labelType: 'trailing'}]},
    {keyCode: 'y', bottomLabels: [{label: 'ㄹ', labelType: 'leading'}], topLabels: [{label: '5'}]},
    {keyCode: 'u', bottomLabels: [{label: 'ㄷ', labelType: 'leading'}], topLabels: [{label: '6'}]},
    {keyCode: 'i', bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: '7'}]},
    {keyCode: 'o', bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: '8'}]},
    {keyCode: 'p', bottomLabels: [{label: 'ㅍ', labelType: 'leading'}], topLabels: [{label: '9'}]},
    {keyCode: '[', bottomLabels: [{label: '('}], topLabels: [{label: '%'}]},
    {keyCode: ']', bottomLabels: [{label: '<'}], topLabels: [{label: '/'}]},
    {keyCode: '\\', bottomLabels: [{label: ':'}], topLabels: [{label: '\\'}]},
  ],
  [
    {keyCode: 'a', bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㄷ', labelType: 'trailing'}]},
    {keyCode: 's', bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㄶ', labelType: 'trailing'}]},
    {keyCode: 'd', bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}], topLabels: [{label: 'ㄼ', labelType: 'trailing'}]},
    {keyCode: 'f', bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}], topLabels: [{label: 'ㄻ', labelType: 'trailing'}]},
    {keyCode: 'g', bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]},
    {keyCode: 'h', bottomLabels: [{label: 'ㄴ', labelType: 'leading'}], topLabels: [{label: '0'}]},
    {keyCode: 'j', bottomLabels: [{label: 'ㅇ', labelType: 'leading'}], topLabels: [{label: '1'}]},
    {keyCode: 'k', bottomLabels: [{label: 'ㄱ', labelType: 'leading'}], topLabels: [{label: '2'}]},
    {keyCode: 'l', bottomLabels: [{label: 'ㅈ', labelType: 'leading'}], topLabels: [{label: '3'}]},
    {keyCode: ';', bottomLabels: [{label: 'ㅂ', labelType: 'leading'}], topLabels: [{label: '4'}]},
    {keyCode: '\'', bottomLabels: [{label: 'ㅌ', labelType: 'leading'}], topLabels: [{label: '·'}]},
  ],
  [
    {keyCode: 'z', bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㅊ', labelType: 'trailing'}]},
    {keyCode: 'x', bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}], topLabels: [{label: 'ㅄ', labelType: 'trailing'}]},
    {keyCode: 'c', bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}], topLabels: [{label: 'ㅋ', labelType: 'trailing'}]},
    {keyCode: 'v', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: 'ㄳ', labelType: 'trailing'}]},
    {keyCode: 'b', bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}], topLabels: [{label: '?'}]},
    {keyCode: 'n', bottomLabels: [{label: 'ㅅ', labelType: 'leading'}], topLabels: [{label: '-'}]},
    {keyCode: 'm', bottomLabels: [{label: 'ㅎ', labelType: 'leading'}], topLabels: [{label: '\"'}]},
    {keyCode: ',', bottomLabels: [{label: ','}]},
    {keyCode: '.', bottomLabels: [{label: '.'}]},
    {keyCode: '/', bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}], topLabels: [{label: '!'}]},
  ],
]

const { keys, unshifted, shifted } = keyPicker(hardware)

export const threeSet391: KeyboardLayout = {
  hardware,
  pad13: standardPad13(hardware),
  pad11: {
    rows: [
      [empty(0.5), ...keys('1 2 3 4 5 6 7 8 9 0'), shifted('[', [{label: ')'}]), special('delete', 1.25)],
      [special('tab'), ...keys('q w e r t y u i o p'), special('return', 1.75)],
      [special('caps', 1.25), ...keys("a s d f g h j k l ; '"), empty(0.5)],
      [special('shift', 1.75), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  pad9: {
    rows: [
      [...keys('1 2 3 4 5 6 7 8 9 0'), shifted('[', [{label: ')'}]), special('delete')],
      [empty(0.5), ...keys('q w e r t y u i o p'), special('return', 1.5)],
      [empty(0.75), ...keys("a s d f g h j k l ; '"), empty(0.25)],
      [special('shift'), ...keys('z x c v b n m , . /'), special('shift')],
    ],
  },
  phone: {
    rows: [
      [empty(0.5), ...keys('1 2 3 4 5'), ...unshifted('6 7 8 9 0'), empty(0.5)],
      [empty(0.5), ...keys('q w e r t'), ...unshifted('y u i o p'), empty(0.5)],
      [empty(0.5), ...keys('a s d f g'), ...unshifted('h j k l ;'), empty(0.5)],
      [special('shift'), ...keys('z x c v'), ...unshifted("b n m ' /"), special('delete')],
    ],
  },
}
