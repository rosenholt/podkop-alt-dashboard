'use strict';
'require view';
'require uci';
'require fs';

var I18N = {
  en: {
    title: 'Podkop Dashboard',
    empty: 'No proxy URIs were found in supported Podkop fields.',
    section: 'Section',
    field: 'Field',
    item: 'Item',
    protocol: 'Protocol',
    raw_uri: 'Raw URI',
    invalid: 'Invalid',
    unnamed: 'Unnamed',
    single: 'single',
    loading_error: 'Could not read Podkop configuration.',
    status: 'Status',
    status_ok: 'Normal',
    status_dead: 'Dead',
    status_unknown: 'Unknown',
    status_unsupported: 'Unsupported',
    active: 'Active',
    select: 'Select',
    ping: 'Ping',
    ping_all: 'Ping all',
    details: 'Details',
    pinging: 'Pinging...',
    selecting: 'Selecting...',
    selected_ok: 'Server selected',
    delete_title: 'Delete',
    delete_confirm: 'Mark configuration "{name}" from section {section} for deletion?',
    delete_success: 'Pending deletions were applied',
    delete_not_found: 'Configuration no longer found in section {section}',
    delete_error: 'Could not delete configuration. Details are in console.',
    deleting: 'Deleting...',
    pending_delete: 'Pending delete',
    pending_add: 'Pending add',
    save_apply: 'Save & Apply',
    reset: 'Reset',
    nothing_to_apply: 'No pending changes',
    applying_changes: 'Applying pending changes...',
    add_server: 'Add server',
    target_section: 'Target section',
    add: 'Add',
    new_uri_placeholder: 'Paste vless://, hysteria2://, ...',
    add_invalid: 'Enter a valid proxy URI',
    add_duplicate: 'This URI is already present in the section',
    add_staged: 'URI added to pending changes',
    add_unsupported: 'This configuration is not supported by Podkop',
    tab_servers: 'Servers',
    tab_subscription: 'Import subscription',
    subscription_title: 'Add from subscription',
    subscription_placeholder: 'Paste subscription URL, base64, or URI list',
    parse_subscription: 'Parse',
    clear_subscription: 'Clear',
    subscription_empty: 'Paste subscription URL or content',
    subscription_invalid: 'Could not parse subscription',
    subscription_loading: 'Loading subscription...',
    subscription_loaded: 'Subscription parsed',
    subscription_add_selected: 'Add selected',
    subscription_ping_all: 'Ping all',
    subscription_none: 'No servers found in subscription',
    subscription_duplicate: 'Already present',
    subscription_pending: 'Already pending',
    subscription_ready: 'Ready to add',
    subscription_unsupported: 'Unsupported',
    subscription_selected: 'Selected',
    subscription_added: 'Added to pending changes',
    subscription_added_count: 'Added {count} server(s) to pending changes',
    subscription_fetch_error: 'Could not load subscription',
    subscription_checked_only: 'Select at least one server',
    subscription_select_all: 'Select all',
    subscription_unselect_all: 'Unselect all'
  },
  ru: {
    title: 'Podkop Dashboard',
    empty: 'В поддерживаемых полях Podkop не найдено proxy URI.',
    section: 'Секция',
    field: 'Поле',
    item: 'Элемент',
    protocol: 'Протокол',
    raw_uri: 'Исходный URI',
    invalid: 'Некорректный',
    unnamed: 'Без имени',
    single: 'single',
    loading_error: 'Не удалось прочитать конфиг Podkop.',
    status: 'Статус',
    status_ok: 'Норм',
    status_dead: 'Дохлая',
    status_unknown: 'Неизвестно',
    status_unsupported: 'Неподдерживается',
    active: 'Активный',
    select: 'Выбрать',
    ping: 'Пинг',
    ping_all: 'Пинг всех',
    details: 'Детали',
    pinging: 'Пингую...',
    selecting: 'Выбираю...',
    selected_ok: 'Сервер выбран',
    delete_title: 'Удалить',
    delete_confirm: 'Пометить конфигурацию «{name}» из секции {section} на удаление?',
    delete_success: 'Отложенные удаления применены',
    delete_not_found: 'Конфигурация больше не найдена в секции {section}',
    delete_error: 'Не удалось удалить конфигурацию. Подробности в console.',
    deleting: 'Удаление...',
    pending_delete: 'На удаление',
    pending_add: 'Будет добавлен',
    save_apply: 'Save & Apply',
    reset: 'Сброс',
    nothing_to_apply: 'Нет отложенных изменений',
    applying_changes: 'Применяю отложенные изменения...',
    add_server: 'Добавить сервер',
    target_section: 'Целевая секция',
    add: 'Добавить',
    new_uri_placeholder: 'Вставь vless://, hysteria2://, ...',
    add_invalid: 'Введи корректный proxy URI',
    add_duplicate: 'Такой URI уже есть в секции',
    add_staged: 'URI добавлен в отложенные изменения',
    add_unsupported: 'Эта конфигурация не поддерживается Podkop',
    tab_servers: 'Серверы',
    tab_subscription: 'Импорт подписки',
    subscription_title: 'Добавить из подписки',
    subscription_placeholder: 'Вставь ссылку, base64 или список URI',
    parse_subscription: 'Разобрать',
    clear_subscription: 'Очистить',
    subscription_empty: 'Вставь ссылку или содержимое подписки',
    subscription_invalid: 'Не удалось разобрать подписку',
    subscription_loading: 'Загружаю подписку...',
    subscription_loaded: 'Подписка разобрана',
    subscription_add_selected: 'Добавить выбранные',
    subscription_ping_all: 'Пинг всех',
    subscription_none: 'В подписке не найдено серверов',
    subscription_duplicate: 'Уже есть',
    subscription_pending: 'Уже в pending',
    subscription_ready: 'Можно добавить',
    subscription_unsupported: 'Неподдерживается',
    subscription_selected: 'Выбран',
    subscription_added: 'Добавлено в pending',
    subscription_added_count: 'В pending добавлено серверов: {count}',
    subscription_fetch_error: 'Не удалось загрузить подписку',
    subscription_checked_only: 'Выбери хотя бы один сервер',
    subscription_select_all: 'Выбрать все',
    subscription_unselect_all: 'Снять все'
  }
};

function getLang() {
  var lang = (typeof L !== 'undefined' && L && L.env && L.env.lang ? L.env.lang : '').toLowerCase();
  return lang.indexOf('ru') === 0 ? 'ru' : 'en';
}

var UI_LANG = getLang();

function t(key, vars) {
  var template = (I18N[UI_LANG] && I18N[UI_LANG][key]) || I18N.en[key] || key;
  if (!vars) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, function (_, name) {
    return vars[name] == null ? '' : String(vars[name]);
  });
}

function text(value, fallback) {
  var normalized = value == null ? '' : String(value).trim();
  return normalized || (fallback == null ? '' : String(fallback));
}

function tryDecode(value) {
  var normalized = text(value);
  if (!normalized) {
    return '';
  }

  try {
    return decodeURIComponent(normalized);
  } catch (e) {
    return normalized;
  }
}

