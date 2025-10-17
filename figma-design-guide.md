# Figma Design System Guide
## 김승욱 교수 K-MOOC 랜딩페이지

### 📋 개요
이 문서는 김승욱 교수의 K-MOOC 강의 랜딩페이지를 위한 체계적인 디자인 시스템 가이드입니다. Figma에서 일관된 디자인을 구현하기 위한 모든 요소들을 정의합니다.

---

## 🎨 디자인 토큰 (Design Tokens)

### 색상 시스템 (Color System)

#### Primary Colors
```
Primary 50:  #eff6ff
Primary 100: #dbeafe
Primary 200: #bfdbfe
Primary 300: #93c5fd
Primary 400: #60a5fa
Primary 500: #3b82f6
Primary 600: #2563eb (메인 컬러)
Primary 700: #1d4ed8
Primary 800: #1e40af
Primary 900: #1e3a8a
```

#### Secondary Colors
```
Secondary 50:  #faf5ff
Secondary 100: #f3e8ff
Secondary 200: #e9d5ff
Secondary 300: #d8b4fe
Secondary 400: #c084fc
Secondary 500: #a855f7
Secondary 600: #9333ea
Secondary 700: #7c3aed
Secondary 800: #6b21a8
Secondary 900: #581c87
```

#### Neutral Colors
```
Neutral 50:  #f8fafc
Neutral 100: #f1f5f9
Neutral 200: #e2e8f0
Neutral 300: #cbd5e1
Neutral 400: #94a3b8
Neutral 500: #64748b
Neutral 600: #475569
Neutral 700: #334155
Neutral 800: #1e293b
Neutral 900: #0f172a
```

#### Semantic Colors
```
Success: #10b981
Warning: #f59e0b
Error:   #ef4444
Info:    #06b6d4
```

---

## 📝 타이포그래피 시스템 (Typography)

### 폰트 패밀리
- **Primary**: Noto Sans KR
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **Heading**: Noto Sans KR
- **Mono**: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace

### 폰트 크기
```
XS:   12px (0.75rem)
SM:   14px (0.875rem)
Base: 16px (1rem)
LG:   18px (1.125rem)
XL:   20px (1.25rem)
2XL:  24px (1.5rem)
3XL:  30px (1.875rem)
4XL:  36px (2.25rem)
5XL:  48px (3rem)
6XL:  60px (3.75rem)
```

### 폰트 웨이트
```
Light:     300
Normal:    400
Medium:    500
Semibold:  600
Bold:      700
Extrabold: 800
```

### 라인 하이트
```
Tight:    1.25
Snug:     1.375
Normal:   1.5
Relaxed:  1.625
Loose:    2
```

---

## 📏 간격 시스템 (Spacing)

### 스페이싱 스케일
```
0:   0px
1:   4px   (0.25rem)
2:   8px   (0.5rem)
3:   12px  (0.75rem)
4:   16px  (1rem)
5:   20px  (1.25rem)
6:   24px  (1.5rem)
8:   32px  (2rem)
10:  40px  (2.5rem)
12:  48px  (3rem)
16:  64px  (4rem)
20:  80px  (5rem)
24:  96px  (6rem)
32:  128px (8rem)
40:  160px (10rem)
48:  192px (12rem)
56:  224px (14rem)
64:  256px (16rem)
```

---

## 🎯 컴포넌트 시스템

### 버튼 (Button)

#### 버튼 타입
- **Primary**: 메인 액션 버튼 (Primary 600 배경)
- **Secondary**: 보조 액션 버튼 (투명 배경, Primary 600 테두리)
- **Ghost**: 텍스트 버튼 (투명 배경, 호버 시 배경색)

#### 버튼 크기
- **Small**: 8px 16px 패딩, 14px 폰트
- **Base**: 12px 24px 패딩, 16px 폰트
- **Large**: 16px 32px 패딩, 18px 폰트

#### 버튼 상태
- **Default**: 기본 상태
- **Hover**: 호버 상태 (위로 1px 이동, 그림자 추가)
- **Focus**: 포커스 상태 (2px Primary 600 아웃라인)
- **Disabled**: 비활성화 상태 (50% 투명도)

### 카드 (Card)

#### 카드 구조
```
┌─────────────────────────┐
│ Header (선택사항)        │
├─────────────────────────┤
│ Body (메인 콘텐츠)       │
├─────────────────────────┤
│ Footer (선택사항)        │
└─────────────────────────┘
```

