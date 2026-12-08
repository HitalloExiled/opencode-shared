import { createComponent as b, insert as c, memo as L, template as m, effect as y, className as I, setAttribute as p, delegateEvents as j, addEventListener as J, use as Q } from "solid-js/web";
import { Show as w, createSignal as N, createEffect as U, onCleanup as X, For as Z, createMemo as T, onMount as ee } from "solid-js";
import { usePlugin as z, Panel as te, Command as re, MenuItem as ne } from "@opencode/plugin/gui";
const oe = 48, ae = 48;
function le(e) {
  return Math.max(oe, e - ae);
}
const ie = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var se = /* @__PURE__ */ m('<div class="os-scroll-btn is-top">'), ce = /* @__PURE__ */ m('<div class="os-scroll-btn is-bottom">');
const de = 24, ue = 200, ve = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function Ze(e) {
  const t = e.edge ?? de, n = e.margin ?? ue;
  let r, a, o, d, x, u = 0, s = 0;
  const [g, h] = N(!1), [k, H] = N(!0), [B, P] = N(!1), O = () => {
    var i;
    return (((i = e.visible) == null ? void 0 : i.call(e)) ?? !0) && document.visibilityState === "visible";
  }, E = () => e.hasMore() && !e.loadingMore() && O(), S = () => {
    if (!r) return;
    const i = r.scrollHeight - r.clientHeight;
    h(i > 1), H(r.scrollTop <= t), P(r.scrollTop >= i - t);
  }, D = () => {
    u || (u = requestAnimationFrame(() => {
      u = 0, S();
    }));
  }, l = () => {
    s || (s = requestAnimationFrame(() => {
      if (s = 0, !r || !a || !E()) return;
      const i = r.getBoundingClientRect();
      a.getBoundingClientRect().top <= i.bottom + n && e.loadMore();
    }));
  }, v = (i) => r == null ? void 0 : r.scrollTo({
    top: i,
    behavior: "smooth"
  }), f = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), C = () => {
    const i = r;
    if (!i) return;
    const $ = i.style.scrollBehavior;
    i.style.scrollBehavior = "auto", i.scrollTop = 0, i.style.scrollBehavior = $;
  }, M = () => {
    v(0), f();
  }, _ = () => {
    r && (v(r.scrollHeight), E() && e.loadMore(), f());
  }, R = (i) => i instanceof HTMLElement && i.closest(ve) !== null, F = (i) => {
    if (i.defaultPrevented || i.altKey || i.ctrlKey || i.metaKey || R(i.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const $ = le(r.clientHeight);
    switch (i.key) {
      case "Home":
        i.preventDefault(), v(0);
        break;
      case "End":
        i.preventDefault(), v(r.scrollHeight), E() && e.loadMore();
        break;
      case "PageUp":
        i.preventDefault(), v(Math.max(0, r.scrollTop - $));
        break;
      case "PageDown":
        i.preventDefault(), v(Math.min(r.scrollHeight, r.scrollTop + $));
        break;
      default:
        return;
    }
  }, K = () => {
    if (x == null || x(), x = void 0, !r) return;
    const i = r, $ = () => D();
    i.addEventListener("scroll", $, {
      passive: !0
    }), x = () => i.removeEventListener("scroll", $), d == null || d.disconnect(), d = new ResizeObserver(D), d.observe(r), o == null || o.disconnect(), o = new IntersectionObserver((Y) => {
      Y.some((G) => G.isIntersecting) && E() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${n}px 0px`
    }), a && o.observe(a), S();
  }, q = (i) => {
    r = i, K();
  }, W = (i) => {
    a = i, o && o.observe(i);
  };
  return U(() => {
    var i, $;
    e.hasMore(), e.loadingMore(), (i = e.visible) == null || i.call(e), ($ = e.items) == null || $.call(e), D(), l();
  }), X(() => {
    x == null || x(), d == null || d.disconnect(), o == null || o.disconnect(), cancelAnimationFrame(u), cancelAnimationFrame(s);
  }), {
    ref: q,
    sentinelRef: W,
    scrollable: g,
    atTop: k,
    atBottom: B,
    measure: S,
    reset: C,
    toTop: M,
    toBottom: _,
    onKeyDown: F
  };
}
function et(e) {
  const t = z();
  return [b(w, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var n = se();
      return c(n, b(t.ui.Tooltip, {
        get value() {
          return e.topLabel;
        },
        keys: ["Home"],
        get children() {
          return b(t.ui.IconButton, {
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
  }), b(w, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var n = ce();
      return c(n, b(t.ui.Tooltip, {
        get value() {
          return e.bottomLabel;
        },
        keys: ["End"],
        get children() {
          return b(t.ui.IconButton, {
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
const be = ie, me = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var ge = /* @__PURE__ */ m("<div class=os-empty><div class=os-empty-title>"), fe = /* @__PURE__ */ m("<div class=os-empty-hint>"), xe = /* @__PURE__ */ m("<div class=os-error role=alert><span class=os-error-text>"), he = /* @__PURE__ */ m("<div><span>"), pe = /* @__PURE__ */ m("<div class=os-end>");
function tt(e) {
  const t = z();
  return (() => {
    var n = ge(), r = n.firstChild;
    return c(n, b(w, {
      get when() {
        return e.icon;
      },
      children: (a) => b(t.ui.Icon, {
        get name() {
          return a();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), r), c(r, () => e.title), c(n, b(w, {
      get when() {
        return e.hint;
      },
      children: (a) => (() => {
        var o = fe();
        return c(o, a), o;
      })()
    }), null), n;
  })();
}
function rt(e) {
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
function nt(e) {
  const t = z();
  return (() => {
    var n = xe(), r = n.firstChild;
    return c(r, () => e.message), c(n, b(w, {
      get when() {
        return L(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return b(t.ui.Button, {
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
function ot(e) {
  const t = z();
  return (() => {
    var n = he(), r = n.firstChild;
    return c(n, b(t.ui.Loader, {
      size: "small"
    }), r), c(r, () => e.label), y(() => I(n, e.class ? `os-loading ${e.class}` : "os-loading")), n;
  })();
}
function at(e) {
  return (() => {
    var t = pe();
    return c(t, () => e.label), t;
  })();
}
const we = me, ye = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var $e = /* @__PURE__ */ m("<span>");
function lt(e) {
  const t = () => {
    const n = e.tone ?? "neutral";
    return `os-chip${n === "neutral" ? "" : ` is-${n}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var n = $e();
    return c(n, () => e.label), y((r) => {
      var a = t(), o = e.title;
      return a !== r.e && I(n, r.e = a), o !== r.t && p(n, "title", r.t = o), r;
    }, {
      e: void 0,
      t: void 0
    }), n;
  })();
}
const ke = ye;
function _e(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function Se(e, t, n, r) {
  return e && n.includes(e) ? e : t && n.includes(t) ? t : r;
}
const Ce = ".os-server-select{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:2px 8px;border-radius:6px;border:1px solid var(--v2-border-border-muted);background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;line-height:1.5;cursor:pointer;white-space:nowrap}.os-server-select:hover{border-color:var(--v2-border-border-strong)}.os-server-select:focus-visible{outline:none;border-color:var(--v2-border-border-focus)}";
var Te = /* @__PURE__ */ m("<select>"), Ee = /* @__PURE__ */ m("<option>");
const Le = Ce;
function it(e) {
  const t = z(), n = T(() => t.servers.list().map((u) => t.servers.get(u)).filter((u) => u !== void 0)), [r, a] = t.storage.memory(`server-selection.${e}`, {
    initial: {
      serverID: null
    }
  }), o = T(() => {
    var u, s, g;
    return Se(r.serverID ?? void 0, (s = (u = t.sessions.current()) == null ? void 0 : u.server) == null ? void 0 : s.id, n().map((h) => h.id), (g = n().find((h) => h.builtin)) == null ? void 0 : g.id);
  }), d = T(() => {
    const u = o();
    return u === void 0 ? void 0 : n().find((s) => s.id === u);
  });
  return {
    servers: n,
    server: d,
    selectedID: o,
    select: (u) => {
      a((s) => {
        s.serverID = u;
      });
    }
  };
}
function st(e) {
  const t = (n) => n.name ?? _e(n.url) ?? e.fallback ?? n.id;
  return (() => {
    var n = Te();
    return n.addEventListener("change", (r) => {
      const a = r.currentTarget.value;
      a && e.selection.select(a);
    }), c(n, b(Z, {
      get each() {
        return e.selection.servers();
      },
      children: (r) => (() => {
        var a = Ee();
        return c(a, () => t(r)), y(() => a.value = r.id), a;
      })()
    })), y((r) => {
      var a = `os-server-select${e.class ? ` ${e.class}` : ""}`, o = e.label, d = e.label;
      return a !== r.e && I(n, r.e = a), o !== r.t && p(n, "aria-label", r.t = o), d !== r.a && p(n, "title", r.a = d), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), y(() => n.value = e.selection.selectedID() ?? ""), n;
  })();
}
function ze(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function De(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Me(e, t) {
  return e.replace(/\{(\d+)\}/g, (n, r) => String(t[Number(r)] ?? ""));
}
function ct(e, t) {
  const n = { "en-us": e, "pt-br": t }, r = () => {
    const d = z();
    return T(() => ze(d.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const d = r();
    return T(() => De(d()));
  }, useT: () => {
    const d = r();
    return (x, ...u) => {
      const g = n[d()][x] ?? (typeof u[0] == "string" ? u[0] : x);
      return Me(g, u);
    };
  }, tables: n };
}
function dt(e, t, n) {
  return new Intl.NumberFormat(t, n).format(e);
}
function ut(e, t, n) {
  return new Intl.DateTimeFormat(t, n).format(e);
}
var Ie = /* @__PURE__ */ m('<span class="oc-ms-btn-label is-placeholder">'), Be = /* @__PURE__ */ m("<span class=oc-ms-tags>"), Pe = /* @__PURE__ */ m("<span class=oc-ms-caret aria-hidden=true>"), Ae = /* @__PURE__ */ m("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), He = /* @__PURE__ */ m("<div class=oc-ms-empty>"), Re = /* @__PURE__ */ m(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), Fe = /* @__PURE__ */ m("<span class=oc-ms-tag>"), Ne = /* @__PURE__ */ m('<span class="oc-ms-tag oc-ms-tag-more">+'), Oe = /* @__PURE__ */ m("<label class=oc-ms-option><input type=checkbox><span>"), Ve = /* @__PURE__ */ m("<div class=oc-ms-divider>");
const V = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function vt(e) {
  const t = z(), n = (s) => {
    var g;
    return ((g = e.display) == null ? void 0 : g.call(e, s)) ?? s;
  }, r = T(() => e.openFilter() === e.which), a = (s, g) => {
    const h = e.value();
    g ? e.onValueChange(h.includes(s) ? h : [...h, s]) : e.onValueChange(h.filter((k) => k !== s));
  }, o = () => e.onValueChange([]), [d, x] = N("");
  U(() => {
    r() || x("");
  });
  const u = T(() => {
    const s = d().trim();
    return s ? e.options.filter((g) => V(g, s) || V(n(g), s)) : e.options;
  });
  return (() => {
    var s = Re(), g = s.firstChild, h = g.nextSibling, k = h.firstChild, H = k.firstChild, B = h.nextSibling, P = B.firstChild, O = P.firstChild, E = P.nextSibling, S = E.firstChild, D = E.nextSibling;
    return J(k, "click", e.onOpenChange, !0), c(H, b(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var l = Ie();
        return c(l, () => e.placeholder), l;
      }
    }), null), c(H, b(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = Be();
        return c(l, () => e.value().slice(0, 2).map((v) => (() => {
          var f = Fe();
          return c(f, () => n(v)), f;
        })()), null), c(l, (() => {
          var v = L(() => e.value().length > 2);
          return () => v() && (() => {
            var f = Ne();
            return f.firstChild, c(f, () => e.value().length - 2, null), f;
          })();
        })(), null), l;
      }
    }), null), c(k, b(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Pe();
      }
    }), null), c(k, b(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = Ae();
        return l.$$keydown = (v) => {
          (v.key === "Enter" || v.key === " ") && (v.preventDefault(), v.stopPropagation(), o());
        }, l.$$click = (v) => {
          v.stopPropagation(), o();
        }, y(() => p(l, "aria-label", e.t("filter.clearLabel", e.label))), l;
      }
    }), null), c(O, () => e.label), c(P, b(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return b(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: o,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), S.$$input = (l) => x(l.target.value), c(D, b(w, {
      get when() {
        return L(() => d().trim() !== "")() && u().length === 0;
      },
      get children() {
        var l = He();
        return c(l, () => e.t("filter.none")), l;
      }
    }), null), c(D, () => u().map((l, v) => [L(() => L(() => {
      var f;
      return !!(v > 0 && ((f = e.dividerBefore) != null && f.call(e, l)));
    })() ? Ve() : null), (() => {
      var f = Oe(), C = f.firstChild, M = C.nextSibling;
      return C.addEventListener("change", (_) => a(l, _.target.checked)), c(M, () => n(l)), y(() => {
        var _;
        return p(f, "title", (_ = e.optionTitle) == null ? void 0 : _.call(e, l));
      }), y(() => C.checked = e.value().includes(l)), f;
    })()]), null), y((l) => {
      var v = e.class ? `oc-ms ${e.class}` : "oc-ms", f = r(), C = e.label, M = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", _ = !r(), R = e.t("filter.searchPlaceholder"), F = e.t("filter.searchLabel", e.label);
      return v !== l.e && I(s, l.e = v), f !== l.t && p(k, "aria-expanded", l.t = f), C !== l.a && p(k, "aria-label", l.a = C), M !== l.o && I(B, l.o = M), _ !== l.i && p(B, "aria-hidden", l.i = _), R !== l.n && p(S, "placeholder", l.n = R), F !== l.s && p(S, "aria-label", l.s = F), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), y(() => S.value = d()), s;
  })();
}
j(["click", "keydown", "input"]);
function A(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function je(e, t) {
  return T(() => ({
    id: t.id,
    title: A(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function bt(e, t) {
  const n = je(e, {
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
    render: (o) => b(w, {
      get when() {
        return o.session.key;
      },
      keyed: !0,
      children: (d) => t.view({
        session: o.session
      })
    })
  };
  return e.add(te, () => a), e.add(re, () => ({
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
  })), e.add(ne, () => ({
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
function mt(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), n = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}`;
}
const Ue = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function gt(e) {
  const t = Ue.exec(e.trim());
  if (!t) return;
  const n = Number(t[1]), r = Number(t[2]), a = Number(t[3]);
  if (r < 1 || r > 12 || a < 1 || a > 31) return;
  const o = new Date(n, r - 1, a, 12, 0, 0, 0);
  if (!(o.getFullYear() !== n || o.getMonth() !== r - 1 || o.getDate() !== a))
    return new Date(n, r - 1, a).getTime();
}
const Ke = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var qe = /* @__PURE__ */ m("<input type=date>");
function ft(e) {
  let t;
  ee(() => {
    e.autofocus && (t == null || t.focus());
  });
  const n = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = qe();
    r.$$keydown = (o) => {
      o.key === "Enter" && e.onSubmit && (o.preventDefault(), e.onSubmit(o.currentTarget.value));
    }, r.$$input = (o) => e.onInput(o.currentTarget.value);
    var a = t;
    return typeof a == "function" ? Q(a, r) : t = r, y((o) => {
      var d = n(), x = e.min, u = e.max, s = e.disabled, g = e.label, h = e.invalid ? "true" : void 0;
      return d !== o.e && I(r, o.e = d), x !== o.t && p(r, "min", o.t = x), u !== o.a && p(r, "max", o.a = u), s !== o.o && (r.disabled = o.o = s), g !== o.i && p(r, "aria-label", o.i = g), h !== o.n && p(r, "aria-invalid", o.n = h), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), y(() => r.value = e.value), r;
  })();
}
const We = Ke;
j(["input", "keydown"]);
const Ye = ".os-list{display:flex;flex-direction:column;gap:10px}", Ge = Ye, xt = `${be}${Ge}${we}${ke}${We}${Le}`;
export {
  ke as CHIP_CSS,
  We as DATE_INPUT_CSS,
  ft as DateInput,
  tt as EmptyState,
  at as EndMarker,
  nt as ErrorBanner,
  ot as LoadingRow,
  vt as MultiSelect,
  be as SCROLL_CSS,
  Le as SERVER_SELECT_CSS,
  xt as SHARED_CSS,
  we as STATES_CSS,
  et as ScrollNav,
  st as ServerSelect,
  lt as StatusChip,
  ct as createI18n,
  je as createPanelTab,
  Ze as createScrollNav,
  ut as formatDate,
  mt as formatDateValue,
  dt as formatNumber,
  _e as hostOf,
  Me as interpolate,
  De as intlTag,
  A as panelText,
  gt as parseDateValue,
  bt as registerSidePanel,
  Se as resolveSelection,
  rt as rpcErrorMessage,
  le as scrollStep,
  ze as supportedLocale,
  it as useServerSelection
};
