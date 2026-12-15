[포트폴리오] 2025100664 박병찬

■ 기획 의도 (BackLight : 역광)
- 사용자만을 바라보는 해바라기에서 착안해 '개기일식'과 '역광(BackLight)' 컨셉 도출
- 화면 뒤에 숨어 묵묵히 페이지를 지탱하고 관리하는 개발자의 역할을 상징
- 빛이 흩날리는 개기일식의 이미지를 통해, 아직 산만하고 다듬어지지 않았지만 아름다워 보일 때까지 발전해 가는 포트폴리오를 표현

■ 기능
- Home: 개기일식 고정 배경(opacity 0.1), 스크롤 스냅(scroll-snap-type: y proximity)으로 첫 화면 및 헤더 중앙 정렬
- 메뉴: position: sticky 헤더, 스크롤이 헤더 위치(header.offsetTop - 1)에 도달하면 검정 배경과 로고(: BackLight) 표시
        768px 이하에서는 스크롤 고정 시 태양 아이콘 버튼으로 메뉴 열기/닫기(메뉴 항목 클릭 시 자동 닫힘)
- About: 자기소개 / 기술스택(HTML, CSS, JS, Java, C, C#) / 걸어온 길(타임라인 및 활동 이미지)
- Work: 프론트엔드 작업물 4개(이미지 클릭 시 확대 모달, X 버튼·바깥 클릭·ESC로 닫기),
        백엔드 작업물 1개(ReadUP 카드 클릭 시 발표자료 PDF 새 탭 연결)
- Contact: Gmail, Instagram, X, GitHub 링크 및 아이콘(순차 등장)
- 애니메이션
  · 직접: 첫 화면 화살표 통통 튀기(@keyframes bounce), 메뉴·ReadUP 카드 hover 떠오르기(transition),
          스크롤 시 헤더 배경 및 로고 전환, 모바일 메뉴 버튼 회전(rotate 90deg), 모달 확대/축소 전환
  · 라이브러리: AOS(스크롤 등장 fade-up, duration 800ms, once: true, Contact 순차 delay)
- 반응형: 768px 이하 1열 배치·모바일 토글 메뉴·글자 크기 및 여백 조정,
          겹쳐 배치된 작업물 및 활동 이미지(position: absolute → static) 재배치

■ 라이브러리
- AOS 2.3.1
  · CSS: https://unpkg.com/aos@2.3.1/dist/aos.css
  · JS:  https://unpkg.com/aos@2.3.1/dist/aos.js

■ 출처
- 교재
  · 3장, 4장, 6장: HTML 문서 구조, 링크 target, CSS 기본
  · 8장 (레이아웃을 구성하는 CSS 박스 모델): 박스 모델, border-radius, box-sizing, position(fixed, absolute)
  · 9장 (이미지와 그러데이션 효과로 배경 꾸미기): 배경 이미지, background-size, linear-gradient(hr 선)
  · 10장 (반응형 웹과 미디어 쿼리): @media 768px, max-width, object-fit
  · 11장 (플렉스 박스 레이아웃): flex, justify-content, align-items, flex-wrap, column-reverse
  · 13장 (CSS 고급 선택자): ::before(타임라인 점), opacity, rotate
  · 14장 (트랜지션과 애니메이션): transition, @keyframes(화살표 bounce), translateY
- 수업 예제 파일
  · 예제_여러페이지 (index.html, css/style.css): sticky 헤더, scroll-margin-top, 카드, 타임라인, footer
  · 1주차/q3_정답.html: 이미지 src 바꾸기(모달 사진)
  · 2주차/q4_정답.html (q2_정답.html 참고): 햄버거 메뉴 열기/닫기(classList.toggle, .open)
  · 3주차/따라하기/00_transform, 01_transition, 02_keyframes: transform, transition, keyframes 구현
  · 3주차/따라하기/03_modal_완성.html, 3주차/q1_정답.html: 모달(.overlay, inset, visibility, ESC로 닫기)
  · 3주차/따라하기/05_scroll_header_완성.html, 3주차/q2_정답.html: 스크롤 시 헤더 변경, scroll-behavior: smooth
  · 3주차/따라하기/07_aos_완성.html: AOS 연결 및 AOS.init
- 외부 참고 자료
  · CSS 섹션 스크롤 스냅 구현: https://velog.io/@happysu/CSS-%ED%99%94%EB%A9%B4-%EC%A0%84%EC%B2%B4%EB%A5%BC-%EC%B1%84%EC%9A%B0%EB%8A%94-%EC%84%B9%EC%85%98-%EC%8A%A4%ED%81%AC%EB%A1%A4-%EC%8A%A4%EB%83%85-%EA%B5%AC%ED%98%84%ED%95%98%EA%B8%B0
  · HTMLElement.offsetTop: https://developer.mozilla.org/ko/docs/Web/API/HTMLElement/offsetTop
- 이미지 및 아이콘
  · 개기일식(backlight.webp): https://namu.wiki/w/%EC%9D%BC%EC%8B%9D
  · 아래 드래그 아이콘(down-arrow.png): https://icons8.kr/icons/set/%EC%95%84%EB%9E%98%EB%A1%9C-%EB%93%9C%EB%9E%98%EA%B7%B8--style-pulsar-line
  · 태양 아이콘(sun1.png, sun2.png): https://www.flaticon.com/kr/free-icon/sun_7076880?term=%ED%83%9C%EC%96%91&page=1&position=36&origin=tag&related_id=7076880
  · 인스타그램 아이콘(instagram.png): https://namu.wiki/w/%EC%9D%B8%EC%8A%A4%ED%83%80%EA%B7%B8%EB%9E%A8
  · X 아이콘(x.png): https://namu.wiki/w/X(SNS)
  · 지메일 아이콘(gmail.png): https://namu.wiki/w/Gmail
  · 깃허브 아이콘(github.png): https://namu.wiki/w/GitHub%20Mobile
  · HTML 아이콘(html.png): https://namu.wiki/w/HTML
  · CSS 아이콘(css.png): https://namu.wiki/w/CSS
  · JavaScript 아이콘(js.png): https://namu.wiki/w/JavaScript
  · Java 아이콘(java.png): https://namu.wiki/w/Java
  · C 아이콘(c.png): https://namu.wiki/w/C(%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%B0%8D%20%EC%96%B8%EC%96%B4)
  · C# 아이콘(csharp.png): https://namu.wiki/w/C%23
  · 삼육대학교 로고(sahmyook.png): 삼육대학교 공식 홈페이지
  · 멋쟁이사자처럼 로고(likelion.webp): https://namu.wiki/w/%EB%A9%8B%EC%9F%81%EC%9D%B4%EC%82%AC%EC%9E%90%EC%B2%98%EB%9F%BC
  · 프로필·활동·작업물 이미지(selfi.png, likelionhackathon.png, readup.png, work1~4): 본인 제작 및 프로젝트 캡처

■ 배포 주소
- https://nautilus0831.github.io/backlight/

[AI 사용 서약]
본 과제의 코드, 디자인, 글은 생성형 AI(ChatGPT, Claude,
Gemini, Copilot 등)를 사용하지 않고 직접 작성했습니다.
참고한 자료는 아래 "참고 사이트"에 모두 적었으며,
제출한 코드에 대해 설명을 요청받으면 직접 설명할 수 있습니다.
학번: 2025100664
이름: 박병찬
날짜: 2026. 12. 15.
