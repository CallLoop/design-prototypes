/*
 * dc-lite.js: plays Claude Design canvas artboards (.dc.html) outside the canvas,
 * so a canvas page can be published on GitHub Pages as a clickable prototype.
 *
 * Supports the subset of the .dc.html format our prototypes use:
 *   {{ path }} holes in text and attributes, <sc-if value>, <sc-for list as>,
 *   <dc-import name> (sibling artboards), <x-import component-from-global-scope>
 *   (Design System components, e.g. Broadcast.Button), <helmet> (styles/fonts),
 *   class Component extends DCLogic { renderVals() } with props/state,
 *   links between artboards (href="Other.dc.html" -> "#Other").
 *
 * Needs window.React and window.ReactDOM (18). Exposes window.DCLite.
 */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;

  var files = {};          // name -> compiled { tpl, Component, defaults, meta }
  var helmetDone = {};

  // ---------- parsing ----------
  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/;

  function literal(expr) {
    if (expr === 'true') return { v: true };
    if (expr === 'false') return { v: false };
    if (expr === 'null') return { v: null };
    if (expr === 'undefined') return { v: undefined };
    if (/^-?\d+(\.\d+)?$/.test(expr)) return { v: Number(expr) };
    if (/^'.*'$|^".*"$/.test(expr)) return { v: expr.slice(1, -1) };
    return null;
  }

  function lookup(scope, expr) {
    var lit = literal(expr);
    if (lit) return lit.v;
    var parts = expr.split('.');
    var cur = scope[parts[0]];
    for (var i = 1; i < parts.length && cur != null; i++) cur = cur[parts[i]];
    return cur;
  }

  function linkTarget(v) {
    // "Bonus2Offer.dc.html" or "./x/Bonus2Offer.dc.html#y" -> "#Bonus2Offer"
    if (typeof v !== 'string') return v;
    var m = v.match(/^(?:\.?\/)?(?:[\w-]+\/)*([\w-]+)\.dc\.html(?:#.*)?$/);
    return m ? '#' + m[1] : v;
  }

  function attrValue(raw, scope) {
    var m = raw.match(WHOLE);
    if (m) return linkTarget(lookup(scope, m[1]));
    if (raw.indexOf('{{') < 0) return linkTarget(raw);
    return linkTarget(raw.replace(HOLE, function (_, e) {
      var v = lookup(scope, e);
      return v == null ? '' : String(v);
    }));
  }

  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  function styleObject(css) {
    if (css == null || typeof css === 'object') return css;
    var out = {};
    String(css).split(';').forEach(function (decl) {
      var i = decl.indexOf(':');
      if (i < 0) return;
      var k = decl.slice(0, i).trim(), v = decl.slice(i + 1).trim();
      if (!k) return;
      out[k.indexOf('--') === 0 ? k : camel(k.replace(/^-ms-/, 'ms-'))] = v;
    });
    return out;
  }

  var EVENTS = {
    onclick: 'onClick', ondblclick: 'onDoubleClick', onchange: 'onChange', oninput: 'onInput',
    onsubmit: 'onSubmit', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onkeypress: 'onKeyPress',
    onfocus: 'onFocus', onblur: 'onBlur', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave',
    onmouseover: 'onMouseOver', onmouseout: 'onMouseOut', onmousedown: 'onMouseDown', onmouseup: 'onMouseUp',
    onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp', onscroll: 'onScroll', onwheel: 'onWheel',
    ondragstart: 'onDragStart', ondragover: 'onDragOver', ondrop: 'onDrop', onpaste: 'onPaste'
  };
  var HTML_ATTRS = {
    'class': 'className', 'for': 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
    minlength: 'minLength', colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete',
    autofocus: 'autoFocus', contenteditable: 'contentEditable', crossorigin: 'crossOrigin', srcset: 'srcSet',
    spellcheck: 'spellCheck', inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', novalidate: 'noValidate',
    frameborder: 'frameBorder', allowfullscreen: 'allowFullScreen', datetime: 'dateTime', enctype: 'encType',
    accesskey: 'accessKey', cellpadding: 'cellPadding', cellspacing: 'cellSpacing', usemap: 'useMap'
  };

  function propName(name, isSvg) {
    if (EVENTS[name]) return EVENTS[name];
    if (/^on[A-Z]/.test(name)) return name;
    if (HTML_ATTRS[name]) return HTML_ATTRS[name];
    if (name.indexOf('aria-') === 0 || name.indexOf('data-') === 0) return name;
    if (name === 'xlink:href') return 'xlinkHref';
    if (name === 'xml:space') return 'xmlSpace';
    if (isSvg || name.indexOf('-') > 0) return camel(name);
    return name;
  }

  function importPropName(name) {
    if (name === 'class') return 'className';
    if (EVENTS[name]) return EVENTS[name];
    return camel(name);
  }

  function resolveGlobal(path) {
    var cur = window;
    path.split('.').forEach(function (p) { cur = cur == null ? undefined : cur[p]; });
    return cur;
  }

  // ---------- rendering ----------
  function renderChildren(nodes, scope, keyPrefix) {
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      var r = renderNode(nodes[i], scope, keyPrefix + i);
      if (r === null || r === undefined) continue;
      if (Array.isArray(r)) Array.prototype.push.apply(out, r); else out.push(r);
    }
    return out;
  }

  function textValue(v) {
    if (v == null || v === false || v === true) return null;
    if (React.isValidElement(v) || Array.isArray(v)) return v;
    return String(v);
  }

  function renderNode(node, scope, key) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (/^\s*$/.test(t) && /\n/.test(t)) return null;   // formatting whitespace
      if (t.indexOf('{{') < 0) return t;
      var parts = [], last = 0, m;
      HOLE.lastIndex = 0;
      while ((m = HOLE.exec(t))) {
        if (m.index > last) parts.push(t.slice(last, m.index));
        var v = textValue(lookup(scope, m[1]));
        if (v !== null) parts.push(React.isValidElement(v) ? h(React.Fragment, { key: key + 'h' + m.index }, v) : v);
        last = HOLE.lastIndex;
      }
      if (last < t.length) parts.push(t.slice(last));
      return parts;
    }
    if (node.nodeType !== 1) return null;

    var tag = node.namespaceURI === 'http://www.w3.org/2000/svg' ? node.tagName : node.localName;
    var get = function (n) { var a = node.getAttribute(n); return a == null ? undefined : attrValue(a, scope); };

    if (tag === 'helmet' || tag === 'script') return null;

    if (tag === 'sc-if') {
      return get('value') ? h(React.Fragment, { key: key }, renderChildren(node.childNodes, scope, key + '.')) : null;
    }

    if (tag === 'sc-for') {
      var list = get('list') || [];
      var as = node.getAttribute('as') || 'item';
      return h(React.Fragment, { key: key }, Array.prototype.map.call(list, function (item, i) {
        var s = Object.create(scope);
        s[as] = item; s.$index = i;
        return h(React.Fragment, { key: i }, renderChildren(node.childNodes, s, key + '.' + i + '.'));
      }));
    }

    if (tag === 'x-import' || tag === 'dc-import') {
      var props = { key: key }, Comp;
      Array.prototype.forEach.call(node.attributes, function (a) {
        if (a.name.indexOf('hint-') === 0 || a.name === 'component-from-global-scope') return;
        if (tag === 'dc-import' && a.name === 'name') return;
        var v = attrValue(a.value, scope);
        var n = importPropName(a.name);
        props[n] = n === 'style' ? styleObject(v) : v;
      });
      if (tag === 'x-import') {
        var path = node.getAttribute('component-from-global-scope');
        Comp = resolveGlobal(path);
        if (!Comp) return h('span', { key: key, style: { color: 'red' } }, '[missing ' + path + ']');
      } else {
        var f = files[node.getAttribute('name')];
        if (!f) return h('span', { key: key, style: { color: 'red' } }, '[missing ' + node.getAttribute('name') + '.dc.html]');
        Comp = f.Component;
        props = Object.assign({}, f.defaults, props);
      }
      var kids = renderChildren(node.childNodes, scope, key + '.');
      return kids.length ? h(Comp, props, kids) : h(Comp, props);
    }

    var isSvg = node.namespaceURI === 'http://www.w3.org/2000/svg';
    var p = { key: key };
    Array.prototype.forEach.call(node.attributes, function (a) {
      if (a.name.indexOf('hint-') === 0) return;
      var v = attrValue(a.value, scope);
      var n = propName(a.name, isSvg);
      if (n === 'style') v = styleObject(v);
      p[n] = v;
    });
    // uncontrolled form fields unless the template wires a handler
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      if ('value' in p && !p.onChange && !p.onInput) { p.defaultValue = p.value; delete p.value; }
      if ('checked' in p && !p.onChange) { p.defaultChecked = p.checked; delete p.checked; }
      if (p.onInput && !p.onChange) p.onChange = function () {};
    }
    if ('disabled' in p && p.disabled === '') p.disabled = true;
    var children = renderChildren(node.childNodes, scope, key + '.');
    if (/^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/.test(tag)) return h(tag, p);
    return h(tag, p, children.length ? children : undefined);
  }

  // ---------- DCLogic ----------
  class DCLogic extends React.Component {
    renderVals() { return {}; }
  }

  function compile(name, html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var root = doc.querySelector('x-dc');
    if (!root) throw new Error(name + '.dc.html has no <x-dc>');
    var helmet = root.querySelector('helmet');
    var scriptEl = doc.querySelector('script[data-dc-script]');
    var meta = {};
    try { meta = JSON.parse(scriptEl && scriptEl.getAttribute('data-props') || '{}'); } catch (e) { meta = {}; }
    var defaults = {};
    Object.keys(meta).forEach(function (k) { if (k[0] !== '$' && meta[k] && 'default' in meta[k]) defaults[k] = meta[k]['default']; });

    var Logic;
    if (scriptEl && /class\s+Component/.test(scriptEl.textContent)) {
      Logic = new Function('DCLogic', 'React', scriptEl.textContent + '\n;return Component;')(DCLogic, React);
    } else {
      Logic = class extends DCLogic {};
    }
    var nodes = Array.prototype.filter.call(root.childNodes, function (n) { return n !== helmet; });
    Logic.prototype.render = function () {
      var vals = this.renderVals() || {};
      var out = renderChildren(nodes, vals, name + ':');
      return out.length === 1 ? out[0] : h(React.Fragment, null, out);
    };
    Logic.displayName = name;
    return { name: name, Component: Logic, defaults: defaults, meta: meta, helmet: helmet, title: doc.title };
  }

  function applyHelmet(f) {
    if (!f.helmet || helmetDone[f.name]) return;
    helmetDone[f.name] = true;
    Array.prototype.forEach.call(f.helmet.children, function (el) {
      var tag = el.localName;
      if (tag !== 'style' && tag !== 'link' && tag !== 'meta') return;
      if (tag === 'link' && document.querySelector('link[href="' + el.getAttribute('href') + '"]')) return;
      var copy = document.createElement(tag);
      Array.prototype.forEach.call(el.attributes, function (a) { copy.setAttribute(a.name, a.value); });
      copy.textContent = el.textContent;
      copy.setAttribute('data-dc-helmet', f.name);
      document.head.appendChild(copy);
    });
  }

  // Loads an artboard and every artboard it imports, compiled and ready.
  function load(name, base) {
    base = base || './';
    if (files[name]) return Promise.resolve(files[name]);
    return fetch(base + name + '.dc.html', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(name + '.dc.html: HTTP ' + r.status); return r.text(); })
      .then(function (html) {
        var f = compile(name, html);
        files[name] = f;
        applyHelmet(f);
        var deps = (html.match(/<dc-import[^>]*\sname="([\w-]+)"/g) || []).map(function (s) { return s.match(/name="([\w-]+)"/)[1]; });
        return Promise.all(deps.map(function (d) { return load(d, base); })).then(function () { return f; });
      });
  }

  window.DCLite = { load: load, files: files, DCLogic: DCLogic };
})();
