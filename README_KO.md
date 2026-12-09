# Restore

**Stable Diffusion web UI** · **stable-diffusion-webui** · **Web UI** (AUTOMATIC1111, A1111, SD WebUI, Auto1111)용 확장 기능입니다.

[English](README.md) | 한국어

**별**(Star)을 눌러 주시면 더 좋은 확장 기능을 개발하는 데 힘이 됩니다.

## 📢 Restore 2.01 출시

저장된 PNG를 한 번에 **최대 5,000장**까지 txt2img 갤러리로 복원하고, 진행률을 확인하며 최신순 또는 오래된순으로 원본을 탐색할 수 있습니다.

[GitHub 릴리스](https://github.com/flynbird-cyber/Restore/releases/tag/v2.01) · [설치 방법](#3-설치) · [업데이트 방법](#restore-업데이트) · [첫 복원](#첫-복원) · [복원 이미지 확대](#이미지-선택부터-결과-확인까지) · [시연 영상](#restore-201-시연)

![저장 이미지 5,000장을 복원한 Restore Gallery에서 원본 미리보기와 아래쪽 썸네일 띠가 표시된 화면](docs/images/restore-v2.01/restored-gallery.webp)

*이번 Windows 실기 테스트에서는 저장된 PNG 5,000장을 21.3초에 복원했습니다. 첫 이미지의 원본이 미리보기에 열리고 썸네일 띠에서 이미지를 탐색할 수 있습니다.*

### Restore 2.01 시연

47초 영상에서 PNG 5,000장을 복원하는 과정을 볼 수 있습니다. 이어서 20장을 다시 복원한 뒤 선택한 이미지를 ✨로 확대하고 같은 위치에서 결과를 확인합니다. 처리 대기 구간은 줄였습니다.

[47초 시연 영상 내려받기 (MP4, 1.8 MB)](https://raw.githubusercontent.com/flynbird-cyber/Restore/main/docs/media/restore-v2.01-demo.mp4)

| 시점 | 볼 부분 |
| --- | --- |
| 0:00 | 복원 장수가 5,000인 상태에서 **Restore Images**를 누른 뒤 진행률이 100%에 도달하는 과정을 봅니다. |
| 0:17 | 확대 시연에 사용할 이미지 20장을 복원합니다. |
| 0:24 | 선택한 썸네일과 **Selected image(선택 이미지)**에 표시된 위치를 확인한 뒤 미리보기 아래 **✨**를 누릅니다. |
| 0:29 | 미리보기 위에서 Hires. fix와 ADetailer의 처리 진행률을 확인합니다. |
| 0:43 | 확대 결과가 같은 위치인 **11 / 20**에 표시됩니다. |

## 릴리즈 노트

<!-- 새 버전은 “버전 · YYYY-MM-DD” 형식으로 맨 위에 추가합니다. 개선, 추가, 변경, 수정 순서로 적고 해당 없는 분류는 생략합니다. -->

### v2.01 · 2026-12-09

#### 개선

- 한 번에 복원할 수 있는 최대 이미지 수를 2,000장에서 5,000장으로 늘렸습니다.
- 폴더를 훑으면서 지정한 수만큼 최근 수정된 파일만 보관합니다. 파일 32,000개 중 최근 4,000장을 고르는 시험에서 선별 시간이 0.657초에서 0.087초로 줄었습니다. 선택된 파일은 기존 방식과 일치했습니다.

#### 추가

- 최신순과 오래된순을 추가했습니다. 메인 미리보기에는 맨 왼쪽 썸네일의 원본이 열립니다.
- 장수 입력칸 오른쪽에 **Selected image(선택 이미지)**를 추가했습니다. 현재 정렬 순서에서 선택한 썸네일의 순번과 실제 복원 장수를 표시합니다.
- 복원 상태 아래에 접힌 **Restore on GitHub** 메뉴를 추가했습니다. 펼치면 농담과 **Visit GitHub** 버튼이 나타나고, 버튼을 누르면 Restore 저장소가 새 탭에서 열립니다.
- 복원 진행률 막대를 추가했습니다. 읽기 단계에서는 요청 장수를 기준으로 표시하고, 갤러리 반영 중에는 99%를 표시하고, 메인 원본과 첫 화면 썸네일이 준비되면 100%와 실제 복원 장수를 표시합니다. 읽는 동안 예상 총 시간과 남은 시간을, 완료 후 실제 소요 시간을 표시합니다. 생성정보가 없어 건너뛴 PNG가 있으면 상태 칸에 장수를 표시합니다. 진행률을 표시할 수 없는 환경에서도 복원할 수 있습니다.

#### 변경

- 오토 UI에 맞춰 복원 패널을 정리했습니다. 이미지 경로 입력칸은 오른쪽 끝까지 채우고, 높이를 줄인 Restore Images 버튼은 Generate와 같은 실행 버튼 색상을 사용합니다. 높이를 줄인 진행률 막대는 패널을 열면 회색 0%로 보이고, 진행된 부분이 진청색으로 채워집니다.

#### 수정

- 대량 복원 시 원본 한 장부터 열고 썸네일을 200장씩 준비하여 갤러리 표시 부하를 줄였습니다. 다음 묶음을 준비할 때 상태 줄에 Creating thumbnails…를 표시합니다.
- 오토 확대창에서 복원 이미지 열기와 이동에 원본 PNG를 사용합니다.
- Chrome의 자동 어둡게 기능을 켜도 복원 진행률 막대의 회색과 진청색을 유지합니다.
- 1.0.0에서 업그레이드할 때 저장된 복원 장수를 유지하고, WebUI 설정에 이전 슬라이더 상한이 남아 있어도 새 5,000장 한도를 적용합니다.
- 복원 장수 입력칸에 1~5,000장 범위를 표시합니다. 범위를 벗어나면 숫자를 일부 고치거나 입력값을 모두 지우고 다시 입력할 수 있습니다.

### v1.0.0 · 2026-11-26

#### 추가

- AUTOMATIC1111용 Restore 최초 공개.

## ComfyUI용 VISUAL FINISHER v2.05 출시

이 프로젝트에 관심을 가져주시고 Restore를 사용해 주셔서 대단히 감사합니다.

후처리 및 이미지 검수 전용 확장 도구인 **ComfyUI용 VISUAL FINISHER**의 무료 오픈소스 **일반판**(Standard Edition)을 출시했습니다. 지금 바로 받을 수 있습니다. 제 Reddit 게시물([u/FOR_000](https://www.reddit.com/user/FOR_000/))에서 받은 사용자 의견을 직접 반영해 갤러리 복원 한도를 2,000장에서 **저장 이미지 20,000장**으로 확대했습니다.

갤러리 복원과 후처리에 더해, 일반판의 Visual Finisher 패널에서도 단일 생성과 **Batch Count**(배치 횟수), **Batch Size**(배치 크기) 설정으로 워크플로우에 연결된 확장 기능을 함께 사용해 이미지를 생성할 수 있도록 만들었습니다. 이 기능을 구현하느라 출시가 늦어진 점, 너그러운 양해 부탁드립니다.

- **출시:** 한국시간 2026년 12월 3일 — v2.05 일반판
- **다운로드:** [Visual Finisher GitHub 저장소](https://github.com/flynbird-cyber/Visual-Finisher)에서만 받을 수 있습니다. · [v2.05 릴리스와 설치 ZIP](https://github.com/flynbird-cyber/Visual-Finisher/releases/tag/v2.05)

### 일반판 (무료 오픈소스)

- **대용량 갤러리 복원** 기능은 로컬 출력 폴더를 직접 스캔하여 클릭 한 번으로 **최대 20,000장의 저장 이미지**를 갤러리에 복원합니다. 장시간 연속 생성 작업 중에도 갤러리를 원활하게 탐색할 수 있습니다.
- **패널에서 이미지 생성** 기능으로 Visual Finisher 패널에서 바로 이미지를 생성할 수 있습니다. 단일 생성은 물론 **Batch Count**(배치 횟수)와 **Batch Size**(배치 크기)로 여러 장을 생성할 수 있으며, 워크플로우에 연결된 확장 기능을 함께 사용합니다.
- **직관적인 후처리 및 이미지 검수** 기능으로 워크플로우 내에서 선택한 이미지를 클릭 한 번으로 후처리하고, 처리 전후를 비교하고, 확대하여 검수할 수 있습니다.
- **갤러리 상태 유지** 기능은 Visual Finisher의 **Image Gallery(이미지 갤러리)** 탭으로 돌아왔을 때 마지막으로 본 페이지와 선택한 이미지를 유지합니다.

### 기업·연구용 에디션 (설계 단계)

대규모 이미지 자료를 관리하는 기관을 위한 별도 판입니다. 일반판의 규모를 키운 것이 아니라, 방대한 이미지 자료에서 필요한 결과를 찾고 검토할 수 있도록 처음부터 따로 설계한 구조입니다. 설계 목표는 **최대 200억 장의 이미지 항목**을 관리하는 것입니다. 일반판에는 포함되지 않습니다. 도입과 기술 자문은 `for999dev@gmail.com`으로 문의해 주십시오.

### 다운로드 및 저장소 안내

- **배포 및 다운로드** 일반판은 [Visual Finisher GitHub 저장소](https://github.com/flynbird-cyber/Visual-Finisher)에서만 받을 수 있습니다. 설치 안내는 해당 저장소의 README에 있습니다.
- **개발 및 커뮤니티 소식**은 [Reddit의 u/FOR_000](https://www.reddit.com/user/FOR_000/)에서 확인할 수 있습니다.
- **기업·연구 및 기술 자문 문의** 기업·연구용 도입과 기술 자문은 `for999dev@gmail.com`으로 문의해 주십시오.

기다려 주시고 성원해 주셔서 진심으로 감사합니다. 앞으로의 소식은 Visual Finisher 저장소와 이 README에 올리겠습니다.

### 출시 빌드 (v2.05)

![385장을 복원한 갤러리, 배치 생성 설정, 후처리 설정을 보여주는 Visual Finisher 패널](https://github.com/user-attachments/assets/46ca25fd-eb2c-4288-9eee-a839a54fa015)

*출시 빌드(`v2.05`)의 Visual Finisher 패널입니다. 저장 이미지 385장을 클릭 한 번으로 복원했고, 배치 생성과 후처리 설정을 한 화면에서 다룹니다.*

**시연 영상 보기(24초, MP4):** 갤러리를 복원하고, 선택한 이미지를 후처리한 뒤 처리 전후를 비교합니다.

https://github.com/user-attachments/assets/5589fc06-82ba-49ed-aa74-67aaec8acc5b

![Visual Finisher 패널에서 여러 장의 이미지를 생성하는 화면](https://github.com/user-attachments/assets/e197e136-3843-4a33-ae50-c1cb5c22b7a5)

*패널에서 **Batch Count**와 **Batch Size**로 바로 이미지를 생성합니다.*

![후처리 중 ADetailer 얼굴 실시간 미리보기와 진행률 표시](https://github.com/user-attachments/assets/145935a4-7499-4286-bf65-f8d4f9fb882a)

*선택한 이미지를 후처리하는 동안 ADetailer가 얼굴을 다듬는 과정을 실시간 미리보기로 확인합니다.*

![Save Image 노드 위 ComfyUI 선택 도구 모음의 Finish Selected Image 버튼](https://github.com/user-attachments/assets/add6bef5-93f9-47a0-b2be-4f3d065e9ad2)

*Save Image 노드에서 이미지를 고르고 **✦ Finish Selected Image**를 누르면 ComfyUI 캔버스에서 바로 후처리합니다.*

---

AUTOMATIC1111 Stable Diffusion WebUI용 txt2img 갤러리 복원 확장 프로그램입니다.

## 시연 영상 (Demo)

### 기존 100장 시연

저장된 PNG 이미지 100장을 복원하고, 이미지를 선택하여 Hires. fix 및 ADetailer로 후속 작업을 진행합니다.

전설에 따르면 별 버튼을 누르면 복원의 신이 당신의 워크플로우를 축복하고 갤러리를 지켜 준다고 합니다. (물론 농담입니다!)

아래에서 Restore 시연 영상을 확인해 보세요.

https://github.com/user-attachments/assets/8f29bc15-23d5-4b40-ad38-addeec152114

## 1. 개발 목적

WebUI 재시작, 브라우저 종료 또는 오류 발생 시 txt2img 출력 갤러리가 초기화될 수 있습니다.

Restore는 저장된 PNG 이미지와 내장 생성정보를 기존 txt2img 출력 갤러리에 직접 복원하여 중단된 작업을 재개할 수 있도록 합니다.

## 2. 기능

- 최대 5,000장의 이미지 일괄 복원.
- 기존 txt2img 출력 갤러리에 직접 복원.
- PNG 내장 생성정보 복원.
- 별도의 갤러리 탭 불필요.
- 기본 이미지 출력 경로 자동 감지.
- 지정 폴더와 하위 폴더를 한 번 훑으면서 최근 수정된 PNG를 선별.
- 원본 PNG 파일 참조 방식.
- 원본 이미지 재생성, 수정 및 삭제 없음.
- 지원 환경에서 추가 종속 프로그램 불필요.
- 무료 사용.

## 3. 설치

1. AUTOMATIC1111 WebUI 실행.
2. **Extensions** 탭 선택.
3. **Install from URL** 선택.
4. **URL for extension's git repository** 입력란에 `https://github.com/flynbird-cyber/Restore.git` 입력. 나머지 입력란은 공란으로 유지.
5. **Install** 버튼 클릭.
6. 설치 완료 후 **Installed** 탭 선택.
7. Restore가 설치되어 있고 활성화 체크박스가 선택되어 있는지 확인.
8. **Apply and restart UI**를 누르고 아래의 최초 기동 절차를 따릅니다.

### Restore 업데이트

1. **Extensions → Installed**에서 **Check for updates**를 누릅니다.
2. Restore 행에 **new commits**가 표시되면, 해당 행의 **Update** 열에서 체크박스가 선택되어 있는지 확인합니다.
3. **Apply and restart UI**를 누르고 아래의 최초 기동 절차를 따릅니다.

![업데이트 확인과 적용 후 재시작 버튼이 빨간색으로, new commits가 표시된 Restore 행이 노란색으로 강조된 Extensions 화면](docs/images/restore-v2.01/check-for-update.webp)

### 설치 또는 업데이트 직후 최초 기동

1. 터미널에 `Model loaded in …`이 다시 표시되면 약 5초 기다립니다.

   ![WebUI 터미널 하단의 Model loaded in 6.2s 문구가 노란 박스로 표시된 화면](docs/images/restore-v2.01/model-loaded.webp)

   *찾아야 할 줄은 터미널 하단의 노란 박스 안에 있습니다. 화면의 6.2초는 이 테스트에서 모델을 불러오는 데 걸린 시간입니다.*

2. WebUI 브라우저 탭과 WebUI를 실행한 터미널을 모두 닫고 WebUI를 다시 실행합니다.
3. 새 터미널에 `Model loaded in …`이 표시되면 다시 약 5초 기다립니다. 브라우저에서 WebUI를 연 뒤 한 번 새로고침합니다.
4. **txt2img** 탭에서 **Restore Gallery**가 보이면 작업을 시작합니다.

새로 설치하거나 업데이트한 직후 한 번만 이 절차를 진행하세요. 이후에는 평소처럼 WebUI를 실행해 사용하시면 됩니다. 시작 시 모델 로딩을 꺼 둔 경우에는 이 절차의 두 기동 모두에서 `Startup time:`이 표시된 뒤 약 5초 기다리세요.

### 설치 버전 확인

**txt2img**에서 **Restore Gallery → Restore on GitHub**를 펼치면 오른쪽에 **Current version 2.01**이 표시됩니다.

![Restore on GitHub 메뉴를 펼쳤을 때 오른쪽의 Current version 2.01이 노란색으로 표시된 화면](docs/images/restore-v2.01/installed-version.webp)

## 4. 사용법

### 첫 복원

1. **txt2img** 탭 선택.
2. **Restore Gallery** 메뉴 열기.
3. **Image directory**에서 이미지 저장 경로 확인.
4. **Images to restore (1–5,000)**에 복원 장수를 입력하고 **Sort order**에서 **최신순(Newest first, 기본값)** 또는 **오래된순(Oldest first)**을 선택합니다.
   - 범위: 1~5,000장
   - 기본값: 1,000장
   - 최근 수정된 PNG를 최대 N개 골라 확인합니다. 생성정보가 내장되지 않은 PNG는 건너뛰므로 실제 복원 수는 설정값보다 적을 수 있습니다.
5. **Restore Images** 버튼 클릭.

   ![Restore Gallery에서 정렬과 복원 장수 입력칸이 노란색으로, Restore Images 버튼이 빨간색으로 표시된 화면](docs/images/restore-v2.01/restore-controls.webp)

6. 가로 썸네일 띠에서 이미지 선택 및 후속 작업 진행.

사용자 친화적 복원을 위해 가로 썸네일 띠 맨 왼쪽 이미지의 원본을 메인 미리보기에 바로 표시합니다. 기본값에서는 가장 최근 이미지가 열려 중단한 작업을 이어가기 쉽습니다. 오래된순을 선택하면 복원한 이미지 중 가장 오래된 이미지가 왼쪽에 표시됩니다. 정렬 방식을 바꾸려면 원하는 순서를 선택한 뒤 **Restore Images** 버튼을 다시 누르세요.

**Selected image(선택 이미지)**는 복원된 썸네일 띠를 왼쪽부터 세어 표시합니다. 아래 예시의 `64 / 5000`은 실제 복원한 5,000장 중 64번째 이미지를 뜻합니다.
**✨** 실행 후 확대 결과가 선택한 썸네일의 같은 위치에 표시됩니다. 썸네일 띠와 **Selected image(선택 이미지)**는 갤러리 이동에 맞춰 갱신됩니다.

복원한 이미지가 많을수록 **✨** 처리가 끝난 뒤 갤러리에 결과가 표시되기까지 더 오래 걸릴 수 있습니다. 정상적인 지연이니 갤러리가 갱신될 때까지 잠시 기다려 주세요.

### 복원 진행률 읽기

**Restore Gallery** 안의 진행률 막대에서 현재 단계를 확인할 수 있습니다. WebUI 대기열을 켜 두면 이미지를 읽는 동안 예상 총 시간과 남은 시간이 갱신됩니다. **99%**에서는 갤러리에 이미지를 반영하고 있습니다. **100%**가 되면 메인 미리보기와 처음 보이는 썸네일이 준비되고, 실제 복원 장수와 소요 시간이 표시됩니다.

![이미지 읽기 25%에서 예상 총 시간과 남은 시간이 노란색으로 표시된 복원 진행률 화면](docs/images/restore-v2.01/restore-progress.webp)

## 5. 갤러리 복원 후 활용

txt2img 출력 갤러리는 이미지 열람 외에도 생성정보 확인, 이미지 전송, 고해상도 업스케일 및 후속 보정에 사용됩니다.

갤러리에서 이미지를 선택하고 하단의 **Upscale selected image (✨)** 버튼을 클릭하면 최초 이미지 생성 단계를 반복하지 않고 선택한 이미지에 Hires. fix를 실행할 수 있습니다.

다음은 해당 기능을 모르는 사용자를 위한 안내입니다. Restore의 필요성과 갤러리 복원 이후 기존 기능을 활용하는 방법을 설명합니다.

### 이미지 선택부터 결과 확인까지

1. **썸네일 띠에서 이미지를 고릅니다.** **Selected image**에서 선택한 위치를 확인하세요. 원하는 Hires. fix 옵션을 설정하고 갤러리 아래 빨간 원으로 표시된 **✨** 버튼을 누릅니다. 이 예시에서는 선택 사항인 ADetailer 확장도 사용했습니다.

   ![복원한 5,000장 중 64번째 이미지가 선택되어 있고 갤러리 아래 ✨ 확대 버튼이 빨간 원으로 표시된 화면](docs/images/restore-v2.01/selected-image-and-upscale.webp)

2. **미리보기 위 WebUI의 진행률을 확인합니다.** 이 예시에서 왼쪽 **Restore 100%**는 갤러리 복원이 끝났다는 뜻입니다. 미리보기 위 **74%**는 Hires. fix와 ADetailer 처리 진행률입니다. 얼굴 위의 파란 박스는 ADetailer가 검출한 영역입니다.

   ![왼쪽 복원 진행률은 100%, 미리보기 위 WebUI 진행률은 74%이며 ADetailer가 얼굴을 검출한 화면](docs/images/restore-v2.01/adetailer-progress.webp)

3. **같은 갤러리 위치에서 결과를 확인합니다.** WebUI 처리가 끝나고 갤러리가 갱신되면 이 예시에서는 **Selected image: 64 / 5000**이 그대로 표시됩니다.

   ![후처리 결과가 갤러리에 표시되고 선택 위치가 5,000장 중 64번째로 유지된 화면](docs/images/restore-v2.01/upscale-complete.webp)

<details>
<summary>Hires. fix와 ADetailer 처리 화면 더 보기</summary>

*WebUI 처리 진행률이 70%일 때의 미리보기입니다.*

![Hires. fix가 활성화된 상태에서 WebUI 처리가 70% 진행된 화면](docs/images/restore-v2.01/upscale-in-progress.webp)

*WebUI 처리가 91%일 때 나타난 얼굴 확대 미리보기입니다.*

![WebUI 처리 91%에서 얼굴이 크게 표시된 실시간 미리보기](docs/images/restore-v2.01/adetailer-live-preview.webp)

</details>

### 5.1. 기본 갤러리 기능

- 이미지 열람 및 선택 (Image Preview)
- 생성정보 확인 (Generation Parameters)
- 이미지 변환 전송 (Send to img2img)
- 부분 수정 전송 (Send to Inpaint)
- 추가 후처리 전송 (Send to Extras)
- 이미지 저장 (Save)
- ZIP 압축 저장 (Save ZIP)
- 다운로드 (Download)
- 저장 폴더 열기 (Open Folder)

### 5.2. Hires. fix

- 고해상도 업스케일 (Upscaler)
- 프롬프트 지정 (Hires Prompt)
- 네거티브 프롬프트 지정 (Hires Negative Prompt)
- 체크포인트 지정 (Hires Checkpoint)
- 샘플러 지정 (Hires Sampler)
- 스케줄러 지정 (Hires Scheduler)
- 디노이징 강도 조절 (Denoising Strength)
- 업스케일 배율 조절 (Upscale by)
- 목표 해상도 지정 (Resize Width/Height)
- 고해상도 생성 스텝 조절 (Hires Steps)
- 추가 네트워크 적용 (LoRA)
- 원본 시드 자동 재사용 (Seed)

### 5.3. Hires. fix 조건부 연동 기능

| 기능 | 적용 조건 및 설정 |
| --- | --- |
| Variation Seed | 원본 이미지에 변형 시드가 기록되어 있고 Variation Strength가 0보다 큰 경우 적용. |
| Variation Strength | 현재 UI에서 변형 강도 지정. |
| Seed Resize | 현재 UI에서 시드 기준 해상도 지정. |
| Refiner | 리파이너 모델 및 전환 시점 지정. 적용 단계를 Second pass 또는 Both passes로 설정. |
| ADetailer | 확장 프로그램 활성화. 검출 모델, 보정 프롬프트 및 디노이징 강도 지정. 검출된 영역에 보정 적용. |
| ControlNet | 확장 프로그램 활성화. 제어 이미지, 전처리기 및 호환 모델 지정. 적용 단계를 High res only 또는 Both로 설정. |
| FreeU | 확장 프로그램 활성화. 호환 모델, Backbone Scale, Skip Scale 및 적용 스텝 범위 지정. |
| Dynamic Prompts | 확장 프로그램 활성화. 기본 프롬프트에 가변 구문 또는 와일드카드 입력. Hires Prompt를 비워 두거나 기본 프롬프트와 동일하게 설정. |

필요한 기능과 파라미터를 설정하고 복원된 갤러리에서 이미지를 선택한 후 **✨ 버튼**을 클릭합니다.

추가 생성 및 보정 기능은 현재 WebUI 설정값을 사용합니다.

## 6. 지원 범위

제5항의 기능은 AUTOMATIC1111 및 관련 확장 프로그램에서 제공하는 기능이며, Restore가 자체적으로 구현하거나 제어하는 기능이 아닙니다.

해당 내용은 Restore의 필요성과 갤러리 복원 이후의 활용 방법을 설명하기 위한 사용 안내입니다.

개별 기능의 작동 여부는 AUTOMATIC1111 및 해당 확장 프로그램의 버전, 설정, 모델 및 호환성에 따릅니다. Restore는 해당 기능의 정상 작동을 보장하지 않습니다.

Restore는 과거 확장 프로그램의 모든 설정값을 자동으로 복원하지 않습니다.

## 7. 호환성 및 제한사항

- AUTOMATIC1111 v1.10.x 및 Gradio 3.41.x 기준으로 설계.
- A1111을 `--no-gradio-queue` 옵션으로 실행하면 진행률 막대에 시작과 최종 결과가 표시되며 중간 진행률은 실시간으로 갱신되지 않습니다.
- 다른 버전의 호환성은 확인되지 않음.
- 생성 파라미터가 내장된 PNG 파일 지원.
- 생성 파라미터가 없는 PNG 파일은 복원 대상에서 제외.
- 파일의 최종 수정시간을 기준으로 최근 이미지 선정.
- 삭제되거나 저장되지 않은 이미지 복구 기능은 지원하지 않음.
- WebUI 전체 설정 복원 기능은 지원하지 않음.
- 원본 이미지 파일 수정 및 삭제 없음.
- 신뢰할 수 있는 로컬 사용자를 대상으로 설계.
- 신뢰할 수 없는 원격 사용자에게 노출하지 말 것.

## 8. Issues

Restore 자체에 관한 오류 및 기능 개선 요청은 GitHub Issues를 통해 접수합니다.

## 9. 개발자

- 개발자: FOR_000 (Reddit: u/FOR_000)
- 지역: 대한민국 서울 (Seoul, Republic of Korea)
- 소스코드: Python 392줄, JavaScript 496줄, CSS 196줄

## 10. 라이선스

GNU Affero General Public License v3.0 (AGPL-3.0).

라이선스 조건에 따라 자유롭게 사용, 수정 및 재배포할 수 있습니다.

자세한 내용은 [LICENSE](LICENSE) 파일을 참조하십시오.

Copyright © 2026 FOR_000
