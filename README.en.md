# Podkop Alt Dashboard

> Compact LuCI dashboard for Podkop on OpenWrt

[Русский](README.md) | [English](README.en.md)

`Podkop Alt Dashboard` is a standalone LuCI UI for managing Podkop servers directly from the router web interface. It is not presented as a rebranded fork; it is a separate dashboard with its own compact card-based workflow, subscription import flow, and per-section server management.

Inspired by:

- Podkop as the main proxy/runtime layer on the router
- practical LuCI workflows for checking, selecting, and cleaning proxy servers without editing UCI manually all the time

## Features

- compact server cards
- readable names parsed from URI metadata (`#fragment`, `remark`, and other supported name sources)
- grouping by Podkop section
- target section selection for adding servers
- active server badge per section
- active server switching through live Podkop API
- single-card ping
- `Ping all` for the server list
- manual add for `vless://`, `hysteria2://`, and other supported URI types
- staged add/remove workflow with `Save & Apply`
- exact URI removal without deleting the whole section
- subscription import without wiping the current list
- selective add from imported subscription items
- `Select all / Unselect all` in import view
- `xhttp` marked as `Unsupported`
- raw URI hidden behind the eye button

## Data model

The dashboard works with real Podkop values, mainly fields such as:

- `selector_proxy_links`
- `urltest_proxy_links`
- `proxy_string`

The UI reads from UCI and writes back through the normal Podkop/LuCI flow:

- changes are written back into `uci` config `podkop`
- then applied through the normal `Save & Apply`
- live active-node switching is done through `podkop clash_api`

Important behavior:

- adding from manual input or subscription does not clear the existing list
- deletions are staged locally first and only committed on `Save & Apply`
- duplicate display names are not used as identifiers
- matching is done by raw URI and section binding

## Requirements

- OpenWrt
- LuCI
- installed [Podkop](https://github.com/itdoginfo/podkop)

## Install

Using `wget`:

```sh
sh <(wget -O - https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

Using `curl`:

```sh
sh <(curl -fsSL https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

Installed components:

- LuCI views `main.js` and `main_v2.js`
- LuCI menu entry
- rpcd ACL for `uci podkop` access and required Podkop exec calls

After installation, open:

- `Services -> Podkop Dashboard`

## Uninstall

```sh
sh <(wget -O - https://github.com/rosenholt/podkop-alt-dashboard/raw/main/uninstall.sh)
```

or

```sh
sh <(curl -fsSL https://github.com/rosenholt/podkop-alt-dashboard/raw/main/uninstall.sh)
```

## Current version: 0.3.0

- standalone dashboard instead of the old Obhodiq page
- compact server cards
- vertical grouping by sections
- synchronized target section selection for Servers and Import subscription
- correct active badge handling across multiple sections
- subscription import without clearing the current list
- single add and bulk add from import
- `Select all / Unselect all`
- staged deletion through `Save & Apply`
- single import ping without temporary `dashboard_probe` section
- compact details block: eye button shows only raw URI
- install/uninstall scripts for direct router deployment

## Change summary so far

1. Dashboard foundation:
   - moved to a dedicated LuCI view
   - added its own `Services -> Podkop Dashboard` menu entry

2. Server management:
   - per-section card grouping
   - server selection within the correct section
   - statuses and active state
   - `Ping all` and single-card ping

3. Change workflow:
   - manual URI add
   - staged add/remove
   - apply only through `Save & Apply`

4. Subscription import:
   - URL / base64 / plain text parsing
   - selectable checkboxes
   - `Select all / Unselect all`
   - import bound to the selected target section
   - duplicate protection
   - `xhttp` marked as unsupported

5. Infrastructure:
   - rpcd ACL
   - install/uninstall scripts
   - cleanup of old `obhodiq` UI leftovers during install

## Manual install from source

If you want to deploy manually instead of using `install.sh`:

1. Copy:
   - `packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main.js`
   - `packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main_v2.js`
   - `packages/luci-app-podkop-alt-dashboard/root/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json`
   - `packages/luci-app-podkop-alt-dashboard/root/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json`

2. Place them into:
   - `/www/luci-static/resources/view/podkop_alt_dashboard/`
   - `/usr/share/luci/menu.d/`
   - `/usr/share/rpcd/acl.d/`

3. Clear LuCI cache:

```sh
rm -f /tmp/luci-indexcache /tmp/luci-modulecache/*
```

## Note

This project does not replace Podkop. It manages what Podkop already stores and runs.
