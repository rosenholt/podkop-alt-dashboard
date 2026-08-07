# Podkop Alt Dashboard

> Компактный LuCI dashboard для Podkop на OpenWrt

[Русский](README.md) | [English](README.en.md)

`Podkop Alt Dashboard` — отдельный интерфейс для Podkop с упором на ручное управление серверами прямо из LuCI. Это не “перекрашенный форк”, а самостоятельный UI-слой со своей карточной моделью, импортом подписок и работой по секциям Podkop.

Проект вдохновлён:

- Podkop как основной proxy/runtime слой на роутере
- практикой ручного выбора, проверки и чистки серверов без постоянного редактирования UCI руками

## Возможности

- карточки серверов с компактным UI
- нормальные имена из URI (`#fragment`, `remark` и другие уже поддерживаемые источники имени)
- группировка по секциям Podkop
- выбор целевой секции для добавления
- отображение активного сервера отдельно в каждой секции
- выбор активного сервера через live API Podkop
- одиночный пинг карточки
- `Ping all` для списка серверов
- ручное добавление `vless://`, `hysteria2://` и других поддерживаемых URI
- staging-логика: добавления и удаления применяются только через `Save & Apply`
- удаление конкретных URI без удаления всей секции
- import subscription без очистки текущего списка
- выборочное добавление серверов из подписки
- `Select all / Unselect all` в импорте
- маркировка `xhttp` как `Unsupported`
- скрытие raw URI по кнопке-глазу

## Как это работает

Dashboard работает с реальными данными Podkop, в первую очередь со списками вида:

- `selector_proxy_links`
- `urltest_proxy_links`
- `proxy_string`

Карточки собираются из UCI, а действия применяются штатно:

- изменения пишутся обратно в `uci` конфиг `podkop`
- затем используется обычный `Save & Apply`
- live-выбор активного узла выполняется через `podkop clash_api`

Важно:

- список не очищается при ручном добавлении или импорте
- удаление сначала помечается локально, затем коммитится через `Save & Apply`
- одинаковые имена не используются как идентификатор
- работа идёт по исходному URI и привязке к нужной секции

## Требования

- OpenWrt
- LuCI
- установленный [Podkop](https://github.com/itdoginfo/podkop)

## Установка

Быстрая установка через `wget`:

```sh
sh <(wget -O - https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

Либо через `curl`:

```sh
sh <(curl -fsSL https://github.com/rosenholt/podkop-alt-dashboard/raw/main/install.sh)
```

Что ставится:

- LuCI view `main.js` и `main_v2.js`
- LuCI menu entry
- rpcd ACL для доступа к `uci podkop` и нужным Podkop exec-вызовам

После установки открой:

- `Services -> Podkop Dashboard`

## Удаление

```sh
sh <(wget -O - https://github.com/rosenholt/podkop-alt-dashboard/raw/main/uninstall.sh)
```

или

```sh
sh <(curl -fsSL https://github.com/rosenholt/podkop-alt-dashboard/raw/main/uninstall.sh)
```

## Что есть в версии 0.3.0

- отдельный dashboard вместо старой страницы Obhodiq
- компактные карточки серверов
- вертикальное разделение по секциям
- синхронизированный выбор target section для Servers и Import subscription
- корректный active badge по нескольким секциям
- импорт подписки без очистки текущего списка
- одиночное добавление и массовое добавление из импорта
- `Select all / Unselect all`
- отложенное удаление через `Save & Apply`
- одиночный пинг в импорте без временной `dashboard_probe` секции
- более компактный details block: по глазику показывается только raw URI
- installer/uninstaller для “скачал и работает”

## Изменения на данный момент

1. Основа dashboard:
   - вынесен в отдельный LuCI view
   - добавлен собственный пункт меню `Services -> Podkop Dashboard`

2. Работа с серверами:
   - карточки по секциям Podkop
   - выбор сервера внутри соответствующей секции
   - отображение статусов и active state
   - `Ping all` и точечный пинг карточки

3. Работа с изменениями:
   - ручное добавление URI
   - staged add/remove
   - применение только через `Save & Apply`

4. Импорт подписки:
   - парсинг URL / base64 / plain text
   - выборочные чекбоксы
   - `Select all / Unselect all`
   - привязка импорта к выбранной секции
   - защита от дублей
   - пометка `xhttp` как unsupported

5. Инфраструктура:
   - ACL для rpcd
   - install/uninstall скрипты
   - cleanup следов старого `obhodiq` view при установке

## Установка из исходников

Если ставить руками без install.sh:

1. Скопировать:
   - `packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main.js`
   - `packages/luci-app-podkop-alt-dashboard/htdocs/luci-static/resources/view/podkop_alt_dashboard/main_v2.js`
   - `packages/luci-app-podkop-alt-dashboard/root/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json`
   - `packages/luci-app-podkop-alt-dashboard/root/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json`

2. Разложить их соответственно в:
   - `/www/luci-static/resources/view/podkop_alt_dashboard/`
   - `/usr/share/luci/menu.d/`
   - `/usr/share/rpcd/acl.d/`

3. Очистить LuCI cache:

```sh
rm -f /tmp/luci-indexcache /tmp/luci-modulecache/*
```

## Замечание

Этот проект не заменяет Podkop. Он управляет тем, что уже хранит и запускает сам Podkop.
