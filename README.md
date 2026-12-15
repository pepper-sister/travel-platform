# Trip Talk

여행 후기를 나누는 커뮤니티와 숙박권을 사고팔 수 있는 기능을 합친 웹 서비스입니다.

- **배포**: [trip-talk-iota.vercel.app](https://trip-talk-iota.vercel.app/boards)
- **테스트 계정**: `suzi@d.com` / `1234`
- **기간**: 2025.10 ~ 2026.05 (이후 일부 개선)
- **스택**: Next.js 14, TypeScript, Apollo Client(GraphQL), Zustand, React Hook Form + Zod

> 인프런 코드캠프 '완벽한 프론트엔드' 강의의 과제로, 강의에서 기능 요구사항과 디자인을 받아 직접 구현한 프로젝트입니다.
> API 서버는 강의에서 제공한 GraphQL 서버를 사용했고, 프론트엔드 코드는 직접 구현했습니다.

<br>

## 주요 기능

- **트립토크 게시판**: 글 작성·수정·삭제, 좋아요/싫어요, 검색, 페이지네이션
- **댓글 / 문의**: 게시글 댓글과 숙박권 문의를 하나의 컴포넌트로 만들어 같이 사용. 스크롤을 내리면 10개씩 더 불러옴
- **숙박권**: 등록(이미지 업로드, 주소 검색, 에디터), 목록, 상세(카카오 지도), 포인트 충전 후 구매
- **로그인**: 회원가입, 로그인, 토큰이 만료돼도 로그인이 풀리지 않도록 자동 재발급

<table>
  <tr>
    <td><img alt="트립토크" src="https://github.com/user-attachments/assets/4c7ef449-14cc-47fa-bf31-0853c0d9810d" /></td>
    <td><img alt="게시물상세" src="https://github.com/user-attachments/assets/09bff985-ab5b-45f9-9199-a2163f8d5841" /></td>
  </tr>
  <tr>
    <td><img alt="숙박권구매" src="https://github.com/user-attachments/assets/bbc6315d-b6a5-466e-b402-e60b66d27c93" /></td>
    <td><img alt="숙박권상세" src="https://github.com/user-attachments/assets/de31df87-038e-4980-84c7-d0c4f3387ed8" /></td>
  </tr>
</table>

<details>
<summary>화면 더 보기</summary>

<table>
  <tr>
    <td><img alt="게시물등록" src="https://github.com/user-attachments/assets/b8a4fcc3-7580-4c61-99cd-8124bd4a822b" /></td>
    <td><img alt="숙박권등록" src="https://github.com/user-attachments/assets/c850b5ca-6805-4182-974f-7222e3eca43c" /></td>
  </tr>
  <tr>
    <td><img alt="마이페이지" src="https://github.com/user-attachments/assets/a8ecc306-eae1-484c-9d6c-e0771e513285" /></td>
    <td><img alt="회원가입" src="https://github.com/user-attachments/assets/0cf75800-5e82-47fb-8ce9-b07459e0e1fa" /></td>
  </tr>
</table>

</details>

<br>

## 기술 스택

| 기술                  | 어디에 썼는지                                                                         |
| --------------------- | ------------------------------------------------------------------------------------- |
| Next.js 14            | 주소 검색 창을 모달로 띄울 때 작성 중이던 글이 사라지지 않도록 Parallel Route로 분리  |
| Apollo Client         | GraphQL 서버와 통신, 댓글 더 불러오기, 글 작성 후 목록 새로고침                       |
| Zustand               | 로그인 토큰 저장. 컴포넌트가 아닌 곳(API 에러 처리 코드)에서도 꺼내 쓸 수 있어서 사용 |
| React Hook Form + Zod | 회원가입·등록 폼의 입력값 관리와 유효성 검사                                          |
| DOMPurify             | 에디터로 쓴 글을 화면에 보여줄 때 악성 스크립트 제거                                  |
| Jest + MSW            | 숙박권 등록 테스트 1개, 토큰 재발급 테스트 3개                                        |

<br>

## 폴더 구조

```
src
├─ app          # 페이지 (게시판, 숙박권, 마이페이지, 로그인)
├─ components   # 여러 페이지에서 같이 쓰는 컴포넌트 (페이지네이션, 검색창, 댓글)
└─ commons
   ├─ stores    # Zustand 스토어
   ├─ settings  # Apollo 설정, 토큰 재발급 처리
   └─ hocs      # 로그인이 필요한 페이지 막기
```

화면마다 UI는 `index.tsx`, 데이터 요청과 이벤트 처리는 `hook.ts`로 나눠서 작성했습니다.

<br>

## 고민하고 해결한 문제

### 1. 토큰이 만료되면 요청이 실패하는 문제

**문제**
로그인하고 시간이 지나면 토큰이 만료돼서 글 작성 같은 요청이 실패했습니다.

**원인**
인증 실패 에러를 한곳에서 처리하는 코드가 없어서, 각 요청이 그대로 실패했습니다.

**해결**
Apollo의 `ErrorLink`에서 "인증 실패" 에러를 받으면 토큰을 새로 받아오고, 실패했던 요청을 다시 보내도록 했습니다. 사용자는 다시 로그인하지 않아도 됩니다.

**추가 개선**
프로젝트를 다시 살펴보다가, 여러 요청이 동시에 실패하면 토큰 재발급도 요청 수만큼 여러 번 나가는 문제를 발견했습니다.
재발급이 이미 진행 중이면 새로 요청하지 않고 그 결과를 함께 기다리도록 바꿔서, 동시에 실패해도 재발급은 1번만 나가게 했습니다. 요청 3개가 동시에 실패하는 상황을 테스트로 재현해 재발급 요청 3회 → 1회를 확인했습니다. ([`b3782df`](https://github.com/pepper-sister/travel-platform/commit/b3782df))

**아쉬운 점**
요청을 보내기 전에 토큰 만료 시간을 미리 확인해서 갱신하는 방식은 아직 적용하지 못했습니다.

### 2. 새로고침하면 로그인이 풀리는 문제

**문제**
새로고침하면 로그인이 풀리고, 로그인이 필요한 페이지에서 로그인 창이 잠깐 떴다 사라졌습니다.

**원인**
토큰을 메모리에만 저장해서 새로고침하면 사라졌고, 토큰을 다시 받아오기 전에 "로그인 안 됨"으로 판단하고 있었습니다.

**해결**
앱이 켜질 때 토큰을 다시 받아오고, 받아오기가 끝났는지를 나타내는 값(`isLoaded`)을 따로 뒀습니다. 끝나기 전에는 화면을 그리지 않아서 로그인 창이 잘못 뜨지 않습니다.

**아쉬운 점**
토큰을 받는 동안 잠깐 빈 화면이 보입니다. 로딩 화면(스켈레톤)을 넣으면 더 좋을 것 같습니다.

### 3. 숙박권 상세 페이지 오류

**문제**
상세 설명에서 hydration 에러가 나고, 카카오 지도가 보이지 않았습니다.

**원인**

- 상세 설명: DOMPurify가 브라우저에서만 동작해서 서버와 브라우저가 그린 화면이 달랐습니다.
- 지도: 데이터 경로를 잘못 써서 좌표 값이 비어 있었습니다.

**해결**
상세 설명은 브라우저에 화면이 뜬 뒤에만 그리도록 바꾸고, 지도 좌표 경로를 고쳤습니다. ([`ed2f905`](https://github.com/pepper-sister/travel-platform/commit/ed2f905))

**아쉬운 점**
상세 설명이 서버에서 만든 HTML에 들어가지 않아서 검색 노출에는 불리합니다.

<details>
<summary>그 밖에 고친 것</summary>

- **에디터 오류** ([`fcc7994`](https://github.com/pepper-sister/travel-platform/commit/fcc7994)): 에디터에 필요 없는 값까지 넘기던 것을 필요한 값만 넘기도록 수정
- **에디터 빌드 오류**: react-quill이 서버에서 `document`에 접근해 빌드가 실패함 -> `next/dynamic`(`ssr: false`)으로 브라우저에서만 불러오도록 변경
- **좋아요/싫어요** ([`66c05b2`](https://github.com/pepper-sister/travel-platform/commit/66c05b2)): 버튼과 숫자가 서로 바뀌어 있던 것 수정
- **취소 버튼** ([`84785f7`](https://github.com/pepper-sister/travel-platform/commit/84785f7)): 뒤로 가기 대신 목록 페이지로 이동하도록 변경 (새로고침 후에도 정상 동작)

</details>

<br>

## 그 밖에 신경 쓴 부분

- **검색어 강조 표시**: 입력할 때마다 목록 전체가 다시 그려지지 않도록, 입력을 멈추고 0.5초 뒤에 한 번만 갱신 (디바운스). 검색 요청 자체는 검색 버튼을 눌렀을 때만 나감
- **필요한 데이터만 요청**: 게시글 상세 페이지와 수정 페이지에서 필요한 데이터가 달라서, 페이지마다 필요한 부분만 요청하도록 쿼리를 나눔
- **폼 코드 정리** ([`b410f16`](https://github.com/pepper-sister/travel-platform/commit/b410f16)): 폼 컴포넌트에 props 4개를 넘기던 것을 `useFormContext`로 바꿔서 props 없이 사용
- **반응형**: 모바일·태블릿 화면 대응

<br>

## 실행 방법

```bash
yarn install
yarn dev
```

프로젝트 루트에 `.env` 파일을 만들고 카카오 지도 키를 넣어야 지도가 보입니다.

```
NEXT_PUBLIC_KAKAO_KEY=카카오_JavaScript_키
```
