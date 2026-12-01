# JAST 진로상담 — 브랜드 블로그 · 콘텐츠 허브

온라인 1:1 진로상담 사업체 **JAST(자스트)**의 공식 블로그 겸 콘텐츠 허브입니다.
Jekyll 4.3으로 빌드되어 **Cloudflare Pages**에 배포됩니다. (GitHub Pages는 사용하지 않습니다.)

- 라이브: https://jast-career.pages.dev/
- 1:1 상담 채널: http://pf.kakao.com/_SjiHl (카카오톡 채널)

## 구조

```
_config.yml            사이트 설정 (GA4, Search Console, AdSense 슬롯, 카카오 링크)
_data/categories.yml   4개 카테고리 정의 (헤더·홈·푸터가 공통 참조)
_layouts/              default / page / post / category
_includes/             head, header, footer, cta-box, post-card, toc 등
_posts/                글 (permalink: /posts/:title/)
category/<slug>/       카테고리 목록 페이지 4개
about / contact / privacy / disclaimer
assets/                main.css, main.js, 이미지
```

## 카테고리

| slug | 이름 | 내용 |
| --- | --- | --- |
| `career-path` | 진로·직무 탐색 | 전공·경험을 직무 언어로, 직무 과업 확인 |
| `job-prep` | 취업·이직 전략 | 채용공고 분석, 서류·면접, 이직 |
| `education-cert` | 진학·자격증 | 자격·학위·훈련 제도 비교 |
| `counseling-guide` | 상담 안내·사례 | 상담 준비, 질문 구조화, 진행 방식 |

## 글 추가

`_posts/YYYY-MM-DD-english-slug.md` 파일을 만들고 아래 front matter를 채웁니다.

```yaml
---
layout: post
title: "글 제목"
description: "검색 결과에 노출될 1~2문장 요약 (150자 이내)"
date: 2026-12-01 09:00:00 +0900
categories: [career-path]     # 위 4개 중 하나
tags: [태그1, 태그2]
keypoints:                    # 글 상단 '이 글의 핵심' (선택)
  - 핵심 1
  - 핵심 2
---
```

URL은 `/posts/<english-slug>/`가 됩니다. 목차는 본문의 `h2`·`h3`에서 자동 생성됩니다.

## 운영 설정

| 항목 | 위치 | 비고 |
| --- | --- | --- |
| 1:1 상담 링크 | `_config.yml` → `kakao_url` | 모든 CTA가 이 값을 참조 |
| 상담 운영 시간 | `_config.yml` → `consult_hours` | 푸터·문의 페이지 |
| GA4 측정 ID | `_config.yml` → `ga_measurement_id` | 비우면 스크립트 미출력 |
| Search Console | `_config.yml` → `google_site_verification` | 메타태그는 seo-tag가 출력 |
| AdSense | `_config.yml` → `adsense_client`, `adsense_slots` | 비우면 광고 마크업 자체가 없음(CLS 방지) |

개인 이메일 주소는 사이트에 노출하지 않습니다. 문의는 카카오톡 채널로만 받습니다.

## 로컬 미리보기

```bash
bundle install
bundle exec jekyll serve
```

## 배포

`main` 브랜치에 푸시하면 Cloudflare Pages(`jast-career`)가 자동으로 빌드합니다.
자동 웹훅이 끊긴 경우에는 Cloudflare Pages의 Deploy Hook으로 배포할 수 있습니다.

- 빌드 명령: `bundle exec jekyll build`
- 출력 디렉터리: `_site`
- 환경 변수: `RUBY_VERSION=3.3.5` (Cloudflare Pages Ruby 빌드)