#### 카드 스타일
- **배경**: White
- **테두리**: 1px Neutral 200
- **모서리**: 12px 반경
- **그림자**: Small shadow
- **호버**: Medium shadow, 위로 2px 이동

### 네비게이션 (Navigation)

#### 네비바 스타일
- **배경**: White 95% 투명도
- **블러**: 10px backdrop-filter
- **높이**: 70px
- **테두리**: 하단 1px Neutral 200

#### 네비 링크
- **기본**: Neutral 800
- **호버**: Primary 600
- **액티브**: Primary 600 + 하단 2px 라인

---

## 📱 반응형 디자인

### 브레이크포인트
```
Mobile:  ≤ 480px
Tablet:  481px - 768px
Desktop: ≥ 769px
```

### 반응형 규칙
- **모바일**: 1열 그리드, 작은 폰트 크기, 큰 터치 영역
- **태블릿**: 2열 그리드, 중간 폰트 크기
- **데스크톱**: 4열 그리드, 전체 폰트 크기

---

## 🎭 애니메이션 시스템

### 트랜지션
```
Fast:   150ms ease
Base:   200ms ease
Slow:   300ms ease
Slower: 500ms ease
```

### 애니메이션 효과
- **페이드 인**: opacity 0 → 1
- **슬라이드 업**: translateY(30px) → translateY(0)
- **호버 리프트**: translateY(0) → translateY(-2px)
- **스케일**: scale(1) → scale(1.05)

---

## 🖼️ 이미지 시스템

### 이미지 비율
- **히어로 배경**: 16:9 (1920x1080)
- **프로필 이미지**: 1:1 (300x300)
- **강의 카드**: 3:2 (600x400)
- **통계 이미지**: 1:1 (150x150)

### 이미지 처리
- **오브젝트 피트**: cover
- **오브젝트 포지션**: center
- **로딩**: 페이드 인 효과
- **에러**: 대체 이미지 자동 로드

---

## 🎨 Figma 구현 가이드

### 1. 디자인 토큰 설정
1. Figma에서 Variables 패널 열기
2. Color Variables 생성 (Primary, Secondary, Neutral, Semantic)
3. Typography Variables 생성 (Font Size, Font Weight, Line Height)
4. Spacing Variables 생성

### 2. 컴포넌트 생성
1. **Button Component**: Primary, Secondary, Ghost 변형
2. **Card Component**: Header, Body, Footer 슬롯
3. **Navigation Component**: 로고, 메뉴 아이템
4. **Typography Components**: Heading 1-6, Body Text

### 3. 오토레이아웃 설정
1. 모든 컴포넌트에 Auto Layout 적용
2. 적절한 Padding과 Gap 설정
3. Fill과 Stroke 스타일 적용

### 4. 반응형 설정
1. Constraints 설정 (Left & Right, Top & Bottom)
2. Auto Layout의 Hug Contents 설정
3. 최소/최대 너비 설정

### 5. 프로토타이핑
1. 호버 상태 인터랙션 설정
2. 페이지 간 전환 애니메이션
3. 스크롤 기반 애니메이션

---

## 📋 체크리스트

### 디자인 일관성
- [ ] 모든 색상이 디자인 토큰 사용
- [ ] 타이포그래피가 정의된 스케일 사용
- [ ] 간격이 4px 그리드 시스템 준수
- [ ] 컴포넌트가 재사용 가능한 구조

### 접근성
- [ ] 색상 대비 비율 4.5:1 이상
- [ ] 터치 영역 최소 44px
- [ ] 키보드 네비게이션 가능
- [ ] 스크린 리더 지원

### 반응형
- [ ] 모바일 우선 설계
- [ ] 터치 친화적 인터페이스
- [ ] 적절한 텍스트 크기
- [ ] 이미지 최적화

---

## 🔗 관련 파일

- `design-system.css`: CSS 변수 및 컴포넌트 스타일
- `figma-components.html`: 컴포넌트 데모 페이지
- `index.html`: 메인 랜딩 페이지
- `styles.css`: 추가 스타일링
- `script.js`: 인터랙션 및 애니메이션

---

## 📞 문의

디자인 시스템에 대한 문의나 개선 사항이 있으시면 언제든지 연락주세요.

**김승욱 교수 K-MOOC 강의**
- 웹사이트: https://www.kmooc.kr
- 이메일: [연락처 정보]
