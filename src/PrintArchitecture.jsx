import { useId } from 'react'
import './print-architecture.css'

// A node is [left, top, width, name, optional detail]. Links are directed SVG paths.
// Layouts are composed at the print sheet's full content width, not at column width.
const diagrams = {
  'hydraulic-robot-rl': {
    title: '시뮬레이션에서 학습한 정책을 실기체에서 실행하는 구조',
    description: '학습 중 Isaac Lab은 PPO에 관측값과 보상을 보내고 행동을 받습니다. 배포하는 것은 학습 환경이 아니라 저장된 정책입니다. ROS2 노드는 실기체 상태로 추론하며 보상 계산이나 가중치 갱신은 하지 않습니다.',
    zones: [[1, 1, 259, 107, '학습 환경'], [364, 1, 295, 107, '실기 시험']],
    nodes: [[11, 43, 85, 'Isaac Lab'], [176, 43, 74, 'PPO 학습'], [375, 43, 107, 'ROS2 추론 노드'], [570, 43, 79, '실기체']],
    links: ['M96 59H176', 'M213 75V94H54V75', 'M250 59H375', 'M482 59H570', 'M610 75V94H427V75'],
    labels: [[136, 51, '관측값, 보상'], [134, 90, '행동'], [312, 51, '정책 파일 (.pt)'], [526, 51, '목표 명령'], [518, 90, '센서 상태']],
  },
  'thing-robot-hand': {
    title: '여러 입력이 있어도 로봇 손에는 검사된 명령만 전달',
    description: 'Jetson의 손 자세 인식 결과와 수동 입력이 Raspberry Pi 5의 Command Manager에 모입니다. 선택된 명령은 Guard 검사를 통과해야 드라이버에 전달됩니다. 모터 상태는 명령 입력과 별도로 관제에 돌아갑니다.',
    zones: [[173, 1, 486, 107, 'Raspberry Pi 5']],
    nodes: [[1, 4, 127, 'Jetson Orin Nano', '손 자세 → 7축 목표'], [1, 56, 127, '웹 / 로컬 수동 입력'], [184, 35, 132, 'Command Manager', '제어권을 가진 입력 선택'], [354, 35, 117, 'Command Guard', '시각, 순서, 범위 검사'], [519, 35, 127, 'Motor Driver', 'DYNAMIXEL']],
    links: ['M128 26H149V48H184', 'M128 83H149V67H184', 'M316 58H354', 'M471 58H519', 'M580 81V100H155'],
    labels: [[495, 49, '유효'], [116, 105, '관제 / 기록'], [470, 96, '모터 상태']],
  },
  'go1-remote-inspection': {
    title: '한 카메라에서 갈라지는 지도와 탐지 정보',
    description: 'Go1의 RealSense RGB-D 입력은 RTAB-Map의 3차원 지도와 YOLOv10의 컬러 영상 탐지로 나뉩니다. 원격 GCS는 ROS 통신으로 지도와 탐지 결과를 확인합니다. 가운데는 기능 구분이며 두 알고리즘의 실행 장치를 특정하지 않습니다.',
    zones: [[1, 1, 141, 107, 'Go1 / 센서'], [215, 1, 168, 107, 'ROS 인식 모듈'], [522, 1, 137, 107, '원격 GCS']],
    nodes: [[12, 39, 119, 'RealSense', '컬러 + 깊이'], [227, 26, 143, 'RTAB-Map'], [227, 66, 143, 'YOLOv10'], [533, 39, 115, '관제 화면', 'RViz 시각화']],
    links: ['M131 54H163V42H227', 'M131 69H163V82H227', 'M370 42H498V53H533', 'M370 82H498V72H533'],
    labels: [[186, 36, 'RGB-D'], [185, 76, '컬러'], [440, 35, '3D 지도'], [441, 77, '상자 좌표, 탐지 영상'], [445, 104, 'ROS / OpenVPN']],
  },
  kinderbot: {
    title: '교사가 승인한 준비 목록과 가상 교실에서 돌아오는 배치 수량',
    description: '시간표 기반 제안은 교사가 확인한 뒤에만 작업이 됩니다. 가상 교실에서 집은 교구는 아직 배치 대기이고, 교사용 화면은 테이블에 놓인 수량으로 진행률을 계산합니다. 실물 팔의 탁상 시연과 가상 교실 전체 동작을 구분합니다.',
    zones: [[1, 1, 296, 107, '교사용 웹'], [400, 1, 259, 107, '가상 교실 / Isaac Sim']],
    nodes: [[12, 29, 114, '준비물 제안'], [161, 29, 125, '교사 확인'], [12, 69, 274, '준비 현황: 배치 수량으로 진행률 계산'], [411, 29, 94, '선반 수집'], [552, 29, 95, '테이블 배치']],
    links: ['M126 45H161', 'M286 45H411', 'M505 45H552', 'M458 61V77H286', 'M600 61V95H286'],
    labels: [[348, 38, '승인된 작업'], [349, 72, '수집 수량'], [537, 90, '배치 수량']],
  },
  cadflow: {
    title: '핀 명세 생성과 원문 재검사를 독립시킨 CAD 검토 구조',
    description: '원문 PDF에서 읽은 핀과 치수가 심볼과 풋프린트 초안의 입력입니다. 독립 검사는 앞선 추출값 없이 원문을 다시 읽습니다. 검토자는 명세 차이와 저장 파일을 다시 읽어 얻은 형상 차이를 구분합니다.',
    nodes: [[1, 37, 110, '데이터시트', '원문 PDF'], [174, 3, 130, '핀과 치수 추출', '근거 페이지 기록'], [337, 3, 137, 'CAD 파일 생성', '심볼, 풋프린트'], [174, 65, 130, '독립 재추출'], [506, 34, 153, '검토 화면 / 보고서', '값과 형상 차이 확인']],
    links: ['M111 51H142V26H174', 'M111 69H142V81H174', 'M304 26H337', 'M474 26H582V34', 'M304 81H495V62H506'],
    labels: [[402, 75, '원문 재검사 결과'], [564, 20, '저장 파일 다시 읽기']],
  },
  'smart-assembly-transport': {
    title: '장비를 연결하지 않고 상태 전이를 검사하는 Mock 실행 구조',
    description: 'Mock 실행기는 장비 대신 상태 이벤트를 공급합니다. 같은 FSM이 현재 상태와 이벤트로 다음 상태와 명령을 판단합니다. Mock 결과는 상태 기록이며 실제 장비 동작의 증거는 아닙니다.',
    zones: [[1, 1, 659, 107, '소프트웨어 검증 / 실장비 미연결']],
    nodes: [[12, 33, 139, 'Mock 실행기', '작업 요청, 모의 응답'], [243, 33, 156, 'FactoryFSM', '현재 상태와 이벤트 판정'], [505, 33, 141, '상태 이벤트 기록', '상태, 명령, 부가 데이터']],
    links: ['M151 55H243', 'M399 55H505', 'M360 79V96H281V79'],
    labels: [[196, 49, '입력 이벤트'], [452, 49, '전이 결과'], [321, 92, '다음 상태']],
  },
  'ros2-control-ui': {
    title: '수신 상태에 따라 이전 완료 표시를 지우는 화면 구조',
    description: 'PyQt5 화면은 ROS2 상태를 구독합니다. 정상 상태는 현재 표시를 갱신하고, 전원 또는 연결 상태가 바뀌면 이전 초기화 표시를 지웁니다. 상태 수신과 조작 가능 여부를 구분해 보여주는 표시 계층만 그렸습니다.',
    zones: [[193, 1, 466, 107, 'PyQt5 / 화면 상태 처리']],
    nodes: [[1, 39, 120, 'ROS2 상태 구독'], [204, 39, 129, '상태 변화 판정'], [486, 25, 160, '현재 상태 표시 갱신'], [486, 67, 160, '이전 완료 표시 초기화']],
    links: ['M121 55H204', 'M333 51H360V41H486', 'M333 59H360V83H486'],
    labels: [[162, 48, '수신 상태'], [420, 36, '정상 수신'], [421, 77, '전원 / 연결 변화']],
  },
}

