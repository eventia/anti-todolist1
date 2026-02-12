# 기술 명세서 (TechSpec)

## 1. 기술 스택
- **프레임워크:** React 18+ (Vite 사용)
- **언어:** TypeScript
- **스타일링:** Tailwind CSS (v3+)
- **아이콘:** lucide-react (깔끔하고 모던한 아이콘)
- **패키지 매니저:** npm

## 2. 프로젝트 구조
```
src/
├── components/
│   ├── TodoItem.tsx       # 체크박스와 삭제 버튼이 있는 단일 할 일 항목
│   ├── TodoList.tsx       # 리스트 컨테이너 (활성/완료)
│   ├── AddTodo.tsx        # 할 일 추가 입력 필드
│   └── FilterBar.tsx      # 필터 토글 (전체/진행 중/완료)
├── types.ts               # TypeScript 인터페이스 (Todo, FilterType)
├── App.tsx                # 메인 상태 컨테이너 및 레이아웃
└── index.css             # 전역 스타일 및 Tailwind 설정
```

## 3. 데이터 모델
```typescript
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}
```

## 4. 상태 관리
- 할 일 목록 관리를 위해 `useState` 사용.
- 현재 필터 상태(`'all' | 'active' | 'completed'`)를 위해 `useState` 사용.
- `localStorage` 로드/저장을 위해 `useEffect` 사용. 키: `'todo-app-data'`.

## 5. 스타일링 & UX 상세
- **폰트:** 네이티브 느낌을 위해 시스템 폰트 스택(`-apple-system`, `BlinkMacSystemFont` 등) 사용.
- **색상:** 
  - 배경: `bg-gray-50`
  - 카드: `bg-white`, `shadow-sm`
  - 포인트: `text-blue-500` (iOS Blue)
- **반응형:** 모바일 우선, 데스크탑에서는 중앙 정렬된 최대 너비 적용.

## 6. 개발 규칙
- Hooks를 사용한 함수형 컴포넌트 사용.
- 엄격한 TypeScript 모드.
- 클래스 컴포넌트 사용 금지.
- 무거운 외부 UI 라이브러리(MUI, AntD 등) 지양 -> Headless 또는 순수 Tailwind 사용.
