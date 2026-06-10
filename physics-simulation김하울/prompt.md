# Physics Simulation 웹 인터페이스 개발 가이드

이 명세는 전체 프로젝트의 통일성과 획기적인 유지보수 확장성을 유지하기 위한 가이드를 정의합니다.

## 개발 규칙
1. 모든 새로운 모듈은 루트 디렉토리에 독립 폴더(`simulationN/`)를 구성하며 내부에 `index.html`, `style.css`, `script.js` 형태로 컴포넌트를 이원화합니다.
2. 모든 개별 실험실 페이지는 허브 이동을 위한 `<a href="../index.html" class="back-btn">← 메인 허브로</a>` 내비게이션을 상단 헤더 컨테이너 내부에 바인딩해야 합니다.
3. 변수 일관성 제약조건:
   - `--primary-color: #2c3e50;` (헤더 레이아웃 배경 테마)
   - `--accent-color: #3498db;` (동작 상태 변경용 타겟 스위치 제어 버튼 테마)
   - UI 폰트는 가독성이 검증된 시스템 폰트 그룹 `'Segoe UI', Roboto, sans-serif` 세트를 공통 상속합니다.