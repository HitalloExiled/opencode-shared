import { createComponent as v, insert as u, memo as L, template as b, effect as $, className as P, setAttribute as p, delegateEvents as U, addEventListener as X, use as Z } from "solid-js/web";
import { Show as w, createSignal as M, createEffect as O, onCleanup as K, createMemo as k, For as ee, onMount as te } from "solid-js";
import { usePlugin as z, Panel as re, Command as ne, MenuItem as oe } from "@opencode/plugin/gui";
const ae = 48, le = 48;
function ie(e) {
  return Math.max(ae, e - le);
}
const se = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var ce = /* @__PURE__ */ b('<div class="os-scroll-btn is-top">'), de = /* @__PURE__ */ b('<div class="os-scroll-btn is-bottom">');
const ue = 24, ve = 200, me = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function nt(e) {
  const t = e.edge ?? ue, n = e.margin ?? ve;
  let r, a, o, s, m, d = 0, c = 0;
  const [f, x] = M(!1), [_, H] = M(!0), [B, F] = M(!1), N = () => {
    var i;
    return (((i = e.visible) == null ? void 0 : i.call(e)) ?? !0) && document.visibilityState === "visible";
  }, E = () => e.hasMore() && !e.loadingMore() && N(), C = () => {
    if (!r) return;
    const i = r.scrollHeight - r.clientHeight;
    x(i > 1), H(r.scrollTop <= t), F(r.scrollTop >= i - t);
  }, I = () => {
    d || (d = requestAnimationFrame(() => {
      d = 0, C();
    }));
  }, l = () => {
    c || (c = requestAnimationFrame(() => {
      if (c = 0, !r || !a || !E()) return;
      const i = r.getBoundingClientRect();
      a.getBoundingClientRect().top <= i.bottom + n && e.loadMore();
    }));
  }, g = (i) => r == null ? void 0 : r.scrollTo({
    top: i,
    behavior: "smooth"
  }), h = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), T = () => {
    const i = r;
    if (!i) return;
    const y = i.style.scrollBehavior;
    i.style.scrollBehavior = "auto", i.scrollTop = 0, i.style.scrollBehavior = y;
  }, D = () => {
    g(0), h();
  }, S = () => {
    r && (g(r.scrollHeight), E() && e.loadMore(), h());
  }, R = (i) => i instanceof HTMLElement && i.closest(me) !== null, V = (i) => {
    if (i.defaultPrevented || i.altKey || i.ctrlKey || i.metaKey || R(i.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const y = ie(r.clientHeight);
    switch (i.key) {
      case "Home":
        i.preventDefault(), g(0);
        break;
      case "End":
        i.preventDefault(), g(r.scrollHeight), E() && e.loadMore();
        break;
      case "PageUp":
        i.preventDefault(), g(Math.max(0, r.scrollTop - y));
        break;
      case "PageDown":
        i.preventDefault(), g(Math.min(r.scrollHeight, r.scrollTop + y));
        break;
      default:
        return;
    }
  }, W = () => {
    if (m == null || m(), m = void 0, !r) return;
    const i = r, y = () => I();
    i.addEventListener("scroll", y, {
      passive: !0
    }), m = () => i.removeEventListener("scroll", y), s == null || s.disconnect(), s = new ResizeObserver(I), s.observe(r), o == null || o.disconnect(), o = new IntersectionObserver((J) => {
      J.some((Q) => Q.isIntersecting) && E() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${n}px 0px`
    }), a && o.observe(a), C();
  }, Y = (i) => {
    r = i, W();
  }, G = (i) => {
    a = i, o && o.observe(i);
  };
  return O(() => {
    var i, y;
    e.hasMore(), e.loadingMore(), (i = e.visible) == null || i.call(e), (y = e.items) == null || y.call(e), I(), l();
  }), K(() => {
    m == null || m(), s == null || s.disconnect(), o == null || o.disconnect(), cancelAnimationFrame(d), cancelAnimationFrame(c);
  }), {
    ref: Y,
    sentinelRef: G,
    scrollable: f,
    atTop: _,
    atBottom: B,
    measure: C,
    reset: T,
    toTop: D,
    toBottom: S,
    onKeyDown: V
  };
}
function ot(e) {
  const t = z();
  return [v(w, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var n = ce();
      return u(n, v(t.ui.Tooltip, {
        get value() {
          return e.topLabel;
        },
        keys: ["Home"],
        get children() {
          return v(t.ui.IconButton, {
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
      })), n;
    }
  }), v(w, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var n = de();
      return u(n, v(t.ui.Tooltip, {
        get value() {
          return e.bottomLabel;
        },
        keys: ["End"],
        get children() {
          return v(t.ui.IconButton, {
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
      })), n;
    }
  })];
}
const ge = se, be = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var fe = /* @__PURE__ */ b("<div class=os-empty><div class=os-empty-title>"), he = /* @__PURE__ */ b("<div class=os-empty-hint>"), xe = /* @__PURE__ */ b("<div class=os-error role=alert><span class=os-error-text>"), pe = /* @__PURE__ */ b("<div><span>"), we = /* @__PURE__ */ b("<div class=os-end>");
function at(e) {
  const t = z();
  return (() => {
    var n = fe(), r = n.firstChild;
    return u(n, v(w, {
      get when() {
        return e.icon;
      },
      children: (a) => v(t.ui.Icon, {
        get name() {
          return a();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), r), u(r, () => e.title), u(n, v(w, {
      get when() {
        return e.hint;
      },
      children: (a) => (() => {
        var o = he();
        return u(o, a), o;
      })()
    }), null), n;
  })();
}
function lt(e) {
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
function it(e) {
  const t = z();
  return (() => {
    var n = xe(), r = n.firstChild;
    return u(r, () => e.message), u(n, v(w, {
      get when() {
        return L(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return v(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: () => {
            var a;
            return (a = e.onRetry) == null ? void 0 : a.call(e);
          },
          get children() {
            return e.retryLabel;
          }
        });
      }
    }), null), n;
  })();
}
function st(e) {
  const t = z();
  return (() => {
    var n = pe(), r = n.firstChild;
    return u(n, v(t.ui.Loader, {
      size: "small"
    }), r), u(r, () => e.label), $(() => P(n, e.class ? `os-loading ${e.class}` : "os-loading")), n;
  })();
}
function ct(e) {
  return (() => {
    var t = we();
    return u(t, () => e.label), t;
  })();
}
const $e = be, ye = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var _e = /* @__PURE__ */ b("<span>");
function Se(e) {
  const t = () => {
    const n = e.tone ?? "neutral";
    return `os-chip${n === "neutral" ? "" : ` is-${n}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var n = _e();
    return u(n, () => e.label), $((r) => {
      var a = t(), o = e.title;
      return a !== r.e && P(n, r.e = a), o !== r.t && p(n, "title", r.t = o), r;
    }, {
      e: void 0,
      t: void 0
    }), n;
  })();
}
const ke = ye;
function q(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function Ce(e, t) {
  return e.name ?? q(e.url) ?? t ?? "";
}
function Te(e) {
  const t = [];
  return e.name && t.push(e.name), e.url && t.push(e.url), e.pid !== void 0 && t.push(`pid ${e.pid}`), e.hostname && t.push(`host ${e.hostname}`), e.appVersion && t.push(`version ${e.appVersion}`), e.dbPath && t.push(`db ${e.dbPath}`), t.join(`
`);
}
function Ee(e, t, n, r) {
  return e && n.includes(e) ? e : t && n.includes(t) ? t : r;
}
function Le(e, t) {
  if (!(!e && !t))
    return {
      name: e == null ? void 0 : e.name,
      url: e == null ? void 0 : e.url,
      builtin: e == null ? void 0 : e.builtin,
      local: e == null ? void 0 : e.local,
      connected: e == null ? void 0 : e.connected,
      pid: t == null ? void 0 : t.pid,
      hostname: t == null ? void 0 : t.hostname,
      appVersion: t == null ? void 0 : t.appVersion,
      dbPath: t == null ? void 0 : t.dbPath
    };
}
function dt(e) {
  const t = () => e.identity, n = () => {
    const o = t();
    return o ? Ce(o, e.fallback) : "";
  }, r = () => {
    const o = t();
    return o ? o.connected === !1 ? "warning" : e.tone ?? "neutral" : "neutral";
  }, a = () => {
    const o = t();
    return e.title ?? (o ? Te(o) : void 0);
  };
  return v(w, {
    get when() {
      return n();
    },
    get children() {
      return v(Se, {
        get label() {
          return n();
        },
        get tone() {
          return r();
        },
        get title() {
          return a();
        },
        get class() {
          return e.class;
        }
      });
    }
  });
}
function ut(e, t) {
  const [n, r] = M(void 0), [a, o] = M("");
  return O(() => {
    const s = e(), m = s == null ? void 0 : s.id;
    if (!m || t() || a() === m) return;
    o(m);
    let d = !1;
    s.client.server.info().then((c) => {
      d || r({
        pid: c.pid,
        hostname: c.hostname,
        appVersion: c.version
      });
    }).catch(() => {
    }), K(() => {
      d = !0;
    });
  }), k(() => {
    const s = e();
    return Le(s ? {
      name: s.name,
      url: s.url,
      builtin: s.builtin,
      local: s.local,
      connected: s.connected
    } : void 0, t() ?? n());
  });
}
const ze = ".os-server-select{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:2px 8px;border-radius:6px;border:1px solid var(--v2-border-border-muted);background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;line-height:1.5;cursor:pointer;white-space:nowrap}.os-server-select:hover{border-color:var(--v2-border-border-strong)}.os-server-select:focus-visible{outline:none;border-color:var(--v2-border-border-focus)}";
var Ie = /* @__PURE__ */ b("<select>"), De = /* @__PURE__ */ b("<option>");
const Me = ze;
function vt(e) {
  const t = z(), n = k(() => t.servers.list().map((d) => t.servers.get(d)).filter((d) => d !== void 0)), [r, a] = t.storage.memory(`server-selection.${e}`, {
    initial: {
      serverID: null
    }
  }), o = k(() => {
    var d, c, f;
    return Ee(r.serverID ?? void 0, (c = (d = t.sessions.current()) == null ? void 0 : d.server) == null ? void 0 : c.id, n().map((x) => x.id), (f = n().find((x) => x.builtin)) == null ? void 0 : f.id);
  }), s = k(() => {
    const d = o();
    return d === void 0 ? void 0 : n().find((c) => c.id === d);
  });
  return {
    servers: n,
    server: s,
    selectedID: o,
    select: (d) => {
      a((c) => {
        c.serverID = d;
      });
    }
  };
}
function mt(e) {
  const t = (n) => n.name ?? q(n.url) ?? e.fallback ?? n.id;
  return (() => {
    var n = Ie();
    return n.addEventListener("change", (r) => {
      const a = r.currentTarget.value;
      a && e.selection.select(a);
    }), u(n, v(ee, {
      get each() {
        return e.selection.servers();
      },
      children: (r) => (() => {
        var a = De();
        return u(a, () => t(r)), $(() => a.value = r.id), a;
      })()
    })), $((r) => {
      var a = `os-server-select${e.class ? ` ${e.class}` : ""}`, o = e.label, s = e.label;
      return a !== r.e && P(n, r.e = a), o !== r.t && p(n, "aria-label", r.t = o), s !== r.a && p(n, "title", r.a = s), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), $(() => n.value = e.selection.selectedID() ?? ""), n;
  })();
}
function Pe(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function Be(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Fe(e, t) {
  return e.replace(/\{(\d+)\}/g, (n, r) => String(t[Number(r)] ?? ""));
}
function gt(e, t) {
  const n = { "en-us": e, "pt-br": t }, r = () => {
    const s = z();
    return k(() => Pe(s.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const s = r();
    return k(() => Be(s()));
  }, useT: () => {
    const s = r();
    return (m, ...d) => {
      const f = n[s()][m] ?? (typeof d[0] == "string" ? d[0] : m);
      return Fe(f, d);
    };
  }, tables: n };
}
function bt(e, t, n) {
  return new Intl.NumberFormat(t, n).format(e);
}
function ft(e, t, n) {
  return new Intl.DateTimeFormat(t, n).format(e);
}
var Ae = /* @__PURE__ */ b('<span class="oc-ms-btn-label is-placeholder">'), He = /* @__PURE__ */ b("<span class=oc-ms-tags>"), Re = /* @__PURE__ */ b("<span class=oc-ms-caret aria-hidden=true>"), Ve = /* @__PURE__ */ b("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), Ne = /* @__PURE__ */ b("<div class=oc-ms-empty>"), Oe = /* @__PURE__ */ b(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), je = /* @__PURE__ */ b("<span class=oc-ms-tag>"), Ue = /* @__PURE__ */ b('<span class="oc-ms-tag oc-ms-tag-more">+'), Ke = /* @__PURE__ */ b("<label class=oc-ms-option><input type=checkbox><span>"), qe = /* @__PURE__ */ b("<div class=oc-ms-divider>");
const j = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function ht(e) {
  const t = z(), n = (c) => {
    var f;
    return ((f = e.display) == null ? void 0 : f.call(e, c)) ?? c;
  }, r = k(() => e.openFilter() === e.which), a = (c, f) => {
    const x = e.value();
    f ? e.onValueChange(x.includes(c) ? x : [...x, c]) : e.onValueChange(x.filter((_) => _ !== c));
  }, o = () => e.onValueChange([]), [s, m] = M("");
  O(() => {
    r() || m("");
  });
  const d = k(() => {
    const c = s().trim();
    return c ? e.options.filter((f) => j(f, c) || j(n(f), c)) : e.options;
  });
  return (() => {
    var c = Oe(), f = c.firstChild, x = f.nextSibling, _ = x.firstChild, H = _.firstChild, B = x.nextSibling, F = B.firstChild, N = F.firstChild, E = F.nextSibling, C = E.firstChild, I = E.nextSibling;
    return X(_, "click", e.onOpenChange, !0), u(H, v(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var l = Ae();
        return u(l, () => e.placeholder), l;
      }
    }), null), u(H, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = He();
        return u(l, () => e.value().slice(0, 2).map((g) => (() => {
          var h = je();
          return u(h, () => n(g)), h;
        })()), null), u(l, (() => {
          var g = L(() => e.value().length > 2);
          return () => g() && (() => {
            var h = Ue();
            return h.firstChild, u(h, () => e.value().length - 2, null), h;
          })();
        })(), null), l;
      }
    }), null), u(_, v(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Re();
      }
    }), null), u(_, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = Ve();
        return l.$$keydown = (g) => {
          (g.key === "Enter" || g.key === " ") && (g.preventDefault(), g.stopPropagation(), o());
        }, l.$$click = (g) => {
          g.stopPropagation(), o();
        }, $(() => p(l, "aria-label", e.t("filter.clearLabel", e.label))), l;
      }
    }), null), u(N, () => e.label), u(F, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return v(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: o,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), C.$$input = (l) => m(l.target.value), u(I, v(w, {
      get when() {
        return L(() => s().trim() !== "")() && d().length === 0;
      },
      get children() {
        var l = Ne();
        return u(l, () => e.t("filter.none")), l;
      }
    }), null), u(I, () => d().map((l, g) => [L(() => L(() => {
      var h;
      return !!(g > 0 && ((h = e.dividerBefore) != null && h.call(e, l)));
    })() ? qe() : null), (() => {
      var h = Ke(), T = h.firstChild, D = T.nextSibling;
      return T.addEventListener("change", (S) => a(l, S.target.checked)), u(D, () => n(l)), $(() => {
        var S;
        return p(h, "title", (S = e.optionTitle) == null ? void 0 : S.call(e, l));
      }), $(() => T.checked = e.value().includes(l)), h;
    })()]), null), $((l) => {
      var g = e.class ? `oc-ms ${e.class}` : "oc-ms", h = r(), T = e.label, D = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", S = !r(), R = e.t("filter.searchPlaceholder"), V = e.t("filter.searchLabel", e.label);
      return g !== l.e && P(c, l.e = g), h !== l.t && p(_, "aria-expanded", l.t = h), T !== l.a && p(_, "aria-label", l.a = T), D !== l.o && P(B, l.o = D), S !== l.i && p(B, "aria-hidden", l.i = S), R !== l.n && p(C, "placeholder", l.n = R), V !== l.s && p(C, "aria-label", l.s = V), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), $(() => C.value = s()), c;
  })();
}
U(["click", "keydown", "input"]);
function A(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function We(e, t) {
  return k(() => ({
    id: t.id,
    title: A(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function xt(e, t) {
  const n = We(e, {
    id: t.id,
    title: t.title,
    closable: t.closable,
    fallback: t.fallback
  }), r = () => {
    const o = e.sessions.current();
    o && e.layout.open(`${e.id}:${t.id}`, o);
  }, a = {
    id: t.id,
    region: "side",
    mobile: {
      get title() {
        return A(e, t.title);
      },
      order: t.mobileOrder ?? 50,
      kind: "menu",
      icon: t.icon
    },
    closed: () => ({}),
    list: (o) => o.open.includes(t.id) ? [n()] : [],
    render: (o) => v(w, {
      get when() {
        return o.session.key;
      },
      keyed: !0,
      children: (s) => t.view({
        session: o.session
      })
    })
  };
  return e.add(re, () => a), e.add(ne, () => ({
    id: `open-${t.id}`,
    get title() {
      return A(e, t.command.title);
    },
    get description() {
      return t.command.description ? A(e, t.command.description) : void 0;
    },
    ...t.bind ? {
      bind: t.bind
    } : {},
    group: "general",
    run: r
  })), e.add(oe, () => ({
    menu: "session.panel",
    id: t.id,
    order: t.order,
    get title() {
      return A(e, t.title);
    },
    icon: t.icon,
    run: r
  })), {
    tab: n,
    open: r
  };
}
function pt(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), n = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}`;
}
const Ye = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function wt(e) {
  const t = Ye.exec(e.trim());
  if (!t) return;
  const n = Number(t[1]), r = Number(t[2]), a = Number(t[3]);
  if (r < 1 || r > 12 || a < 1 || a > 31) return;
  const o = new Date(n, r - 1, a, 12, 0, 0, 0);
  if (!(o.getFullYear() !== n || o.getMonth() !== r - 1 || o.getDate() !== a))
    return new Date(n, r - 1, a).getTime();
}
const Ge = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var Je = /* @__PURE__ */ b("<input type=date>");
function $t(e) {
  let t;
  te(() => {
    e.autofocus && (t == null || t.focus());
  });
  const n = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = Je();
    r.$$keydown = (o) => {
      o.key === "Enter" && e.onSubmit && (o.preventDefault(), e.onSubmit(o.currentTarget.value));
    }, r.$$input = (o) => e.onInput(o.currentTarget.value);
    var a = t;
    return typeof a == "function" ? Z(a, r) : t = r, $((o) => {
      var s = n(), m = e.min, d = e.max, c = e.disabled, f = e.label, x = e.invalid ? "true" : void 0;
      return s !== o.e && P(r, o.e = s), m !== o.t && p(r, "min", o.t = m), d !== o.a && p(r, "max", o.a = d), c !== o.o && (r.disabled = o.o = c), f !== o.i && p(r, "aria-label", o.i = f), x !== o.n && p(r, "aria-invalid", o.n = x), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), $(() => r.value = e.value), r;
  })();
}
const Qe = Ge;
U(["input", "keydown"]);
const Xe = ".os-list{display:flex;flex-direction:column;gap:10px}", Ze = Xe, yt = `${ge}${Ze}${$e}${ke}${Qe}${Me}`;
export {
  ke as CHIP_CSS,
  Qe as DATE_INPUT_CSS,
  $t as DateInput,
  at as EmptyState,
  ct as EndMarker,
  it as ErrorBanner,
  st as LoadingRow,
  ht as MultiSelect,
  ge as SCROLL_CSS,
  Me as SERVER_SELECT_CSS,
  yt as SHARED_CSS,
  $e as STATES_CSS,
  ot as ScrollNav,
  dt as ServerChip,
  mt as ServerSelect,
  Se as StatusChip,
  gt as createI18n,
  We as createPanelTab,
  nt as createScrollNav,
  ft as formatDate,
  pt as formatDateValue,
  bt as formatNumber,
  q as hostOf,
  Fe as interpolate,
  Be as intlTag,
  Le as mergeIdentity,
  A as panelText,
  wt as parseDateValue,
  xt as registerSidePanel,
  Ee as resolveSelection,
  lt as rpcErrorMessage,
  ie as scrollStep,
  Te as serverDump,
  Ce as serverLabel,
  Pe as supportedLocale,
  ut as useServerIdentity,
  vt as useServerSelection
};
