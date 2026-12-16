// TVXueTang 学习页中文语言运行时（严格 ES5，兼容 Android 5/6 老旧 WebView）
// 全端锁定简体中文：只加载 zh-CN.json，不再跟随系统语言或接受外部语言参数。
(function (root) {
  var SUPPORTED = ['zh-CN'];
  var cache = {};
  var currentCode = 'zh-CN';
  var currentSetting = 'zh-CN';
  var loaded = false;

  function loadPackSync(code) {
    if (cache[code]) return cache[code];
    var dict = {};
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', '/assets/i18n/' + code + '.json', false);
      xhr.send(null);
      if ((xhr.status >= 200 && xhr.status < 300) || (xhr.status === 0 && xhr.responseText)) {
        dict = JSON.parse(xhr.responseText);
      }
    } catch (e) {}
    cache[code] = dict;
    return dict;
  }

  function format(template, params) {
    if (!params) return template;
    return String(template).replace(/\{([A-Za-z0-9_]+)\}/g, function (all, name) {
      return params[name] === undefined || params[name] === null ? all : String(params[name]);
    });
  }

  function t(key, params) {
    if (!loaded) init();
    var pack = cache[currentCode] || {};
    var text = pack[key];
    if (text === undefined || text === '') text = key;
    return format(text, params);
  }

  function applyDom(container) {
    var scope = container || root.document;
    if (!scope || !scope.querySelectorAll) return;
    var nodes = scope.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (k) nodes[i].textContent = t(k);
    }
    var placeholders = scope.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < placeholders.length; p++) {
      var pk = placeholders[p].getAttribute('data-i18n-placeholder');
      if (pk) placeholders[p].setAttribute('placeholder', t(pk));
    }
    var titles = scope.querySelectorAll('[data-i18n-title]');
    for (var ti = 0; ti < titles.length; ti++) {
      var tk = titles[ti].getAttribute('data-i18n-title');
      if (tk) titles[ti].setAttribute('title', t(tk));
    }
    var labels = scope.querySelectorAll('[data-i18n-aria-label]');
    for (var a = 0; a < labels.length; a++) {
      var ak = labels[a].getAttribute('data-i18n-aria-label');
      if (ak) labels[a].setAttribute('aria-label', t(ak));
    }
  }

  function init(setting) {
    var changed = !loaded;
    currentSetting = currentCode;
    loaded = true;
    loadPackSync(currentCode);
    if (root.document && root.document.documentElement) {
      root.document.documentElement.lang = currentCode;
    }
    if (changed) applyDom(root.document);
    return changed;
  }

  root.SOTV_T = t;
  root.SOTV_I18N = {
    SUPPORTED: SUPPORTED,
    init: init,
    applyDom: applyDom,
    t: t,
    code: function () { if (!loaded) init(); return currentCode; },
    setting: function () { return currentSetting; }
  };
})(window);
