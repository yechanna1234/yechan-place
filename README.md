# 예찬플레이스 (Yechan Place)

예찬 번역기(로컬) · 예찬일기 · 공부도우미 · 수행평가 도우미 · 예찬짐을 하나로 묶은 Windows 데스크톱 앱 **예찬플레이스**의 공개 배포 저장소입니다.

- 이 저장소에는 소스 코드가 없습니다. 설치 파일과 자동 업데이트 정보만 [Releases](../../releases/latest)에 올라옵니다.
- 최신 버전은 Releases 탭에서 받을 수 있습니다.
  - `YechanPlace-Setup-<버전>.exe` — 설치본 (권장)
  - `YechanPlace-Portable-<버전>.exe` — 설치 없이 실행하는 포터블
  - `latest.yml` — 자동 업데이트 정보

## 최신 변경 요약 (v1.2.1)
- 홈 ⚙ 설정을 누르면 설정 화면이 바로 열립니다. (홈 카드가 남아 설정이 화면 아래로 밀리던 문제를 고쳤습니다.)
- 홈 하단 공부 위젯 4개(오늘 컨디션 · 오늘 복습할 문제 · 수행평가·시험 D-day · 공부 시작 플랜)가 전체 폭 4열로 깔끔하게 배치됩니다.
- 번역기 가사 모드 설명 문구가 따뜻한 다크 테마에서 보이지 않던 문제를 고치고, 4개 테마에서 안내문·배지·번역 시작 버튼 등 작은 글씨의 대비를 높였습니다.
- 예찬짐 자세 가이드의 호흡 값이 줄바꿈되며 겹치던 문제를 고쳤습니다.
- 1024×720 창에서도 번역기 화면이 잘리지 않게 정리했습니다.
- 가사 모드 알림 문구 잘림을 고치고, 쓰지 않던 예전 설정 화면을 정리했습니다.
- 첫 실행 튜토리얼이 앱을 다시 켜도 또 뜨던 문제를 고쳤습니다. 한 번 완료하거나 건너뛰면 설정 파일에 영구 저장되어 다시 자동으로 뜨지 않고, 설정의 [다시 보기]로 언제든 볼 수 있습니다.
- 자세 가이드 애니메이션이 다른 탭이나 숨김 상태에서 멈추도록 해 CPU·GPU 사용을 줄였고, 홈 주기 갱신은 내용이 바뀐 경우에만 화면을 다시 그립니다.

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
