const LESSON_CONFIG = {
  html: {
    title: 'HTML 기초',
    label: 'HTML',
    lessons: [
      {
        id: 'html-01',
        num: '01',
        title: 'HTML 개요',
        dataFile: 'data/html/01.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>나의 첫 HTML 페이지</title>
</head>
<body>

  <!-- 여기에 코드를 작성해보세요 -->
  <h1>안녕하세요!</h1>
  <p>HTML 학습을 시작합니다.</p>

</body>
</html>`,
      },
      {
        id: 'html-02',
        num: '02',
        title: '글자 관련 태그',
        dataFile: 'data/html/02.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>글자 관련 태그</title>
</head>
<body>

  <!-- 제목 태그: h1 ~ h6 -->
  <h1>h1 제목 태그</h1>
  <h2>h2 제목 태그</h2>
  <h3>h3 제목 태그</h3>

  <!-- 단락 태그 -->
  <p>이것은 p 태그입니다. 단락을 만들 때 사용합니다.</p>
  <br>
  <hr>

  <!-- 글자 형태 태그들을 아래에 써보세요 -->
  <p>이것은 <strong>굵은 글씨</strong>입니다.</p>
  <p>이것은 <em>기울임</em>입니다.</p>
  <p>이것은 <mark>형광펜</mark>입니다.</p>

</body>
</html>`,
      },
      {
        id: 'html-03',
        num: '03',
        title: '목록 관련 태그',
        dataFile: 'data/html/03.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>목록 관련 태그</title>
</head>
<body>

  <!-- 순서 없는 목록 -->
  <h2>좋아하는 과일</h2>
  <ul>
    <li>사과</li>
    <li>바나나</li>
    <li>오렌지</li>
  </ul>

  <!-- 순서 있는 목록 -->
  <h2>라면 끓이는 순서</h2>
  <ol>
    <li>물 끓이기</li>
    <li>면과 스프 넣기</li>
    <li>3분 기다리기</li>
  </ol>

  <!-- 정의 목록 -->
  <h2>용어 정의</h2>
  <dl>
    <dt>HTML</dt>
    <dd>웹 페이지의 구조를 만드는 언어</dd>
    <dt>CSS</dt>
    <dd>웹 페이지의 디자인을 담당하는 언어</dd>
  </dl>

</body>
</html>`,
      },
      {
        id: 'html-04',
        num: '04',
        title: '표 관련 태그',
        dataFile: 'data/html/04.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>표 관련 태그</title>
  <style>
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 8px 12px; text-align: left; }
    th { background: #f3f4f6; font-weight: 600; }
  </style>
</head>
<body>

  <h2>학생 성적표</h2>
  <table>
    <thead>
      <tr>
        <th>이름</th>
        <th>국어</th>
        <th>영어</th>
        <th>수학</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>홍길동</td>
        <td>90</td>
        <td>85</td>
        <td>92</td>
      </tr>
      <tr>
        <td>김영희</td>
        <td>88</td>
        <td>91</td>
        <td>79</td>
      </tr>
    </tbody>
  </table>

</body>
</html>`,
      },
      {
        id: 'html-05',
        num: '05',
        title: '영역 관련 태그',
        dataFile: 'data/html/05.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>영역 관련 태그</title>
  <style>
    header { background: #1a1f36; color: white; padding: 20px; }
    nav    { background: #f3f4f6; padding: 12px 20px; }
    main   { padding: 20px; }
    aside  { background: #eff6ff; padding: 16px; border-left: 3px solid #2965f1; }
    footer { background: #374151; color: white; padding: 16px 20px; text-align: center; }
    .highlight { background: yellow; }
  </style>
</head>
<body>

  <header>
    <h1>내 웹사이트</h1>
  </header>

  <nav>
    메뉴 1 | 메뉴 2 | 메뉴 3
  </nav>

  <main>
    <p>이것은 <span class="highlight">span 태그</span>로 강조한 텍스트입니다.</p>
    <div>div 태그는 블록 요소입니다.</div>

    <aside>
      📌 이것은 aside 태그입니다. 사이드 정보를 넣을 때 사용합니다.
    </aside>
  </main>

  <footer>
    &copy; 2025 내 웹사이트
  </footer>

</body>
</html>`,
      },
      {
        id: 'html-06',
        num: '06',
        title: '이미지 관련 태그',
        dataFile: 'data/html/06.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>이미지 관련 태그</title>
  <style>
    img { max-width: 100%; border-radius: 8px; }
    figure { margin: 16px 0; }
    figcaption { color: #666; font-size: 0.88rem; margin-top: 6px; text-align: center; }
  </style>
</head>
<body>

  <h2>이미지 태그 예제</h2>

  <!-- 외부 이미지 URL 사용 -->
  <figure>
    <img src="https://picsum.photos/400/250" alt="랜덤 이미지" width="400" height="250">
    <figcaption>picsum.photos에서 가져온 랜덤 이미지</figcaption>
  </figure>

  <!-- alt 속성 중요성 확인: src를 잘못된 경로로 해보세요 -->
  <img src="없는이미지.jpg" alt="이미지를 불러올 수 없을 때 이 텍스트가 표시됩니다">

</body>
</html>`,
      },
      {
        id: 'html-07',
        num: '07',
        title: '미디어 관련 태그',
        dataFile: 'data/html/07.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>미디어 관련 태그</title>
  <style>
    section { margin: 24px 0; }
    video, audio { border-radius: 8px; }
  </style>
</head>
<body>

  <h1>미디어 태그 예제</h1>

  <!-- 오디오 태그 -->
  <section>
    <h2>오디오</h2>
    <audio controls>
      <source src="https://www.w3schools.com/html/horse.ogg" type="audio/ogg">
      <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">
      브라우저가 오디오를 지원하지 않습니다.
    </audio>
  </section>

  <!-- 비디오 태그 -->
  <section>
    <h2>비디오</h2>
    <video width="400" controls>
      <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
      브라우저가 비디오를 지원하지 않습니다.
    </video>
  </section>

</body>
</html>`,
      },
      {
        id: 'html-08',
        num: '08',
        title: '하이퍼링크 태그',
        dataFile: 'data/html/08.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>하이퍼링크 태그</title>
  <style>
    body { padding: 20px; }
    a { color: #2965f1; }
    section { margin: 20px 0; }
  </style>
</head>
<body>

  <h1>하이퍼링크 예제</h1>

  <!-- 외부 링크: 새 탭에서 열기 -->
  <section>
    <h2>외부 링크</h2>
    <a href="https://www.google.com" target="_blank">구글 바로가기 (새 탭)</a>
    <br>
    <a href="https://developer.mozilla.org/ko/" target="_blank">MDN 문서 (새 탭)</a>
  </section>

  <!-- 이미지 링크 -->
  <section>
    <h2>이미지 링크</h2>
    <a href="https://www.naver.com" target="_blank">
      <img src="https://via.placeholder.com/150x60?text=NAVER" alt="네이버 이동">
    </a>
  </section>

  <!-- 페이지 내 앵커 -->
  <section id="section-top">
    <h2>앵커 링크</h2>
    <a href="#section-bottom">아래로 이동하기</a>
  </section>

  <div style="height: 300px; background: #f3f4f6; display:flex; align-items:center; justify-content:center;">
    스크롤 공간
  </div>

  <section id="section-bottom">
    <h2>여기가 아래!</h2>
    <a href="#section-top">위로 돌아가기 ↑</a>
  </section>

</body>
</html>`,
      },
      {
        id: 'html-09',
        num: '09',
        title: '폼 관련 태그',
        dataFile: 'data/html/09.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>폼 관련 태그</title>
  <style>
    body { padding: 20px; font-family: sans-serif; }
    form { max-width: 400px; }
    label { display: block; margin: 12px 0 4px; font-weight: 500; font-size: 0.9rem; }
    input[type="text"],
    input[type="email"],
    input[type="password"],
    select,
    textarea { width: 100%; padding: 8px 10px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 0.9rem; }
    .radio-group, .checkbox-group { display: flex; gap: 16px; margin: 4px 0; }
    button { margin-top: 16px; padding: 10px 24px; background: #2965f1; color: white; border: none; border-radius: 6px; cursor: pointer; }
  </style>
</head>
<body>

  <h1>회원가입 폼</h1>

  <form action="#" method="get">
    <label for="username">이름</label>
    <input type="text" id="username" name="username" placeholder="이름을 입력하세요" required>

    <label for="email">이메일</label>
    <input type="email" id="email" name="email" placeholder="이메일을 입력하세요">

    <label for="password">비밀번호</label>
    <input type="password" id="password" name="password" placeholder="비밀번호를 입력하세요">

    <label>성별</label>
    <div class="radio-group">
      <label><input type="radio" name="gender" value="male"> 남성</label>
      <label><input type="radio" name="gender" value="female"> 여성</label>
    </div>

    <label for="job">직업</label>
    <select id="job" name="job">
      <option value="">선택하세요</option>
      <option value="student">학생</option>
      <option value="developer">개발자</option>
      <option value="designer">디자이너</option>
    </select>

    <label>관심 분야</label>
    <div class="checkbox-group">
      <label><input type="checkbox" name="interest" value="html"> HTML</label>
      <label><input type="checkbox" name="interest" value="css"> CSS</label>
      <label><input type="checkbox" name="interest" value="js"> JavaScript</label>
    </div>

    <button type="submit">가입하기</button>
    <button type="reset" style="background:#6b7280; margin-left:8px">초기화</button>
  </form>

</body>
</html>`,
      },
    ],
  },

  css: {
    title: 'CSS 기초',
    label: 'CSS',
    lessons: [
      {
        id: 'css-01',
        num: '01',
        title: 'CSS 개요',
        dataFile: 'data/css/01.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>CSS 개요</title>

  <!-- 방법 1: 내부 스타일 시트 -->
  <style>
    h1 { color: #e44d26; font-size: 2rem; }
    p  { color: #374151; line-height: 1.8; }
  </style>
</head>
<body>

  <!-- 방법 3: 인라인 스타일 -->
  <h1 style="text-align: center;">CSS로 스타일링하기</h1>

  <p>CSS는 웹 페이지의 <strong>디자인과 레이아웃</strong>을 담당합니다.</p>
  <p>선택자를 사용해 HTML 요소에 스타일을 적용합니다.</p>

  <div style="background: #eff6ff; padding: 16px; border-radius: 8px; margin-top: 16px;">
    이것은 인라인 스타일이 적용된 div입니다.
  </div>

</body>
</html>`,
      },
      {
        id: 'css-02',
        num: '02',
        title: '선택자',
        dataFile: 'data/css/02.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>CSS 선택자</title>
  <style>
    /* 전체 선택자 */
    * { box-sizing: border-box; }

    /* 태그 선택자 */
    h2 { color: #1a1f36; }

    /* 클래스 선택자 */
    .highlight { background: #fef08a; padding: 2px 6px; border-radius: 4px; }
    .red-text  { color: #e44d26; font-weight: 600; }
    .blue-box  { background: #eff6ff; border: 2px solid #2965f1; padding: 12px; border-radius: 8px; }

    /* id 선택자 */
    #main-title { font-size: 2rem; text-align: center; color: #5b5ef4; }

    /* 복합 선택자: 자손 */
    .card p { color: #6b7280; font-size: 0.9rem; }

    /* 가상 클래스 */
    a:hover { color: #e44d26; }
    li:first-child { font-weight: bold; }
  </style>
</head>
<body>

  <h1 id="main-title">CSS 선택자 연습</h1>

  <h2>클래스 선택자</h2>
  <p>이 단어는 <span class="highlight">형광펜</span>이 적용됐어요.</p>
  <p class="red-text">이 문장은 빨간색입니다.</p>

  <div class="blue-box">
    이것은 blue-box 클래스가 적용된 div입니다.
  </div>

  <div class="card" style="margin-top: 16px; border: 1px solid #e5e7eb; padding: 16px; border-radius: 8px;">
    <h3>카드 제목</h3>
    <p>이 문단은 .card p 선택자로 스타일이 적용됩니다.</p>
  </div>

  <h2>목록과 가상 클래스</h2>
  <ul>
    <li>첫 번째 항목 (굵게 표시)</li>
    <li>두 번째 항목</li>
    <li>세 번째 항목</li>
  </ul>

  <a href="#">마우스를 올려보세요 (hover 효과)</a>

</body>
</html>`,
      },
      {
        id: 'css-03',
        num: '03',
        title: '글꼴 관련 스타일',
        dataFile: 'data/css/03.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>글꼴 관련 스타일</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;700&family=Noto+Serif+KR&display=swap" rel="stylesheet">
  <style>
    body { padding: 24px; }

    .serif-font {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.1rem;
    }

    .sans-font {
      font-family: 'Noto Sans KR', sans-serif;
      font-size: 1.1rem;
    }

    .mono-font {
      font-family: 'Courier New', monospace;
      font-size: 1rem;
    }

    .font-sizes p { margin: 6px 0; }
    .size-sm  { font-size: 0.75rem; }
    .size-md  { font-size: 1rem; }
    .size-lg  { font-size: 1.5rem; }
    .size-xl  { font-size: 2rem; }
    .size-rem { font-size: 1.25rem; }

    .font-weights span { display: block; margin: 4px 0; font-size: 1.1rem; }
    .w-300 { font-weight: 300; }
    .w-400 { font-weight: 400; }
    .w-600 { font-weight: 600; }
    .w-700 { font-weight: 700; }

    .italic-style { font-style: italic; font-size: 1.1rem; }
    .line-height-demo { line-height: 2; font-size: 0.95rem; color: #374151; }
  </style>
</head>
<body>

  <h2>글꼴 종류 (font-family)</h2>
  <p class="serif-font">Noto Serif KR - 세리프 폰트입니다.</p>
  <p class="sans-font">Noto Sans KR - 산세리프 폰트입니다.</p>
  <p class="mono-font">Courier New - 모노스페이스 폰트입니다.</p>

  <h2>글자 크기 (font-size)</h2>
  <div class="font-sizes">
    <p class="size-sm">0.75rem - 작은 텍스트</p>
    <p class="size-md">1rem - 기본 텍스트</p>
    <p class="size-lg">1.5rem - 큰 텍스트</p>
    <p class="size-xl">2rem - 매우 큰 텍스트</p>
  </div>

  <h2>글자 굵기 (font-weight)</h2>
  <div class="font-weights">
    <span class="w-300">300 - Light</span>
    <span class="w-400">400 - Regular</span>
    <span class="w-600">600 - SemiBold</span>
    <span class="w-700">700 - Bold</span>
  </div>

  <h2>기울임 (font-style)</h2>
  <p class="italic-style">font-style: italic 이 적용된 문장입니다.</p>

  <h2>줄 간격 (line-height)</h2>
  <p class="line-height-demo">line-height: 2를 적용했습니다.<br>줄 간격이 넓어져 가독성이 좋아집니다.<br>긴 텍스트를 읽을 때 특히 중요한 속성입니다.</p>

</body>
</html>`,
      },
      {
        id: 'css-04',
        num: '04',
        title: '텍스트 관련 스타일',
        dataFile: 'data/css/04.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>텍스트 관련 스타일</title>
  <style>
    body { padding: 24px; max-width: 600px; }
    section { margin: 24px 0; }

    /* text-align */
    .align-left   { text-align: left;   background: #f3f4f6; padding: 8px; margin: 4px 0; }
    .align-center { text-align: center; background: #f3f4f6; padding: 8px; margin: 4px 0; }
    .align-right  { text-align: right;  background: #f3f4f6; padding: 8px; margin: 4px 0; }

    /* text-decoration */
    .underline    { text-decoration: underline; }
    .line-through { text-decoration: line-through; color: #9ca3af; }
    .no-underline { text-decoration: none; color: #2965f1; }

    /* text-transform */
    .uppercase  { text-transform: uppercase; }
    .lowercase  { text-transform: lowercase; }
    .capitalize { text-transform: capitalize; }

    /* letter-spacing & word-spacing */
    .letter-wide { letter-spacing: 0.15em; }
    .word-wide   { word-spacing: 12px; }

    /* text-shadow */
    .shadow-soft { text-shadow: 1px 1px 4px rgba(0,0,0,0.2); font-size: 1.5rem; }
    .shadow-bold { text-shadow: 2px 2px 0 #2965f1; font-size: 1.5rem; color: white; -webkit-text-stroke: 1px #2965f1; }

    /* overflow */
    .ellipsis {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 200px;
      background: #f3f4f6;
      padding: 6px 10px;
      border-radius: 4px;
    }
  </style>
</head>
<body>

  <section>
    <h2>text-align (정렬)</h2>
    <p class="align-left">왼쪽 정렬 (기본값)</p>
    <p class="align-center">가운데 정렬</p>
    <p class="align-right">오른쪽 정렬</p>
  </section>

  <section>
    <h2>text-decoration (장식)</h2>
    <p class="underline">밑줄 텍스트</p>
    <p class="line-through">취소선 텍스트</p>
    <p><a class="no-underline" href="#">링크의 밑줄 제거</a></p>
  </section>

  <section>
    <h2>text-transform (변환)</h2>
    <p class="uppercase">hello world → HELLO WORLD</p>
    <p class="lowercase">HELLO WORLD → hello world</p>
    <p class="capitalize">hello world → Hello World</p>
  </section>

  <section>
    <h2>letter-spacing / word-spacing</h2>
    <p class="letter-wide">자간이 넓어졌습니다.</p>
    <p class="word-wide">단어 사이 간격이 넓어집니다.</p>
  </section>

  <section>
    <h2>text-overflow</h2>
    <p class="ellipsis">이 텍스트는 너무 길어서 말줄임표로 표시됩니다.</p>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-05',
        num: '05',
        title: '문단 · 목록 스타일',
        dataFile: 'data/css/05.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>문단 · 목록 스타일</title>
  <style>
    body { padding: 24px; max-width: 600px; }
    section { margin: 24px 0; }

    /* list-style-type */
    .list-disc    { list-style-type: disc; }
    .list-circle  { list-style-type: circle; }
    .list-square  { list-style-type: square; }
    .list-none    { list-style-type: none; padding: 0; }

    /* list-style-position */
    .list-inside  { list-style-position: inside; background: #f3f4f6; padding: 12px; }
    .list-outside { list-style-position: outside; background: #f3f4f6; padding: 12px 12px 12px 28px; }

    /* 커스텀 목록 */
    .custom-list  { list-style: none; padding: 0; }
    .custom-list li {
      padding: 8px 0 8px 24px;
      position: relative;
      border-bottom: 1px solid #e5e7eb;
    }
    .custom-list li::before {
      content: '→';
      position: absolute;
      left: 0;
      color: #2965f1;
      font-weight: bold;
    }

    /* ol 스타일 */
    .ol-roman { list-style-type: upper-roman; }
    .ol-alpha { list-style-type: lower-alpha; }
  </style>
</head>
<body>

  <section>
    <h2>list-style-type</h2>
    <ul class="list-disc">   <li>disc (기본값)</li><li>두 번째</li></ul>
    <ul class="list-circle"> <li>circle</li><li>두 번째</li></ul>
    <ul class="list-square"> <li>square</li><li>두 번째</li></ul>
    <ul class="list-none">   <li>none (마커 없음)</li><li>두 번째</li></ul>
  </section>

  <section>
    <h2>ol 번호 스타일</h2>
    <ol class="ol-roman"><li>로마 숫자</li><li>두 번째</li><li>세 번째</li></ol>
    <ol class="ol-alpha"><li>알파벳</li><li>두 번째</li><li>세 번째</li></ol>
  </section>

  <section>
    <h2>커스텀 목록 스타일</h2>
    <ul class="custom-list">
      <li>HTML 기초</li>
      <li>CSS 스타일링</li>
      <li>JavaScript 프로그래밍</li>
    </ul>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-06',
        num: '06',
        title: '배경 관련 스타일',
        dataFile: 'data/css/06.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>배경 관련 스타일</title>
  <style>
    body { padding: 24px; }
    .box {
      width: 100%;
      height: 120px;
      border-radius: 10px;
      margin: 12px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: white;
      text-shadow: 0 1px 3px rgba(0,0,0,0.3);
    }

    /* 배경 색상 */
    .bg-color { background-color: #2965f1; }
    .bg-rgba  { background-color: rgba(91, 94, 244, 0.7); color: #1a1f36; }

    /* 선형 그라디언트 */
    .bg-gradient-lr { background: linear-gradient(to right, #e44d26, #f7ba2a); }
    .bg-gradient-br { background: linear-gradient(135deg, #667eea, #764ba2); }

    /* 방사형 그라디언트 */
    .bg-radial { background: radial-gradient(circle, #4facfe, #00f2fe); }

    /* 배경 이미지 */
    .bg-image {
      background-image: url('https://picsum.photos/600/200');
      background-size: cover;
      background-position: center;
      height: 160px;
    }

    .bg-image-contain {
      background-image: url('https://picsum.photos/100/100');
      background-size: contain;
      background-repeat: no-repeat;
      background-color: #f3f4f6;
      color: #374151;
    }
  </style>
</head>
<body>

  <h2>background-color</h2>
  <div class="box bg-color">background-color: #2965f1</div>
  <div class="box bg-rgba">background-color: rgba(91, 94, 244, 0.7)</div>

  <h2>linear-gradient</h2>
  <div class="box bg-gradient-lr">linear-gradient(to right, #e44d26, #f7ba2a)</div>
  <div class="box bg-gradient-br">linear-gradient(135deg, #667eea, #764ba2)</div>

  <h2>radial-gradient</h2>
  <div class="box bg-radial">radial-gradient(circle, #4facfe, #00f2fe)</div>

  <h2>background-image</h2>
  <div class="box bg-image">background-size: cover</div>
  <div class="box bg-image-contain">background-size: contain</div>

</body>
</html>`,
      },
      {
        id: 'css-07',
        num: '07',
        title: '박스 모델 · 표 스타일',
        dataFile: 'data/css/07.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>박스 모델</title>
  <style>
    body { padding: 24px; }

    /* 박스 모델 시각화 */
    .box-model-demo {
      width: 200px;
      padding: 20px;
      border: 5px solid #2965f1;
      margin: 30px auto;
      background: #eff6ff;
      text-align: center;
    }

    /* box-sizing 차이 */
    .box-content { box-sizing: content-box; width: 200px; padding: 20px; border: 4px solid #e44d26; background: #fff4f0; margin: 8px; }
    .box-border  { box-sizing: border-box;  width: 200px; padding: 20px; border: 4px solid #16a34a; background: #f0fdf4; margin: 8px; }

    /* 표 스타일 */
    table { border-collapse: collapse; width: 100%; margin-top: 16px; }
    th { background: #1a1f36; color: white; padding: 10px 14px; text-align: left; }
    td { padding: 9px 14px; border-bottom: 1px solid #e5e7eb; }
    tr:nth-child(even) td { background: #f8f9fc; }
    tr:hover td { background: #eff6ff; }
  </style>
</head>
<body>

  <h2>박스 모델 (Box Model)</h2>
  <div class="box-model-demo">
    이 박스의 구조:<br>
    margin → border → padding → content
  </div>

  <h2>box-sizing 비교</h2>
  <div class="box-content">content-box (기본값)<br>width + padding + border 합산</div>
  <div class="box-border">border-box<br>width 안에 padding + border 포함</div>

  <h2>표 스타일</h2>
  <table>
    <thead>
      <tr>
        <th>이름</th><th>역할</th><th>언어</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>홍길동</td><td>프론트엔드</td><td>HTML/CSS/JS</td></tr>
      <tr><td>김영희</td><td>백엔드</td><td>Python</td></tr>
      <tr><td>이철수</td><td>풀스택</td><td>React/Node</td></tr>
    </tbody>
  </table>

</body>
</html>`,
      },
      {
        id: 'css-08',
        num: '08',
        title: '레이아웃 스타일',
        dataFile: 'data/css/08.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>레이아웃 스타일</title>
  <style>
    * { box-sizing: border-box; }
    body { padding: 20px; }
    section { margin: 28px 0; }

    /* display */
    .d-block        { display: block;        background: #dbeafe; padding: 8px; margin: 4px 0; }
    .d-inline       { display: inline;       background: #fef08a; padding: 4px 8px; }
    .d-inline-block { display: inline-block; background: #dcfce7; padding: 8px 14px; width: 120px; height: 50px; vertical-align: middle; }

    /* position */
    .pos-relative { position: relative; background: #f3f4f6; height: 100px; border: 1px solid #d1d5db; }
    .pos-absolute { position: absolute; top: 10px; right: 10px; background: #2965f1; color: white; padding: 6px 12px; border-radius: 4px; font-size: 0.8rem; }

    /* float 레이아웃 */
    .clearfix::after { content: ''; display: table; clear: both; }
    .float-box { width: 48%; padding: 16px; background: #f3f4f6; border-radius: 6px; }
    .float-left  { float: left;  margin-right: 4%; }
    .float-right { float: right; }
  </style>
</head>
<body>

  <section>
    <h2>display 속성</h2>
    <div class="d-block">block: 한 줄 전체 차지</div>
    <div class="d-block">두 번째 block 요소 (자동 줄바꿈)</div>
    <br>
    <span class="d-inline">inline A</span>
    <span class="d-inline">inline B</span>
    <span class="d-inline">inline C</span>
    <br><br>
    <div class="d-inline-block">inline-block 1</div>
    <div class="d-inline-block">inline-block 2</div>
    <div class="d-inline-block">inline-block 3</div>
  </section>

  <section>
    <h2>position 속성</h2>
    <div class="pos-relative">
      <p style="padding:10px;">position: relative 부모 요소</p>
      <div class="pos-absolute">absolute 자식</div>
    </div>
  </section>

  <section>
    <h2>float 레이아웃</h2>
    <div class="clearfix">
      <div class="float-box float-left">
        <strong>왼쪽 박스 (float: left)</strong>
        <p>float: left가 적용된 박스입니다.</p>
      </div>
      <div class="float-box float-right">
        <strong>오른쪽 박스 (float: right)</strong>
        <p>float: right가 적용된 박스입니다.</p>
      </div>
    </div>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-09',
        num: '09',
        title: 'Flex 관련 스타일',
        dataFile: 'data/css/09.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>Flexbox</title>
  <style>
    * { box-sizing: border-box; }
    body { padding: 20px; }
    section { margin: 24px 0; }

    .item {
      background: #2965f1;
      color: white;
      width: 80px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      font-weight: 600;
    }

    /* flex-direction */
    .flex-row    { display: flex; flex-direction: row;    gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }
    .flex-col    { display: flex; flex-direction: column; gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }

    /* justify-content */
    .j-start    { display: flex; justify-content: flex-start;    gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }
    .j-center   { display: flex; justify-content: center;        gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }
    .j-between  { display: flex; justify-content: space-between; gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }
    .j-around   { display: flex; justify-content: space-around;  background: #f3f4f6; padding: 12px; border-radius: 8px; }

    /* align-items */
    .a-start    { display: flex; align-items: flex-start; gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; height: 120px; }
    .a-center   { display: flex; align-items: center;     gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; height: 120px; }
    .a-end      { display: flex; align-items: flex-end;   gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; height: 120px; }

    /* flex-wrap */
    .flex-wrap  { display: flex; flex-wrap: wrap; gap: 8px; background: #f3f4f6; padding: 12px; border-radius: 8px; }
  </style>
</head>
<body>

  <section>
    <h2>flex-direction</h2>
    <div class="flex-row">
      <div class="item">1</div><div class="item">2</div><div class="item">3</div>
    </div>
    <p style="margin:4px 0 8px; font-size:0.85rem; color:#6b7280;">↑ row (기본값)</p>
    <div class="flex-col" style="width:fit-content;">
      <div class="item">1</div><div class="item">2</div><div class="item">3</div>
    </div>
    <p style="margin:4px 0; font-size:0.85rem; color:#6b7280;">↑ column</p>
  </section>

  <section>
    <h2>justify-content (주축 정렬)</h2>
    <div class="j-start">   <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">flex-start</p>
    <div class="j-center">  <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">center</p>
    <div class="j-between"> <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">space-between</p>
  </section>

  <section>
    <h2>align-items (교차축 정렬)</h2>
    <div class="a-start">  <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">flex-start</p>
    <div class="a-center"> <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">center</p>
    <div class="a-end">    <div class="item">1</div><div class="item">2</div><div class="item">3</div></div>
    <p style="font-size:0.8rem;color:#6b7280;margin:2px 0 8px">flex-end</p>
  </section>

  <section>
    <h2>flex-wrap</h2>
    <div class="flex-wrap">
      <div class="item">1</div><div class="item">2</div><div class="item">3</div>
      <div class="item">4</div><div class="item">5</div><div class="item">6</div>
      <div class="item">7</div><div class="item">8</div>
    </div>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-10',
        num: '10',
        title: 'Grid 관련 스타일',
        dataFile: 'data/css/10.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>CSS Grid</title>
  <style>
    * { box-sizing: border-box; }
    body { padding: 20px; }
    section { margin: 24px 0; }

    .cell {
      background: #2965f1;
      color: white;
      padding: 16px;
      border-radius: 6px;
      font-weight: 600;
      text-align: center;
    }

    /* 기본 그리드 */
    .grid-3col {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    /* 혼합 컬럼 */
    .grid-mixed {
      display: grid;
      grid-template-columns: 200px 1fr 1fr;
      gap: 10px;
    }

    /* 행 지정 */
    .grid-with-rows {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-template-rows: 80px 80px;
      gap: 10px;
    }

    /* span 병합 */
    .grid-span {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 80px);
      gap: 10px;
    }

    .span-col2 { grid-column: span 2; background: #e44d26; }
    .span-row2 { grid-row: span 2;    background: #16a34a; }

    /* 레이아웃 영역 배치 */
    .page-layout {
      display: grid;
      grid-template-areas:
        "header header header"
        "sidebar main main"
        "footer footer footer";
      grid-template-columns: 160px 1fr 1fr;
      grid-template-rows: 60px 160px 50px;
      gap: 8px;
    }

    .page-layout .cell { opacity: 0.9; }
    .area-header  { grid-area: header;  background: #1a1f36; }
    .area-sidebar { grid-area: sidebar; background: #374151; }
    .area-main    { grid-area: main;    background: #2965f1; }
    .area-footer  { grid-area: footer;  background: #6b7280; }
  </style>
</head>
<body>

  <section>
    <h2>기본 3열 그리드</h2>
    <div class="grid-3col">
      <div class="cell">1</div><div class="cell">2</div><div class="cell">3</div>
      <div class="cell">4</div><div class="cell">5</div><div class="cell">6</div>
    </div>
  </section>

  <section>
    <h2>혼합 컬럼 (200px + 1fr + 1fr)</h2>
    <div class="grid-mixed">
      <div class="cell">200px</div><div class="cell">1fr</div><div class="cell">1fr</div>
    </div>
  </section>

  <section>
    <h2>span으로 셀 병합</h2>
    <div class="grid-span">
      <div class="cell span-col2">col span 2</div>
      <div class="cell span-row2">row span 2</div>
      <div class="cell">4</div><div class="cell">5</div>
    </div>
  </section>

  <section>
    <h2>grid-template-areas (페이지 레이아웃)</h2>
    <div class="page-layout">
      <div class="cell area-header">Header</div>
      <div class="cell area-sidebar">Sidebar</div>
      <div class="cell area-main">Main Content</div>
      <div class="cell area-footer">Footer</div>
    </div>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-11',
        num: '11',
        title: 'Transform',
        dataFile: 'data/css/11.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>CSS Transform</title>
  <style>
    * { box-sizing: border-box; }
    body { padding: 24px; }
    section { margin: 28px 0; }

    .box-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
      align-items: center;
    }

    .box {
      width: 100px;
      height: 100px;
      background: #2965f1;
      color: white;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      font-size: 0.78rem;
      font-weight: 600;
      transition: transform 0.3s ease;
      cursor: pointer;
    }

    .box:hover { opacity: 0.85; }

    /* translate */
    .t-x   { transform: translateX(20px); }
    .t-y   { transform: translateY(-20px); }
    .t-xy  { transform: translate(20px, -20px); }

    /* rotate */
    .r-45  { transform: rotate(45deg); }
    .r-n30 { transform: rotate(-30deg); }

    /* scale */
    .s-big  { transform: scale(1.3); }
    .s-x    { transform: scaleX(1.5); }
    .s-y    { transform: scaleY(0.6); }

    /* skew */
    .sk-x  { transform: skewX(20deg); }
    .sk-y  { transform: skewY(10deg); }

    /* 복합 */
    .combined { transform: rotate(15deg) scale(0.9) translateY(-10px); background: #e44d26; }

    /* hover transform */
    .hover-demo {
      width: 160px;
      height: 60px;
      background: #16a34a;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      cursor: pointer;
    }
    .hover-demo:hover {
      transform: scale(1.08) translateY(-4px);
      box-shadow: 0 12px 24px rgba(22, 163, 74, 0.35);
    }
  </style>
</head>
<body>

  <section>
    <h2>translate (이동)</h2>
    <div class="box-grid">
      <div class="box t-x">translateX<br>(20px)</div>
      <div class="box t-y">translateY<br>(-20px)</div>
      <div class="box t-xy">translate<br>(20, -20)</div>
    </div>
  </section>

  <section>
    <h2>rotate (회전)</h2>
    <div class="box-grid">
      <div class="box r-45">rotate<br>(45deg)</div>
      <div class="box r-n30">rotate<br>(-30deg)</div>
    </div>
  </section>

  <section>
    <h2>scale (크기)</h2>
    <div class="box-grid">
      <div class="box s-big">scale(1.3)</div>
      <div class="box s-x">scaleX(1.5)</div>
      <div class="box s-y">scaleY(0.6)</div>
    </div>
  </section>

  <section>
    <h2>복합 transform + hover 효과</h2>
    <div class="box-grid">
      <div class="box combined">combined</div>
      <div class="hover-demo">마우스를 올려보세요</div>
    </div>
  </section>

</body>
</html>`,
      },
      {
        id: 'css-12',
        num: '12',
        title: 'Transition & Animation',
        dataFile: 'data/css/12.md',
        starterCode: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>Transition &amp; Animation</title>
  <style>
    * { box-sizing: border-box; }
    body { padding: 24px; background: #f8f9fc; }
    section { margin: 32px 0; }

    /* ─ Transition ─ */
    .t-btn {
      padding: 12px 28px;
      border-radius: 8px;
      border: 2px solid #2965f1;
      background: white;
      color: #2965f1;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-right: 12px;
    }
    .t-btn:hover { background: #2965f1; color: white; transform: translateY(-3px); box-shadow: 0 8px 20px rgba(41,101,241,0.3); }

    /* ─ Keyframe Animations ─ */
    @keyframes slideIn {
      from { transform: translateX(-60px); opacity: 0; }
      to   { transform: translateX(0);     opacity: 1; }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50%       { transform: scale(1.12); }
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); animation-timing-function: ease-out; }
      50%       { transform: translateY(-30px); animation-timing-function: ease-in; }
    }

    @keyframes colorChange {
      0%   { background: #e44d26; }
      33%  { background: #2965f1; }
      66%  { background: #16a34a; }
      100% { background: #e44d26; }
    }

    .anim-box {
      width: 90px; height: 90px;
      border-radius: 10px;
      background: #2965f1;
      color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 600;
      text-align: center;
    }

    .anim-grid { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }

    .slide   { animation: slideIn    0.8s ease forwards; }
    .pulse   { animation: pulse      1.2s ease-in-out infinite; }
    .spin    { animation: spin       2s   linear infinite; border-radius: 50%; }
    .bounce  { animation: bounce     1s   ease infinite; }
    .color-c { animation: colorChange 3s  ease infinite; }

    /* ─ Loader 예제 ─ */
    .loader {
      display: flex; gap: 8px; align-items: center;
    }
    @keyframes dotBounce {
      0%, 80%, 100% { transform: translateY(0); }
      40%            { transform: translateY(-16px); }
    }
    .dot {
      width: 12px; height: 12px;
      background: #2965f1;
      border-radius: 50%;
      animation: dotBounce 1.4s ease-in-out infinite;
    }
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }
  </style>
</head>
<body>

  <section>
    <h2>Transition (hover 버튼)</h2>
    <button class="t-btn">마우스를 올려보세요</button>
    <button class="t-btn" style="border-color:#e44d26;color:#e44d26;">
      또 다른 버튼
    </button>
  </section>

  <section>
    <h2>@keyframes 애니메이션</h2>
    <div class="anim-grid">
      <div class="anim-box slide">slideIn</div>
      <div class="anim-box pulse">pulse</div>
      <div class="anim-box spin">spin</div>
      <div class="anim-box bounce">bounce</div>
      <div class="anim-box color-c">color</div>
    </div>
  </section>

  <section>
    <h2>로딩 애니메이션 예제</h2>
    <div class="loader">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  </section>

</body>
</html>`,
      },
    ],
  },
};
