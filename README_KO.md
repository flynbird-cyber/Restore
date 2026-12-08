# Restore

**Stable Diffusion web UI** · **stable-diffusion-webui** · **Web UI** (AUTOMATIC1111, A1111, SD WebUI, Auto1111)용 확장 기능입니다.

[English](README.md) | 한국어

**별**(Star)을 눌러 주시면 더 좋은 확장 기능을 개발하는 데 힘이 됩니다.

## 📢 Restore 2.01 업데이트 예정

더 사용자 친화적인 Restore 업데이트가 곧 공개됩니다.

- **더 많은 이미지:** 한 번에 4,000장 ~ 5,000장까지 복원합니다 (기존 2,000장).
- **진행률 막대:** 복원 진행 상황을 실시간으로 보여 주고, 예상 총 시간과 남은 시간, 완료 후 실제 소요 시간을 표시합니다.
- **정렬 선택:** 복원 전에 최신순(기본값) 또는 오래된순을 고를 수 있습니다.
- **즉시 원본 표시:** 복원이 끝나면 맨 왼쪽 이미지가 원본으로 바로 열려, ✨를 바로 쓸 수 있습니다.
- **부드러운 썸네일:** 썸네일을 200장 단위로 불러오며, 다음 묶음을 준비하는 동안 "Creating thumbnails…" 상태를 표시합니다.
- **깔끔한 패널:** AUTOMATIC1111 테마를 따르는 간결한 한 줄 배치로 정리했습니다.

업데이트 방법은 공개 후 이곳에 안내하겠습니다.
그동안 1.0.0은 그대로 정상 작동합니다.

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

저장된 PNG 이미지 100장을 복원하고, 이미지를 선택하여 Hires. fix 및 ADetailer로 후속 작업을 진행합니다.

전설에 따르면 별 버튼을 누르면 복원의 신이 당신의 워크플로우를 축복하고 갤러리를 지켜 준다고 합니다. (물론 농담입니다!)

아래에서 Restore 시연 영상을 확인해 보세요.

https://github.com/user-attachments/assets/8f29bc15-23d5-4b40-ad38-addeec152114

## 1. 개발 목적

WebUI 재시작, 브라우저 종료 또는 오류 발생 시 txt2img 출력 갤러리가 초기화될 수 있습니다.

Restore는 저장된 PNG 이미지와 내장 생성정보를 기존 txt2img 출력 갤러리에 직접 복원하여 중단된 작업을 재개할 수 있도록 합니다.

## 2. 기능

- 최대 2,000장의 이미지 일괄 복원.
- 기존 txt2img 출력 갤러리에 직접 복원.
- PNG 내장 생성정보 복원.
- 별도의 갤러리 탭 불필요.
- 기본 이미지 출력 경로 자동 감지.
- 지정 폴더 및 하위 폴더 검색.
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
8. **Apply and restart UI** 버튼 클릭. WebUI가 자동으로 재시작됨.
9. **txt2img** 탭에서 **Restore saved txt2img gallery (PNG)** 메뉴 확인.

## 4. 사용법

1. **txt2img** 탭 선택.
2. **Restore saved txt2img gallery (PNG)** 메뉴 열기.
3. **Image directory**에서 이미지 저장 경로 확인.
4. **Last N images**에서 복원 수량 지정.
   - 범위: 1~2,000장
   - 기본값: 1,000장
   - 최근 수정된 PNG를 최대 N개 골라 확인합니다. 생성정보가 내장되지 않은 PNG는 건너뛰므로 실제 복원 수는 설정값보다 적을 수 있습니다.
5. **Restore PNGs to txt2img gallery** 버튼 클릭.
6. 복원된 갤러리에서 이미지 선택 및 후속 작업 진행.

## 5. 갤러리 복원 후 활용

txt2img 출력 갤러리는 이미지 열람 외에도 생성정보 확인, 이미지 전송, 고해상도 업스케일 및 후속 보정에 사용됩니다.

갤러리에서 이미지를 선택하고 하단의 **Upscale selected image (✨)** 버튼을 클릭하면 최초 이미지 생성 단계를 반복하지 않고 선택한 이미지에 Hires. fix를 실행할 수 있습니다.

다음은 해당 기능을 모르는 사용자를 위한 안내입니다. Restore의 필요성과 갤러리 복원 이후 기존 기능을 활용하는 방법을 설명합니다.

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
- 소스코드: Python, 132줄

## 10. 라이선스

GNU Affero General Public License v3.0 (AGPL-3.0).

라이선스 조건에 따라 자유롭게 사용, 수정 및 재배포할 수 있습니다.

자세한 내용은 [LICENSE](LICENSE) 파일을 참조하십시오.

Copyright © 2026 FOR_000
