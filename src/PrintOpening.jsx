import { ExternalLink, Github, Mail, PanelsTopLeft } from 'lucide-react'
import { portfolioUrl } from './attribution'
import { awards, certifications, profile } from './data'
import { supportSkills } from './portfolioEditorial'
import { Sheet, RecognitionList, asset } from './PrintParts'
import './print-opening.css'

const educationActivities = [
  { period: '2026.01 - 현재', title: 'SSAFY 15기 Embedded Robot Track', organizer: '삼성 청년 SW·AI 아카데미', detail: 'C/C++, Python, Linux, ROS2 기반 로봇 프로젝트' },
  { period: '2024.12 - 2025.02', title: '심층강화학습 윈터스쿨', organizer: '한국기술교육대학교', detail: 'Unity ML-Agents와 Hugging Face Deep RL Course 기반 학습 및 강화학습 구조 발표' },
  { period: '2023.03 - 2023.06', title: '군 SW·AI 역량강화 교육', organizer: '대한민국 육군', detail: 'Python, 데이터 분석, AI 기초 교육과 팀 프로젝트 / 국방부 장관 명의 수료증' },
  { period: '2022.05 - 2022.12', title: '메타버스 아카데미 1기 콘텐츠 창작자 과정', organizer: '한국전파진흥협회', detail: '3ds Max, Unity, The Sandbox 기반 3D 에셋과 인터랙션 제작' },
]
const printAwards = [['삼성 청년 SW·AI 아카데미 특화프로젝트 우수상(1등)', 'Samsung, 2026'], ...awards]
const credentialMeta = Object.fromEntries(certifications)
const qualificationColumns = [
  ['정보처리기사', 'ADsP', 'SQLD'].map(name => [name, credentialMeta[name]]),
  [['TOEIC Speaking', 'Intermediate High(140)']],
]

const skills = [
  { name: 'Isaac Lab', icons: ['nvidia'], purpose: '팔로 지면을 밀어 전진하는 유압 로봇의 학습 환경 구성', project: '유압 로봇', example: '자유롭게 굴러야 하는 바퀴의 구동 설정 제거 및 팔과 몸통의 충돌 확인' },
  { name: 'PyTorch', icons: ['pytorch'], purpose: '학습한 PPO 정책으로 실기 관절 목표값 추론', project: '유압 로봇', example: '센서 관측값을 정책에 입력하고 출력을 실기 관절 순서에 맞춰 ROS2 명령으로 변환' },
  { name: 'ROS2', icons: ['ros'], purpose: '하나의 로봇 손에 여러 입력이 동시에 명령하지 않도록 제어권 중재', project: 'THING', example: '선택된 명령의 생성 시각과 축별 변화량 검사 후 모터 드라이버에 전달' },
  { name: 'Python / pytest', icons: ['python'], purpose: '핀 개수가 같아도 위치가 뒤바뀐 CAD 파일 식별', project: 'CADFlow', example: '저장 파일을 다시 열어 핀 번호별 좌표를 대조하고 합성 파일 쌍으로 누락과 추가 판정 확인' },
  { name: 'RTAB-Map', icons: ['ros'], purpose: '원격 관제 화면에서 로봇 주변 지형 확인', project: 'Go1', example: 'RealSense 컬러 영상과 깊이 영상으로 3차원 지도를 생성하고 원격 RViz에 표시' },
  { name: 'YOLOv10', icons: ['yolo'], purpose: '기존 탐지 모델의 출력을 관제 프로그램에 연결', project: 'Go1', example: 'ROS 카메라 영상에서 탐지한 물체의 상자 좌표와 영상을 별도 토픽으로 발행' },
  { name: 'PyQt5', icons: ['qt'], purpose: '장비를 껐을 때 화면에 남는 초기화 완료 표시 제거', project: '로봇 제어 UI', example: '전원 OFF 처리 안에서 대기 문구와 진행률 0%를 함께 표시' },
]
const aiTools = [
  { name: 'Hermes Agent', icon: 'hermes-agent.svg', use: '개인 LLM 위키에 기술 자료와 시행착오를 주제별로 연결해 다음 구현에서 이전 결정의 근거를 다시 확인' },
  { name: 'Codex', icon: 'codex.png', use: '코드와 테스트 초안 작성에 활용한 뒤 수정본을 직접 실행해 결과 대조' },
]

