# 🛣️ 여행 플랫폼 프로젝트

> 사용자 커뮤니티와 숙박 예약 시스템이 결합된 통합 여행 플랫폼<br/>
> Next.js App Router 기반의 웹 애플리케이션<br/>
> TypeScript와 Zod를 활용한 데이터 무결성 확보<br/>
> 효율적인 데이터 통신을 위한 Apollo Client(GraphQL) 및 성능 최적화 적용

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Apollo GraphQL](https://img.shields.io/badge/Apollo%20GraphQL-311C87?style=for-the-badge&logo=apollographql&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)

</div>

## 📷 프로젝트 소개

### 🗂️ 트립토크

<img width="600" alt="트립토크" src="https://github.com/user-attachments/assets/4c7ef449-14cc-47fa-bf31-0853c0d9810d" />

- **Next.js App Router** 기반 라우팅과 레이아웃 구조로 페이지별 관심사를 분리
- 키워드·기간 검색과 페이지네이션을 **URL 쿼리 파라미터**로 관리해 새로고침·공유 시에도 검색 상태 유지
- **디바운싱(Debouncing)** 기반 검색으로 입력 중 불필요한 요청을 90% 줄임 ([성능 개선](#-성능-개선-검색어-debounce) 참고)
- 여행 정보 공유를 위한 인터랙티브 커뮤니티 구현

---

### 📋 트립토크 - 게시물 등록/수정

<img width="600" alt="게시물등록" src="https://github.com/user-attachments/assets/b8a4fcc3-7580-4c61-99cd-8124bd4a822b" />

- **React Hook Form**으로 입력 중 불필요한 리렌더링 최소화
- 이미지 업로드 시 `FileReader` 기반 **즉시 미리보기**를 제공해 사용자 경험(UX) 개선
- Daum 우편번호 서비스를 모달(Parallel Route)로 연동해 주소 입력을 간편하게 처리

---

### 💬 트립토크 - 게시물 상세/댓글

<img width="600" alt="게시물상세" src="https://github.com/user-attachments/assets/09bff985-ab5b-45f9-9199-a2163f8d5841" />

- **Apollo Client**로 상세 데이터와 댓글 리스트를 필요한 시점에 선별 호출
- 댓글 목록은 **무한 스크롤**(react-infinite-scroll-component)로 불러와 초기 로딩 부담 완화
- **InMemoryCache** 활용으로 중복 요청을 줄이고, 작성·수정 후 변경 사항을 화면에 바로 반영

---

### 🏷️ 숙박권 구매 - 등록

<img width="600" alt="숙박권구매" src="https://github.com/user-attachments/assets/bbc6315d-b6a5-466e-b402-e60b66d27c93" />
<img width="600" alt="숙박권등록" src="https://github.com/user-attachments/assets/c850b5ca-6805-4182-974f-7222e3eca43c" />

- 다양한 숙박 상품을 카드 형태 UI로 보여주고, 예약 가능 여부·검색어 기준으로 필터링
- 주소 검색과 위치 데이터 연동으로 판매자가 등록하는 상품 정보의 정확도 향상
- 이미지 업로드와 미리보기를 지원하는 등록 폼

---

### 💳 숙박권 구매 - 숙박권 상세/결제

<img width="600" alt="숙박권상세" src="https://github.com/user-attachments/assets/de31df87-038e-4980-84c7-d0c4f3387ed8" />

- 숙박 시설 상세 정보 및 이용 수칙 안내, **Kakao 지도**로 위치 확인
- **PortOne** 결제 연동으로 포인트를 충전하고, 포인트로 숙박권을 구매하는 프로세스 구축

---

### 📄 마이페이지

<img width="600" alt="마이페이지" src="https://github.com/user-attachments/assets/a8ecc306-eae1-484c-9d6c-e0771e513285" />

- 내 정보, 포인트 현황, 북마크한 상품을 한눈에 확인할 수 있는 대시보드
- 비밀번호 변경 기능 제공
- 모바일 환경에 맞춘 반응형 레이아웃 지원

---

### 🪧 로그인/회원가입

<img width="600" alt="회원가입" src="https://github.com/user-attachments/assets/0cf75800-5e82-47fb-8ce9-b07459e0e1fa" />

- JWT 기반 로그인: accessToken을 Bearer 헤더로 전송하고, 만료(`UNAUTHENTICATED`) 시 재발급 후 **실패한 요청을 자동 재시도**
- **Zod & React Hook Form**을 결합한 입력 검증 체계 구축
- `withLogin` HOC로 로그인이 필요한 페이지 접근 제어

---

## 🛠️ 기술 스택

| 구분        | 사용 기술                                                      |
| ----------- | -------------------------------------------------------------- |
| 프레임워크  | Next.js 14 (App Router), React 18, TypeScript                  |
| 데이터 통신 | Apollo Client (GraphQL), graphql-codegen, apollo-upload-client |
| 상태 관리   | Zustand                                                        |
| 폼 / 검증   | React Hook Form, Zod                                           |
| 스타일      | CSS Modules, Tailwind CSS, Ant Design, MUI                     |
| 외부 서비스 | PortOne(결제), Kakao 지도, react-daum-postcode, Firebase       |
| 기타 UI     | Swiper, react-quill, react-infinite-scroll-component           |
| 테스트      | Jest, Testing Library, MSW                                     |

- **Next.js (App Router)**: 파일 기반 라우팅, 중첩 레이아웃, Parallel Route(모달) 활용
- **TypeScript**: 타입 지정을 통한 코드 품질 관리 (GraphQL 스키마에서 타입 자동 생성)
- **Apollo Client (GraphQL)**: 선언적 데이터 요청 및 캐싱
- **React Hook Form & Zod**: 스키마 기반 데이터 검증

---

## ⚡ 성능 개선: 검색어 debounce

`src/components/search-bar/hook.ts`의 `useSearchBar`에서 `_.debounce`(lodash, 500ms)로 `setKeyword` 호출을 묶어 처리합니다.

**측정 조건**: 10글자를 100ms 간격으로 입력하는 상황을 5회 반복(입력 이벤트 총 50회), 핸들러는 5ms 동기 작업으로 가정

| 항목                  | 적용 전 (일반 호출) | 적용 후 (debounce 500ms) | 개선                                |
| --------------------- | ------------------- | ------------------------ | ----------------------------------- |
| 핸들러 호출 횟수      | 50회                | 5회                      | **90% 감소**                        |
| 핸들러 누적 처리 시간 | 255.1ms             | 25.0ms                   | **90.2% 감소**                      |
| 전체 경과 시간        | 8,333ms             | 8,064ms                  | 차이 없음 (입력·대기 시간이 대부분) |

> 핸들러 비용(5ms)은 가정값입니다. 실제로는 `setKeyword` 이후의 재조회·리렌더 비용만큼 절감 효과가 더 커집니다. 호출 횟수 감소율은 입력 패턴에만 좌우됩니다.

---

## 🔧 트러블슈팅

### 1. accessToken 만료 시 요청이 실패하는 문제

- **문제**: accessToken이 만료되면 `UNAUTHENTICATED` 에러가 발생해 사용자가 다시 로그인해야 했습니다.
- **해결**: Apollo `ErrorLink`에서 에러 코드를 감지해 토큰을 재발급받고, 헤더를 갱신한 뒤 **원래 요청을 재시도**하도록 구현했습니다. (`src/commons/settings/apollo-setting.tsx`)

### 2. 새로고침 시 로그인 상태가 풀리는 문제

- **문제**: accessToken을 메모리(Zustand)에만 두기 때문에 새로고침하면 상태가 사라졌습니다.
- **해결**: 앱 진입 시 토큰을 재발급받아 로그인 상태를 복구하고, 완료 후 로딩 상태(`isLoaded`)를 해제해 화면 깜빡임을 방지했습니다.

### 3. 검색 입력마다 요청이 발생하는 문제

- **문제**: 글자를 입력할 때마다 키워드가 갱신되어 불필요한 요청이 반복되었습니다.
- **해결**: `_.debounce`를 `useCallback`으로 감싸 리렌더링 시에도 같은 debounce 함수를 유지하고, 입력이 멈춘 뒤 500ms 후에만 반영합니다.

---

## 🚀 설치 및 실행 방법

```bash
# 1. 의존성 설치
yarn install

# 2. 환경 변수 설정 (프로젝트 루트에 .env 생성)
NEXT_PUBLIC_KAKAO_KEY=<카카오 JavaScript 키>

# 3. 개발 서버 실행 → http://localhost:3000
yarn dev
```

| 명령어                     | 설명                          |
| -------------------------- | ----------------------------- |
| `yarn build && yarn start` | 프로덕션 빌드 및 실행         |
| `yarn codegen`             | GraphQL 스키마 기반 타입 생성 |
| `yarn test`                | Jest 테스트 실행              |
| `yarn lint`                | ESLint 검사                   |

- API 서버는 `src/commons/settings/apollo-setting.tsx`에 설정된 GraphQL 엔드포인트를 사용합니다.

---

### 💡 배운점

- **프레임워크 학습**: Next.js App Router의 RSC/RCC 구조를 이해하고 TTI 단축 등 실제 성능 개선에 적용
- **데이터 관리**: Zod와 TypeScript를 결합해 프론트엔드 측면에서 데이터 무결성 확보
- **네트워크 최적화**: 디바운싱 및 GraphQL 최적화 호출을 통해 불필요한 리소스 낭비를 줄이는 설계
