# BOJ Badge Studio

solved.ac 티어 배지를 직접 꾸며 GitHub README에 붙이는 도구입니다.

- 방패, 보석, 검 문장과 카드형·한 줄형 배지
- 라이트·다크 배경 미리보기와 푼 문제 수·클래스 표시 설정
- 공개 SVG 주소를 포함한 Markdown 복사

## 실행

Node.js 22 이상에서 `npx vercel dev`를 실행합니다. API 설정 전에도 예시 티어로 편집기를 사용할 수 있습니다.

실제 조회를 활성화하려면 [solved.ac Backstage](https://backstage.solved.ac/developer/apps)에서 애플리케이션을 등록하고 다음 값을 서버 환경 변수로 설정하세요. 비밀 값은 저장소에 커밋하지 마세요.

| 변수 | 값 |
| --- | --- |
| `SOLVED_AC_CLIENT_ID` | 애플리케이션 Client ID |
| `SOLVED_AC_CLIENT_SECRET` | 애플리케이션 Secret |

배포 후 편집기에서 생성한 Markdown은 `/api/badge`를 가리킵니다. URL의 `handle`은 solved.ac 핸들이며, 백준 아이디와 다를 수 있습니다. `layout`은 `card` 또는 `compact`, `theme`은 `dark` 또는 `light`, `icon`은 `crest`, `gem`, `blades` 중 하나입니다. `solved=0`, `class=0`으로 해당 항목을 숨길 수 있습니다.

프로필은 solved.ac 공식 v4 API에서 조회합니다. 핸들과 공개 통계(티어, 해결 수, 클래스)는 배지를 만드는 데 사용하며 데이터베이스에 저장하지 않습니다. 짧은 응답 캐시로 중복 조회를 줄입니다. 배지 문장은 이 프로젝트의 오리지널 디자인입니다.
