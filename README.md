# 예찬플레이스 (Yechan Place)

예찬 번역기(로컬)와 예찬일기를 하나로 묶은 Windows 데스크톱 앱 **예찬플레이스**의 공개 배포 저장소입니다.

- 이 저장소에는 소스 코드가 없습니다. 설치 파일과 자동 업데이트 정보만 [Releases](../../releases/latest)에 올라옵니다.
- 최신 버전은 Releases 탭에서 받을 수 있습니다.
  - `YechanPlace-Setup-<버전>.exe` — 설치본 (권장)
  - `YechanPlace-Portable-<버전>.exe` — 설치 없이 실행하는 포터블
  - `latest.yml` — 자동 업데이트 정보

## 최신 변경 요약 (v1.0.9)
- 일기장의 깨진 로고·사진 아이콘을 고치고, 상단 탭·버튼 글자를 4가지 테마 모두에서 또렷하게 보이도록 대비를 높였습니다.
- 상단 빨간 업데이트 배너가 화면 배율에 따라 잘리던 문제와 업데이트 진행률 글자 폰트를 고쳤습니다.
- 원본 언어와 도착 언어가 같으면(한국어→한국어 등 · 자동 감지 포함) 번역을 건너뛰고 들은 원문을 그대로 표시합니다.
- 설정이 길어지지 않도록 [관리자 도구]를 별도 탭으로 분리했고, [데이터 · 백업] 탭을 새로 두며 업데이트 탭은 업데이트 버튼과 패치노트만 남겼습니다.
- 홈 화면 아래에 [오늘 복습할 문제] · [수행평가 · 시험 D-day] · [공부 시작 플랜] 위젯을 추가했습니다. (전부 내 기기에만 저장)
- 가사가 없는 구간의 허밍·애드리브를 억지 글자 대신 ‘♪ 허밍 · 애드리브’ 보조 배지로 띄우는 옵션을 추가했습니다.
- 일기장에 PC 이동·포맷 대비 전체 백업(JSON)과 오늘의 기분·수면 1초 체크를 추가했습니다.
- 하단 자막 미리보기 글자가 실제 크기 기준으로 선명하게 보이도록 고쳤고, 유튜브 제목·채널명이 섞여도 가사를 찾도록 검색을 강화했습니다.
- 첫 번째로 재생한 곡을 고정해 다른 곡이 재생돼도 자동으로 넘어가지 않고 [전환]을 눌렀을 때만 바꾸며, 재생 중이 아닐 때는 지저분한 곡 제목을 숨깁니다.
- 로컬(No-API) 모드에서 가사 번역이 오류로 실패하던 문제를 고쳐, 로컬 AI로 끝까지 번역하고 실패한 부분만 다시 시도합니다.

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