function getScheme(rawUri) {
  var match = text(rawUri).match(/^([a-z0-9+.-]+):\/\//i);
  return match ? match[1].toLowerCase() : '';
}

function getProtocolLabel(rawUri) {
  var scheme = getScheme(rawUri);
  var labels = {
    hysteria2: 'HY2',
    shadowsocks: 'SS',
    wireguard: 'WG'
  };

  return labels[scheme] || (scheme ? scheme.toUpperCase() : t('invalid'));
}

function isUnsupportedUri(rawUri) {
  return text(getQueryParam(rawUri, ['type'])).toLowerCase() === 'xhttp';
}

function getQueryParam(rawUri, names) {
  var normalized = text(rawUri);
  var qIndex = normalized.indexOf('?');
  if (qIndex < 0) {
    return '';
  }

  var endIndex = normalized.indexOf('#', qIndex);
  var query = normalized.substring(qIndex + 1, endIndex >= 0 ? endIndex : normalized.length);
  if (!query) {
    return '';
  }

  var parts = query.split('&');
  for (var i = 0; i < parts.length; i++) {
    var part = parts[i];
    var eqIndex = part.indexOf('=');
    var key = eqIndex >= 0 ? part.substring(0, eqIndex) : part;
    var value = eqIndex >= 0 ? part.substring(eqIndex + 1) : '';

    if (names.indexOf(key.toLowerCase()) >= 0) {
      return tryDecode(value.replace(/\+/g, '%20'));
    }
  }

  return '';
}

function getFragmentName(rawUri) {
  var normalized = text(rawUri);
  var hashIndex = normalized.indexOf('#');
  if (hashIndex < 0) {
    return '';
  }

  return tryDecode(normalized.substring(hashIndex + 1));
}

function getHostPortFallback(rawUri) {
  var normalized = text(rawUri);
  if (!normalized) {
    return '';
  }

  var withoutScheme = normalized.replace(/^[a-z0-9+.-]+:\/\//i, '');
  var endIndex = withoutScheme.search(/[\/?#]/);
  var authority = endIndex >= 0 ? withoutScheme.substring(0, endIndex) : withoutScheme;
  var atIndex = authority.lastIndexOf('@');
  var hostPort = atIndex >= 0 ? authority.substring(atIndex + 1) : authority;

  return text(hostPort);
}

function getPingTarget(rawUri) {
  var hostPort = getHostPortFallback(rawUri);
  var host = '';
  var endBracket;

  if (!hostPort) {
    return '';
  }

  if (hostPort.charAt(0) === '[') {
    endBracket = hostPort.indexOf(']');
    return endBracket > 1 ? hostPort.substring(1, endBracket) : '';
  }

  host = hostPort.split(':')[0];
  return text(host);
}

function getDisplayName(rawUri) {
  return text(
    getFragmentName(rawUri) ||
    getQueryParam(rawUri, ['remark', 'remarks', 'ps', 'name']) ||
    getHostPortFallback(rawUri),
    t('unnamed')
  );
}

function looksLikeProxyUri(rawUri) {
  return /^[a-z0-9+.-]+:\/\//i.test(text(rawUri));
}

function splitPossibleUris(value) {
  if (Array.isArray(value)) {
    return value.map(function (item) { return text(item); }).filter(Boolean);
  }

  var normalized = text(value);
  if (!normalized) {
    return [];
  }

  if (normalized.indexOf('\n') >= 0 || normalized.indexOf('\r') >= 0) {
    return normalized.split(/\r?\n/).map(function (item) {
      return text(item);
    }).filter(Boolean);
  }

  return [normalized];
}

function el(tag, attrs, children) {
  var node = document.createElement(tag);
  var key;

  attrs = attrs || {};
  for (key in attrs) {
    if (attrs[key] == null) {
      continue;
    }
    if (key === 'style') {
      node.style.cssText = attrs[key];
    } else {
      node.setAttribute(key, attrs[key]);
    }
  }

  (children || []).forEach(function (child) {
    if (child == null) {
      return;
    }
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  });

  return node;
}

function metaLine(label, value) {
  return el('div', {
    style: 'display:flex;gap:6px;align-items:flex-start;font-size:12px;line-height:1.35;color:#aab8cf;'
  }, [
    el('span', { style: 'color:#7f93b2;min-width:58px;flex:none;' }, [label + ':']),
    el('span', { style: 'color:#d7e2f5;word-break:break-word;' }, [text(value)])
  ]);
}

function parseJsonSafe(value, fallback) {
  try {
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
}

function isLikelyUrl(value) {
  return /^https?:\/\//i.test(text(value));
}

function decodeBase64Text(value) {
  var normalized = text(value).replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  var binary;
  var bytes;
  var i;
  var padding;

  if (!normalized || !/^[A-Za-z0-9+/=]+$/.test(normalized)) {
    return '';
  }

  padding = normalized.length % 4;
  if (padding === 1) {
    return '';
  }
  if (padding > 0) {
    normalized += new Array(5 - padding).join('=');
  }

  try {
    binary = window.atob(normalized);
  } catch (e) {
    return '';
  }

  if (typeof TextDecoder !== 'undefined') {
    bytes = new Uint8Array(binary.length);
    for (i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    try {
      return new TextDecoder('utf-8').decode(bytes);
    } catch (e2) {
    }
  }

  try {
    return decodeURIComponent(Array.prototype.map.call(binary, function (ch) {
      var hex = ch.charCodeAt(0).toString(16);
      return '%' + ('00' + hex).slice(-2);
    }).join(''));
  } catch (e3) {
    return binary;
  }
}

function extractBase64Payload(value) {
  var normalized = text(value);
  var lines;
  var candidates;
  var best = '';

  if (!normalized) {
    return '';
  }

  lines = normalized.split(/\r?\n/).map(function (line) {
    return text(line);
  }).filter(Boolean);

  candidates = lines.filter(function (line) {
    return /^[A-Za-z0-9+/_=-]+$/.test(line) && line.length > 32;
  });

  if (candidates.length) {
    candidates.forEach(function (line) {
      if (line.length > best.length) {
        best = line;
      }
    });
    return best;
  }

  return normalized;
}

function extractProxyUris(value) {
  return text(value).split(/\r?\n/).map(function (line) {
    return text(line);
  }).filter(function (line) {
    return looksLikeProxyUri(line);
  });
}

function parseSubscriptionText(value) {
  var direct = extractProxyUris(value);
  var decoded;
  var base64Payload;

  if (direct.length) {
    return direct;
  }

  base64Payload = extractBase64Payload(value);
  decoded = decodeBase64Text(base64Payload);
  if (decoded) {
    return extractProxyUris(decoded);
  }

  return [];
}

function fetchSubscriptionText(url) {
  var candidates = [
    { command: '/bin/busybox', args: ['wget', '-qO-', url] },
    { command: '/usr/bin/wget', args: ['-qO-', url] },
    { command: '/usr/bin/curl', args: ['-fsSL', url] }
  ];
  var idx = 0;

  function next() {
    var candidate = candidates[idx++];

    if (!candidate) {
      return Promise.reject(new Error('subscription fetch failed'));
    }

    return fs.exec(candidate.command, candidate.args)
      .then(function (res) {
        var body = text((res && res.stdout) || '');
        if (!body) {
          throw new Error('empty subscription response');
        }
        return body;
      })
      .catch(function () {
        return next();
      });
  }

  return next();
}

function getRuntimeNodeName(card) {
  if (!card.sectionId || card.itemIndex == null) {
    return '';
  }

  return card.sectionId + '-' + String(Number(card.itemIndex) + 1) + '-out';
}

function getCardKey(card) {
  return [text(card.sectionId), text(card.optionName), String(Number(card.itemIndex))].join('|');
}

function normalizeLatency(latency) {
  var value = Number(latency);
  return isFinite(value) && value > 0 ? Math.round(value) : null;
}

function parsePingLatency(stdout) {
  var normalized = text(stdout);
  var summaryMatch;
  var avg;
  var packetMatches;
  var samples;

  if (!normalized) {
    return null;
  }

  summaryMatch = normalized.match(/(?:round-trip|rtt)[^=]*=\s*([\d.]+)\/([\d.]+)\/([\d.]+)(?:\/[\d.]+)?\s*ms/i);
  if (summaryMatch) {
    avg = Number(summaryMatch[2]);
    return normalizeLatency(avg);
  }

  packetMatches = normalized.match(/time[=<]([\d.]+)/ig);
  if (packetMatches && packetMatches.length) {
    samples = packetMatches.map(function (part) {
      return Number(part.replace(/[^0-9.]/g, ''));
    }).filter(function (value) {
      return isFinite(value) && value > 0;
    }).sort(function (a, b) {
      return a - b;
    });

    if (samples.length) {
      return normalizeLatency(samples[Math.floor(samples.length / 2)]);
    }
  }

  return null;
}

function getStatusFromLatency(card, directPingMaps, proxyLatencyMaps) {
  var proxyLatency = null;
  var sectionMap;

  if (isUnsupportedUri(card.rawUri)) {
    return {
      label: t('status_unsupported'),
      color: '#ffb86b',
      latency: null
    };
  }

  if (card.optionName === 'selector_proxy_links') {
    sectionMap = (proxyLatencyMaps && proxyLatencyMaps[card.sectionId]) || {};
    proxyLatency = normalizeLatency(sectionMap[getRuntimeNodeName(card)]);
  }

  if (proxyLatency != null) {
    return {
      label: t('status_ok'),
      color: '#7effc2',
      latency: proxyLatency
    };
  }

  return {
    label: t('status_dead'),
    color: '#ff8f8f',
    latency: null
  };
}

function collectProxyEntries() {
  var entries = [];
  var sectionIndex = 0;

  uci.sections('podkop').forEach(function (section) {
    var sectionId = text(section['.name'], 'section_' + (++sectionIndex));

    [
      { optionName: 'selector_proxy_links', values: splitPossibleUris(section.selector_proxy_links) },
      { optionName: 'urltest_proxy_links', values: splitPossibleUris(section.urltest_proxy_links) },
      { optionName: 'proxy_string', values: splitPossibleUris(section.proxy_string) }
    ].forEach(function (source) {
      source.values.forEach(function (rawUri, itemIndex) {
        var scheme = getScheme(rawUri);

        if (!scheme) {
          return;
        }

        entries.push({
          displayName: getDisplayName(rawUri),
          protocol: getProtocolLabel(rawUri),
          rawUri: rawUri,
          sectionId: sectionId,
          optionName: source.optionName,
          itemIndex: itemIndex,
          sourceCount: source.values.length,
          runtimeNodeName: getRuntimeNodeName({ sectionId: sectionId, itemIndex: itemIndex }),
          pingTarget: getPingTarget(rawUri)
        });
      });
    });
  });

  return entries;
}

function collectCards(directPingMaps, proxyLatencyMaps, proxyState) {
  var cards = [];
  var proxyMap = ((proxyState || {}).proxies || {});
  var activeNodeBySection = {};

  Object.keys(proxyMap).forEach(function (proxyName) {
    if (!/-out$/.test(proxyName) || /-\d+-out$/.test(proxyName)) {
      return;
    }

    activeNodeBySection[proxyName.replace(/-out$/, '')] = text((proxyMap[proxyName] || {}).now);
  });

  collectProxyEntries().forEach(function (entry) {
    var status = getStatusFromLatency(entry, directPingMaps, proxyLatencyMaps);

    cards.push(Object.assign({}, entry, {
      statusLabel: status.label,
      statusColor: status.color,
      latency: status.latency,
      isActive: entry.runtimeNodeName === activeNodeBySection[entry.sectionId]
    }));
  });

  cards.sort(function (a, b) {
    var aDead = a.latency == null ? 1 : 0;
    var bDead = b.latency == null ? 1 : 0;

    if (aDead !== bDead) {
      return aDead - bDead;
    }

    return a.displayName.localeCompare(b.displayName);
  });

  return cards;
}

function getSectionIdsForLatency() {
  var seen = {};
  var sectionIds = [];

  uci.sections('podkop').forEach(function (section) {
    var sectionId = text(section['.name']);
    var selectorValues = splitPossibleUris(section.selector_proxy_links);

    if (!sectionId || !selectorValues.length || seen[sectionId]) {
      return;
    }

    seen[sectionId] = true;
    sectionIds.push(sectionId);
  });

  return sectionIds;
}

function loadProxyLatencyMaps() {
  var sectionIds = getSectionIdsForLatency();
  var result = {};

  return Promise.all(sectionIds.map(function (sectionId) {
    return fs.exec('/usr/bin/podkop', ['clash_api', 'get_group_latency', sectionId + '-out', '3000'])
      .then(function (res) {
        result[sectionId] = parseJsonSafe((res && res.stdout) || '{}', {});
      })
      .catch(function () {
        result[sectionId] = {};
      });
  })).then(function () {
    return result;
  });
}

function pingTargetHost(host, options) {
  var params;
  var count;
  var timeout;

  if (!host) {
    return Promise.resolve(null);
  }

  options = options || {};
  count = String(Number(options.count) > 0 ? Number(options.count) : 3);
  timeout = String(Number(options.timeout) > 0 ? Number(options.timeout) : 1);
  params = ['ping', '-c', count, '-W', timeout, host];

  return fs.exec('/bin/busybox', params)
    .then(function (res) {
      return parsePingLatency((res && res.stdout) || '');
    })
    .catch(function () {
      return null;
    });
}

function loadProxyState() {
  return fs.exec('/usr/bin/podkop', ['clash_api', 'get_proxies'])
    .then(function (res) {
      return parseJsonSafe((res && res.stdout) || '{}', {});
    })
    .catch(function () {
      return {};
    });
}

function loadLiveData() {
  return Promise.all([loadProxyLatencyMaps(), loadProxyState()]).then(function (parts) {
    return {
      proxyLatencyMaps: parts[0] || {},
      proxyState: parts[1] || {}
    };
  });
}

function reloadPageSoon() {
  window.setTimeout(function () {
    window.location.reload();
  }, 700);
}

function saveAndApplyChanges() {
  return uci.save()
    .then(function () {
      return uci.apply();
    })
    .then(function () {
      return fs.exec('/etc/init.d/podkop', ['reload'])
        .catch(function () {
          return fs.exec('/etc/init.d/podkop', ['restart']);
        });
    })
    .then(function () {
      return uci.load('podkop');
    });
}

return view.extend({
  load: function () {
    return uci.load('podkop').then(function () {
      return loadLiveData();
    });
  },

  render: function (liveData) {
    var root = el('div', {});
    var cards = [];
    var infoBox;
    var pendingRemovals = {};
    var pendingAdditions = {};
    var saveApplyButton;
    var resetButton;
    var cardsContainer;
    var addInput;
    var addButton;
    var sectionSelect;
    var subscriptionSectionSelect;
    var pingAllButton;
    var subscriptionInput;
    var subscriptionParseButton;
    var subscriptionClearButton;
    var subscriptionPingAllButton;
    var subscriptionAddSelectedButton;
    var subscriptionSelectAllButton;
    var subscriptionContainer;
    var serversTabButton;
    var subscriptionTabButton;
    var serversPanel;
    var subscriptionPanel;
    var live = liveData || { proxyLatencyMaps: {}, proxyState: {} };
    var expandedCards = {};
    var activeTab = 'servers';
    var importedItems = [];
    var importedExpanded = {};
    var selectedTargetSectionId = 'main';

    function getCardKey(card) {
      return [card.sectionId, card.optionName, String(card.itemIndex), card.rawUri].join('||');
    }

    function getImportKey(item) {
      return ['import', item.rawUri].join('||');
    }

    function hasPendingRemovals() {
      return Object.keys(pendingRemovals).length > 0;
    }

    function hasPendingAdditions() {
      return Object.keys(pendingAdditions).length > 0;
    }

    function hasImportedSelection() {
      return importedItems.some(function (item) {
        return !!item.checked;
      });
    }

    function hasSelectableImportedItems() {
      return importedItems.some(function (item) {
        return getImportedStatusLabel(item) === t('subscription_ready');
      });
    }

    function areAllSelectableImportedItemsChecked() {
      var selectable = importedItems.filter(function (item) {
        return getImportedStatusLabel(item) === t('subscription_ready');
      });

      return !!selectable.length && selectable.every(function (item) {
        return !!item.checked;
      });
    }

    function isUriInPending(rawUri, sectionId, optionName) {
      return Object.keys(pendingAdditions).some(function (pendingKey) {
        var item = pendingAdditions[pendingKey];
        return item.sectionId === sectionId &&
          item.optionName === optionName &&
          item.rawUri === rawUri;
      });
    }

    function isUriInCards(rawUri, sectionId, optionName) {
      return cards.some(function (card) {
        return card.sectionId === sectionId &&
          card.optionName === optionName &&
          card.rawUri === rawUri;
      });
    }

    function getAvailableTargetSections() {
      var seen = {};
      var sections = [];

      collectProxyEntries().forEach(function (entry) {
        if (entry.optionName !== 'selector_proxy_links' || seen[entry.sectionId]) {
          return;
        }
        seen[entry.sectionId] = true;
        sections.push(entry.sectionId);
      });

      sections.sort(function (a, b) {
        if (a === 'main') {
          return -1;
        }
        if (b === 'main') {
          return 1;
        }
        return a.localeCompare(b);
      });

      if (!sections.length) {
        sections.push('main');
      }

      return sections;
    }

    function ensureSelectedTargetSection() {
      var sections = getAvailableTargetSections();

      if (sections.indexOf(selectedTargetSectionId) < 0) {
        selectedTargetSectionId = sections[0];
      }

      return sections;
    }

    function updateActionButtons() {
      var hasPending = hasPendingRemovals() || hasPendingAdditions();
      if (saveApplyButton) {
        saveApplyButton.disabled = !hasPending;
        saveApplyButton.style.opacity = hasPending ? '1' : '.55';
      }
      if (resetButton) {
        resetButton.disabled = !hasPending;
        resetButton.style.opacity = hasPending ? '1' : '.55';
      }
      if (subscriptionAddSelectedButton) {
        subscriptionAddSelectedButton.disabled = !hasImportedSelection();
        subscriptionAddSelectedButton.style.opacity = hasImportedSelection() ? '1' : '.55';
      }
      if (subscriptionSelectAllButton) {
        subscriptionSelectAllButton.disabled = !hasSelectableImportedItems();
        subscriptionSelectAllButton.style.opacity = hasSelectableImportedItems() ? '1' : '.55';
        subscriptionSelectAllButton.textContent = areAllSelectableImportedItemsChecked() ? t('subscription_unselect_all') : t('subscription_select_all');
      }
    }

    function buildStagedCard(uri, sectionId, optionName) {
      return {
        displayName: getDisplayName(uri),
        protocol: getProtocolLabel(uri),
        rawUri: uri,
        pingTarget: getPingTarget(uri),
        sectionId: sectionId,
        optionName: optionName,
        itemIndex: -1,
        sourceCount: 1,
        runtimeNodeName: '',
        statusLabel: t('status_unknown'),
        statusColor: '#90a2bf',
        latency: null,
        isPendingAddition: true,
        isActive: false
      };
    }

    function getRenderableCards() {
      var list = cards.slice();

      Object.keys(pendingAdditions).forEach(function (key) {
        list.push(pendingAdditions[key]);
      });

      list.sort(function (a, b) {
        var aPending = a.isPendingAddition ? 1 : 0;
        var bPending = b.isPendingAddition ? 1 : 0;
        var aDead = a.latency == null ? 1 : 0;
        var bDead = b.latency == null ? 1 : 0;

        if (aPending !== bPending) {
          return aPending - bPending;
        }

        if (aDead !== bDead) {
          return aDead - bDead;
        }

        return a.displayName.localeCompare(b.displayName);
      });

      return list;
    }

    function getGroupedRenderableCards() {
      var groups = {};
      var orderedSectionIds = [];

      getRenderableCards().forEach(function (card) {
        if (!groups[card.sectionId]) {
          groups[card.sectionId] = [];
          orderedSectionIds.push(card.sectionId);
        }

        groups[card.sectionId].push(card);
      });

      orderedSectionIds.sort(function (a, b) {
        if (a === 'main') {
          return -1;
        }
        if (b === 'main') {
          return 1;
        }
        return a.localeCompare(b);
      });

      return orderedSectionIds.map(function (sectionId) {
        return {
          sectionId: sectionId,
          cards: groups[sectionId]
        };
      });
    }

    function getImportedStatusLabel(item) {
      if (isUriInPending(item.rawUri, selectedTargetSectionId, 'selector_proxy_links')) {
        return t('subscription_pending');
      }
      if (isUriInCards(item.rawUri, selectedTargetSectionId, 'selector_proxy_links')) {
        return t('subscription_duplicate');
      }
      if (isUnsupportedUri(item.rawUri)) {
        return t('subscription_unsupported');
      }
      return t('subscription_ready');
    }

    function setActiveTab(tabName) {
      activeTab = tabName === 'subscription' ? 'subscription' : 'servers';
      serversPanel.style.display = activeTab === 'servers' ? 'block' : 'none';
      subscriptionPanel.style.display = activeTab === 'subscription' ? 'block' : 'none';

      [serversTabButton, subscriptionTabButton].forEach(function (button) {
        button.style.background = '#202838';
        button.style.borderColor = '#31425d';
        button.style.color = '#cbd8ea';
      });

      (activeTab === 'servers' ? serversTabButton : subscriptionTabButton).style.background = '#2a354a';
      (activeTab === 'servers' ? serversTabButton : subscriptionTabButton).style.borderColor = '#5272a3';
      (activeTab === 'servers' ? serversTabButton : subscriptionTabButton).style.color = '#f4f7ff';
    }

    function rebuildSectionSelect() {
      var sections = ensureSelectedTargetSection();
      var selects = [sectionSelect, subscriptionSectionSelect];

      if (!selects.some(function (select) { return !!select; })) {
        return;
      }

      selects.forEach(function (select) {
        if (!select) {
          return;
        }

        select.innerHTML = '';
        sections.forEach(function (sectionId) {
          var option = el('option', { value: sectionId }, [sectionId]);
          option.selected = sectionId === selectedTargetSectionId;
          select.appendChild(option);
        });
      });
    }

    function stageUri(rawUri, sectionId, optionName) {
      var key;

      if (!looksLikeProxyUri(rawUri)) {
        setInfo(t('add_invalid'), true);
        return false;
      }

      if (isUnsupportedUri(rawUri)) {
        setInfo(t('add_unsupported'), true);
        return false;
      }

      if (isUriInCards(rawUri, sectionId, optionName) || isUriInPending(rawUri, sectionId, optionName)) {
        setInfo(t('add_duplicate'), true);
        return false;
      }

      key = [sectionId, optionName, 'new', rawUri].join('||');
      pendingAdditions[key] = buildStagedCard(rawUri, sectionId, optionName);
      return true;
    }

    function setInfo(message, isError) {
      infoBox.style.display = message ? 'block' : 'none';
      infoBox.style.background = isError ? 'rgba(170,55,55,.14)' : 'rgba(66,122,87,.14)';
      infoBox.style.borderColor = isError ? 'rgba(195,86,86,.45)' : 'rgba(91,168,118,.34)';
      infoBox.style.color = isError ? '#ffb7b7' : '#b7f0c7';
      infoBox.textContent = message || '';
    }

    function rebuildCards() {
      var renderGroups = getGroupedRenderableCards();

      rebuildSectionSelect();
      cardsContainer.innerHTML = '';

      if (!renderGroups.length) {
        cardsContainer.appendChild(el('div', {
          style: 'padding:14px;border-radius:14px;background:#171d28;border:1px solid #2d3749;color:#aab8cf;'
        }, [t('empty')]));
        updateActionButtons();
        return;
      }

      renderGroups.forEach(function (group) {
        var groupGrid = el('div', { class: 'podkop-lite-grid' }, []);

        group.cards.forEach(function (card) {
          var key = getCardKey(card);
          var pendingDelete = !!pendingRemovals[key];
          var pendingAddition = !!card.isPendingAddition;
          var confirmText = t('delete_confirm', {
            name: card.displayName,
            section: card.sectionId
          });
          var deleteButton = el('button', {
            type: 'button',
            title: t('delete_title'),
            class: 'podkop-delete-btn'
          }, ['🗑']);
          var pingButton = el('button', {
            type: 'button',
            title: t('ping'),
            class: 'podkop-delete-btn'
          }, ['↻']);
          var detailsButton = el('button', {
            type: 'button',
            title: t('details'),
            class: 'podkop-delete-btn'
          }, [expandedCards[key] ? '👁' : '👁']);
          var selectButton = el('button', {
            type: 'button',
            title: t('select'),
            class: 'podkop-delete-btn'
          }, ['✓']);
          var detailsBlock;
          var statusNodes = [
            el('span', {
              style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(143,162,192,.22);background:rgba(143,162,192,.08);color:' + card.statusColor + ';font-size:11px;font-weight:700;white-space:nowrap;'
            }, [card.latency != null ? (card.statusLabel + ' • ' + card.latency + ' ms') : card.statusLabel])
          ];

          if (card.isActive) {
            statusNodes.push(el('span', {
              style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(91,168,118,.34);background:rgba(66,122,87,.14);color:#9ff0b6;font-size:11px;font-weight:700;white-space:nowrap;'
            }, [t('active')]));
          }

          if (pendingDelete) {
            statusNodes.push(el('span', {
              style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(255,107,107,.32);background:rgba(170,55,55,.12);color:#ff8f8f;font-size:11px;font-weight:700;white-space:nowrap;'
            }, [t('pending_delete')]));
          }

          if (pendingAddition) {
            statusNodes.push(el('span', {
              style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(91,168,118,.34);background:rgba(66,122,87,.14);color:#9ff0b6;font-size:11px;font-weight:700;white-space:nowrap;'
            }, [t('pending_add')]));
          }

          detailsButton.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            expandedCards[key] = !expandedCards[key];
            rebuildCards();
          });

          deleteButton.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();

            if (pendingAddition) {
              delete pendingAdditions[key];
              setInfo('', false);
              rebuildCards();
              return;
            }

            if (pendingDelete) {
              delete pendingRemovals[key];
              setInfo('', false);
              rebuildCards();
              return;
            }

            if (!window.confirm(confirmText)) {
              return;
            }

            pendingRemovals[key] = {
              sectionId: card.sectionId,
              optionName: card.optionName,
              itemIndex: card.itemIndex,
              rawUri: card.rawUri,
              displayName: card.displayName
            };
            setInfo('', false);
            rebuildCards();
          });

          pingButton.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            pingButton.disabled = true;
            setInfo('', false);
            if (!card.runtimeNodeName) {
              pingTargetHost(card.pingTarget)
                .then(function (delay) {
                  if (delay != null) {
                    card.latency = delay;
                    card.statusLabel = t('status_ok');
                    card.statusColor = '#7effc2';
                  } else {
                    card.latency = null;
                    card.statusLabel = t('status_dead');
                    card.statusColor = '#ff8f8f';
                  }
                  setInfo('', false);
                  rebuildCards();
                })
                .catch(function (err) {
                  console.error('Podkop Dashboard ping staged card failed', err, card);
                  setInfo(t('delete_error'), true);
                })
                .finally(function () {
                  pingButton.disabled = false;
                });
              return;
            }

            fs.exec('/usr/bin/podkop', ['clash_api', 'get_proxy_latency', card.runtimeNodeName, '3000'])
              .then(function (res) {
                var payload = parseJsonSafe((res && res.stdout) || '{}', {});
                var proxyDelay = normalizeLatency(payload.delay);

                if (proxyDelay != null) {
                  card.latency = proxyDelay;
                  card.statusLabel = t('status_ok');
                  card.statusColor = '#7effc2';
                } else {
                  card.latency = null;
                  card.statusLabel = t('status_dead');
                  card.statusColor = '#ff8f8f';
                }
              })
              .then(function () {
                setInfo('', false);
                rebuildCards();
              })
              .catch(function (err) {
                console.error('Podkop Dashboard ping card failed', err, card);
                setInfo(t('delete_error'), true);
              })
              .finally(function () {
                pingButton.disabled = false;
              });
          });

          selectButton.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (!card.runtimeNodeName || card.isPendingAddition) {
              return;
            }
            selectButton.disabled = true;
            setInfo(t('selecting'), false);
            fs.exec('/usr/bin/podkop', ['clash_api', 'set_group_proxy', card.sectionId + '-out', card.runtimeNodeName])
              .then(function (res) {
                var payload = parseJsonSafe((res && res.stdout) || '{}', {});
                if (payload.success !== true) {
                  throw new Error('set_group_proxy failed');
                }
                cards.forEach(function (item) {
                  if (item.sectionId === card.sectionId) {
                    item.isActive = item.runtimeNodeName === card.runtimeNodeName;
                  }
                });
                setInfo(t('selected_ok'), false);
                rebuildCards();
              })
              .catch(function (err) {
                console.error('Podkop Dashboard select failed', err, card);
                setInfo(t('delete_error'), true);
              })
              .finally(function () {
                selectButton.disabled = false;
              });
          });

          groupGrid.appendChild(el('div', {
            class: 'podkop-lite-card',
            style: pendingDelete ? 'opacity:.58;border-color:#7b3a3a;' : (pendingAddition ? 'border-color:#2f6d4a;' : '')
          }, [
            el('div', {
              style: 'display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:8px;'
            }, [
              el('div', { style: 'min-width:0;flex:1 1 auto;' }, [
                el('div', {
                  style: 'display:flex;align-items:flex-start;gap:8px;justify-content:space-between;'
                }, [
                  el('div', {
                    style: 'font-size:15px;font-weight:700;line-height:1.25;color:#f4f7ff;word-break:break-word;'
                  }, [card.displayName]),
                  el('div', {
                    style: 'display:flex;align-items:center;gap:4px;flex:none;'
                  }, [detailsButton, pingButton, selectButton, deleteButton])
                ]),
                el('div', {
                  style: 'margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;'
                }, [
                  el('span', {
                    style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid #31425d;background:#202838;color:#9fc0ff;font-size:11px;font-weight:700;white-space:nowrap;'
                  }, [card.protocol])
                ].concat(statusNodes))
              ])
            ]),
            (detailsBlock = el('div', {
              style: expandedCards[key] ? 'display:block;margin-top:8px;' : 'display:none;margin-top:8px;'
            }, [
              el('div', { class: 'podkop-lite-uri' }, [
                el('div', { style: 'color:#7f93b2;margin-bottom:3px;' }, [t('raw_uri') + ':']),
                el('div', {}, [card.rawUri])
              ])
            ]))
          ]));
        });

        cardsContainer.appendChild(el('div', {
          style: 'margin-bottom:18px;'
        }, [
          el('div', {
            style: 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;padding:0 2px;'
          }, [
            el('div', {
              style: 'font-size:16px;font-weight:800;color:#f4f7ff;'
            }, ['Section: ' + group.sectionId]),
            el('div', {
              style: 'font-size:12px;color:#90a2bf;'
            }, [String(group.cards.length) + ' server(s)'])
          ]),
          groupGrid
        ]));
      });

      updateActionButtons();
    }

    function rebuildImportedList() {
      subscriptionContainer.innerHTML = '';

      if (!importedItems.length) {
        subscriptionContainer.appendChild(el('div', {
          style: 'padding:14px;border-radius:14px;background:#171d28;border:1px solid #2d3749;color:#aab8cf;'
        }, [t('subscription_none')]));
        updateActionButtons();
        return;
      }

      importedItems.forEach(function (item) {
        var key = getImportKey(item);
        var statusText = getImportedStatusLabel(item);
        var statusColor = item.latency != null ? '#7effc2' : (item.statusLabel === t('status_dead') ? '#ff8f8f' : '#90a2bf');
        var detailsButton = el('button', {
          type: 'button',
          title: t('details'),
          class: 'podkop-delete-btn'
        }, ['👁']);
        var pingButton = el('button', {
          type: 'button',
          title: t('ping'),
          class: 'podkop-delete-btn'
        }, ['↻']);
        var addImportButton = el('button', {
          type: 'button',
          title: t('add'),
          class: 'podkop-delete-btn'
        }, ['＋']);

        detailsButton.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          importedExpanded[key] = !importedExpanded[key];
          rebuildImportedList();
        });

        pingButton.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          pingButton.disabled = true;
          setInfo('', false);
          if (isUnsupportedUri(item.rawUri)) {
            item.latency = null;
            item.statusLabel = t('status_unsupported');
            item.statusColor = '#ffb86b';
            rebuildImportedList();
            pingButton.disabled = false;
            return;
          }

          pingTargetHost(item.pingTarget, { count: 1, timeout: 1 })
            .then(function (delay) {
              if (delay != null) {
                item.latency = delay;
                item.statusLabel = t('status_ok');
                item.statusColor = '#7effc2';
              } else {
                item.latency = null;
                item.statusLabel = t('status_dead');
                item.statusColor = '#ff8f8f';
              }
              setInfo('', false);
              rebuildImportedList();
            })
            .catch(function (err) {
              console.error('Podkop Dashboard import ping failed', err, item);
              setInfo(t('delete_error'), true);
            })
            .finally(function () {
              pingButton.disabled = false;
            });
        });

        addImportButton.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (stageUri(item.rawUri, selectedTargetSectionId, 'selector_proxy_links')) {
            setInfo(t('subscription_added'), false);
            rebuildCards();
            rebuildImportedList();
          }
        });

        subscriptionContainer.appendChild(el('div', {
          class: 'podkop-lite-card'
        }, [
          el('div', {
            style: 'display:flex;align-items:flex-start;gap:10px;'
          }, [
            el('input', {
              type: 'checkbox',
              style: 'margin-top:3px;accent-color:#5b92ff;'
            }, []),
            el('div', { style: 'min-width:0;flex:1 1 auto;' }, [
              el('div', {
                style: 'display:flex;align-items:flex-start;gap:8px;justify-content:space-between;'
              }, [
                el('div', {
                  style: 'font-size:15px;font-weight:700;line-height:1.25;color:#f4f7ff;word-break:break-word;'
                }, [item.displayName]),
                el('div', {
                  style: 'display:flex;align-items:center;gap:4px;flex:none;'
                }, [detailsButton, pingButton, addImportButton])
              ]),
              el('div', {
                style: 'margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;'
              }, [
                el('span', {
                  style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid #31425d;background:#202838;color:#9fc0ff;font-size:11px;font-weight:700;white-space:nowrap;'
                }, [item.protocol]),
                el('span', {
                  style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(143,162,192,.22);background:rgba(143,162,192,.08);color:' + statusColor + ';font-size:11px;font-weight:700;white-space:nowrap;'
                }, [item.latency != null ? ((item.statusLabel || t('status_ok')) + ' • ' + item.latency + ' ms') : (item.statusLabel || t('status_unknown'))]),
                el('span', {
                  style: 'display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 8px;border-radius:999px;border:1px solid rgba(143,162,192,.22);background:rgba(143,162,192,.08);color:#cbd8ea;font-size:11px;font-weight:700;white-space:nowrap;'
                }, [statusText])
              ]),
              el('div', {
                style: importedExpanded[key] ? 'display:block;margin-top:8px;' : 'display:none;margin-top:8px;'
              }, [
                metaLine(t('status'), item.latency != null ? ((item.statusLabel || t('status_ok')) + ' • ' + item.latency + ' ms') : (item.statusLabel || t('status_unknown'))),
                el('div', { class: 'podkop-lite-uri' }, [
                  el('div', { style: 'color:#7f93b2;margin-bottom:3px;' }, [t('raw_uri') + ':']),
                  el('div', {}, [item.rawUri])
                ])
              ])
            ])
          ])
        ]));

        (subscriptionContainer.lastChild.querySelector('input[type="checkbox"]')).checked = !!item.checked;
        subscriptionContainer.lastChild.querySelector('input[type="checkbox"]').addEventListener('change', function (ev) {
          item.checked = !!ev.target.checked;
          updateActionButtons();
        });
      });

      updateActionButtons();
    }

    function applyPendingRemovals() {
      var grouped = {};
      var keys = Object.keys(pendingRemovals);
      var additionKeys = Object.keys(pendingAdditions);

      if (!keys.length && !additionKeys.length) {
        setInfo(t('nothing_to_apply'), false);
        return;
      }

      saveApplyButton.disabled = true;
      resetButton.disabled = true;
      setInfo(t('applying_changes'), false);

      uci.load('podkop')
        .then(function () {
          keys.forEach(function (key) {
            var item = pendingRemovals[key];
            var groupKey = item.sectionId + '||' + item.optionName;

            grouped[groupKey] = grouped[groupKey] || {
              sectionId: item.sectionId,
              optionName: item.optionName,
              items: []
            };

            grouped[groupKey].items.push(item);
          });
        })

        .then(function () {
          Object.keys(grouped).forEach(function (groupKey) {
            var group = grouped[groupKey];
            var values = splitPossibleUris(uci.get('podkop', group.sectionId, group.optionName));
            var toRemove = group.items.slice();
            var removeIndexes = [];
            var remaining;

            toRemove.forEach(function (item) {
              var removeIndex = -1;

              if (item.itemIndex < values.length && values[item.itemIndex] === item.rawUri && removeIndexes.indexOf(item.itemIndex) < 0) {
                removeIndex = item.itemIndex;
              } else {
                removeIndex = values.findIndex(function (value, idx) {
                  return removeIndexes.indexOf(idx) < 0 && value === item.rawUri;
                });
              }

              if (removeIndex === -1) {
                throw new Error(t('delete_not_found', { section: item.sectionId }));
              }

              removeIndexes.push(removeIndex);
            });

            remaining = values.filter(function (_, idx) {
              return removeIndexes.indexOf(idx) < 0;
            });

            if (remaining.length) {
              uci.set('podkop', group.sectionId, group.optionName, remaining);
            } else {
              uci.unset('podkop', group.sectionId, group.optionName);
            }
          });
        })
        .then(function () {
          additionKeys.forEach(function (key) {
            var item = pendingAdditions[key];
            var values = splitPossibleUris(uci.get('podkop', item.sectionId, item.optionName));

            values.push(item.rawUri);
            uci.set('podkop', item.sectionId, item.optionName, values);
          });
        })
        .then(function () {
          return saveAndApplyChanges();
        })
        .then(function () {
          pendingRemovals = {};
          pendingAdditions = {};
          setInfo(t('delete_success'), false);
          reloadPageSoon();
        })
        .catch(function (err) {
          console.error('Podkop Dashboard apply pending deletions failed', err, pendingRemovals);
          setInfo(t('delete_error'), true);
          updateActionButtons();
        });
    }

    function handleAddServer() {
      var rawUri = text(addInput && addInput.value);
      var sectionId = selectedTargetSectionId;
      var optionName = 'selector_proxy_links';
      if (!stageUri(rawUri, sectionId, optionName)) {
        return;
      }
      addInput.value = '';
      setInfo(t('add_staged'), false);
      rebuildCards();
      rebuildImportedList();
    }

    function normalizeImportedItems(uris) {
      var seen = {};

      return uris.filter(function (uri) {
        var key = text(uri);
        if (!key || seen[key]) {
          return false;
        }
        seen[key] = true;
        return true;
      }).map(function (uri) {
        return {
          displayName: getDisplayName(uri),
          protocol: getProtocolLabel(uri),
          rawUri: uri,
          pingTarget: getPingTarget(uri),
          latency: null,
          statusLabel: t('status_unknown'),
          statusColor: '#90a2bf',
          checked: !isUriInCards(uri, selectedTargetSectionId, 'selector_proxy_links') && !isUriInPending(uri, selectedTargetSectionId, 'selector_proxy_links')
        };
      });
    }

    function handleParseSubscription() {
      var source = text(subscriptionInput && subscriptionInput.value);

      if (!source) {
        setInfo(t('subscription_empty'), true);
        return;
      }

      subscriptionParseButton.disabled = true;
      if (subscriptionClearButton) {
        subscriptionClearButton.disabled = true;
      }
      setInfo(t('subscription_loading'), false);

      (isLikelyUrl(source) ? fetchSubscriptionText(source) : Promise.resolve(source))
        .then(function (content) {
          var parsed = parseSubscriptionText(content);
          if (!parsed.length) {
            throw new Error('subscription parse failed');
          }
          importedItems = normalizeImportedItems(parsed);
          setInfo(t('subscription_loaded'), false);
          rebuildImportedList();
        })
        .catch(function (err) {
          console.error('Podkop Dashboard parse subscription failed', err);
          importedItems = [];
          rebuildImportedList();
          setInfo(isLikelyUrl(source) ? t('subscription_fetch_error') : t('subscription_invalid'), true);
        })
        .finally(function () {
          subscriptionParseButton.disabled = false;
          if (subscriptionClearButton) {
            subscriptionClearButton.disabled = false;
          }
        });
    }

    function handleClearSubscription() {
      importedItems = [];
      importedExpanded = {};
      if (subscriptionInput) {
        subscriptionInput.value = '';
      }
      setInfo('', false);
      rebuildImportedList();
    }

    function handleAddSelectedImports() {
      var added = 0;

      if (!hasImportedSelection()) {
        setInfo(t('subscription_checked_only'), true);
        return;
      }

      importedItems.forEach(function (item) {
        if (item.checked && stageUri(item.rawUri, selectedTargetSectionId, 'selector_proxy_links')) {
          added++;
        }
      });

      if (!added) {
        setInfo(t('add_duplicate'), true);
        rebuildImportedList();
        return;
      }

      setInfo(t('subscription_added_count', { count: added }), false);
      rebuildCards();
      rebuildImportedList();
    }

    function handlePingAllImported() {
      var candidates;
      var concurrency = 5;
      var active = 0;
      var index = 0;
      var completed = 0;

      function finishOne() {
        completed++;
        if (completed % concurrency === 0 || completed === candidates.length) {
          rebuildImportedList();
        }
      }

      function runNext(resolve) {
        while (active < concurrency && index < candidates.length) {
          (function (item) {
            active++;
            index++;
            pingTargetHost(item.pingTarget, { count: 1, timeout: 1 }).then(function (delay) {
              if (delay != null) {
                item.latency = delay;
                item.statusLabel = t('status_ok');
                item.statusColor = '#7effc2';
              } else {
                item.latency = null;
                item.statusLabel = t('status_dead');
                item.statusColor = '#ff8f8f';
              }
            }).catch(function () {
              item.latency = null;
              item.statusLabel = t('status_dead');
              item.statusColor = '#ff8f8f';
            }).finally(function () {
              active--;
              finishOne();
              if (index >= candidates.length && active === 0) {
                resolve();
                return;
              }
              runNext(resolve);
            });
          })(candidates[index]);
        }
      }

      if (!importedItems.length) {
        setInfo(t('subscription_none'), true);
        return;
      }

      candidates = importedItems.filter(function (item) {
        var status = getImportedStatusLabel(item);
        return status !== t('subscription_duplicate') &&
          status !== t('subscription_pending') &&
          status !== t('subscription_unsupported');
      });

      if (!candidates.length) {
        setInfo('', false);
        rebuildImportedList();
        return;
      }

      subscriptionPingAllButton.disabled = true;
      setInfo('', false);

      new Promise(function (resolve) {
        runNext(resolve);
      }).then(function () {
        setInfo('', false);
        rebuildImportedList();
      }).catch(function (err) {
        console.error('Podkop Dashboard ping imported failed', err);
        setInfo(t('delete_error'), true);
      }).finally(function () {
        subscriptionPingAllButton.disabled = false;
      });
    }

    function handleToggleSelectAllImported() {
      var shouldCheck = !areAllSelectableImportedItemsChecked();

      importedItems.forEach(function (item) {
        if (getImportedStatusLabel(item) === t('subscription_ready')) {
          item.checked = shouldCheck;
        }
      });

      rebuildImportedList();
    }

    root.appendChild(el('style', {}, [
      '.podkop-lite-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,300px));gap:10px;justify-content:flex-start;}',
      '.podkop-section-stack{display:flex;flex-direction:column;gap:18px;}',
      '.podkop-lite-card{background:linear-gradient(180deg,#1c2432 0%,#171d28 100%);border:1px solid #2d3749;border-radius:14px;padding:12px 13px;min-width:0;max-width:100%;}',
      '.podkop-lite-uri{margin-top:10px;padding-top:9px;border-top:1px solid rgba(143,162,192,.14);font-size:11px;line-height:1.35;color:#90a2bf;word-break:break-all;}',
      '.podkop-delete-btn{width:24px;min-width:24px;height:24px;padding:0;border:0;border-radius:8px;background:transparent;color:#91a2bf;cursor:pointer;font-size:14px;line-height:1;transition:color .12s ease,background .12s ease;}',
      '.podkop-delete-btn:hover{color:#ff6b6b;background:rgba(170,55,55,.12);}',
      '.podkop-delete-btn:disabled{opacity:.5;cursor:default;}',
      '.podkop-tab-btn{height:34px;padding:0 14px;border:1px solid #31425d;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;}',
      '@media (max-width: 640px){.podkop-lite-grid{grid-template-columns:1fr;}}'
    ]));

    try {
      cards = collectCards({}, (live && live.proxyLatencyMaps) || {}, (live && live.proxyState) || {});
    } catch (e) {
      return el('div', {
        style: 'padding:16px;border-radius:14px;background:#171d28;border:1px solid #7b3a3a;color:#ffb4b4;'
      }, [t('loading_error') + ' ' + String(e)]);
    }

    infoBox = el('div', {
      style: 'display:none;margin-bottom:12px;padding:10px 12px;border-radius:12px;border:1px solid transparent;font-size:13px;line-height:1.4;'
    });

    root.appendChild(el('div', {
      style: 'background:linear-gradient(180deg,#1c2432 0%,#171d28 100%);border:1px solid #2d3749;border-radius:18px;padding:18px 18px 16px;'
    }, [
      el('div', { style: 'font-size:20px;font-weight:800;color:#f4f7ff;margin-bottom:6px;' }, [t('title')]),
      infoBox,
      el('div', {
        style: 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px;'
      }, [
        (serversTabButton = el('button', {
          type: 'button',
          class: 'podkop-tab-btn'
        }, [t('tab_servers')])),
        (subscriptionTabButton = el('button', {
          type: 'button',
          class: 'podkop-tab-btn'
        }, [t('tab_subscription')]))
      ]),
      (serversPanel = el('div', {}, [
        el('div', {
          style: 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px;'
        }, [
          el('label', {
            style: 'display:flex;align-items:center;gap:8px;color:#cbd8ea;font-size:13px;font-weight:700;'
          }, [
            t('target_section'),
            (sectionSelect = el('select', {
              style: 'height:36px;padding:0 10px;border:1px solid #31425d;border-radius:10px;background:#121823;color:#e8eefc;font-size:13px;min-width:120px;'
            }, []))
          ]),
          (addInput = el('input', {
            type: 'text',
            placeholder: t('new_uri_placeholder'),
            style: 'flex:1 1 520px;min-width:240px;height:36px;padding:0 12px;border:1px solid #31425d;border-radius:10px;background:#121823;color:#e8eefc;font-size:13px;'
          })),
          (addButton = el('button', {
            type: 'button',
            style: 'height:36px;padding:0 14px;border:1px solid #2f6d4a;border-radius:10px;background:#1f3b2c;color:#d8ffe3;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('add')]))
        ]),
        el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px;' }, [
          (pingAllButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #42526a;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('ping_all')])),
          (saveApplyButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #2f6d4a;border-radius:10px;background:#1f3b2c;color:#d8ffe3;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('save_apply')])),
          (resetButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #42526a;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('reset')]))
        ]),
        (cardsContainer = el('div', { class: 'podkop-section-stack' }, cards.length ? [] : [
          el('div', {
            style: 'padding:14px;border-radius:14px;background:#171d28;border:1px solid #2d3749;color:#aab8cf;'
          }, [t('empty')])
        ]))
      ])),
      (subscriptionPanel = el('div', { style: 'display:none;' }, [
        el('div', { style: 'font-size:16px;font-weight:700;color:#f4f7ff;margin-bottom:10px;' }, [t('subscription_title')]),
        el('div', {
          style: 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px;'
        }, [
          el('label', {
            style: 'display:flex;align-items:center;gap:8px;color:#cbd8ea;font-size:13px;font-weight:700;'
          }, [
            t('target_section'),
            (subscriptionSectionSelect = el('select', {
              style: 'height:36px;padding:0 10px;border:1px solid #31425d;border-radius:10px;background:#121823;color:#e8eefc;font-size:13px;min-width:120px;'
            }, []))
          ])
        ]),
        (subscriptionInput = el('textarea', {
          placeholder: t('subscription_placeholder'),
          style: 'display:block;width:100%;min-height:120px;resize:vertical;padding:10px 12px;border:1px solid #31425d;border-radius:10px;background:#121823;color:#e8eefc;font-size:13px;line-height:1.45;margin-bottom:14px;'
        })),
        el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px;' }, [
          (subscriptionParseButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #2f6d4a;border-radius:10px;background:#1f3b2c;color:#d8ffe3;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('parse_subscription')])),
          (subscriptionPingAllButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #42526a;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('subscription_ping_all')])),
          (subscriptionSelectAllButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #42526a;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('subscription_select_all')])),
          (subscriptionAddSelectedButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #2f6d4a;border-radius:10px;background:#1f3b2c;color:#d8ffe3;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('subscription_add_selected')])),
          (subscriptionClearButton = el('button', {
            type: 'button',
            style: 'height:34px;padding:0 14px;border:1px solid #42526a;border-radius:10px;background:#202838;color:#cbd8ea;font-size:13px;font-weight:700;cursor:pointer;'
          }, [t('clear_subscription')]))
        ]),
        (subscriptionContainer = el('div', { class: 'podkop-lite-grid' }, [
          el('div', {
            style: 'padding:14px;border-radius:14px;background:#171d28;border:1px solid #2d3749;color:#aab8cf;'
          }, [t('subscription_none')])
        ]))
      ]))
    ]));

    serversTabButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      setActiveTab('servers');
    });

    subscriptionTabButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      setActiveTab('subscription');
    });

    saveApplyButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      applyPendingRemovals();
    });

    addButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handleAddServer();
    });

    subscriptionParseButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handleParseSubscription();
    });

    subscriptionClearButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handleClearSubscription();
    });

    subscriptionPingAllButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handlePingAllImported();
    });

    subscriptionSelectAllButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handleToggleSelectAllImported();
    });

    subscriptionAddSelectedButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      handleAddSelectedImports();
    });

    pingAllButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      pingAllButton.disabled = true;
      setInfo(t('pinging'), false);
      loadLiveData()
        .then(function (fresh) {
          live = fresh || { proxyLatencyMaps: {}, proxyState: {} };
          cards = collectCards({}, (live && live.proxyLatencyMaps) || {}, (live && live.proxyState) || {});
          setInfo('', false);
          rebuildCards();
        })
        .catch(function (err) {
          console.error('Podkop Dashboard ping all failed', err);
          setInfo(t('delete_error'), true);
        })
        .finally(function () {
          pingAllButton.disabled = false;
        });
    });

    addInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        handleAddServer();
      }
    });

    subscriptionInput.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
        ev.preventDefault();
        handleParseSubscription();
      }
    });

    function handleTargetSectionChange(value) {
      selectedTargetSectionId = text(value, 'main');
      importedItems = normalizeImportedItems(importedItems.map(function (item) {
        return item.rawUri;
      }));
      setInfo('', false);
      rebuildImportedList();
      rebuildCards();
    }

    sectionSelect.addEventListener('change', function (ev) {
      handleTargetSectionChange(ev.target.value);
    });

    subscriptionSectionSelect.addEventListener('change', function (ev) {
      handleTargetSectionChange(ev.target.value);
    });

    resetButton.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      pendingRemovals = {};
      pendingAdditions = {};
      setInfo('', false);
      if (addInput) {
        addInput.value = '';
      }
      rebuildCards();
      rebuildImportedList();
    });

    rebuildCards();
    rebuildImportedList();
    updateActionButtons();
    setActiveTab('servers');

    if (!cards.length) {
      cardsContainer.innerHTML = '';
      cardsContainer.appendChild(el('div', {
        style: 'padding:14px;border-radius:14px;background:#171d28;border:1px solid #2d3749;color:#aab8cf;'
      }, [t('empty')])
      );
    }

    return root;
  }
});
