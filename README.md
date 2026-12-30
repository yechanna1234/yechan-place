# 예찬플레이스 (Yechan Place)

예찬 번역기(로컬) · 예찬일기 · 공부도우미 · 예찬짐을 하나로 묶은 Windows 데스크톱 앱 **예찬플레이스**의 공개 배포 저장소입니다.

- 이 저장소에는 소스 코드가 없습니다. 설치 파일과 자동 업데이트 정보만 [Releases](../../releases/latest)에 올라옵니다.
- 최신 버전은 Releases 탭에서 받을 수 있습니다.
  - `YechanPlace-Setup-<버전>.exe` — 설치본 (권장)
  - `YechanPlace-Portable-<버전>.exe` — 설치 없이 실행하는 포터블
  - `latest.yml` — 자동 업데이트 정보

## 최신 변경 요약 (v1.1.0)
- 새 앱 아이콘(다크 입체 하우스 + 세이지 점)으로 바꿨습니다. 작업 표시줄·바탕화면·설치본·상단 로고 옆 미니 아이콘까지 모두 새 아이콘입니다.
- 번역기에 [가사 모드]를 추가했습니다. 번역 없이 노래 가사만 가볍게 띄워요 — AI 번역·음성 인식을 실행하지 않아 CPU·GPU 부담이 거의 없습니다. (YouTube · Spotify · Melon 인식 지원)
- 번역기를 처음 열면 5스텝 스포트라이트 튜토리얼이 한 번 자동으로 뜨고, [건너뛰기]로 넘길 수 있습니다.
- 설정에 [사용법] 탭을 추가했습니다. 기능별 접이식 안내와 [튜토리얼 다시 보기] 버튼이 있습니다.
- 가사 줄을 클릭하면 멜론처럼 그 줄부터 다시 재생합니다. 플레이어가 위치 이동을 지원하지 않을 때만 가사 싱크를 그 줄에 맞춥니다.
- 최근 자막 기록에서 스트리밍 중간 조각·중복 문장을 따로 쌓지 않고 확정된 완성 문장으로 합쳐 기록합니다.
- 새 앱 [공부도우미] — 시험 D-day 역산 플래너, 기초·중급·심화 수준별 학습지·인강 추천, 세특 보관함, 로컬 PDF 뷰어·필기, 공부 전용 AI 챗봇. 모든 기록은 내 기기에만 저장됩니다.
- 새 앱 [예찬짐] — 움직이는 자세 가이드 8종(근육 하이라이트·관절 각도·바 궤적·호흡/템포), 키·몸무게·목표·환경 기반 맞춤 루틴과 단백질·칼로리 참고치, 몸무게 기록 그래프, 세트 사이 휴식 타이머(60/90/120초), 운동 전용 AI 트레이너.
- 홈 런처와 상단 탭에 [공부도우미] · [예찬짐]을 정식으로 연결했습니다.

## 오픈소스 · 폰트 · AI 모델 · 가사 데이터 출처 및 라이선스
실제 확인된 라이선스만 적었습니다. 앱 안의 `홈 → 설정 → 오픈소스 · 라이선스` 와 설치 폴더의 `resources\THIRD_PARTY_NOTICES.txt` 에도 같은 내용이 있습니다.

- **앱 자체**: 예찬플레이스 (예찬 번역기 로컬 + 예찬일기 통합 데스크톱 앱) — MIT License · Copyright © 2026 예찬
- **로컬 AI 모델** (첫 사용 시 Hugging Face 에서 내려받음 · 설치 파일에 모델 가중치 미포함)
  - Qwen3-ASR-0.6B (Qwen Team, Alibaba Cloud) — Apache License 2.0 · https://huggingface.co/Qwen/Qwen3-ASR-0.6B
  - Hy-MT3-1.8B (Tencent Hunyuan) — Apache License 2.0 · https://huggingface.co/tencent/Hy-MT3-1.8B
- **로컬 AI 런타임**
  - quickasr 0.8.0-alpha.4 (nexustar) — MIT License · https://github.com/nexustar/quickasr (포함된 ggml·OpenBLAS·Shaderc 등은 해당 패키지의 THIRD-PARTY-LICENSES 참고)
  - node-llama-cpp 3.22.5 (withcatai, llama.cpp 포함) — MIT License · https://github.com/withcatai/node-llama-cpp
- **가사 데이터 — LRCLIB** (https://lrclib.net)
  - 무료 공개 동기화 가사 API · 서버 소스 코드 MIT License (https://github.com/tranxuanthang/lrclib)
  - 앱은 API 키 없이 앱 이름을 밝히는 User-Agent 로 요청하고, 가사는 저장·배포하지 않고 재생 중 메모리에서만 씁니다.
  - 가사 텍스트의 저작권은 각 권리자에게 있고, LRCLIB 는 제3자 가사에 대한 소유권을 주장하지 않습니다. (https://lrclib.net/terms)
- **폰트**
  - 앱에 직접 번들: 배민 도현체 · 배민 주아체 — 우아한형제들 배민폰트 무료 배포 라이선스(개인·상업적 사용 및 재배포 허용, 폰트 파일 자체 판매만 금지) · https://www.woowahan.com/fonts
  - CDN 웹폰트(설치 파일에 미포함): Pretendard (SIL OFL 1.1) · Gmarket Sans (G마켓 무료 폰트, 사용·수정·재배포 가능, 파일 판매만 금지) · NanumSquareNeo/나눔고딕/나눔바른고딕/나눔명조 (NAVER, SIL OFL 1.1) · 마포꽃섬(마포구) · 경기천년제목(경기도) · Black Han Sans/Jua/Gowun Dodum/IBM Plex Sans KR/Noto Sans KR/JetBrains Mono/Outfit (Google Fonts, SIL OFL 1.1)
- **오픈소스 소프트웨어**
  - 런타임: Electron 45.8.2 (MIT) · React 19.3.1 / React DOM (MIT) · lucide-react 0.546.0 (ISC) · express 4.22.3 (MIT) · ws 8.23.4 (MIT) · dotenv 17.4.2 (BSD-2-Clause) · electron-updater 6.8.11 (MIT) · @google/genai 2.32.0 (Apache-2.0, Gemini API 선택 시에만) · firebase 13.5.1 (Apache-2.0, 일기장 선택형 클라우드 동기화 시에만)
  - 빌드 도구: electron-builder 26.18.0 (MIT) · javascript-obfuscator 5.12.3 (BSD-2-Clause) · Vite 8.4.6 (MIT) · TypeScript 7.1.2 (Apache-2.0) · Tailwind CSS 4.3.5 (MIT) · esbuild 0.28.2 (MIT) · tsx 4.23.16 (MIT)
  - 간접 포함 패키지의 버전·라이선스는 저장소의 package-lock.json 에 기록되어 있으며, 각 패키지의 LICENSE 파일에 전체 전문이 있습니다. (주된 라이선스: MIT · Apache-2.0 · ISC · BSD-2/3-Clause · MPL-2.0 · BlueOak-1.0.0 · 0BSD)
