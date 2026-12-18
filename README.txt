종합방재센터 가이드북 AI 검색 봇 - PWA 파일

구성 파일
- index.html: 앱 화면 및 기존 Google Apps Script 연결 (상단 헤더 감추기/다시 보기 토글 지원)
- manifest.webmanifest: 앱 이름, 홈 화면 표시 이름, 아이콘 설정
- sw.js: 앱 기본 파일 캐시(검색 기능은 인터넷 연결 필요)
- robot-avatar-192.png / robot-avatar-512.png: 홈 화면 로봇 아이콘

연결 주소
- https://script.google.com/macros/s/AKfycbz-jGcy3ItF7Rim65XIjz9f4q_aTHf_3SwE_Ed8N05Ajj_HR03VUhpvXaW3sEN5ReRxOA/exec

GitHub 업로드 방법
1. GitHub에서 새 저장소를 만들거나 기존 저장소를 엽니다.
2. 이 폴더 안의 파일 5개를 저장소 최상위(root)에 업로드합니다.
   (ZIP 파일 자체를 올리는 것이 아니라 압축을 풀고 파일들을 올리세요.)
3. 저장소 Settings > Pages로 이동합니다.
4. Build and deployment에서 Deploy from a branch를 선택합니다.
5. Branch는 main, 폴더는 /(root)로 선택하고 Save를 누릅니다.
6. 배포된 https://계정명.github.io/저장소명/ 주소를 갤럭시 Chrome에서 엽니다.
7. Chrome 메뉴에서 '앱 설치' 또는 '홈 화면에 추가'를 선택합니다.

참고
- 앱 이름은 '종합방재센터 가이드북 AI 검색 봇', 홈 화면 짧은 이름은 '방재센터 AI'입니다.
- 기존 Google Apps Script 주소는 index.html에 입력되어 있습니다.
- iframe이 비어 있거나 차단 메시지가 나오면 Apps Script의 doGet()에서
  XFrameOptionsMode.ALLOWALL 설정 및 웹앱 배포 권한을 확인해야 할 수 있습니다.
- 검색 기능은 온라인 상태에서 동작합니다.
