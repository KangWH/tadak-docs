'use client'

import Keyboard from "@/app/components/keyboard";
import { twoSetLayout, twoSetOldLayout, twoSetNorthLayout, dujulELayout, dugyeobEExtendedLayout, dugyeobELayout, dujulEExtendedLayout, twoSetPhone, twoSetPad9, twoSetPad11, twoSetPad13 } from "./twoSetLayouts";
import TableOfContents, { type TocConfig } from "@/app/components/table-of-contents";
import VirtualKeyboard, { VirtualKeyLabel } from "@/app/components/virtualKeyboard";
import Link from "next/link";
import { useKeyboardDevice } from "@/app/components/keyboardDevice";

let shinThreeSetPhone: VirtualKeyLabel[][] = [
  [
    {width: 0.5, content: {kind: 'empty'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㅌ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅕ', labelType: 'vowel'}], topLabels: [{label: 'ㅋ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄹ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄷ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅁ', labelType: 'leading'}], topLabels: [{label: 'ㅜ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅊ', labelType: 'leading'}], topLabels: [{label: 'ㅜ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅍ', labelType: 'leading'}], topLabels: [{label: 'ㅗ', labelType: 'vowel'}]}}},
    {width: 0.5, content: {kind: 'empty'}},
  ],
  [
    {width: 0.5, content: {kind: 'empty'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㅒ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㅖ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㅣ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅈ', labelType: 'trailing'}], topLabels: [{label: 'ㅏ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅍ', labelType: 'trailing'}], topLabels: [{label: 'ㅡ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄴ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅇ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄱ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅈ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅂ', labelType: 'leading'}]}}},
    {width: 0.5, content: {kind: 'empty'}},
  ],
  [
    {content: {kind: 'special', labelData: 'shift'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㅠ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}], topLabels: [{label: 'ㅛ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅊ', labelType: 'trailing'}], topLabels: [{label: 'ㅔ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅋ', labelType: 'trailing'}], topLabels: [{label: 'ㅗ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}], topLabels: [{label: 'ㅜ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅅ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅎ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅌ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅋ', labelType: 'leading'}], topLabels: [{label: 'ㅗ', labelType: 'vowel'}]}}},
    {content: {kind: 'special', labelData: 'delete'}},
  ],
]

let threeSetSimplePhone: VirtualKeyLabel[][] = [
  [
    {width: 0.5, content: {kind: 'empty'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅎ', labelType: 'trailing'}], topLabels: [{label: 'ㅈ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅆ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {content: {kind: 'label', labelData: {bottomLabels: []}}},
    {width: 0.5, content: {kind: 'empty'}},
  ],
  [
    {width: 0.5, content: {kind: 'empty'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅅ', labelType: 'trailing'}], topLabels: [{label: 'ㅍ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄹ', labelType: 'trailing'}], topLabels: [{label: 'ㅌ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅂ', labelType: 'trailing'}], topLabels: [{label: 'ㅋ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅐ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅓ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄹ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄷ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅁ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅊ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅍ', labelType: 'leading'}]}}},
    {width: 0.5, content: {kind: 'empty'}},
  ],
  [
    {width: 0.5, content: {kind: 'empty'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅇ', labelType: 'trailing'}], topLabels: [{label: 'ㄷ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄴ', labelType: 'trailing'}], topLabels: [{label: 'ㄶ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅣ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅏ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅡ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄴ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅇ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄱ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅈ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅂ', labelType: 'leading'}]}}},
    {width: 0.5, content: {kind: 'empty'}},
  ],
  [
    {content: {kind: 'special', labelData: 'shift'}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅁ', labelType: 'trailing'}], topLabels: [{label: 'ㅊ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㄱ', labelType: 'trailing'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅔ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅗ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅜ', labelType: 'vowel'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅅ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅎ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅌ', labelType: 'leading'}]}}},
    {content: {kind: 'label', labelData: {bottomLabels: [{label: 'ㅋ', labelType: 'leading'}]}}},
    {content: {kind: 'special', labelData: 'delete'}},
  ],
]

export default function Layouts() {
  const { device, setDevice: _ } = useKeyboardDevice()

  const toc: TocConfig = {
    title: "목차",
    items: [
      { title: "공통적인 특징", href: "#common-features" },
      { title: "두벌식 표준", href: "#two-set" },
      { title: "두벌식 표준 옛한글", href: "#two-set-old" },
      { title: "두벌식 북한 표준", href: "#two-set-north" },
      {
        title: "두겹이 (두벌식 겹받침 e)", href: "#dugyeob-e",
        children: [
          { title: "두겹이 (부가기능 포함)", href: "#dugyeob-e-extended" }
        ]
      },
      {
        title: "두줄이 (두벌식 줄맞춤 e)", href: "#dujul-e",
        children: [
          { title: "두줄이 (부가기능 포함)", href: "#dujul-e-extended" },
        ]
      },
    ],
  }

  return (
    <article>
      <h2>두벌식</h2>
      <p><strong>두벌식</strong> 배열은 낱자 키가 자음 한 벌과 모음 한 벌, 이렇게 두 벌로 구성되어 있는 배열을 뜻합니다. 자음 키 한 벌이 초성과 종성을 입력하는 데 모두 사용되기 때문에, 배열을 익히기 쉽고 적은 수의 키로도 한국어를 입력할 수 있습니다.</p>
      <p>모바일 기기에서는 물리적인 한계나 화면의 크기 때문에 다양한 형태의 두벌식 배열이 만들어졌습니다. 이에 대한 자세한 내용은 <Link href="./twoset/mobile">모바일용 두벌식</Link> 문서를 참조하십시오.</p>
      <p>아래 배열 그림에서, 파란색 낱자는 자음(초성·종성 겸용)을, 녹색 낱자는 초성을, 갈색 낱자는 중성을, 빨간색 낱자는 종성을 가리킵니다. 회색 기호는 방점을 나타냅니다. ‘❖’는 음절 조합을 종료하는 동작을 나타냅니다.</p>
      <TableOfContents toc={toc} />

      <h3 id="common-features">공통적인 특징</h3>
      <p>초성과 중성을 입력한 상태에서 자음 키를 누르면 우선 종성으로 입력되고, 이후에 모음 키가 눌리면 그 종성이 다음 글자의 초성으로 변하는(예: ‘한’ → ‘하나’) ‘도깨비불 현상’이 나타납니다.</p>
      <p>대부분의 배열에서 자음 기본자 14자와 모음 기본자 10자, 그리고 ㅐ와 ㅔ를 바로 입력할 수 있습니다. 쌍자음은 <code>shift</code>&nbsp;키를 누른 채로 대응하는 홑자음 키를 눌러 입력하고, ㅒ와 ㅖ는 <code>shift</code>&nbsp;키를 누른 채로 각각 ㅐ와 ㅔ를 눌러 입력하며, 나머지 모음과 겹받침은 낱자를 구성하는 키를 순서대로 눌러 입력합니다.</p>

      <h3 id="two-set">두벌식 표준</h3>
      {(() => {
        switch (device) {
        case 'phone':
          return <VirtualKeyboard labelData={twoSetPhone} />
        case 'pad9':
          return <VirtualKeyboard labelData={twoSetPad9} keyboardType="pad9" />
        case 'pad11':
          return <VirtualKeyboard labelData={twoSetPad11} keyboardType="pad11" />
        case 'pad13':
          return <VirtualKeyboard labelData={twoSetPad13} keyboardType="pad13" narrowTopRow />
        default:
          return <Keyboard labelData={twoSetLayout} />
        }
      })()}
      <p>대한민국 표준(KS X 5002)으로 지정된 배열입니다. 왼손에 자음, 오른손에 모음이 배치되어 있으며, 행별로 낱자가 규칙적으로 배치되어 있어 배열을 익히기 쉽습니다.</p>
      
      <h3 id="two-set-old">두벌식 옛한글</h3>
      <Keyboard labelData={twoSetOldLayout} />
      <p>두벌식 표준 배열을 바탕으로, 옛한글 낱자와 방점을 입력할 수 있도록 변형한 배열입니다. 한 글자의 종성과 다음 글자의 초성을 구분해야 하는 경우에는 <code>❖</code>를 눌러 현재 음절 조합을 강제로 종료합니다.</p>
      
      <h3 id="two-set-north">두벌식 북한 표준</h3>
      <Keyboard labelData={twoSetNorthLayout} />
      <p>북한 표준(국규 9256)으로 지정된 배열입니다. 왼손에 자음, 오른손에 모음이 배치되어 있으며, 낱자의 배치가 대한민국 표준과 다른 부분이 많습니다.</p>
      
      <h3 id="dugyeob-e">두겹이 (두벌식 겹받침 e)</h3>
      <Keyboard labelData={dugyeobELayout} />
      <p>신세기가 2026년에 공개한 두벌식 배열입니다. 두벌식 표준 배열에서 오른손의 <code>ㅑ</code>, <code>ㅓ</code>, <code>ㅏ</code>, <code>ㅣ</code> 키에 자주 쓰이는 겹받침을 배치한 배열입니다. 초성과 중성을 입력한 상태에서 이 네 키는 겹받침을 입력하는 데 사용됩니다.</p>
      <p><a href="https://blog.naver.com/eekdland/224142632310" target="_blank">자세한 정보 ›</a></p>
      <h4 id="dugyeob-e-extended">두겹이 (부가기능 포함)</h4>
      <Keyboard labelData={dugyeobEExtendedLayout} />
      <p>부가기능 포함 배열을 사용하면 기호 입력, 기본적인 약어 입력, 대체 시프트 기능을 사용할 수 있습니다.</p>
      <ul>
        <li>기본적인 약어 입력: <code>shift</code>&nbsp;키를 누른 채로 여러 한글 낱자 키를 동시에 눌러 약어를 입력할 수 있습니다. 예를 들어, <code>shift</code>&nbsp;키를 누른 채로 <code>ㄹ</code>&nbsp;키와 <code>ㅇ</code>&nbsp;키를 동시에 누르면 ‘으로’가 입력됩니다.</li>
        <li>대체 시프트 기능: <code>shift</code>&nbsp;키와 다른 키를 동시에 눌러 윗글쇠를 입력하는 대신, 낱자를 먼저 입력하고 대체 시프트 키 <code>(⇧)</code>를 누르면 쌍자음이나 ㅒ, ㅖ가 입력됩니다. 대체 시프트 키가 작동하지 않는 상황에서는 ‘;’가 입력됩니다.</li>
      </ul>
      <p><a href="https://blog.naver.com/eekdland/224142632310" target="_blank">자세한 정보 ›</a></p>
      
      <h3 id="dujul-e">두줄이 (두벌식 줄맞춤 e)</h3>
      <Keyboard labelData={dujulELayout} />
      <p>신세기가 2026년에 공개한 두벌식 배열로, 낱자가 더 효율적으로 배치되어 있습니다. 자주 사용되는 자음인 ㅆ은 <code>shift</code>를 사용하지 않고 입력할 수 있습니다.</p>
      <p><a href="https://blog.naver.com/eekdland/224252538464" target="_blank">자세한 정보 ›</a></p>
      <h4 id="dujul-e-extended">두줄이 (부가기능 포함)</h4>
      <Keyboard labelData={dujulEExtendedLayout} />
      <p>부가기능 포함 배열을 사용하면 기호 입력, 겹받침 확장, 기본적인 약어 입력, 대체 시프트 기능을 사용할 수 있습니다.</p>
      <ul>
        <li>겹받침 확장: 두겹이 배열과 마찬가지로, 초성과 중성을 입력하고 종성을 입력할 차례에 <code>ㅕ</code>, <code>ㅡ</code>, <code>ㅏ</code>, <code>ㅣ</code>&nbsp;키를 사용하여 자주 사용되는 겹받침을 빠르게 입력할 수 있습니다.</li>
        <li>기본적인 약어 입력: <code>shift</code>&nbsp;키를 누른 채로 여러 한글 낱자 키를 동시에 눌러 약어를 입력할 수 있습니다. 예를 들어, <code>shift</code>&nbsp;키를 누른 채로 <code>ㄹ</code>&nbsp;키와 <code>ㅇ</code>&nbsp;키를 동시에 누르면 ‘으로’가 입력됩니다.</li>
        <li>대체 시프트 기능: <code>shift</code>&nbsp;키와 다른 키를 동시에 눌러 윗글쇠를 입력하는 대신, 낱자를 먼저 입력하고 대체 시프트 키 <code>(⇧)</code>를 누르면 쌍자음이나 ㅒ, ㅖ가 입력됩니다. 대체 시프트 키가 작동하지 않는 상황에서는 ‘/’가 입력됩니다.</li>
      </ul>
      <p><a href="https://blog.naver.com/eekdland/224288483666" target="_blank">자세한 정보 ›</a></p>

      <VirtualKeyboard name="신세벌식 iPhone" labelData={shinThreeSetPhone} />
      <VirtualKeyboard name="세벌식 단모음 iPhone" labelData={threeSetSimplePhone} />
    </article>
  )
}
