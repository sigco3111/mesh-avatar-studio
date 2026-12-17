# 메시 아바타 스튜디오

일러스트 한 장에서 눈을 깜빡이고, 입을 움직이고, 고개를 돌리는 2D 메시 아바타를 만드는 도구입니다. 코딩 에이전트로 리그와 레이어를 준비하고, 로컬 편집기에서 윤곽과 움직임을 다듬습니다. 결과물은 `.mavatar`로 저장해 웹 앱에 삽입하거나 방송에 사용할 수 있습니다.

**[한국어 웹 데모](https://sigco3111.github.io/mesh-avatar-studio/)** · **[브라우저 플레이어](https://sigco3111.github.io/mesh-avatar-studio/play/)** · **[HTML 삽입 체험](https://sigco3111.github.io/mesh-avatar-studio/embed/)**

[English](README.en.md) · [日本語](README.ja.md) · [简体中文](README.zh.md) · [원작 저장소](https://github.com/shinshin86/mesh-avatar-studio)

## 브라우저에서 바로 체험

- 메인 데모에서 **미소**, **놀람**, **윙크**로 표정을 바꿔 보세요. **말하기**는 입 모양만 움직이며 소리가 나지 않습니다.
- **플레이어**에서 샘플 미코를 움직이거나 내 `.mavatar`를 엽니다. 카메라로 얼굴을 추적하거나 마이크로 입 모양을 움직일 수 있습니다. 카메라 영상, 마이크 음성, 가져온 아바타 파일은 브라우저 밖으로 업로드되지 않습니다.
- 플레이어에서 숫자 키 `1`~`8`은 표정, `Shift`+`1`~`8`은 저장한 조명 프리셋을 바꿉니다. 모바일에서는 화면의 조작 버튼을 누르세요.
- OBS에서는 플레이어의 아바타 화면을 **창 캡처**로 가져올 수 있습니다. 창 캡처에서 투명 배경을 유지할 수 없으므로 필요한 경우 초록색이나 파란색 배경과 크로마키를 사용하세요.
- GitHub Pages에는 메인 데모, 플레이어, HTML 삽입 체험이 올라갑니다. 프로젝트 폴더에 접근하는 **전체 편집기와 로컬 방송 모드**는 아래 방법으로 실행합니다.

## 실행 화면

![한국어 웹 데모에서 미코의 표정을 바꾸는 화면](docs/images/ko-landing.png)

![한국어 브라우저 플레이어에서 미코를 조작하는 모바일 화면](docs/images/ko-player-mobile.png)

![로컬 한국어 편집기에서 리그와 실시간 미리보기를 함께 보는 화면](docs/images/ko-editor.png)

## 로컬에서 편집기 실행

**Node.js 22.17 이상**과 **Git**이 필요합니다. 원작 설치 명령 대신 아래 저장소를 복제해야 이 한국어판이 설치됩니다.

```sh
git clone https://github.com/sigco3111/mesh-avatar-studio.git
cd mesh-avatar-studio
npm ci
npm run doctor
npm run dev
```

터미널에 표시되는 주소(예: `http://127.0.0.1:5173/`)를 여세요. 샘플 미코는 읽기 전용입니다. 편집 후 **복사하고 편집 계속하기**를 선택하면 별도의 프로젝트에서 작업할 수 있습니다. 레이어 재생성에는 `uv`와 Python이 필요하고, 에이전트가 포즈를 미리 검토할 때는 Playwright Chromium을 사용합니다. `npm run doctor`가 누락된 도구를 알려줍니다.

### 작업 순서

1. 투명 배경의 정면 PNG를 준비하고, Codex나 Claude Code에 [에이전트 가이드](docs/agent-guide.md)를 따라 리그와 레이어를 만들도록 요청합니다. 새 프로젝트는 `projects/` 아래에 둡니다.
2. 편집기에서 프로젝트를 열어 왼쪽에서 파츠를 고르고, 원본 이미지의 조절점을 움직인 뒤 오른쪽 미리보기에서 확인합니다. 윤곽을 바꾸면 **저장하고 레이어 다시 만들기**를 실행하세요.
3. **포즈 테스트**, **립싱크**, **교체 이미지** 도구에서 동작과 표정을 다듬습니다. 텍스트 립싱크 엔진은 원작과 같이 일본어 히라가나·가타카나 입력을 사용하며, 한글 텍스트 립싱크나 음성 합성은 추가하지 않았습니다.
4. **.mavatar 내보내기**를 선택합니다. 나중에 다시 편집하려면 원본 이미지를 포함하세요. 로컬 **방송** 화면에서는 OBS용 주소를 브라우저 소스로 사용할 수 있습니다.

## 개발 구조

| 경로 | 역할 |
| --- | --- |
| `src/editor/` | React·TypeScript 로컬 편집기와 리그 조절 UI |
| `src/live/`, `src/lighting/` | 카메라·마이크 기반 동작, 표정, 조명, OBS 송출 |
| `src/server/` | 개발 서버 전용 로컬 프로젝트와 방송 연결 |
| `packages/runtime/` | 브라우저에서 아바타를 움직이는 WebGL 런타임 |
| `packages/element/`, `packages/react/` | HTML 웹 컴포넌트와 React 래퍼 |
| `site/` | Vite로 빌드하는 한국어 기본 웹 데모, 플레이어, 삽입 체험 |
| `skills/create-avatar/` | 에이전트용 제작 절차. 원문 유지 |

`npm run build`는 로컬 앱의 프로덕션 빌드를, `npm run build:site`는 Pages용 `site/dist/`를 생성합니다. 런타임 API, 프로젝트 파일명, 리그 필드 키는 원작과 동일합니다. 자세한 내용은 [아바타 파일 형식](docs/format.md), [리그 필드](docs/rig-fields.md), [런타임 문서](packages/runtime/README.md)를 참고하세요.

## 원작과 라이선스

- 원작: [shinshin86/mesh-avatar-studio](https://github.com/shinshin86/mesh-avatar-studio), 코드: [MIT License](LICENSE) (© Yuki Shindo).
- 미코는 AITuber OnAir의 캐릭터입니다. © Yuki Shindo (AITuber OnAir). 샘플 이미지에는 MIT가 아닌 [미코 캐릭터 이용 지침](https://miko.aituberonair.com/#terms)이 적용됩니다. 이 프로젝트와 함께 사용할 수 있지만 소재 단독 또는 소재 모음으로는 재배포할 수 없습니다. 이 한국어판은 비공식 포크입니다.
- 얼굴·몸 추적: [MediaPipe](https://github.com/google-ai-edge/mediapipe) ([Apache License 2.0](vendor/mediapipe/LICENSE)). 한글 글꼴: Noto Sans KR 기반 한글 서브셋 ([SIL Open Font License 1.1](assets/fonts/OFL.txt)).
