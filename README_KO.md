# Restore

![README 조회수](https://visitor-badge.laobi.icu/badge?page_id=flynbird-cyber.Restore&left_text=README%20views) [![Git 클론 수](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fflynbird-cyber%2FRestore%2Fmain%2F.github%2Ftraffic%2Fclones.json&query=%24.message&label=Git%20clones&color=blue)](https://github.com/flynbird-cyber/Restore/blob/main/.github/traffic/clones.json) [![AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

**Stable Diffusion web UI** · **stable-diffusion-webui** · **Web UI** (AUTOMATIC1111, A1111, SD WebUI, Auto1111)용 확장 기능입니다.

**txt2img Gallery Recovery for Stable Diffusion web UI (AUTOMATIC1111).** 저장한 PNG와 내장 생성정보를 한 번에 최대 **5,000장**까지 txt2img 갤러리로 복원해 중단한 작업을 이어갈 수 있습니다.

[설치](#설치) · [업데이트](#restore-업데이트) · [첫 복원](#첫-복원) · [시연](#restore-201-시연) · [English](README.md)

[v2.01 릴리스 노트](https://github.com/flynbird-cyber/Restore/releases/tag/v2.01) · [상업 라이선스 문의](#개발자-및-문의) · [협업 문의 환영](#개발자-및-문의)

![저장 이미지 5,000장을 복원한 Restore Gallery에서 원본 미리보기와 아래쪽 썸네일 띠가 표시된 화면](docs/images/restore-v2.01/restored-gallery.webp)

*Windows 실측에서 저장 PNG 5,000장을 21.3초에 불러왔습니다. [측정 환경과 1.0.0 업데이트 검증](CHANGELOG_KO.md#검증).*

<a name="3-설치"></a>

## 설치

1. Stable Diffusion web UI를 실행합니다.
2. **Extensions** 탭 선택.
3. **Install from URL** 선택.
4. **URL for extension's git repository** 입력란에 `https://github.com/flynbird-cyber/Restore.git` 입력. 나머지 입력란은 공란으로 유지.
5. **Install** 버튼 클릭.
6. 설치 완료 후 **Installed** 탭 선택.
7. Restore가 설치되어 있고 활성화 체크박스가 선택되어 있는지 확인.
8. **Apply and restart UI**를 누르고 아래의 최초 기동 절차를 따릅니다.

### Restore 업데이트

1.0.0을 이미 설치했다면 아래 절차로 현재 설치본을 업데이트합니다.

1. **Extensions → Installed**에서 **Check for updates**를 누릅니다.
2. Restore 행에 **new commits**가 표시되면, 해당 행의 **Update** 열에서 체크박스가 선택되어 있는지 확인합니다.
3. **Apply and restart UI**를 누르고 아래의 최초 기동 절차를 따릅니다.

![업데이트 확인과 적용 후 재시작 버튼이 빨간색으로, new commits가 표시된 Restore 행이 노란색으로 강조된 Extensions 화면](docs/images/restore-v2.01/check-for-update.webp)

### 설치 또는 업데이트 직후 최초 기동

1. 터미널에 `Model loaded in …`이 다시 표시되면 약 5초 기다립니다.

   ![Web UI 터미널 하단의 Model loaded in 6.2s 문구가 노란 박스로 표시된 화면](docs/images/restore-v2.01/model-loaded.webp)

   *찾아야 할 줄은 터미널 하단의 노란 박스 안에 있습니다. 화면의 6.2초는 이 테스트에서 모델을 불러오는 데 걸린 시간입니다.*

2. Web UI 브라우저 탭과 WebUI를 실행한 터미널을 모두 닫고 WebUI를 다시 실행합니다.
3. 새 터미널에 `Model loaded in …`이 표시되면 다시 약 5초 기다립니다. 브라우저에서 WebUI를 연 뒤 한 번 새로고침합니다.
4. **txt2img** 탭에서 **Restore Gallery**가 보이면 작업을 시작합니다.

새로 설치하거나 업데이트한 직후 한 번만 이 절차를 진행하세요. 이후에는 평소처럼 WebUI를 실행해 사용하시면 됩니다. 시작 시 모델 로딩을 꺼 둔 경우에는 이 절차의 두 기동 모두에서 `Startup time:`이 표시된 뒤 약 5초 기다리세요.

### 설치 버전 확인

**txt2img**에서 **Restore Gallery → Restore on GitHub**를 펼치면 오른쪽에 **Current version 2.01**이 표시됩니다.

![Restore on GitHub 메뉴를 펼쳤을 때 오른쪽의 Current version 2.01이 노란색으로 표시된 화면](docs/images/restore-v2.01/installed-version.webp)

## 첫 복원

1. **txt2img** 탭 선택.
2. **Restore Gallery** 메뉴 열기.
3. **Image directory**에서 이미지 저장 경로를 확인합니다. 처음에는 WebUI에 설정된 이미지 출력 폴더를 표시합니다.
4. **Images to restore (1–5,000)**에 복원 장수를 입력하고 **Sort order**에서 **최신순(Newest first, 기본값)** 또는 **오래된순(Oldest first)**을 선택합니다.
   - 범위: 1~5,000장
   - 기본값: 1,000장
   - 최근 수정된 PNG를 최대 N개 골라 확인합니다. 생성정보가 내장되지 않은 PNG는 건너뛰므로 실제 복원 수는 설정값보다 적을 수 있습니다.
5. **Restore Images** 버튼 클릭.

   ![Restore Gallery에서 정렬과 복원 장수 입력칸이 노란색으로, Restore Images 버튼이 빨간색으로 표시된 화면](docs/images/restore-v2.01/restore-controls.webp)

6. 가로 썸네일 띠에서 이미지 선택 및 후속 작업 진행.

사용자 친화적 복원을 위해 가로 썸네일 띠 맨 왼쪽 이미지의 원본을 메인 미리보기에 바로 표시합니다. 기본값에서는 가장 최근 이미지가 열려 중단한 작업을 이어가기 쉽습니다. 오래된순을 선택하면 복원한 이미지 중 가장 오래된 이미지가 왼쪽에 표시됩니다. 정렬 방식을 바꾸려면 원하는 순서를 선택한 뒤 **Restore Images** 버튼을 다시 누르세요.

### 복원 진행률 읽기

**Restore Gallery** 안의 진행률 막대에서 현재 단계를 확인할 수 있습니다. Web UI 대기열을 켜 두면 이미지를 읽는 동안 예상 총 시간과 남은 시간이 갱신됩니다. **99%**에서는 갤러리에 이미지를 반영하고 있습니다. **100%**가 되면 메인 미리보기와 처음 보이는 썸네일이 준비되고, 실제 복원 장수와 소요 시간이 표시됩니다.

![이미지 읽기 25%에서 예상 총 시간과 남은 시간이 노란색으로 표시된 복원 진행률 화면](docs/images/restore-v2.01/restore-progress.webp)

<a name="5-갤러리-복원-후-활용"></a>

## 이미지 선택부터 결과 확인까지

갤러리 아래 **Upscale selected image (✨)**는 선택한 이미지에 Hires. fix를 실행하며 최초 이미지 생성 단계를 건너뜁니다.

1. **썸네일 띠에서 이미지를 고릅니다.** **Selected image**에서 선택한 위치를 확인하세요. 원하는 Hires. fix 옵션을 설정하고 갤러리 아래 빨간 원으로 표시된 **✨** 버튼을 누릅니다. 이 예시에서는 선택 사항인 ADetailer 확장도 사용했습니다.

   ![복원한 5,000장 중 64번째 이미지가 선택되어 있고 갤러리 아래 ✨ 확대 버튼이 빨간 원으로 표시된 화면](docs/images/restore-v2.01/selected-image-and-upscale.webp)

2. **미리보기 위 WebUI의 진행률을 확인합니다.** 이 예시에서 왼쪽 **Restore 100%**는 갤러리 복원이 끝났다는 뜻입니다. 미리보기 위 **74%**는 Hires. fix와 ADetailer 처리 진행률입니다. 얼굴 위의 파란 박스는 ADetailer가 검출한 영역입니다.

   ![왼쪽 복원 진행률은 100%, 미리보기 위 Web UI 진행률은 74%이며 ADetailer가 얼굴을 검출한 화면](docs/images/restore-v2.01/adetailer-progress.webp)

3. **같은 갤러리 위치에서 결과를 확인합니다.** Web UI 처리가 끝나고 갤러리가 갱신되면 이 예시에서는 **Selected image: 64 / 5000**이 그대로 표시됩니다.

   ![후처리 결과가 갤러리에 표시되고 선택 위치가 5,000장 중 64번째로 유지된 화면](docs/images/restore-v2.01/upscale-complete.webp)

**Selected image(선택 이미지)**는 복원된 썸네일 띠를 왼쪽부터 세어 표시합니다. 위 예시의 `64 / 5000`은 실제 복원한 5,000장 중 64번째 이미지를 뜻합니다.
**✨** 실행 후 확대 결과가 선택한 썸네일의 같은 위치에 표시됩니다. 썸네일 띠와 **Selected image(선택 이미지)**는 갤러리 이동에 맞춰 갱신됩니다.

복원한 이미지가 많을수록 **✨** 처리가 끝난 뒤 갤러리에 결과가 표시되기까지 더 오래 걸릴 수 있습니다. 정상적인 지연이니 갤러리가 갱신될 때까지 잠시 기다려 주세요.

<a name="시연-영상-demo"></a>

## Restore 2.01 시연

47초 영상에서 PNG 5,000장을 복원하는 과정을 볼 수 있습니다. 이어서 20장을 다시 복원한 뒤 선택한 이미지를 ✨로 확대하고 같은 위치에서 결과를 확인합니다. 처리 대기 구간은 줄였습니다.

https://github.com/user-attachments/assets/b1d1c62f-8343-456a-a623-62b19208cf0b

[MP4 내려받기 (47초 · 1.8MB)](https://raw.githubusercontent.com/flynbird-cyber/Restore/main/docs/media/restore-v2.01-demo.mp4)

<details>
<summary>구간별 안내</summary>

| 시점 | 볼 부분 |
| --- | --- |
| 0:00 | 복원 장수가 5,000인 상태에서 **Restore Images**를 누른 뒤 진행률이 100%에 도달하는 과정을 봅니다. |
| 0:17 | 확대 시연에 사용할 이미지 20장을 복원합니다. |
| 0:24 | 선택한 썸네일과 **Selected image(선택 이미지)**에 표시된 위치를 확인한 뒤 미리보기 아래 **✨**를 누릅니다. |
| 0:29 | 미리보기 위에서 Hires. fix와 ADetailer의 처리 진행률을 확인합니다. |
| 0:43 | 확대 결과가 같은 위치인 **11 / 20**에 표시됩니다. |

</details>

## 갤러리 복원 후 활용

txt2img 갤러리에서 생성정보를 확인하고 이미지를 전송·저장할 수 있습니다. 아래 후속 기능은 현재 WebUI와 확장 기능의 설정, 모델, 버전 및 호환성에 따라 작동합니다. Restore는 저장된 갤러리와 PNG 내장 생성정보를 불러오며, 후처리는 현재 설정으로 진행합니다.

<details>
<summary>Hires. fix와 ADetailer 처리 화면 더 보기</summary>

*Web UI 처리 진행률이 70%일 때의 미리보기입니다.*

![Hires. fix가 활성화된 상태에서 Web UI 처리가 70% 진행된 화면](docs/images/restore-v2.01/upscale-in-progress.webp)

*Web UI 처리가 91%일 때 나타난 얼굴 확대 미리보기입니다.*

![Web UI 처리 91%에서 얼굴이 크게 표시된 실시간 미리보기](docs/images/restore-v2.01/adetailer-live-preview.webp)

</details>

### 기본 갤러리 기능

- 이미지 열람 및 선택 (Image Preview)
- 생성정보 확인 (Generation Parameters)
- 이미지 변환 전송 (Send to img2img)
- 부분 수정 전송 (Send to Inpaint)
- 추가 후처리 전송 (Send to Extras)
- 이미지 저장 (Save)
- ZIP 압축 저장 (Save ZIP)
- 다운로드 (Download)
- 저장 폴더 열기 (Open Folder)

### Hires. fix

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

### Hires. fix 조건부 연동 기능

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

추가 생성 및 보정 기능은 현재 Web UI 설정값을 사용합니다.

## 호환성 및 문제 해결

- Stable Diffusion web UI (AUTOMATIC1111) v1.10.x 및 Gradio 3.41.x 기준으로 설계했습니다. 이 환경에서는 설치 후 기존 txt2img 갤러리에서 바로 복원할 수 있으며 추가 패키지가 필요하지 않습니다.
- Web UI를 `--no-gradio-queue` 옵션으로 실행해도 복원은 정상 작동합니다. 진행률 막대에는 시작과 최종 결과가 표시됩니다.
- 다른 버전의 호환성은 확인되지 않음.
- 생성 파라미터가 내장된 PNG 파일 지원.
- 생성 파라미터가 없는 PNG 파일은 복원 대상에서 제외.
- 파일의 최종 수정시간을 기준으로 최근 이미지 선정.
- 삭제되거나 저장되지 않은 이미지 복구 기능은 지원하지 않음.
- Web UI 전체 설정 복원 기능은 지원하지 않음.
- 원본 이미지 파일 수정 및 삭제 없음.
- 신뢰할 수 있는 로컬 사용자를 대상으로 설계.
- 신뢰할 수 없는 원격 사용자에게 노출하지 말 것.

- 설치 또는 업데이트 뒤 화면 표시가 어긋나면 [최초 기동 절차](#설치-또는-업데이트-직후-최초-기동)의 재기동과 브라우저 새로고침을 마칩니다.
- 예상보다 적게 복원됐다면 저장 폴더와 PNG에 내장된 생성정보를 확인하세요.

## 문제 제보

이 프로젝트는 GitHub Issues에서 버그 제보와 기능 요청을 받습니다. 사용 중인 호스트·확장 기능 버전, 재현 단계, 관련 로그를 함께 남겨 주세요. 코드는 개발자가 관리합니다. [버그 제보·기능 요청](https://github.com/flynbird-cyber/Restore/issues)

## 라이선스

- [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE)의 조건에 따라 사용, 수정, 재배포 및 상업적 사용이 가능합니다.
- **별도 상업 라이선스** — [개발자에게 문의](#개발자-및-문의)해 주세요.

Copyright © 2026 FOR_000

## 개발자 및 문의

[u/FOR_000](https://www.reddit.com/user/FOR_000/) · [for999dev@gmail.com](mailto:for999dev@gmail.com)

협업·자문·연구 문의를 환영합니다.

<a name="릴리즈-노트"></a>

[전체 변경 이력](CHANGELOG_KO.md)

## 관련 프로젝트

- [Visual Finisher](https://github.com/flynbird-cyber/Visual-Finisher/blob/main/README_KO.md) — **ComfyUI용 올인원 컨트롤 패널.** v3.21에서 이미지 생성, 저장 이미지 최대 20,000장 복원, 고른 이미지를 Hires fix와 ADetailer 슬롯 8개로 마무리하는 기능을 12개 언어로 제공합니다. ComfyUI 전용입니다.
- [기업·연구용 에디션](https://github.com/flynbird-cyber/Visual-Finisher/blob/main/README_KO.md#에디션) — 대규모 이미지 자료 검수를 위한 별도 설계 단계.

**별**(Star)을 눌러 주시면 더 좋은 확장 기능을 개발하는 데 힘이 됩니다.
