import { createComponent as i, insert as a, memo as A, template as h, effect as M, className as Z, setAttribute as T, delegateEvents as ie, setStyleProperty as xe, use as ve, addEventListener as ye } from "solid-js/web";
import { Show as S, createSignal as D, createEffect as oe, onCleanup as se, For as te, createMemo as N, onMount as ce } from "solid-js";
import { usePlugin as K, Panel as we, Command as $e, MenuItem as ke } from "@opencode/plugin/gui";
const _e = 48, Se = 48;
function Ce(e) {
  return Math.max(_e, e - Se);
}
const Ee = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var Le = /* @__PURE__ */ h('<div class="os-scroll-btn is-top">'), ze = /* @__PURE__ */ h('<div class="os-scroll-btn is-bottom">');
const Te = 24, Me = 200, Ie = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function At(e) {
  const t = e.edge ?? Te, o = e.margin ?? Me;
  let r, d, l, u, f, g = 0, v = 0;
  const [w, _] = D(!1), [L, q] = D(!0), [j, V] = D(!1), Q = () => {
    var n;
    return (((n = e.visible) == null ? void 0 : n.call(e)) ?? !0) && document.visibilityState === "visible";
  }, P = () => e.hasMore() && !e.loadingMore() && Q(), B = () => {
    if (!r) return;
    const n = r.scrollHeight - r.clientHeight;
    _(n > 1), q(r.scrollTop <= t), V(r.scrollTop >= n - t);
  }, R = () => {
    g || (g = requestAnimationFrame(() => {
      g = 0, B();
    }));
  }, b = () => {
    v || (v = requestAnimationFrame(() => {
      if (v = 0, !r || !d || !P()) return;
      const n = r.getBoundingClientRect();
      d.getBoundingClientRect().top <= n.bottom + o && e.loadMore();
    }));
  }, C = (n) => r == null ? void 0 : r.scrollTo({
    top: n,
    behavior: "smooth"
  }), p = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), W = () => {
    const n = r;
    if (!n) return;
    const m = n.style.scrollBehavior;
    n.style.scrollBehavior = "auto", n.scrollTop = 0, n.style.scrollBehavior = m;
  }, H = () => {
    C(0), p();
  }, F = () => {
    r && (C(r.scrollHeight), P() && e.loadMore(), p());
  }, U = (n) => n instanceof HTMLElement && n.closest(Ie) !== null, G = (n) => {
    if (n.defaultPrevented || n.altKey || n.ctrlKey || n.metaKey || U(n.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const m = Ce(r.clientHeight);
    switch (n.key) {
      case "Home":
        n.preventDefault(), C(0);
        break;
      case "End":
        n.preventDefault(), C(r.scrollHeight), P() && e.loadMore();
        break;
      case "PageUp":
        n.preventDefault(), C(Math.max(0, r.scrollTop - m));
        break;
      case "PageDown":
        n.preventDefault(), C(Math.min(r.scrollHeight, r.scrollTop + m));
        break;
      default:
        return;
    }
  }, ne = () => {
    if (f == null || f(), f = void 0, !r) return;
    const n = r, m = () => R();
    n.addEventListener("scroll", m, {
      passive: !0
    }), f = () => n.removeEventListener("scroll", m), u == null || u.disconnect(), u = new ResizeObserver(R), u.observe(r), l == null || l.disconnect(), l = new IntersectionObserver((k) => {
      k.some(($) => $.isIntersecting) && P() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${o}px 0px`
    }), d && l.observe(d), B();
  }, de = (n) => {
    r = n, ne();
  }, s = (n) => {
    d = n, l && l.observe(n);
  };
  return oe(() => {
    var n, m;
    e.hasMore(), e.loadingMore(), (n = e.visible) == null || n.call(e), (m = e.items) == null || m.call(e), R(), b();
  }), se(() => {
    f == null || f(), u == null || u.disconnect(), l == null || l.disconnect(), cancelAnimationFrame(g), cancelAnimationFrame(v);
  }), {
    ref: de,
    sentinelRef: s,
    scrollable: w,
    atTop: L,
    atBottom: j,
    measure: B,
    reset: W,
    toTop: H,
    toBottom: F,
    onKeyDown: G
  };
}
function Pt(e) {
  const t = K();
  return [i(S, {
    get when() {
      return A(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var o = Le();
      return a(o, i(t.ui.Tooltip, {
        get value() {
          return e.topLabel;
        },
        keys: ["Home"],
        get children() {
          return i(t.ui.IconButton, {
            get icon() {
              return e.topIcon ?? "arrow-up";
            },
            get label() {
              return e.topLabel;
            },
            variant: "neutral",
            size: "normal",
            get onClick() {
              return e.nav.toTop;
            }
          });
        }
      })), o;
    }
  }), i(S, {
    get when() {
      return A(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var o = ze();
      return a(o, i(t.ui.Tooltip, {
        get value() {
          return e.bottomLabel;
        },
        keys: ["End"],
        get children() {
          return i(t.ui.IconButton, {
            get icon() {
              return e.bottomIcon ?? "arrow-down-to-line";
            },
            get label() {
              return e.bottomLabel;
            },
            variant: "neutral",
            size: "normal",
            get onClick() {
              return e.nav.toBottom;
            }
          });
        }
      })), o;
    }
  })];
}
const De = Ee, Be = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var Re = /* @__PURE__ */ h("<div class=os-empty><div class=os-empty-title>"), Ae = /* @__PURE__ */ h("<div class=os-empty-hint>"), Pe = /* @__PURE__ */ h("<div class=os-error role=alert><span class=os-error-text>"), He = /* @__PURE__ */ h("<div><span>"), Fe = /* @__PURE__ */ h("<div class=os-end>");
function Ht(e) {
  const t = K();
  return (() => {
    var o = Re(), r = o.firstChild;
    return a(o, i(S, {
      get when() {
        return e.icon;
      },
      children: (d) => i(t.ui.Icon, {
        get name() {
          return d();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), r), a(r, () => e.title), a(o, i(S, {
      get when() {
        return e.hint;
      },
      children: (d) => (() => {
        var l = Ae();
        return a(l, d), l;
      })()
    }), null), o;
  })();
}
function Oe(e) {
  if (e instanceof Error) return e.message || String(e);
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" && t.message) return t.message;
    if (typeof t.type == "string" && t.type) return t.type;
    if (typeof t._tag == "string" && t._tag) return t._tag;
  }
  return String(e);
}
function Ne(e) {
  const t = K();
  return (() => {
    var o = Pe(), r = o.firstChild;
    return a(r, () => e.message), a(o, i(S, {
      get when() {
        return A(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return i(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: () => {
            var d;
            return (d = e.onRetry) == null ? void 0 : d.call(e);
          },
          get children() {
            return e.retryLabel;
          }
        });
      }
    }), null), o;
  })();
}
function me(e) {
  const t = K();
  return (() => {
    var o = He(), r = o.firstChild;
    return a(o, i(t.ui.Loader, {
      size: "small"
    }), r), a(r, () => e.label), M(() => Z(o, e.class ? `os-loading ${e.class}` : "os-loading")), o;
  })();
}
function Ft(e) {
  return (() => {
    var t = Fe();
    return a(t, () => e.label), t;
  })();
}
const qe = Be, Ve = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var We = /* @__PURE__ */ h("<span>");
function Ot(e) {
  const t = () => {
    const o = e.tone ?? "neutral";
    return `os-chip${o === "neutral" ? "" : ` is-${o}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var o = We();
    return a(o, () => e.label), M((r) => {
      var d = t(), l = e.title;
      return d !== r.e && Z(o, r.e = d), l !== r.t && T(o, "title", r.t = l), r;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
const je = Ve;
function pe(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function Ke(e, t, o, r) {
  return e && o.includes(e) ? e : t && o.includes(t) ? t : r;
}
const Ue = ".os-server-select{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:2px 8px;border-radius:6px;border:1px solid var(--v2-border-border-muted);background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;line-height:1.5;cursor:pointer;white-space:nowrap}.os-server-select:hover{border-color:var(--v2-border-border-strong)}.os-server-select:focus-visible{outline:none;border-color:var(--v2-border-border-focus)}";
var Ye = /* @__PURE__ */ h("<select>"), Qe = /* @__PURE__ */ h("<option>");
const Ge = Ue;
function Nt(e) {
  const t = K(), o = N(() => t.servers.list().map((g) => t.servers.get(g)).filter((g) => g !== void 0)), [r, d] = t.storage.memory(`server-selection.${e}`, {
    initial: {
      serverID: null
    }
  }), l = N(() => {
    var g, v, w;
    return Ke(r.serverID ?? void 0, (v = (g = t.sessions.current()) == null ? void 0 : g.server) == null ? void 0 : v.id, o().map((_) => _.id), (w = o().find((_) => _.builtin)) == null ? void 0 : w.id);
  }), u = N(() => {
    const g = l();
    return g === void 0 ? void 0 : o().find((v) => v.id === g);
  });
  return {
    servers: o,
    server: u,
    selectedID: l,
    select: (g) => {
      d((v) => {
        v.serverID = g;
      });
    }
  };
}
function qt(e) {
  const t = (o) => o.name ?? pe(o.url) ?? e.fallback ?? o.id;
  return (() => {
    var o = Ye();
    return o.addEventListener("change", (r) => {
      const d = r.currentTarget.value;
      d && e.selection.select(d);
    }), a(o, i(te, {
      get each() {
        return e.selection.servers();
      },
      children: (r) => (() => {
        var d = Qe();
        return a(d, () => t(r)), M(() => d.value = r.id), d;
      })()
    })), M((r) => {
      var d = `os-server-select${e.class ? ` ${e.class}` : ""}`, l = e.label, u = e.label;
      return d !== r.e && Z(o, r.e = d), l !== r.t && T(o, "aria-label", r.t = l), u !== r.a && T(o, "title", r.a = u), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), M(() => o.value = e.selection.selectedID() ?? ""), o;
  })();
}
const Je = '@charset "UTF-8";.os-directory-browser{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;width:min(620px,92vw);max-height:min(86vh,760px);padding:14px;border:1px solid var(--v2-border-border-strong);border-radius:8px;background:var(--v2-background-bg-layer-02);color:var(--v2-text-text-base);box-shadow:var(--v2-elevation-floating);pointer-events:auto}.os-directory-browser-head{display:flex;align-items:center;gap:8px}.os-directory-browser-title{margin:0;font-size:13px;font-weight:600;color:var(--v2-text-text-base)}.os-directory-browser-server{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border:1px solid var(--v2-border-border-muted);border-radius:999px;background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-muted);font-size:11px}.os-directory-browser-head>:last-child{margin-left:auto}.os-directory-browser-hint{margin:0;font-size:11px;color:var(--v2-text-text-muted)}.os-directory-browser-search{position:relative}.os-directory-browser-search-icon{position:absolute;left:8px;top:50%;transform:translateY(-50%);color:var(--v2-text-text-muted);pointer-events:none}.os-directory-browser-search input{padding-left:28px}.os-directory-browser-chips{display:flex;flex-wrap:wrap;gap:6px}.os-directory-browser-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid var(--v2-border-border-muted);border-radius:6px;background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;cursor:pointer}.os-directory-browser-chip:hover{background:var(--v2-overlay-simple-overlay-hover)}.os-directory-browser-chip:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-chip.is-current{border-color:var(--v2-border-border-focus)}.os-directory-browser-chip-name{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.os-directory-browser-more{max-height:220px;overflow-y:auto;padding:4px;border:1px solid var(--v2-border-border-muted);border-radius:6px;background:var(--v2-background-bg-layer-01)}.os-directory-browser-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:6px 8px;border:1px solid var(--v2-border-border-muted);border-radius:6px;background:var(--v2-background-bg-layer-01)}.os-directory-browser-crumb{display:inline-flex;align-items:center;gap:4px;padding:2px 4px;border:none;border-radius:6px;background:transparent;color:var(--v2-text-text-muted);font-size:11px;cursor:pointer}.os-directory-browser-crumb:hover{background:var(--v2-overlay-simple-overlay-hover);color:var(--v2-text-text-base)}.os-directory-browser-crumb:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-crumb[aria-current=location]{color:var(--v2-text-text-base);font-weight:500}.os-directory-browser-crumb-sep{color:var(--v2-text-text-faint);font-size:11px;-webkit-user-select:none;user-select:none}.os-directory-browser-list{display:flex;flex-direction:column;gap:2px;min-height:160px;max-height:320px;overflow-y:auto;padding:4px;border:1px solid var(--v2-border-border-muted);border-radius:6px;background:var(--v2-background-bg-layer-01)}.os-directory-browser-tree-row{display:flex;align-items:center;gap:2px}.os-directory-browser-tree-row .is-open{transform:rotate(90deg)}.os-directory-browser-row{display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0;padding:5px 8px;border:none;border-radius:6px;background:transparent;color:var(--v2-text-text-base);font-size:12px;text-align:left;cursor:pointer}.os-directory-browser-row:hover{background:var(--v2-overlay-simple-overlay-hover)}.os-directory-browser-row:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-row-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.os-directory-browser-empty{padding:8px;color:var(--v2-text-text-muted);font-size:11px}.os-directory-browser-actions{display:flex;justify-content:flex-end;gap:8px}.os-directory-browser-live{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}';
var Xe = /* @__PURE__ */ h("<style>"), Ze = /* @__PURE__ */ h("<p class=os-directory-browser-hint>"), et = /* @__PURE__ */ h("<button type=button class=os-directory-browser-chip>"), tt = /* @__PURE__ */ h("<div class=os-directory-browser-more>"), rt = /* @__PURE__ */ h("<button type=button class=os-directory-browser-row><span class=os-directory-browser-row-name>: "), fe = /* @__PURE__ */ h("<span class=os-directory-browser-empty>"), ot = /* @__PURE__ */ h("<div class=os-directory-browser><div class=os-directory-browser-head><h2 class=os-directory-browser-title></h2><span class=os-directory-browser-server></span></div><div class=os-directory-browser-search></div><div class=os-directory-browser-chips></div><nav class=os-directory-browser-crumbs></nav><div class=os-directory-browser-list></div><div class=os-directory-browser-actions></div><div class=os-directory-browser-live role=status>"), nt = /* @__PURE__ */ h("<button type=button class=os-directory-browser-chip><span class=os-directory-browser-chip-name>"), at = /* @__PURE__ */ h("<button type=button class=os-directory-browser-crumb>"), lt = /* @__PURE__ */ h("<button type=button class=os-directory-browser-row><span class=os-directory-browser-row-name>"), it = /* @__PURE__ */ h("<div class=os-directory-browser-tree-row><button type=button class=os-directory-browser-row><span class=os-directory-browser-row-name>");
const st = Je;
function X(e) {
  const t = e.startsWith("/") ? "/" : "", o = [];
  for (const r of e.split("/"))
    if (!(!r || r === ".")) {
      if (r === "..") {
        o.pop();
        continue;
      }
      o.push(r);
    }
  return t + o.join("/");
}
function be(e, t) {
  return t.startsWith("/") ? X(t) : X(`${e}/${t}`);
}
function ae(e) {
  const t = e.replace(/\/+$/, ""), o = t.lastIndexOf("/");
  return o < 0 ? t : t.slice(o + 1);
}
function J(e) {
  return e.replace(/\/+$/, "");
}
function le(e) {
  return e.startsWith("/");
}
function Vt(e) {
  const t = K(), [o, r] = D(X(e.start ?? "/")), [d, l] = D([]), [u, f] = D([]), [g, v] = D(!0), [w, _] = D(null), [L, q] = D(""), [j, V] = D([]), [Q, P] = D(!1), [B, R] = D(/* @__PURE__ */ new Map()), [b, C] = D(!1);
  let p;
  ce(() => {
    queueMicrotask(() => {
      var n;
      const s = p == null ? void 0 : p.querySelector("input");
      if (s) {
        s.focus();
        return;
      }
      (n = p == null ? void 0 : p.querySelector("button")) == null || n.focus();
    });
  }), oe(() => {
    e.server.client.project.list().then((s) => {
      var k;
      const n = /* @__PURE__ */ new Set(), m = [];
      for (const $ of s ?? [])
        n.has($.canonical) || (n.add($.canonical), m.push({
          name: ((k = $.name) == null ? void 0 : k.trim()) || ae($.canonical) || $.canonical,
          path: $.canonical
        }));
      f(m.slice(0, 4));
    }).catch(() => f([]));
  }), oe(() => {
    const s = o();
    v(!0), _(null), q(""), e.server.client.file.list({
      location: {
        directory: s
      }
    }).then((n) => {
      var $;
      const m = (($ = n.location) == null ? void 0 : $.directory) || s, k = n.data.filter((y) => y.type === "directory").map((y) => ({
        entry: y,
        absolute: be(m, y.path)
      })).filter(({
        entry: y
      }) => {
        const E = J(y.path);
        return E && E !== "." && !E.startsWith("..") && !E.includes("/");
      }).map(({
        entry: y,
        absolute: E
      }) => ({
        name: J(y.path) || ae(E),
        path: E
      })).sort((y, E) => y.name.localeCompare(E.name));
      l(k), R(/* @__PURE__ */ new Map());
    }).catch((n) => {
      l([]), _(Oe(n));
    }).finally(() => v(!1));
  }), oe(() => {
    const s = L().trim();
    if (!s) {
      V([]), P(!1);
      return;
    }
    if (le(s)) {
      V([]), P(!1);
      return;
    }
    P(!0);
    const n = setTimeout(() => {
      e.server.client.file.find({
        location: {
          directory: o()
        },
        query: s,
        type: "directory",
        limit: 30
      }).then((m) => {
        var $;
        const k = (($ = m.location) == null ? void 0 : $.directory) || o();
        V(m.data.map((y) => ({
          entry: y,
          absolute: be(k, y.path)
        })).filter(({
          entry: y
        }) => {
          const E = J(y.path);
          return E && E !== "." && !E.startsWith("..");
        }).map(({
          entry: y,
          absolute: E
        }) => ({
          name: J(y.path) || ae(E),
          path: E
        })));
      }).catch(() => V([])).finally(() => P(!1));
    }, 200);
    se(() => clearTimeout(n));
  });
  const W = (s) => {
    const n = new Map(B()), m = n.get(s.path);
    if (m && !m.loading) {
      if (m.children.length || n.delete(s.path)) {
        m.children.length || R(n);
        return;
      }
      n.set(s.path, m), R(n);
      return;
    }
    n.set(s.path, {
      loading: !0,
      children: []
    }), R(n), e.server.client.file.list({
      location: {
        directory: s.path
      }
    }).then((k) => {
      var Y;
      const $ = ((Y = k.location) == null ? void 0 : Y.directory) || s.path, y = k.data.filter((I) => I.type === "directory").map((I) => ({
        entry: I,
        absolute: be($, I.path)
      })).filter(({
        entry: I
      }) => {
        const O = J(I.path);
        return O && O !== "." && !O.startsWith("..") && !O.includes("/");
      }).map(({
        entry: I,
        absolute: O
      }) => ({
        name: J(I.path) || ae(O),
        path: O
      })).sort((I, O) => I.name.localeCompare(O.name)), E = new Map(B());
      E.set(s.path, {
        loading: !1,
        children: y
      }), R(E);
    }).catch(() => {
      const k = new Map(B());
      k.set(s.path, {
        loading: !1,
        children: []
      }), R(k);
    });
  }, H = N(() => {
    const s = o();
    if (s === "/") return [];
    const n = [];
    let m = "";
    for (const k of s.split("/").filter(Boolean))
      m = `${m}/${k}`, n.push({
        name: k,
        path: X(m)
      });
    return n.length <= 4 ? n : [{
      name: "/",
      path: "/"
    }, ...n.slice(-2)];
  }), F = () => {
    const s = L().trim();
    if (!s) return;
    if (le(s)) {
      e.onSelect(X(s));
      return;
    }
    const n = j()[0];
    n && r(n.path);
  }, U = (s) => r(s.path), G = (s) => {
    if (s.key !== "ArrowDown" && s.key !== "ArrowUp" && s.key !== "Home" && s.key !== "End") return;
    const n = Array.from((p == null ? void 0 : p.querySelectorAll(".os-directory-browser-list .os-directory-browser-row")) ?? []);
    if (n.length === 0) return;
    const m = document.activeElement, k = n.indexOf(m ?? n[0]);
    let $;
    s.key === "Home" ? $ = 0 : s.key === "End" ? $ = n.length - 1 : s.key === "ArrowDown" ? $ = k < 0 ? 0 : Math.min(k + 1, n.length - 1) : $ = k < 0 ? n.length - 1 : Math.max(k - 1, 0), s.preventDefault(), n[$].focus();
  }, ne = N(() => L().trim().length > 0), de = N(() => {
    const s = [], n = (m, k) => {
      for (const $ of m) {
        const y = B().get($.path);
        s.push({
          folder: $,
          depth: k,
          open: !!y && !y.loading && y.children.length > 0
        }), y && !y.loading && n(y.children, k + 1);
      }
    };
    return n(d(), 0), s;
  });
  return [(() => {
    var s = Xe();
    return a(s, st), s;
  })(), (() => {
    var s = ot(), n = s.firstChild, m = n.firstChild, k = m.nextSibling, $ = n.nextSibling, y = $.nextSibling, E = y.nextSibling, Y = E.nextSibling, I = Y.nextSibling, O = I.nextSibling, ge = p;
    return typeof ge == "function" ? ve(ge, s) : p = s, a(m, () => e.title), a(k, i(t.ui.Icon, {
      name: "server",
      size: "small"
    }), null), a(k, () => pe(e.server.url) ?? e.server.name, null), a(n, i(t.ui.IconButton, {
      icon: "close",
      get label() {
        return e.labels.close;
      },
      get onClick() {
        return e.onCancel;
      }
    }), null), a(s, i(S, {
      get when() {
        return e.hint;
      },
      get children() {
        var c = Ze();
        return a(c, () => e.hint), c;
      }
    }), $), a($, i(t.ui.Icon, {
      name: "magnifying-glass",
      size: "small",
      class: "os-directory-browser-search-icon"
    }), null), a($, i(t.ui.TextInput, {
      get value() {
        return L();
      },
      onInput: (c) => q(c),
      onSubmit: F,
      get label() {
        return e.labels.search;
      },
      get placeholder() {
        return e.labels.searchPlaceholder;
      }
    }), null), a(y, i(te, {
      get each() {
        return u();
      },
      children: (c) => (() => {
        var x = nt(), z = x.firstChild;
        return x.$$click = () => U(c), a(x, i(t.ui.Icon, {
          get name() {
            return o() === c.path ? "check" : "folder";
          },
          size: "small"
        }), z), a(z, () => c.name), M(() => x.classList.toggle("is-current", o() === c.path)), x;
      })()
    }), null), a(y, i(S, {
      get when() {
        return A(() => !!e.moreLabel)() && e.renderMore;
      },
      get children() {
        var c = et();
        return c.$$click = () => C((x) => !x), a(c, () => e.moreLabel), M(() => T(c, "aria-expanded", b())), c;
      }
    }), null), a(s, i(S, {
      get when() {
        return A(() => !!b())() && e.renderMore;
      },
      get children() {
        var c = tt();
        return a(c, () => {
          var x;
          return (x = e.renderMore) == null ? void 0 : x.call(e, o());
        }), c;
      }
    }), E), a(E, i(S, {
      get when() {
        return H().length > 0;
      },
      get children() {
        return i(te, {
          get each() {
            return H();
          },
          children: (c, x) => [i(S, {
            get when() {
              return x() > 0;
            },
            get children() {
              return i(t.ui.Icon, {
                name: "chevron-right",
                size: "small",
                class: "os-directory-browser-crumb-sep"
              });
            }
          }), (() => {
            var z = at();
            return z.$$click = () => r(c.path), a(z, i(S, {
              get when() {
                return A(() => x() === H().length - 1)() && c.path !== "/";
              },
              get children() {
                return i(t.ui.Icon, {
                  name: "folder",
                  size: "small"
                });
              }
            }), null), a(z, () => c.name, null), M(() => T(z, "aria-current", x() === H().length - 1 ? "location" : void 0)), z;
          })()]
        });
      }
    })), Y.$$keydown = G, a(Y, i(S, {
      get when() {
        return ne();
      },
      get children() {
        return [i(S, {
          get when() {
            return le(L().trim());
          },
          get children() {
            var c = rt(), x = c.firstChild, z = x.firstChild;
            return c.$$click = () => e.onSelect(X(L().trim())), a(c, i(t.ui.Icon, {
              name: "folder",
              size: "small"
            }), x), a(x, () => e.labels.usePath, z), a(x, () => L().trim(), null), c;
          }
        }), i(S, {
          get when() {
            return !le(L().trim());
          },
          get children() {
            return [i(S, {
              get when() {
                return Q();
              },
              get children() {
                return i(me, {
                  get label() {
                    return e.labels.loading;
                  }
                });
              }
            }), i(S, {
              get when() {
                return A(() => !Q())() && j().length === 0;
              },
              get children() {
                var c = fe();
                return a(c, () => e.labels.emptySearch), c;
              }
            }), i(te, {
              get each() {
                return j();
              },
              children: (c) => (() => {
                var x = lt(), z = x.firstChild;
                return x.$$click = () => U(c), a(x, i(t.ui.Icon, {
                  name: "folder",
                  size: "small"
                }), z), a(z, () => c.path), x;
              })()
            })];
          }
        })];
      }
    }), null), a(Y, i(S, {
      get when() {
        return !ne();
      },
      get children() {
        return [i(S, {
          get when() {
            return g();
          },
          get children() {
            return i(me, {
              get label() {
                return e.labels.loading;
              }
            });
          }
        }), i(S, {
          get when() {
            return A(() => !g() && !w())() && d().length === 0;
          },
          get children() {
            var c = fe();
            return a(c, () => e.labels.empty), c;
          }
        }), i(te, {
          get each() {
            return de();
          },
          children: (c) => (() => {
            var x = it(), z = x.firstChild, ee = z.firstChild;
            return a(x, i(t.ui.IconButton, {
              icon: "chevron-right",
              get label() {
                return e.labels.expand;
              },
              get pressed() {
                return c.open;
              },
              get busy() {
                var ue;
                return !!((ue = B().get(c.folder.path)) != null && ue.loading);
              },
              get class() {
                return c.open ? "is-open" : void 0;
              },
              onClick: () => W(c.folder)
            }), z), z.$$click = () => U(c.folder), a(z, i(t.ui.Icon, {
              name: "folder",
              size: "small"
            }), ee), a(ee, () => c.folder.name), M((ue) => xe(x, "padding-left", `${c.depth * 14}px`)), x;
          })()
        })];
      }
    }), null), a(s, i(S, {
      get when() {
        return w() || e.error;
      },
      get children() {
        return i(Ne, {
          get message() {
            return w() ?? e.error;
          }
        });
      }
    }), I), a(I, i(t.ui.Button, {
      size: "small",
      variant: "ghost",
      get onClick() {
        return e.onCancel;
      },
      get disabled() {
        return e.busy;
      },
      get children() {
        return e.labels.cancel;
      }
    }), null), a(I, i(t.ui.Button, {
      size: "small",
      variant: "contrast",
      get busy() {
        return e.busy;
      },
      onClick: () => e.onSelect(o()),
      get children() {
        return e.labels.select;
      }
    }), null), a(O, (() => {
      var c = A(() => !!e.formatSelected);
      return () => c() ? e.formatSelected(o()) : o();
    })()), M((c) => {
      var x = e.labels.recent, z = e.labels.location, ee = e.labels.folders;
      return x !== c.e && T(y, "aria-label", c.e = x), z !== c.t && T(E, "aria-label", c.t = z), ee !== c.a && T(Y, "aria-label", c.a = ee), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })()];
}
ie(["click", "keydown"]);
const ct = '@charset "UTF-8";.os-overlay-scrim{position:fixed;top:0;right:0;bottom:0;left:0;z-index:45;box-sizing:border-box;background:var(--v2-overlay-simple-overlay-scrim)}.os-overlay-modal{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;box-sizing:border-box;overflow:hidden;background:var(--v2-background-bg-layer-01);outline:none}.os-overlay-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--v2-border-border-muted)}.os-overlay-body{flex:1;min-height:0}';
var dt = /* @__PURE__ */ h("<div class=os-overlay-scrim><div class=os-overlay-modal role=dialog aria-modal=true tabindex=-1><div class=os-overlay-head></div><div class=os-overlay-body>");
const ut = ct;
function bt() {
  const [e, t] = D(0);
  return ce(() => {
    const o = document.querySelector('[data-slot="vertical-tabs-sidebar"]'), r = () => {
      t(o instanceof HTMLElement ? o.getBoundingClientRect().width : 0);
    };
    r();
    const d = new ResizeObserver(r);
    o instanceof HTMLElement && d.observe(o), window.addEventListener("resize", r), se(() => {
      d.disconnect(), window.removeEventListener("resize", r);
    });
  }), e;
}
function Wt(e) {
  const t = K(), o = bt();
  let r, d = null;
  ce(() => {
    d = document.activeElement;
    const u = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const f = r == null ? void 0 : r.querySelector(".os-scroll");
    f instanceof HTMLElement ? f.focus() : r == null || r.focus();
    const g = (v) => {
      v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), e.onClose());
    };
    window.addEventListener("keydown", g), se(() => {
      window.removeEventListener("keydown", g), document.body.style.overflow = u, d instanceof HTMLElement && d.focus();
    });
  });
  const l = (u) => {
    if (u.key !== "Tab" || !r) return;
    const f = r.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'), g = f[0];
    if (!g) {
      u.preventDefault();
      return;
    }
    const v = f[f.length - 1], w = document.activeElement;
    if (u.shiftKey && (w === g || w === r)) {
      u.preventDefault(), v.focus();
      return;
    }
    !u.shiftKey && w === v && (u.preventDefault(), g.focus());
  };
  return (() => {
    var u = dt(), f = u.firstChild, g = f.firstChild, v = g.nextSibling;
    u.$$click = () => e.onClose(), f.$$click = (_) => _.stopPropagation(), f.$$keydown = l;
    var w = r;
    return typeof w == "function" ? ve(w, f) : r = f, a(g, () => e.header, null), a(g, i(t.ui.IconButton, {
      icon: "close",
      get label() {
        return e.closeLabel;
      },
      onClick: () => e.onClose()
    }), null), a(v, () => e.children), M((_) => {
      var L = `${o()}px`, q = e.ariaLabel;
      return L !== _.e && xe(u, "padding-left", _.e = L), q !== _.t && T(f, "aria-label", _.t = q), _;
    }, {
      e: void 0,
      t: void 0
    }), u;
  })();
}
ie(["click", "keydown"]);
function vt(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function gt(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function mt(e, t) {
  return e.replace(/\{(\d+)\}/g, (o, r) => String(t[Number(r)] ?? ""));
}
function jt(e, t) {
  const o = { "en-us": e, "pt-br": t }, r = () => {
    const u = K();
    return N(() => vt(u.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const u = r();
    return N(() => gt(u()));
  }, useT: () => {
    const u = r();
    return (f, ...g) => {
      const w = o[u()][f] ?? (typeof g[0] == "string" ? g[0] : f);
      return mt(w, g);
    };
  }, tables: o };
}
function Kt(e, t, o) {
  return new Intl.NumberFormat(t, o).format(e);
}
function Ut(e, t, o) {
  return new Intl.DateTimeFormat(t, o).format(e);
}
var ft = /* @__PURE__ */ h('<span class="oc-ms-btn-label is-placeholder">'), ht = /* @__PURE__ */ h("<span class=oc-ms-tags>"), xt = /* @__PURE__ */ h("<span class=oc-ms-caret aria-hidden=true>"), pt = /* @__PURE__ */ h("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), yt = /* @__PURE__ */ h("<div class=oc-ms-empty>"), wt = /* @__PURE__ */ h(`<div><style>
.oc-ms { position: relative; }
.oc-ms .oc-ms-row { display: flex; gap: 4px; align-items: stretch; }
.oc-ms .oc-ms-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex: 1;
  width: auto;
  min-width: 0;
  min-height: 34px;
  padding: 5px 10px;
  border: 1px solid var(--v2-border-border-muted);
  border-radius: 4px;
  background: var(--v2-background-bg-layer-02);
  color: var(--v2-text-text-base);
  font: inherit;
  cursor: pointer;
  user-select: none;
  text-align: left;
}
.oc-ms .oc-ms-btn:hover { border-color: var(--v2-border-border-strong); }
.oc-ms .oc-ms-btn:focus-visible { outline: 2px solid var(--v2-border-border-focus); outline-offset: 0; }
.oc-ms .oc-ms-btn-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.oc-ms .oc-ms-btn-label.is-placeholder { color: var(--v2-text-text-faint); font-style: italic; }
.oc-ms .oc-ms-btn-content { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: flex-start; gap: 6px; }
.oc-ms .oc-ms-tags { display: inline-flex; align-items: center; gap: 6px; max-width: none; overflow: visible; }
.oc-ms .oc-ms-tag {
  display: inline-flex;
  align-items: center;
  max-width: none;
  overflow: visible;
  padding: 1px 6px;
  border: 1px solid var(--v2-border-border-muted);
  border-radius: 4px;
  background: var(--v2-overlay-simple-overlay-pressed);
  color: var(--v2-text-text-base);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
}
.oc-ms .oc-ms-tag-more { background: transparent; border: 0; color: var(--v2-text-text-muted); }
.oc-ms .oc-ms-caret {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  border-left: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.12s ease;
}
.oc-ms .oc-ms-x {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  color: var(--v2-text-text-muted);
  cursor: pointer;
}
.oc-ms .oc-ms-x:hover { background: var(--v2-overlay-simple-overlay-hover); color: var(--v2-text-text-base); }
.oc-ms .oc-ms-x:focus-visible { outline: 2px solid var(--v2-border-border-focus); outline-offset: 0; }
.oc-ms .oc-ms-clear { font-size: 15px; line-height: 1; }
.oc-ms .oc-ms-panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 1000;
  max-height: 280px;
  overflow-y: auto;
  background: var(--v2-background-bg-base);
  border: 1px solid var(--v2-border-border-muted);
  border-radius: 6px;
  box-shadow: 0 12px 28px rgb(0 0 0 / 0.35);
}
.oc-ms .oc-ms-panel.is-hidden { display: none; }
.oc-ms .oc-ms-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  font-size: 11px;
  font-weight: 550;
  color: var(--v2-text-text-muted);
  border-bottom: 1px solid var(--v2-border-border-muted);
  background: var(--v2-background-bg-base);
}
.oc-ms .oc-ms-list { display: flex; flex-direction: column; gap: 2px; padding: 4px; }
.oc-ms .oc-ms-search { padding: 4px 8px; }
.oc-ms .oc-ms-search-input {
  width: 100%;
  box-sizing: border-box;
  padding: 3px 6px;
  border: 1px solid var(--v2-border-border-muted);
  border-radius: 4px;
  background: var(--v2-background-bg-layer-02);
  color: var(--v2-text-text-base);
  font: inherit;
  font-size: 12.5px;
}
.oc-ms .oc-ms-search-input:focus { outline: 2px solid var(--v2-border-border-focus); outline-offset: 0; }
.oc-ms .oc-ms-empty { padding: 12px 8px; font-size: 12.5px; color: var(--v2-text-text-faint); }
.oc-ms .oc-ms-option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12.5px;
  color: var(--v2-text-text-base);
}
.oc-ms .oc-ms-option:hover { background: var(--v2-overlay-simple-overlay-pressed); }
.oc-ms .oc-ms-option input[type="checkbox"] {
  margin: 0;
  flex: 0 0 auto;
  accent-color: var(--v2-state-fg-success);
}
.oc-ms .oc-ms-option span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-ms .oc-ms-divider { height: 1px; margin: 4px 2px; background: var(--v2-border-border-muted); }
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), $t = /* @__PURE__ */ h("<span class=oc-ms-tag>"), kt = /* @__PURE__ */ h('<span class="oc-ms-tag oc-ms-tag-more">+'), _t = /* @__PURE__ */ h("<label class=oc-ms-option><input type=checkbox><span>"), St = /* @__PURE__ */ h("<div class=oc-ms-divider>");
const he = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function Yt(e) {
  const t = K(), o = (v) => {
    var w;
    return ((w = e.display) == null ? void 0 : w.call(e, v)) ?? v;
  }, r = N(() => e.openFilter() === e.which), d = (v, w) => {
    const _ = e.value();
    w ? e.onValueChange(_.includes(v) ? _ : [..._, v]) : e.onValueChange(_.filter((L) => L !== v));
  }, l = () => e.onValueChange([]), [u, f] = D("");
  oe(() => {
    r() || f("");
  });
  const g = N(() => {
    const v = u().trim();
    return v ? e.options.filter((w) => he(w, v) || he(o(w), v)) : e.options;
  });
  return (() => {
    var v = wt(), w = v.firstChild, _ = w.nextSibling, L = _.firstChild, q = L.firstChild, j = _.nextSibling, V = j.firstChild, Q = V.firstChild, P = V.nextSibling, B = P.firstChild, R = P.nextSibling;
    return ye(L, "click", e.onOpenChange, !0), a(q, i(S, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var b = ft();
        return a(b, () => e.placeholder), b;
      }
    }), null), a(q, i(S, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var b = ht();
        return a(b, () => e.value().slice(0, 2).map((C) => (() => {
          var p = $t();
          return a(p, () => o(C)), p;
        })()), null), a(b, (() => {
          var C = A(() => e.value().length > 2);
          return () => C() && (() => {
            var p = kt();
            return p.firstChild, a(p, () => e.value().length - 2, null), p;
          })();
        })(), null), b;
      }
    }), null), a(L, i(S, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return xt();
      }
    }), null), a(L, i(S, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var b = pt();
        return b.$$keydown = (C) => {
          (C.key === "Enter" || C.key === " ") && (C.preventDefault(), C.stopPropagation(), l());
        }, b.$$click = (C) => {
          C.stopPropagation(), l();
        }, M(() => T(b, "aria-label", e.t("filter.clearLabel", e.label))), b;
      }
    }), null), a(Q, () => e.label), a(V, i(S, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return i(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: l,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), B.$$input = (b) => f(b.target.value), a(R, i(S, {
      get when() {
        return A(() => u().trim() !== "")() && g().length === 0;
      },
      get children() {
        var b = yt();
        return a(b, () => e.t("filter.none")), b;
      }
    }), null), a(R, () => g().map((b, C) => [A(() => A(() => {
      var p;
      return !!(C > 0 && ((p = e.dividerBefore) != null && p.call(e, b)));
    })() ? St() : null), (() => {
      var p = _t(), W = p.firstChild, H = W.nextSibling;
      return W.addEventListener("change", (F) => d(b, F.target.checked)), a(H, () => o(b)), M(() => {
        var F;
        return T(p, "title", (F = e.optionTitle) == null ? void 0 : F.call(e, b));
      }), M(() => W.checked = e.value().includes(b)), p;
    })()]), null), M((b) => {
      var C = e.class ? `oc-ms ${e.class}` : "oc-ms", p = r(), W = e.label, H = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", F = !r(), U = e.t("filter.searchPlaceholder"), G = e.t("filter.searchLabel", e.label);
      return C !== b.e && Z(v, b.e = C), p !== b.t && T(L, "aria-expanded", b.t = p), W !== b.a && T(L, "aria-label", b.a = W), H !== b.o && Z(j, b.o = H), F !== b.i && T(j, "aria-hidden", b.i = F), U !== b.n && T(B, "placeholder", b.n = U), G !== b.s && T(B, "aria-label", b.s = G), b;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), M(() => B.value = u()), v;
  })();
}
ie(["click", "keydown", "input"]);
function re(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function Ct(e, t) {
  return N(() => ({
    id: t.id,
    title: re(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function Qt(e, t) {
  const o = Ct(e, {
    id: t.id,
    title: t.title,
    closable: t.closable,
    fallback: t.fallback
  }), r = () => {
    const l = e.sessions.current();
    l && e.layout.open(`${e.id}:${t.id}`, l);
  }, d = {
    id: t.id,
    region: "side",
    mobile: {
      get title() {
        return re(e, t.title);
      },
      order: t.mobileOrder ?? 50,
      kind: "menu",
      icon: t.icon
    },
    closed: () => ({}),
    list: (l) => l.open.includes(t.id) ? [o()] : [],
    render: (l) => i(S, {
      get when() {
        return l.session.key;
      },
      keyed: !0,
      children: (u) => t.view({
        session: l.session
      })
    })
  };
  return e.add(we, () => d), e.add($e, () => ({
    id: `open-${t.id}`,
    get title() {
      return re(e, t.command.title);
    },
    get description() {
      return t.command.description ? re(e, t.command.description) : void 0;
    },
    ...t.bind ? {
      bind: t.bind
    } : {},
    group: "general",
    run: r
  })), e.add(ke, () => ({
    menu: "session.panel",
    id: t.id,
    order: t.order,
    get title() {
      return re(e, t.title);
    },
    icon: t.icon,
    run: r
  })), {
    tab: o,
    open: r
  };
}
function Gt(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), o = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${o(t.getMonth() + 1)}-${o(t.getDate())}`;
}
const Et = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function Jt(e) {
  const t = Et.exec(e.trim());
  if (!t) return;
  const o = Number(t[1]), r = Number(t[2]), d = Number(t[3]);
  if (r < 1 || r > 12 || d < 1 || d > 31) return;
  const l = new Date(o, r - 1, d, 12, 0, 0, 0);
  if (!(l.getFullYear() !== o || l.getMonth() !== r - 1 || l.getDate() !== d))
    return new Date(o, r - 1, d).getTime();
}
const Lt = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var zt = /* @__PURE__ */ h("<input type=date>");
function Xt(e) {
  let t;
  ce(() => {
    e.autofocus && (t == null || t.focus());
  });
  const o = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = zt();
    r.$$keydown = (l) => {
      l.key === "Enter" && e.onSubmit && (l.preventDefault(), e.onSubmit(l.currentTarget.value));
    }, r.$$input = (l) => e.onInput(l.currentTarget.value);
    var d = t;
    return typeof d == "function" ? ve(d, r) : t = r, M((l) => {
      var u = o(), f = e.min, g = e.max, v = e.disabled, w = e.label, _ = e.invalid ? "true" : void 0;
      return u !== l.e && Z(r, l.e = u), f !== l.t && T(r, "min", l.t = f), g !== l.a && T(r, "max", l.a = g), v !== l.o && (r.disabled = l.o = v), w !== l.i && T(r, "aria-label", l.i = w), _ !== l.n && T(r, "aria-invalid", l.n = _), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), M(() => r.value = e.value), r;
  })();
}
const Tt = Lt;
ie(["input", "keydown"]);
const Mt = ".os-list{display:flex;flex-direction:column;gap:10px}", It = Mt, Zt = `${De}${It}${qe}${je}${Tt}${Ge}${ut}`;
export {
  je as CHIP_CSS,
  Tt as DATE_INPUT_CSS,
  st as DIRECTORY_BROWSER_CSS,
  Xt as DateInput,
  Vt as DirectoryBrowser,
  Ht as EmptyState,
  Ft as EndMarker,
  Ne as ErrorBanner,
  me as LoadingRow,
  Yt as MultiSelect,
  ut as OVERLAY_MODAL_CSS,
  Wt as OverlayModal,
  De as SCROLL_CSS,
  Ge as SERVER_SELECT_CSS,
  Zt as SHARED_CSS,
  qe as STATES_CSS,
  Pt as ScrollNav,
  qt as ServerSelect,
  Ot as StatusChip,
  jt as createI18n,
  Ct as createPanelTab,
  At as createScrollNav,
  Ut as formatDate,
  Gt as formatDateValue,
  Kt as formatNumber,
  pe as hostOf,
  mt as interpolate,
  gt as intlTag,
  re as panelText,
  Jt as parseDateValue,
  Qt as registerSidePanel,
  Ke as resolveSelection,
  Oe as rpcErrorMessage,
  Ce as scrollStep,
  vt as supportedLocale,
  Nt as useServerSelection
};
