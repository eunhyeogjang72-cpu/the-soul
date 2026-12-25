# The Soul

GitHub Pages에서 실행하는 Godot 웹 게임입니다. 이 저장소에는 실행에 필요한 웹 파일만 포함합니다.

## 배포

게임 파일을 직접 올리지 않습니다. 소스 저장소에서 `bash tools/deploy-web.sh`를 실행하면
`build/source-ref.txt`에 소스 커밋이 적히고, Publish The Soul 워크플로가 빌드·검증·부팅 검사 후 게시합니다.
비공개 소스를 받으려면 저장소 비밀값 `SOURCE_TOKEN`(the-soul-source, Contents 읽기 전용)이 필요합니다.
결과는 **Actions → Publish The Soul**에서 확인합니다. 실패하면 사이트는 이전 버전 그대로입니다.

다른 저장소에서 처음 배포할 때는 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 선택합니다.

## 구매한 도메인 연결

먼저 저장소 **Settings → Pages → Custom domain**에 thesoulproject.kr을 저장합니다.
예스닉에서 기본 도메인의 웹사이트용 A 레코드를 GitHub Pages의 아래 네 개로 교체합니다.
이 예스닉 화면에서는 호스트명을 빈칸으로 둡니다.

| 종류 | 호스트 | 값 |
| --- | --- | --- |
| A | 빈칸 | 185.199.108.153 |
| A | 빈칸 | 185.199.109.153 |
| A | 빈칸 | 185.199.110.153 |
| A | 빈칸 | 185.199.111.153 |

DNS 확인과 인증서 발급 후 **Enforce HTTPS**를 켭니다.
GitHub 계정 Settings → Pages에서 도메인을 인증하면 도메인 소유권도 보호할 수 있습니다.
GitHub가 제공하는 TXT 인증값을 사용하며, 이전 Sites의 TXT 값은 GitHub 인증에 사용되지 않습니다.

## 업데이트

설치된 웹 앱은 인터넷에 연결해 새로 열 때 최신 빌드를 받습니다.
게임을 켜 둔 상태에서는 앱으로 돌아올 때 새 버전이 있으면 업데이트 버튼이 표시됩니다.

공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
도메인 안내: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
