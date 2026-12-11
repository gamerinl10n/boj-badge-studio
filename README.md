# BOJ Badge Studio

solved.ac 티어 배지를 직접 꾸며 GitHub README에 붙이는 도구입니다.

- 방패, 보석, 검 문장과 카드형·한 줄형 배지
- 라이트·다크 배경 미리보기와 푼 문제 수·클래스 표시 설정
- 공개 SVG 주소를 포함한 Markdown 복사

## 디자인 예시

![CodeGrass Forest](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&width=full&palette=forest&motion=ranked&theme=light&progress=1&color=29856d)

![Aurora](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&width=full&skin=glow&motion=ranked&gradient=9366ff&progress=1)

자동 테마는 GitHub README의 `<picture>`에서 시스템 색상 설정에 따라 SVG를 선택합니다. 스튜디오의 미리보기 배경 버튼으로 두 상태를 확인하세요.

- `motion=ranked`는 티어 그룹별 효과를 적용합니다. 움직임 줄이기를 지원합니다.
- `palette=forest`는 CodeGrass와 어울리는 숲 배경입니다.
- `color=29856d`는 강조색, `gradient=9366ff`는 배경에 섞을 색입니다. # 없이 6자리 HEX를 사용하세요.

## 내 배지 만들기

[BOJ Badge Studio 열기](https://boj-badge-studio.vercel.app) → solved.ac 핸들 조회 → 디자인 선택 → **Markdown 복사** → GitHub 프로필 README에 붙여 넣기

[![gamerinl10n의 티어](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n)](https://solved.ac/u/gamerinl10n)

![한 줄 배지](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&layout=compact&theme=light&icon=gem&motion=off)

```md
[![solved.ac](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n)](https://solved.ac/u/gamerinl10n)
```

예시의 두 핸들을 내 핸들로 바꾸세요. GitHub 이미지 캐시 때문에 변경 사항이 늦게 표시될 수 있습니다.

[개인정보 처리방침](https://boj-badge-studio.vercel.app/privacy.html)

## 직접 호스팅하기

Node.js 22 이상에서 `npx vercel dev`를 실행합니다. API 설정 전에도 예시 티어로 편집기를 사용할 수 있습니다.

실제 조회를 활성화하려면 [solved.ac Backstage](https://backstage.solved.ac/developer/apps)에서 애플리케이션을 등록하고 다음 값을 서버 환경 변수로 설정하세요. 비밀 값은 저장소에 커밋하지 마세요.

| 변수 | 값 |
| --- | --- |
| `SOLVED_AC_CLIENT_ID` | 애플리케이션 Client ID |
| `SOLVED_AC_CLIENT_SECRET` | 애플리케이션 Secret |

배포 후 편집기에서 생성한 Markdown은 `/api/badge`를 가리킵니다. URL의 `handle`은 solved.ac 핸들이며, 백준 아이디와 다를 수 있습니다. `layout`은 `card` 또는 `compact`, `theme`은 `dark` 또는 `light`, `icon`은 `crest`, `gem`, `blades` 중 하나입니다. `solved=0`, `class=0`으로 해당 항목을 숨길 수 있습니다.

프로필은 solved.ac 공식 v4 API에서 조회합니다. 핸들과 공개 통계(티어, 해결 수, 클래스)는 배지를 만드는 데 사용하며 데이터베이스에 저장하지 않습니다. 짧은 응답 캐시로 중복 조회를 줄입니다. 배지 문장은 이 프로젝트의 오리지널 디자인입니다.

## 꾸미기 옵션

- `icon=tier`는 티어에 따라 문양이 달라집니다.
- `motion=sparkle`은 빛과 별, `motion=shine`은 빛만 표시합니다. `motion=off`는 정적 SVG를 만듭니다.
- `color=83e4cd`처럼 # 없이 여섯 자리 색상 코드를 지정하세요.
- `progress=1`은 [AC 레이팅 기준](https://solved.ac/en/help/stats/ac-rating)에 따른 구간 진행률을 표시합니다. 레이팅이 없거나 최고 티어인 경우 숨깁니다.

### README 너비

한 칸은 94.5%, 반 칸은 47%입니다. 편집기에서 복사한 HTML을 README에 그대로 붙여 넣으세요. 반 칸 두 장을 나란히 놓을 때는 두 태그 사이에 빈 줄을 넣지 마세요. `width=full`은 가로형, `width=half`는 반 칸용 SVG를 만듭니다. 너비를 생략한 기존 URL은 360px을 유지합니다.

### 한 칸 프로필 카드

[![전체 카드 예시](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&width=full&skin=stars)](https://boj-badge-studio.vercel.app)

한 칸 카드에서는 `rating`, `progress`, `rank`, `streak`, `history`, `distribution`, `title`을 각각 `0`으로 숨길 수 있습니다. 배경은 `skin=plain|stars|glow|holo|pixel` 중 하나를 선택하세요.

- 순위와 최근 90일 AC 레이팅 기록은 공식 API에서 결과를 받은 경우에 표시합니다. 그래프는 관측값이 두 개 이상일 때 표시합니다.
- 난이도 분포는 레이팅 산정용 히스토그램에서 등급이 있는 문제만 합산합니다. B·S·G·P·D·R은 브론즈부터 루비까지의 등급입니다.
- 자체 칭호는 최장 30일 연속 풀이 시 Marathoner, 그 외 해결 수 1,000·100·50개 이상이면 각각 Pathfinder·Trailblazer·Explorer, 그 미만이면 Rookie입니다.
