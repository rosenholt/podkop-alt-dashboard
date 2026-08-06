# Podkop Alt Dashboard

> Alternative LuCI dashboard for Podkop on OpenWrt

[Русский](README.md) | [English](README.en.md)

`Podkop Alt Dashboard` is a separate LuCI interface for manually managing the Podkop proxy list. It is not meant to be presented as a “fork for the sake of forking”: it is a standalone dashboard with its own UX, its own card-based workflow, and its own manual administration flow for proxy servers.

The project is inspired by:

- Podkop as the main runtime layer on the router
- practical LuCI workflows for pinging, selecting, and cleaning proxy lists directly from the router UI

## What it does

The dashboard works with the real Podkop server list stored in:

- `podkop.main.selector_proxy_links`

It allows you to:

- view servers as cards
- display human-readable names from URI `#fragment`
- see which server is currently active
- ping one server
- ping all servers
- select the active server
- add new proxy URIs manually
- mark servers for deletion
- apply changes through `Save & Apply`
- keep technical card details hidden until you open them with the eye button

Important behavior:

- manual additions do not wipe the existing server list
- deletions are staged first and only applied on `Save & Apply`
- active server switching uses the live Podkop API

## Requirements

- OpenWrt
- installed [Podkop](https://github.com/itdoginfo/podkop)
- LuCI

## Install

One-line install:

```sh
sh <(wget -O - https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

If `curl` works better on the device:

```sh
sh <(curl -fsSL https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

## Where to find it in LuCI

After installation, open:

- `Services -> Podkop Dashboard`

## What is already in the current version

- server cards
- hidden/revealed technical details through the eye button
- `Normal` / `Dead` status
- single-server ping
- `Ping all`
- active server selection
- manual URI addition
- staged deletion through `Save & Apply`

## Planned next

- subscription import without wiping the current list
- selective add from imported subscription items
- server rename through URI `#fragment` editing
- more cleanup and UI simplification

## Important note

This project does not replace Podkop and is not a VPN service. Routing, runtime behavior, and actual proxy handling are still performed by Podkop itself.

The dashboard is an interface layer for managing what Podkop already stores and runs.
