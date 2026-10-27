import Link from "next/link";
import Flowchart from "@/app/flowchart";
import BreadCrumb from "@/app/components/BreadCrumb";

export default function KeyboardDataPage() {
  return (
    <article>
      <BreadCrumb items={[
        { title: "개발 문서", href: "/docs/develop" },
        { title: "Tadak 프레임워크", href: "/docs/develop/framework" },
        { title: "Keyboard" },
      ]} />
      <h2>Keyboard</h2>
      <p>
        키보드 데이터는 <code>Keyboard</code> 클래스를 사용하여 정의됩니다.
      </p>
      <ul>
        <li>
          <p><code>var metadata: Metadata</code></p>
          <p>키보드의 식별자, 이름, 제작자, 설명 등 메타데이터를 저장합니다.</p>
        </li>
        <li>
          <p><code>var inputProcessorLevel: ProcessorLevel</code></p>
          <p>입력 처리 수준을 지정합니다.</p>
        </li>
        <li>
          <p><code>var outputProcessorLevel: ProcessorLevel</code></p>
          <p>출력 처리 수준을 지정합니다.</p>
        </li>
        <li>
          <p><code>var supportsOldHangul: Bool</code></p>
          <p>한글 조합 시 옛한글 낱자가 사용된 경우, 이를 텍스트 필드에 출력할지 지정합니다. <code>false</code>로 지정된 경우, 내부 조합 시 옛한글이 사용되더라도 클라이언트 출력 시에는 현대 한글로 표현 가능한 부분만 출력됩니다.</p>
        </li>
        <li>
          <p><code>var inputProcessorData: InputProcessorData</code></p>
          <p>하드웨어 또는 가상 키보드의 입력을 어떤 동작으로 변환할지의 정보가 저장되어 있습니다. 기기 크기별 정보가 모두 별도로 저장되어 있습니다.</p>
        </li>
        <li>
          <p><code>var inputProcessorData: OutputProcessorData</code></p>
          <p>입력 프로세서로부터 전달된 동작을 처리하기 위한 정보가 저장되어 있습니다.</p>
        </li>
      </ul>

      <h3>이름표</h3>
      <p>
        <code>Metadata</code>는 화면과 파일에서 이 배열을 구분합니다.{" "}
        <code>id</code>는 파일 이름으로도 쓰이므로 출력 가능한 ASCII만 허용하고,
        경로에 쓸 수 없는 문자는 거절합니다. <code>name</code>, 설명, 저작자,
        저작권, 주소는 사람에게 보여주는 정보입니다.
      </p>
      <p>
        <code>category</code>는 두벌식·세벌식·로마자·라틴처럼 배열을 나누고,{" "}
        <code>tags</code>는 갈마들이·모아치기·모바일처럼 거릅니다. 파이프라인은
        이 값을 보지 않습니다. 한글 배열인지의 표시도 분류에서 올 뿐, 조합
        규칙을 바꾸지 않습니다.
      </p>
      <p>
        버전은 두 정수입니다. <code>formatVersion</code>은 파일 형식이고,{" "}
        <code>dataVersion</code>은 그 안의 배열 내용입니다. 형식이 이 버전의
        프레임워크가 읽는 범위 밖이면 <code>Keyboard</code>를 디코딩하지
        않습니다.
      </p>

      <h3>입력: 키 하나의 데이터</h3>
      <p>
        입력 데이터의 잎은 <code>KeyEntry</code>입니다. 하드웨어 키와 가상
        키보드의 칸이 같은 타입을 씁니다.
      </p>
      <ul>
        <li>
          <code>actionExpression</code> — 눌렀을 때 평가할 식. 문자 자체가
          아니라, 평가 결과가 <code>Action</code>이 되는 문자열입니다.
        </li>
        <li>
          <code>labelData</code> — 그 칸에 그릴 글자.
        </li>
        <li>
          <code>paletteData</code> — 길게 눌렀을 때 고를 수 있는 다른 식.
        </li>
        <li>
          <code>gestureData</code> — 쓸어 넘기는 동작에 연결된 식.
        </li>
        <li>
          <code>onlyDuringComposition</code> — 켜져 있으면 조합 중일 때만
          처리하고, 그 외에는 시스템에 넘깁니다.
        </li>
      </ul>
      <p>두벌식 표준의 R 키는 이 잎 하나입니다.</p>
      <pre>
        <code>{`KeyEvent(keyCode: .r): KeyEntry(
    actionExpression: "T < 2 ? H2|G_ : H2|_G",
    labelData: LabelConfiguration(fixedLabel: "ㄱ", …),
    paletteData: [ /* ㄲ */ ]
)`}</code>
      </pre>
      <p>
        <code>T &lt; 2 ? H2|G_ : H2|_G</code>는 조합 상태에 따라 초성 ㄱ 또는
        종성 ㄱ을 고릅니다. 라벨은 ㄱ이고, 팔레트에는 ㄲ이 있습니다. 식의 문법과
        상수 이름은 이 페이지에서 풀지 않습니다.
      </p>

      <h3>입력: 잎이 놓이는 곳</h3>
      <p>
        하드웨어는 <code>KeyEvent</code>에서 <code>KeyEntry</code>로 가는 표입니다.
        키 코드와 Shift 같은 수정 키가 함께 한 칸입니다. 표에 없는 키는 QWERTY
        문자를 그대로 넣습니다.
      </p>
      <p>
        가상 키보드는 기기마다 있는 행의 배열입니다. 칸은 빈 칸, 리턴·스페이스
        같은 특수 키, 일반 키 중 하나입니다. 일반 키의 내용은 다음 셋 중
        하나입니다.
      </p>
      <ul>
        <li>
          하드웨어 <code>KeyEvent</code>를 가리킵니다. 동작은 하드웨어 표의{" "}
          <code>KeyEntry</code>를 그대로 씁니다.
        </li>
        <li>
          그 칸만의 <code>KeyEntry</code>를 가집니다.
        </li>
        <li>iPad 문장부호 전용 문자열입니다.</li>
      </ul>
      <p>
        두벌식 iPhone의 R 칸은 하드웨어 R을 가리키므로, ㄱ의 식은 한 번만
        정의됩니다.
      </p>
      <pre>
        <code>{`VirtualKey(keyData: .regularKeyMapped(keyCode: .r))`}</code>
      </pre>
      <p>
        iPhone, iPad mini, 11인치, 13인치는 이 격자 네 벌입니다.{" "}
        <code>virtualKeyboardType</code>은 그 격자를 컴퓨터형, 천지인형, 표
        형태 중 어느 틀에 넣을지 고릅니다. Caps Lock 허용, 키 휙, 13인치의 숫자
        행 폭, 기기 지원 여부는 틀의 옵션입니다. 다른 입력 모델이 아닙니다.
      </p>

      <h3>입력: 고급 수준에서만 읽는 표</h3>
      <p>
        <code>inputProcessorLevel</code>이 <code>advanced</code>일 때 두 번째
        표를 읽습니다. 하드웨어는 키 코드마다 누름 식과 뗌 식이 있는{" "}
        <code>AdvancedKeyEntry</code>이고, 가상 키보드는 칸의 좌표마다 같은
        항목이 있습니다. 가상 칸에 항목이 없고 그 칸이 하드웨어 키를 가리키면,
        그 하드웨어 키의 고급 항목을 물려받습니다.
      </p>
      <p>
        전처리 식과 후처리 식은 키마다가 아니라 키보드에 하나씩입니다. 키 식
        앞뒤에서 평가됩니다. 포커스 변경, 키보드 교체, 조합 종료, 입력 중단에
        대응하는 식도 키보드에 하나씩 저장됩니다.
      </p>
      <p>
        <code>basic</code> 배열은 이 표를 비워 둡니다. 두벌식 표준의 처리 수준은
        입력·출력 모두 <code>basic</code>입니다.
      </p>

      <h3>출력: 표가 답하는 질문</h3>
      <p>
        <code>OutputProcessorData</code>는 사전의 묶음입니다. 각 항목이 어느
        순서로 적용되는지는 출력 처리에서 다룹니다. 여기서는 표가 보관하는
        질문만 적습니다.
      </p>
      <dl className="my-4 px-4 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3">
        <dt>문자 치환</dt>
        <dd>
          이 유니코드를 다른 <code>Action</code>으로 바꿀까.
        </dd>
        <dt>낱자 결합</dt>
        <dd>두 낱자를 한 낱자로 만들까.</dd>
        <dt>가상 낱자</dt>
        <dd>이 내부 코드를 다른 낱자로 볼까.</dd>
        <dt>결합 축약</dt>
        <dd>직전 낱자와 이번 낱자의 결합을 건너뛰고 다른 코드로 갈까.</dd>
        <dt>한글 오토마타</dt>
        <dd>지금 상태에서 이 입력이 들어오면 다음 상태는 무엇일까.</dd>
        <dt>종성 넘겨주기</dt>
        <dd>이 종성을 다음 음절의 초성으로 넘길까.</dd>
        <dt>음절·낱자 치환</dt>
        <dd>만들어진 음절 또는 낱자를 다른 문자열로 바꿀까.</dd>
        <dt>비한글 오토마타</dt>
        <dd>한글이 아닌 조합의 다음 상태는 무엇일까.</dd>
        <dt>삭제</dt>
        <dd>지울 때 네 단계 중 어느 동작을 쓸까.</dd>
        <dt>타이머</dt>
        <dd>키를 처리하기 전에 걸어 둘 지연 동작은 무엇인가.</dd>
        <dt>변환</dt>
        <dd>한자처럼, 이름표가 붙은 변환 후보 목록은 무엇인가.</dd>
      </dl>
      <p>
        낱자 결합, 가상 낱자, 결합 축약, 낱자 치환은 초성·중성·종성 세 칸으로
        나뉜 표입니다. 이 묶음이 <code>LVTRules</code>입니다. 낱자 결합과 가상 낱자는 초성 표를 종성이 빌려 쓸 수 있고, 그
        여부는 표마다 플래그 하나로 둡니다. 종성 넘겨주기는 종성 코드에서
        규칙으로 가는 표 하나입니다.
      </p>
      <p>
        삭제 네 단계가 각각 무엇을 지우는지, 타이머가 언제 도는지, 오토마타
        식을 어떻게 평가하는지는 이 데이터가 아니라 출력 처리의 설명입니다.
      </p>
    </article>
  );
}
