# BOJ Badge Studio

**한국어** · [English](docs/usage.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

**Animated solved.ac tier cards for GitHub profiles.** Customize the layout, colors and motion, then paste the generated snippet into your README.

[배지 만들기 · Open Studio](https://boj-badge-studio.vercel.app/) · [English guide](docs/usage.md) · [v1.0.0 변경 사항](CHANGELOG.md) · [문제 신고](https://github.com/gamerinl10n/boj-badge-studio/issues)

[![gamerinl10n의 solved.ac 전체 카드](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&width=full&palette=forest&motion=ranked&theme=light&progress=1&color=29856d)](https://boj-badge-studio.vercel.app/)

백준에서 푼 문제의 **solved.ac 티어**와 다음 티어까지의 진행률을 GitHub 프로필에 표시하세요. 별도 서버나 API 키 없이 공개 스튜디오에서 만들 수 있습니다.

## 1분 만에 적용하기

1. [스튜디오](https://boj-badge-studio.vercel.app/)에서 **solved.ac 핸들**을 입력하고 **조회**를 누릅니다. GitHub 사용자명과 다를 수 있습니다.
2. 통계와 그래프를 함께 보려면 **한 칸**, 다른 카드와 나란히 놓으려면 **반 칸**을 고릅니다.
3. 테마와 문장, 애니메이션을 선택합니다. **자동** 테마는 미리보기 배경 버튼으로 밝고 어두운 상태를 확인하세요.
4. **Markdown 복사**를 누르고 GitHub의 `사용자명/사용자명` 저장소에서 `README.md` 본문에 붙여 넣습니다. 코드 블록으로 감싸지 마세요.
5. **Preview**에서 배치를 확인하고 **Commit changes**로 저장합니다.

### 코드로 바로 붙여 넣기

아래 `YOUR_HANDLE` 두 곳을 본인의 solved.ac 핸들로 바꾸세요.

```html
<a href="https://solved.ac/u/YOUR_HANDLE">
  <img width="94.5%" alt="solved.ac tier" src="https://boj-badge-studio.vercel.app/api/badge?handle=YOUR_HANDLE&amp;width=full&amp;motion=ranked&amp;progress=1">
</a>
```

자동 테마는 스튜디오가 생성하는 `<picture>` 전체를 복사하세요. 화면의 색상 설정에 따라 두 SVG 중 하나를 표시합니다.

### 반 칸 카드 두 장 나란히 배치하기

<img width="47%" alt="반 칸 오로라 색상 카드" src="https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&amp;width=half&amp;gradient=9366ff&amp;icon=tier&amp;motion=sparkle"> <img width="47%" alt="반 칸 정적 배지" src="https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&amp;width=half&amp;layout=compact&amp;theme=light&amp;icon=gem&amp;motion=off">

## 디자인과 데이터

- `motion=ranked`는 티어별 효과를 적용합니다. 동작 줄이기 설정을 지원합니다.
- `palette=forest`는 [CodeGrass](https://github.com/gamerinl10n/codegrass)와 어울리는 배경입니다. `gradient=9366ff`로 배경에 색을 더할 수 있습니다.

### 꾸미기 옵션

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


## 자주 묻는 질문

- **티어가 갱신되지 않아요.** 서버와 GitHub가 이미지를 캐시합니다. 이미지 주소를 직접 열어 최신 값과 비교하세요.
- **배지가 보이지 않아요.** solved.ac 프로필 주소의 핸들을 확인하고 스튜디오에서 다시 조회하세요. 복사한 HTML의 줄 앞에 들여쓰기를 넣으면 코드로 표시될 수 있습니다.
- **그래프가 없어요.** 한 칸 카드형에서 기록 표시를 켜고 관측값이 충분한지 확인하세요.

## 직접 호스팅하기

Node.js 22 이상에서 `npm install`, `npm test`, `npm run build`를 차례로 실행한 뒤 `npx vercel dev`를 실행합니다. API 설정 전에도 예시 티어로 편집기를 사용할 수 있습니다.

실제 조회를 활성화하려면 [solved.ac Backstage](https://backstage.solved.ac/developer/apps)에서 애플리케이션을 등록하고 다음 값을 서버 환경 변수로 설정하세요. 비밀 값은 저장소에 커밋하지 마세요.

| 변수 | 값 |
| --- | --- |
| `SOLVED_AC_CLIENT_ID` | 애플리케이션 Client ID |
| `SOLVED_AC_CLIENT_SECRET` | 애플리케이션 Secret |

배포 후 편집기에서 생성한 Markdown은 `/api/badge`를 가리킵니다. URL의 `handle`은 solved.ac 핸들이며, 백준 아이디와 다를 수 있습니다. `layout`은 `card` 또는 `compact`, `theme`은 `dark` 또는 `light`, `icon`은 `crest`, `gem`, `blades`, `tier` 중 하나입니다. `solved=0`, `class=0`으로 해당 항목을 숨길 수 있습니다.

프로필은 solved.ac 공식 v4 API에서 조회합니다. 핸들과 공개 통계(티어, 해결 수, 클래스)는 배지를 만드는 데 사용하며 데이터베이스에 저장하지 않습니다. 짧은 응답 캐시로 중복 조회를 줄입니다. 배지 문장은 이 프로젝트의 오리지널 디자인입니다.


[개인정보 처리방침](https://boj-badge-studio.vercel.app/privacy.html) · [solved.ac](https://solved.ac/)
