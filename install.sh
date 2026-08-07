#!/bin/sh

set -eu

REPO_OWNER="${REPO_OWNER:-rosenholt}"
REPO_NAME="${REPO_NAME:-podkop-alt-dashboard}"
RAW_BASE_URL="https://github.com/${REPO_OWNER}/${REPO_NAME}/raw/main"
VIEW_LEGACY_URL="${RAW_BASE_URL}/packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main.js"
VIEW_URL="${RAW_BASE_URL}/packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main_v2.js"
MENU_URL="${RAW_BASE_URL}/packages/luci-app-podkop-alt-dashboard/root/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json"
ACL_URL="${RAW_BASE_URL}/packages/luci-app-podkop-alt-dashboard/root/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json"
VIEW_LEGACY_DST="/www/luci-static/resources/view/podkop_alt_dashboard/main.js"
VIEW_DST="/www/luci-static/resources/view/podkop_alt_dashboard/main_v2.js"
MENU_DST="/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json"
ACL_DST="/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json"

log() {
  printf '%s\n' "$*" >&2
}

fail() {
  printf 'Error: %s\n' "$*" >&2
  exit 1
}

fetch_text() {
  url="$1"

  if command -v wget >/dev/null 2>&1; then
    wget -qO- "$url" 2>/dev/null || return 1
    return 0
  fi

  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "$url" || return 1
    return 0
  fi

  fail "wget or curl is required."
}

require_podkop() {
  command -v /usr/bin/podkop >/dev/null 2>&1 || command -v podkop >/dev/null 2>&1 || \
    fail "Podkop must be installed before installing Podkop Alt Dashboard."
}

require_luci() {
  [ -d /www/luci-static ] || fail "LuCI files were not found on this router."
}

main() {
  require_podkop
  require_luci

  mkdir -p /www/luci-static/resources/view/podkop_alt_dashboard /usr/share/luci/menu.d /usr/share/rpcd/acl.d

  log "Deploying Podkop Alt Dashboard files..."
  fetch_text "$VIEW_LEGACY_URL" > "$VIEW_LEGACY_DST" || fail "Failed to download legacy dashboard view."
  fetch_text "$VIEW_URL" > "$VIEW_DST" || fail "Failed to download dashboard view."
  fetch_text "$MENU_URL" > "$MENU_DST" || fail "Failed to download LuCI menu file."
  fetch_text "$ACL_URL" > "$ACL_DST" || fail "Failed to download rpcd ACL file."

  rm -f /usr/share/luci/menu.d/luci-app-obhodiq.json
  rm -f /www/luci-static/resources/view/obhodiq/podkop_dashboard.js
  rmdir /www/luci-static/resources/view/obhodiq 2>/dev/null || true
  rm -f /tmp/luci-indexcache /tmp/luci-modulecache/* 2>/dev/null || true

  log "Podkop Alt Dashboard installed successfully."
  log "Open LuCI: Services -> Podkop Dashboard"
}

main "$@"
