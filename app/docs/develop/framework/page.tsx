import Link from "next/link";
import Flowchart from "@/app/flowchart";
import BreadCrumb from "@/app/components/BreadCrumb";

export default function FrameworkPage() {
  const pipeline = `
  graph TD
    HInput["KeyEvent"] --> IP["InputProcessor"]
    VInput["VirtualKeyCoordinate \n Bool"] --> IP
    IP --> Act["Action"]
    Act --> OP["OutputProcessor"]
    OP --> PAct["PostAction"]
    PAct --> CAP["ClientActionProcessor"]
    CAP --> CAction["ClientActionProcessorResult"]
  `

  return (
    <article>
      <BreadCrumb items={[
        { title: "개발 문서", href: "/docs/develop" },
        { title: "Tadak 프레임워크" },
      ]} />
      <h2>Tadak 프레임워크</h2>

      <p>Tadak 프레임워크는 키보드 데이터의 구조를 정의하고, 실제 앱에서 입력을 처리하는 클라이언트를 제공합니다. 키보드 데이터는 <code>Keyboard</code> 클래스를 사용하여 정의됩니다. macOS 또는 iOS 클라이언트는 <code>KeyboardReceiver</code> 클래스를 사용합니다. 이 클래스는 입력 처리에 사용할 키보드 데이터를 저장하고 있으며, 사용자의 키보드 입력을 키보드 데이터에서 정의한 동작으로 변환하고, 이를 키보드 데이터에서 정의한 알고리즘에 따라 처리합니다. 이후 얻은 결과 문자열을 텍스트 클라이언트에 삽입하거나 ‘조합 중인 문자열’로 표시합니다.</p>

      <div className="my-8 bg-gray-50 dark:bg-zinc-900">
        <Flowchart chart={pipeline} emphasisNodes={["IP", "OP", "CAP"]} />
      </div>

      <hr className="mt-8 border-gray-300 dark:border-zinc-600" />

      <h3>단계 간에 오가는 값</h3>
      <ul>
        <li>
          <p><code>struct KeyEvent</code></p>
          <p>하드웨어 키보드에서의 사용자 입력. 눌린 키 코드와, 이와 함께 눌린 조합 키의 정보를 담고 있습니다.</p>
        </li>
        <li>
          <p><code>struct VirtualKeyCoordinate</code></p>
          <p>가상 키보드에서의 사용자 입력. 터치된 키의 좌표(행, 열 번호)를 담고 있습니다.</p>
        </li>
        <li>
          <p><code>enum Action</code></p>
          <p>사용자의 입력이 나타내는 동작. 문자를 입력할 수도, 입력된 문자를 삭제하거나 수정할 수도 있으며, 변환을 시도할 수도 있습니다. 한글 조합이나 데드 키 기능이 존재하는 경우, 내부의 오토마타 상태를 변환할 수도 있습니다.</p>
        </li>
        <li>
          <p><code>enum PostAction</code></p>
          <p>동작의 구체적인 실행 방식. 텍스트 필드에 어떤 문자열을 어느 위치에 삽입할지, 어떤 문자열을 조합 중으로 표시할지, 변환이 필요한지 등의 정보가 담겨 있습니다.</p>
        </li>
        <li>
          <p><code>enum ClientActionProcessorResult</code></p>
          <p>텍스트 입력 처리 후, 클라이언트 앱에서 실행해야 하는 UI 동작. 변환 창 열기, 문자 삭제하기 등이 있습니다.</p>
        </li>
      </ul>

      <h3>키보드 데이터 정의</h3>
      <ul>
        <li>
          <p><code>class <Link href="./framework/keyboard">Keyboard</Link></code></p>
          <p>키보드 데이터를 저장하는 구조체.</p>
        </li>
        <li>
          <p><code>class Metadata</code></p>
          <p>키보드의 식별자, 이름, 설명 등의 메타데이터를 저장하는 클래스.</p>
        </li>
        <li>
          <p><code>class <Link href="./framework/inputprocessordata">InputProcessorData</Link></code></p>
          <p>사용자의 입력을 동작으로 변환하는 정보를 저장하는 클래스. 하드웨어 키보드에서는 키 코드와 조합 키의 상태에 따른 사전 형태로 구성되어 있으며, 가상 키보드의 경우 2차원 배열로 구성되어 있습니다. 가상 키보드에서는 기기 크기별로 다른 배열을 사용합니다.</p>
        </li>
        <li>
          <p><code>class <Link href="./framework/outputprocessordata">OutputProcessorData</Link></code></p>
          <p><code>InputProcessorData</code>에서 얻은 동작을 어떻게 처리할지 정의합니다. 키보드 데이터의 출력 처리 방식에 따라 동작을 바로 출력할 수도 있으며, 내부 오토마타 상태에 따라 여러 입력을 조합하여 다른 문자를 출력할 수도 있습니다.</p>
        </li>
      </ul>

      <h3>동작의 처리</h3>
      <ul>
        <li>
          <p><code>class KeyboardReceiver</code></p>
          <p>사용자의 입력을 받고 내부에서 처리하여 출력하는 클래스. 초기화 시에 사용할 키보드 데이터를 지정하며, 사용자의 입력이 있을 때마다</p>
        </li>
      </ul>
    </article>
  )
}
