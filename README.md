# 예찬플레이스 (Yechan Place)

예찬 번역기(로컬) · 예찬일기 · 공부도우미 · 수행평가 도우미 · 예찬짐을 하나로 묶은 Windows 데스크톱 앱 **예찬플레이스**의 공개 배포 저장소입니다.

- 이 저장소에는 소스 코드가 없습니다. 설치 파일과 자동 업데이트 정보만 [Releases](../../releases/latest)에 올라옵니다.
- 최신 버전은 Releases 탭에서 받을 수 있습니다.
  - `YechanPlace-Setup-<버전>.exe` — 설치본 (권장)
  - `YechanPlace-Portable-<버전>.exe` — 설치 없이 실행하는 포터블
  - `latest.yml` — 자동 업데이트 정보

## 최신 변경 요약 (v1.2.0)
- 영어 영상 번역 문제를 고쳤습니다 — 원본 언어를 “한국어”, 도착 언어를 “자동 (한↔영)”으로 둬도 영어 문장은 항상 한국어로 번역되고, 영어 원문이 그대로 나오거나 “번역 중…”에서 멈추지 않습니다. 긴 영어 문장은 나눠서 번역하고, 1~2글자 깨진 조각은 자막으로 띄우지 않습니다.
- 설정 상단 탭이 겹치거나 잘리지 않게 고치고 활성 탭 글자를 더 또렷하게 바꿨습니다. 홈 상단의 중복 집 아이콘도 뺐습니다.
- [고급 · 전체 자막 스타일]을 항상 펼쳐 보이게 하고 버튼에 글자 라벨을 붙였습니다. 툴팁은 화면 밖으로 잘리지 않습니다.
- 예찬일기의 온보딩·개인정보 안내 등 모든 화면이 어두운 테마에서도 또렷하게 읽힙니다.
- 하단 자막 미리보기의 어색한 줄바꿈과 최근 자막 기록의 거의 같은 문장을 하나로 정리했습니다.
- 번역기 가사 모드에 미니 리모컨 바, 가사 줄 ★ 북마크(공부도우미 복습 연동), 게임 모드 프로필을 추가했습니다.
- 공부도우미 — 학사일정 이미지/표로 자동 D-day, 최소 1문제 스트릭, 세특 문장 다듬기.
- 예찬짐 — 오늘 운동 기록(세트·무게 자동 기억 + 증량 제안), 오운완 요약 카드(이미지 저장·복사), 목·어깨 3분 스트레칭.
- 일기장 — 이번 달 감정 달력 색상 뷰, 개발한 날 자동 모음, 4자리 PIN 잠금(기기 내 보관).
- 새 앱 [수행평가 도우미] — 안내지·기준표를 넣으면 초안, 제출 전 체크리스트, 100점/감점 루브릭을 만들어 줍니다.
- 홈 — 전체 통합 튜토리얼, 원클릭 통합 백업 ZIP 내보내기/가져오기, 오늘 컨디션 연동 카드, 알림 센터.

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
