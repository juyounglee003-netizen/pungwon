# 풍원부품 홈페이지

(주) 풍원부품 PUNGWON ENGINE PARTS CO.,LTD. 회사 소개 사이트입니다.
빌드 과정 없는 정적 사이트로, GitHub Pages에서 바로 게시됩니다.

## 구성

```
index.html      페이지 본문
css/style.css   스타일
js/main.js      제품 갤러리, CONTACT 선택창, 이미지 확대
images/         매장·제품 사진
```

## 수정 방법

- 제품 부품번호: `index.html`의 각 제품 `<table class="parts">` 안의 행을 추가/수정
- 제품 사진: `images/`에 파일을 넣고 해당 제품의 `gallery__slide`, `gallery__thumb` 이미지 경로를 함께 변경
- 연락처: `index.html`에서 전화번호(`tel:`)와 메일(`mailto:`)을 검색해 변경

## 게시

저장소 Settings → Pages → Branch를 `main` / `(root)`로 지정하면
`https://<계정명>.github.io/<저장소명>/` 주소로 게시됩니다.