export function ProfilePage() {
  return <Sheet page={1} label="자기소개와 주요 이력" className="profile-sheet opening-profile">
    <header className="profile-header vp-cover">
      <div><p className="eyebrow">Robot software engineer</p><h1>윤정민 <small>Yoon Jeongmin</small></h1><h2>학습한 동작을 실제 로봇에서 구현하는 개발자</h2></div>
      <figure className="vp-cover-figure vp-frame"><img src={asset('assets/vantage/arm-cloud.svg')} alt="SO-101 로봇팔의 3D 메시를 점으로 표현한 일러스트" /></figure>
    </header>
    <div className="opening-portrait"><img className="vp-portrait" src={asset('assets/profile/yoon-jeongmin.png')} alt="윤정민 프로필" />
      <address className="portrait-links" aria-label="연락처와 프로젝트">
        <a href={`mailto:${profile.email}`}><Mail size={14} /><b>이메일</b><span>{profile.email}</span></a>
        <a href={profile.github}><Github size={14} /><b>GitHub</b><span>{profile.github.replace(/^https?:\/\//, '')}</span></a>
        <a href={`${portfolioUrl}#/projects`}><ExternalLink size={14} /><b>프로젝트 시연</b><span>{portfolioUrl.replace('https://', '')}#/projects</span></a>
      </address>
    </div>
    <section className="profile-background"><h3>학력 및 연구 경험</h3>
      <div className="timeline-row"><time>2025.06 - 2025.12</time><div><strong>한국원자력연구원 로봇응용연구실 / 인턴연구원</strong><p>유압 로봇 강화학습, MoveIt 공정 자동화, PyQt5 로봇 제어 UI 개선</p></div></div>
      <div className="timeline-row"><time>2020.03 - 2026.02</time><div><strong>한국기술교육대학교 컴퓨터공학부</strong><p>학사 졸업 / 학점 4.12 / 4.5</p></div></div>
    </section>
    <section className="profile-education"><h3>교육 및 활동</h3>{educationActivities.map(item => <div className="timeline-row" key={item.title}><time>{item.period}</time><div><strong>{item.title}</strong><span className="organizer">{item.organizer}</span><p>{item.detail}</p></div></div>)}</section>
    <section className="profile-awards"><h3>수상</h3><RecognitionList items={printAwards} /></section>

  </Sheet>
}

export function SkillsPage() {
  return <Sheet page={2} label="핵심 기술과 활용 근거" className="skills-sheet opening-skills">
    <header className="section-heading"><p className="eyebrow">TECHNICAL SKILLS</p><h2>핵심 기술과 구현 경험</h2></header>
    <div className="opening-stack">{skills.map(({ name, icons, purpose, project, example }) => <article key={name}>
      <div className="opening-stack-name"><span aria-hidden="true">{icons ? icons.map(icon => <img key={icon} src={asset(`assets/tech-icons/${icon}.svg`)} alt="" />) : <PanelsTopLeft size={18} />}</span><h3>{name}</h3></div>
      <div><strong>{purpose}</strong><p><b>{project}</b> {example}</p></div>
    </article>)}</div>
    <section className="support-skills"><h3>보조 기술</h3><p>{supportSkills.join(', ')}</p></section>
    <section className="ai-tool-note"><h3>AI 활용 능력</h3><div className="editorial-skills">{aiTools.map(tool => <article key={tool.name}>
      <div className="skill-name"><img src={asset(`assets/ai-tools/${tool.icon}`)} alt="" aria-hidden="true" /><strong>{tool.name}</strong></div><p>{tool.use}</p>
    </article>)}</div></section>
    <section className="qualifications"><h3>자격 및 어학</h3><div className="qualification-columns">{qualificationColumns.map(items => <RecognitionList key={items[0][0]} items={items} />)}</div></section>
  </Sheet>
}
