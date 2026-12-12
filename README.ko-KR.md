# dbe-desktop

[English](README.md) · 한국어

DBE 데스크톱: Chromium이 새 탭 페이지로 보여 주는 사이트이며 주소는 `http://desktop.localhost/`입니다. 빌드 과정이 없는 순수 HTML, CSS, JavaScript입니다. 라이선스: GPL-2.0-or-later.

| 경로 | 설치 위치 |
|---|---|
| `desktop/` | `/usr/desktop` (패키지 `dbe-desktop`), `dbe-server`가 제공 |

## 개발

`../dbe-server`에서 실행합니다.

```sh
go run ./cmd/dbe-server -listen 127.0.0.1:8080 -desktop-root ../dbe-desktop/desktop
```

그다음 `http://desktop.localhost:8080/`을 열고, 파일을 고친 뒤 새로 고칩니다.

## 패키지

Debian에서 `dpkg-buildpackage -b -us -uc`. `../dbe-os/iso`의 ISO 빌드는 이 작업을 대신 해 줍니다.
