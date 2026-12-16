# YOU IN? 공식 홈페이지

친구와 함께하는 소셜 파티 게임 YouIN의 공개 소개, 개인정보처리방침, 사용자 지원 사이트입니다. Android 앱은 [Google Play](https://play.google.com/store/apps/details?id=com.haroldsoul.youin)에서 설치할 수 있습니다. iOS 설치 링크는 공개 페이지를 확인한 후 추가합니다.

- 공개 사이트: **https://haroldsoul.github.io/youin.github.io/**
- 공개 저장소: https://github.com/HaroldSoul/youin.github.io
- 정책: https://haroldsoul.github.io/youin.github.io/privacy/
- 지원: https://haroldsoul.github.io/youin.github.io/support/
- 영어: https://haroldsoul.github.io/youin.github.io/en/

저장소 이름이 `youin.github.io`여도 `https://youin.github.io`가 생기는 것은 아닙니다. 이 저장소는 `HaroldSoul` 계정의 **프로젝트 Pages 사이트**이며 기본 경로는 `/youin.github.io/`입니다.

## 구성과 관리

순수 HTML / CSS / JavaScript입니다. 패키지 설치, 프레임워크, 번들러, 빌드 명령은 필요하지 않습니다. 완성된 HTML을 그대로 배포합니다. 외부 폰트, 분석 도구, 광고 SDK를 홈페이지에서 불러오지 않습니다.

| 파일 | 역할 |
| --- | --- |
| `index.html`, `en/index.html` | 한국어 / 영어 홈페이지 |
| `privacy/index.html`, `en/privacy/index.html` | 정책 전문 (한·영 함께 수정) |
| `support/index.html`, `en/support/index.html` | FAQ 및 문의 안내 |
| `404.html` | 잘못된 중첩 주소에서도 동작하는 한·영 안내 |
| `assets/homepage.css`, `assets/homepage.js` | 홈 레이아웃, 스크롤 연출, 게임 탭과 영상 재생 |
| `assets/styles.css` | 지원, 정책, 404 페이지의 공통 스타일 |
| `assets/language.js` | 시스템 언어 및 저장된 선호 언어 선택 |
| `assets/site.js` | 언어 전환 시 위치 유지, 스토어 및 문의 링크 적용 |
| **`assets/config.js`** | **설치 링크, 제안·신고 폼과 승인된 지원 이메일** |
| `assets/app-icon.svg`, `.png` | 사용자가 공개 사용을 승인한 앱 아이콘 |
| `assets/favicon-32.png`, `apple-touch-icon.png` | 앱 아이콘에서 크기 변환한 사이트 아이콘 |
| `assets/screenshots/` | 승인된 게임 화면 및 영상 포스터 |
| `assets/motion/` | 소개 및 게임 탭용 무음 클립. 원본과 사용 범위는 폴더 내 README 참조 |
| `assets/og-ko.jpg`, `assets/og-en.jpg` | 공유 미리보기. `docs/share-cards.html`과 `#en`을 1200 × 630으로 캡처합니다. 예전 `og-card.png` 주소에는 한국어판을 제공합니다. |
| `sitemap.xml`, `robots.txt` | 공개 페이지 목록 및 크롤링 안내 |
| `.github/ISSUE_TEMPLATE/` | 일반 지원용 Issue 선택 화면 설정 |
| `.github/workflows/pages.yml` | `main` 푸시 시 GitHub Pages 배포 |

JavaScript를 끄면 다섯 게임의 설명이 차례로 보입니다. 한국어 기본 경로에서는 저장한 언어 또는 브라우저 언어를 따르고, `/en/` 경로는 영어로 열립니다. `?lang=ko`와 `?lang=en`이 우선합니다. KO/EN 전환 시 선택한 게임과 정책 목차 위치를 유지합니다.

홈페이지는 카메라나 마이크 권한을 요청하지 않습니다. 앱의 광고·분석·오류 진단과 웹사이트의 언어 저장은 별개입니다. 기능이나 SDK가 바뀌면 양쪽 언어의 정책과 FAQ, 스토어 정보를 대조합니다.

## 설치 및 문의 링크

`assets/config.js`와 한·영 HTML의 기본 링크를 함께 수정합니다. 설치 링크는 각 페이지의 언어를 사용합니다. 지원 이메일, 버그 신고와 게임 요청 양식은 앱의 MY → 설정과 동일합니다. 지원 이메일은 `mailto:`로 연결하며 얼굴 사진·카메라 영상·비밀번호 등 민감한 정보를 보내지 말라는 안내를 유지합니다.

## 로컬 확인

저장소 폴더에서 다음을 실행하고 `http://localhost:8000/`을 엽니다.

```sh
python3 -m http.server 8000
```

프로젝트 경로를 재현하려면 이 공개 저장소만 임시 폴더 아래 `youin.github.io` 이름으로 연결합니다. 비공개 앱 저장소를 서버 루트에 넣지 마세요.

```sh
preview_dir=$(mktemp -d)
ln -s "$PWD" "$preview_dir/youin.github.io"
python3 -m http.server 8001 --directory "$preview_dir"
```

`http://localhost:8001/youin.github.io/`에서 확인합니다. 기본 Python 서버는 미등록 경로에 사용자 정의 404를 적용하지 않으므로 `404.html`을 직접 확인하고, 실제 배포에서는 존재하지 않는 중첩 경로로 404 상태/문서/링크를 검증합니다.

## 배포

1. 홈페이지 파일을 수정하고 로컬에서 모바일·데스크톱, 한국어·영어, 정책·지원, 키보드와 링크를 확인합니다.
2. 수정 브랜치에서 PR을 열고 검토 후 `main`에 병합합니다.
3. GitHub 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정합니다.
4. `Deploy official website to GitHub Pages` 워크플로 성공과 실제 공개 URL을 확인합니다.

워크플로는 `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `assets/`, `privacy/`, `support/`, `en/`을 배포합니다. 향후 `CNAME` 또는 프로젝트 전용 파일이 있으면 함께 포함합니다. README, 문서, 예제 파일, 로컬 캡처는 배포 아티팩트에서 제외합니다. 공개 Git 저장소에 커밋한 파일 자체는 누구나 볼 수 있으므로 비밀키·개인정보·미승인 자산을 커밋하지 마세요.

## AdMob app-ads.txt

AdMob Publisher ID `pub-2220559415412771`을 사용한 실제 `app-ads.txt`는 계정 루트 Pages 저장소 `HaroldSoul/HaroldSoul.github.io`에서 관리합니다.

```text
google.com, pub-2220559415412771, DIRECT, f08c47fec0942fa0
```

공개 파일은 **https://haroldsoul.github.io/app-ads.txt** 에서 확인할 수 있습니다. 앱 ID (`ca-app-pub-...~...`)나 광고 단위 ID는 포함하지 않습니다. 이 YouIN 프로젝트 저장소에는 실제 `app-ads.txt`를 중복 게시하지 않습니다.

현재 사이트 hostname은 `haroldsoul.github.io`입니다. AdMob이 개발자 웹사이트에서 일반적으로 확인할 위치는 **https://haroldsoul.github.io/app-ads.txt**입니다. **https://haroldsoul.github.io/youin.github.io/app-ads.txt 만 만들면 hostname 루트의 인증을 해결한 것이 아닙니다.**

계정 루트 Pages의 `main` 브랜치 저장소 루트에 파일을 두고 HTTPS 응답을 확인했습니다. 이 저장소는 YouIN 프로젝트 Pages만 관리합니다. 공식 참고: [AdMob app-ads.txt 설정](https://support.google.com/admob/answer/9363762?hl=en).

### Publisher ID와 도메인 결정 후 체크리스트

- [x] AdMob Publisher ID를 계정 루트 `app-ads.txt`에 반영한다.
- [x] 계정 루트 Pages를 제공 위치로 확정한다.
- [x] hostname 루트 `/app-ads.txt`의 200 일반 텍스트 응답을 확인한다.
- [ ] App Store / Google Play의 개발자 웹사이트를 해당 도메인으로 설정하고 반영을 확인한다.
- [ ] AdMob에서 크롤링/인증 상태를 확인한다. 웹파일 게시와 AdMob 인증 완료를 구분한다.
- [ ] 앱을 업데이트할 때 광고 SDK, UMP 화면, 연령 설정과 정책·스토어 공개 내용을 대조한다.

## 커스텀 도메인으로 이전할 때

GitHub Pages의 Custom domain과 DNS를 설정한 뒤 HTTPS를 활성화합니다. [GitHub 공식 안내](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)를 따르고, HTTPS 공개 응답을 검증하세요.

일반 페이지의 내부 링크, 언어 링크, 자산 참조는 상대 경로이므로 도메인 루트에서도 동작합니다. 다음 절대 URL은 함께 갱신해야 합니다.

- 각 HTML의 canonical, `og:url`, `og:image`
- `sitemap.xml`의 모든 URL과 `robots.txt`의 Sitemap URL
- `404.html`의 기본 `<base href="/youin.github.io/">`를 `/`로 변경 (JavaScript 비활성 환경까지 지원). 현재 스크립트도 커스텀 hostname의 루트를 자동 인식합니다.
- 이 README의 공개 URL과 스토어 개발자 웹사이트
- 선택한 실제 도메인 루트의 `app-ads.txt`

프로젝트 Pages의 `robots.txt`는 준비되어 있지만 크롤러의 표준 robots 규칙 조회 위치는 hostname 루트입니다. 현재 계정 루트의 robots 설정은 이 프로젝트가 제어하지 않으며, 사이트맵은 위 공개 URL로 직접 제출할 수 있습니다. 전용 도메인 연결 후에는 이 저장소의 `robots.txt`가 hostname 루트에서 제공됩니다.

## 자산 및 저장소 경계

공개용으로 승인된 앱 화면과 미디어만 사용합니다. 앱 소스, 개발용 사진이나 검수 파일은 추가하지 않습니다. 라스트 킥은 정지 화면을 유지합니다. 누가 더?는 도윤의 인터뷰 영상을 공용으로 쓰고 대사를 언어별 HTML로 표시합니다. 펀치 킹과 간당간당은 한국어와 영어가 각각 다른 영상입니다. 영문 간당간당 영상은 한글 프레임이 수정된 저장소 파일을 유지합니다.

홈 영상은 보이는 동안 반복되며 모션 감소 설정에서는 포스터를 표시합니다. 게임 탭에서는 기본 재생 컨트롤로 영상을 볼 수 있습니다. 이전 검수 기록은 `docs/verification.md`에서 확인할 수 있습니다.
