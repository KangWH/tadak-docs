import BreadCrumb from "@/app/components/BreadCrumb"

export default function OutputProcessorDataPage() {
  return (
    <article>
      <BreadCrumb items={[
        { title: "개발 문서", href: "/docs/develop" },
        { title: "Tadak 프레임워크", href: "/docs/develop/framework" },
        { title: "OutputProcessorData" },
      ]} />
      <h2>OutputProcessorData</h2>

      <hr />

      <h3>Delete 키 동작</h3>
      <ul>
        <li>
          <p><code>var deleteKeyActions: DeleteKeyActions</code></p>
          <p>Delete 키를 눌렀을 때의 동작 정의를 저장한 클래스.</p>
        </li>
      </ul>

      <h3>타이머 동작</h3>
      <ul>
        <li>
          <p><code>var timerActions: [TimerAction]</code></p>
          <p>타이머 동작 정보가 저장된 배열.</p>
        </li>
      </ul>

      <h3>동작 치환</h3>
      <ul>
        <li>
          <p><code>var characterSubstitutionRules: [UInt32 : Action]</code></p>
          <p>사용자의 입력을 처리하여 얻은 동작을 다른 동작으로 치환하는 방식을 저장한 사전.</p>
        </li>
      </ul>

      <h3>한글 낱자 처리</h3>
      <ul>
        <li>
          <p><code>var jamoCompositionRules: LVTRules&lt;[JamoCompositionRule : UInt16]&gt;</code></p>
          <p>낱자 결합 규칙 정의가 저장된 사전.</p>
        </li>
        <li>
          <p><code>var shareLeadingAndTrailingRulesForJamoComposition: Bool</code></p>
          <p>초성과 종성의 낱자 결합 규칙을 공유할지의 여부.</p>
        </li>
        <li>
          <p><code>var virtualJamoRules: LVTRules&lt;[UInt16 : UInt16]&gt;</code></p>
          <p>가상 낱자 코드의 실제 낱자로의 대응 정의가 저장된 사전.</p>
        </li>
        <li>
          <p><code>var shareLeadingAndTrailingRulesForVirtualJamo: Bool</code></p>
          <p>초성과 종성의 가상 낱자 대응 규칙을 공유할지의 여부.</p>
        </li>
        <li>
          <p><code>var consonantCarryRules: [UInt16 : ConsonantCarryRule]</code></p>
          <p>종성의 초성 넘겨주기 규칙이 저장된 사전.</p>
        </li>
      </ul>
    </article>
  )
}
