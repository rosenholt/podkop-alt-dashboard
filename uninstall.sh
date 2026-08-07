#!/bin/sh

set -eu

printf 'Removing Podkop Alt Dashboard. Podkop stays installed.\n'

rm -f /www/luci-static/resources/view/podkop_alt_dashboard/main.js
rm -f /www/luci-static/resources/view/podkop_alt_dashboard/main_v2.js
rm -f /usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json
rm -f /usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json
rm -f /www/luci-static/resources/view/obhodiq/podkop_dashboard.js
rm -f /usr/share/luci/menu.d/luci-app-obhodiq.json
rmdir /www/luci-static/resources/view/podkop_alt_dashboard 2>/dev/null || true
rmdir /www/luci-static/resources/view/obhodiq 2>/dev/null || true
rm -f /tmp/luci-indexcache /tmp/luci-modulecache/* 2>/dev/null || true

printf 'Podkop Alt Dashboard removed.\n'