// No fallback drawing: process-only and unreviewed projects should not inherit a fictitious topology.
export function PrintArchitecture({ slug }) {
  const id = useId()
  const diagram = Object.hasOwn(diagrams, slug) ? diagrams[slug] : null
  if (!diagram) return null
  const { title, description, zones = [], nodes, links, labels = [] } = diagram
  return <figure className="print-architecture" data-architecture={slug}>
    <figcaption id={`${id}-title`}>{title}</figcaption>
    <svg viewBox="0 0 661 110" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
      <desc id={`${id}-description`}>{description}</desc>
      <defs><marker id={`${id}-arrow`} viewBox="0 0 6 6" refX="6" refY="3" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#385767" /></marker></defs>
      {zones.map(([x,y,w,h,name]) => <g key={name} className="pa-zone"><rect x={x} y={y} width={w} height={h} rx="3"/><text x={x+10} y={y+16}>{name}</text></g>)}
      {nodes.map(([x,y,w,name,detail]) => <g key={name} className="pa-node"><rect x={x} y={y} width={w} height={detail ? 46 : 32} rx="3"/><text x={x+w/2} y={y+(detail ? 19 : 21)}>{name}</text>{detail && <text className="pa-detail" x={x+w/2} y={y+36}>{detail}</text>}</g>)}
      {links.map(d => <path className="pa-link" key={d} d={d} markerEnd={`url(#${id}-arrow)`}/>)}
      {labels.map(([x,y,label]) => <text key={label} className="pa-port" x={x} y={y}>{label}</text>)}
    </svg>
  </figure>
}

export default PrintArchitecture
