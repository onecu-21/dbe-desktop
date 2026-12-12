# dbe-desktop

English · [한국어](README.ko-KR.md)

The DBE desktop: the site Chromium shows as its new tab page, at `http://desktop.localhost/`. Plain HTML, CSS and JavaScript with no build step. License: GPL-2.0-or-later.

| Path | Installed to |
|---|---|
| `desktop/` | `/usr/desktop` (package `dbe-desktop`), served by `dbe-server` |

## Develop

From `../dbe-server`:

```sh
go run ./cmd/dbe-server -listen 127.0.0.1:8080 -desktop-root ../dbe-desktop/desktop
```

Then open `http://desktop.localhost:8080/`. Edit the files and reload.

## Package

`dpkg-buildpackage -b -us -uc` on Debian. The ISO build in `../dbe-os/iso` does this for you.
