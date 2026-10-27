import BreadCrumb from "@/app/components/BreadCrumb"

export default function InputProcessorDataPage() {
  return (
    <article>
      <BreadCrumb items={[
        { title: "개발 문서", href: "/docs/develop" },
        { title: "Tadak 프레임워크", href: "/docs/develop/framework" },
        { title: "InputProcessorData" },
      ]} />
      <h2>InputProcessorData</h2>

      <hr />

      <h3>입력 데이터 메타데이터</h3>
      <ul>
        <li>
          <p><code>var layoutName: String</code></p>
          <p>입력 데이터의 이름.</p>
        </li>
        <li>
          <p><code>var description: String</code></p>
          <p>입력 데이터에 대한 설명. 프론트엔드 앱에서는 표시되지 않으므로, 작동 방식 등에 대해 배열 제작자가 참고할 만한 정보를 기록하는 용도로 사용할 수 있습니다.</p>
        </li>
      </ul>

      <h3>기기별 지원 여부</h3>
      <ul>
        <li>
          <p><code>var supportsMac: Bool</code></p>
          <p>하드웨어 키보드 지원 여부.</p>
        </li>
        <li>
          <p><code>var supportsLargePad: Bool</code></p>
          <p>iPad (12.9인치 이상) 가상 키보드 지원 여부.</p>
        </li>
        <li>
          <p><code>var supportsPad: Bool</code></p>
          <p>iPad (10.5인치 이상) 가상 키보드 지원 여부.</p>
        </li>
        <li>
          <p><code>var supportsMiniPad: Bool</code></p>
          <p>iPad (10.5인치 미만) 가상 지원 여부.</p>
        </li>
        <li>
          <p><code>var supportsPhone: Bool</code></p>
          <p>iPhone 가상 키보드 지원 여부.</p>
        </li>
        <li>
          <p><code>func isDeviceSupported(_ deviceType: DeviceSizeClass) -&gt; Bool</code></p>
          <p>주어진 기기의 가상 키보드 지원 여부. 단순히 위 필드의 값을 반환하는 것이 아니라, 가상 키보드의 레이아웃 방식도 함께 고려합니다.</p>
        </li>
      </ul>

      <h3>하드웨어 입력 데이터</h3>
      <ul>
        <li>
          <p><code>var physicalKeyboardData: [KeyEvent : KeyEntry]</code></p>
          <p>하드웨어 키보드 입력에 대한 정의.</p>
        </li>
        {/* <li>
          <p><code>var virtualKeyboardTables: [VirtualKeyboardTable]</code></p>
          <p>가상 키보드 레이아웃 데이터.</p>
        </li>
        <li>
          <p><code>var virtualKeyboardMap: [DeviceSizeClass : String]</code></p>
          <p>기기별 가상 키보드 레이아웃 대응 정보. 기기 크기에 따라, 주어진 상황에 사용할 배열의 번호를 반환하는 표현식을 지정합니다. 설정에 따라 다른 배열을 사용할 것이 아니라면, 단순히 배열 번호를 지정해 두면 됩니다.</p>
        </li> */}
      </ul>

      <h3>가상 키보드 레이아웃 데이터 ― 공통</h3>
      <ul>
        <li>
          <p><code>var virtualKeyboardType: VirtualKeyboardType</code></p>
          <p>가상 키보드의 레이아웃 방식. <code>phoneLike</code> 또는 <code>phoneLikeWithSyllableBreak</code>가 지정된 경우, 가상 키보드를 렌더링할 때 기기 종류에 관계없이 <code>phoneKeyboardData</code> 필드의 배열 정보가 사용됩니다.</p>
        </li>
      </ul>

      <h3>가상 키보드 레이아웃 데이터 ― iPad (12.9인치 이상)</h3>
      <ul>
        <li>
          <p><code>var narrowNumberRowOnLargePad: Bool</code></p>
          <p>최상단 행(숫자 행)을 좁게 표시할지의 여부.</p>
        </li>
        <li>
          <p><code>var isCapsLockAllowedOnLargePad: Bool</code></p>
          <p>iPad (12.9인치 이상)의 가상 키보드에서 Shift 키 연타로 Caps lock을 활성화할지의 여부.</p>
        </li>
        <li>
          <p><code>var largePadKeyboardData: [[VirtualKey]]</code></p>
          <p>iPad (12.9인치 이상)의 가상 키보드를 렌더링할 때 사용할 키 배치 정보.</p>
        </li>
      </ul>

      <h3>가상 키보드 레이아웃 데이터 ― iPad (10.5인치 이상)</h3>
      <ul>
        <li>
          <p><code>var isCapsLockAllowedOnPad: Bool</code></p>
          <p>iPad (10.5인치 이상)의 가상 키보드에서 Shift 키 연타로 Caps lock을 활성화할지의 여부.</p>
        </li>
        <li>
          <p><code>var padKeyboardData: [[VirtualKey]]</code></p>
          <p>iPad (10.5인치 이상)의 가상 키보드를 렌더링할 때 사용할 키 배치 정보.</p>
        </li>
      </ul>

      <h3>가상 키보드 레이아웃 데이터 ― iPad (10.5인치 미만)</h3>
      <ul>
        <li>
          <p><code>var isCapsLockAllowedOnMiniPad: Bool</code></p>
          <p>iPad (10.5인치 미만)의 가상 키보드에서 Shift 키 연타로 Caps lock을 활성화할지의 여부.</p>
        </li>
        <li>
          <p><code>var miniPadKeyboardData: [[VirtualKey]]</code></p>
          <p>iPad (10.5인치 미만)의 가상 키보드를 렌더링할 때 사용할 키 배치 정보.</p>
        </li>
      </ul>

      <h3>가상 키보드 레이아웃 데이터 ― iPhone</h3>
      <ul>
        <li>
          <p><code>var narrowNumberRowOnPhone: Bool</code></p>
          <p>최상단 행(숫자 행)을 좁게 표시할지의 여부.</p>
        </li>
        <li>
          <p><code>var isCapsLockAllowedOnPhone: Bool</code></p>
          <p>iPhone의 가상 키보드에서 Shift 키 연타로 Caps lock을 활성화할지의 여부.</p>
        </li>
        <li>
          <p><code>var phoneKeyboardData: [[VirtualKey]]</code></p>
          <p>iPhone의 가상 키보드를 렌더링할 때 사용할 키 배치 정보.</p>
        </li>
      </ul>

      <h3>추가 표현식</h3>
      <ul>
        <li>
          <p><code>var prefixExpression: String</code></p>
          <p>공통 전처리 표현식. 입력이 들어오면, 그 입력에 지정된 표현식을 실행하기 전에 이 표현식이 먼저 실행됩니다.</p>
        </li>
        <li>
          <p><code>var postfixExpression: String</code></p>
          <p>공통 후처리 표현식. 입력이 들어오면, 그 입력에 지정된 표현식을 실행한 후에 이 표현식이 실행됩니다.</p>
        </li>
      </ul>
    </article>
  )
}
