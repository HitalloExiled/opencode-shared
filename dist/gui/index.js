import { createComponent as v, insert as d, memo as L, template as b, effect as C, className as F, setAttribute as w, delegateEvents as U, addEventListener as Q, use as X } from "solid-js/web";
import { Show as x, createSignal as D, createEffect as O, onCleanup as K, createMemo as z, onMount as Z } from "solid-js";
import { usePlugin as M, Panel as ee, Command as te, MenuItem as re } from "@opencode/plugin/gui";
const ne = 48, oe = 48;
function ae(e) {
  return Math.max(ne, e - oe);
}
const le = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var ie = /* @__PURE__ */ b('<div class="os-scroll-btn is-top">'), se = /* @__PURE__ */ b('<div class="os-scroll-btn is-bottom">');
const ce = 24, de = 200, ue = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function Qe(e) {
  const t = e.edge ?? ce, o = e.margin ?? de;
  let r, s, n, i, m, f = 0, c = 0;
  const [h, p] = D(!1), [y, H] = D(!0), [P, B] = D(!1), V = () => {
    var l;
    return (((l = e.visible) == null ? void 0 : l.call(e)) ?? !0) && document.visibilityState === "visible";
  }, T = () => e.hasMore() && !e.loadingMore() && V(), k = () => {
    if (!r) return;
    const l = r.scrollHeight - r.clientHeight;
    p(l > 1), H(r.scrollTop <= t), B(r.scrollTop >= l - t);
  }, E = () => {
    f || (f = requestAnimationFrame(() => {
      f = 0, k();
    }));
  }, a = () => {
    c || (c = requestAnimationFrame(() => {
      if (c = 0, !r || !s || !T()) return;
      const l = r.getBoundingClientRect();
      s.getBoundingClientRect().top <= l.bottom + o && e.loadMore();
    }));
  }, u = (l) => r == null ? void 0 : r.scrollTo({
    top: l,
    behavior: "smooth"
  }), g = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), S = () => {
    const l = r;
    if (!l) return;
    const $ = l.style.scrollBehavior;
    l.style.scrollBehavior = "auto", l.scrollTop = 0, l.style.scrollBehavior = $;
  }, I = () => {
    u(0), g();
  }, _ = () => {
    r && (u(r.scrollHeight), T() && e.loadMore(), g());
  }, R = (l) => l instanceof HTMLElement && l.closest(ue) !== null, N = (l) => {
    if (l.defaultPrevented || l.altKey || l.ctrlKey || l.metaKey || R(l.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const $ = ae(r.clientHeight);
    switch (l.key) {
      case "Home":
        l.preventDefault(), u(0);
        break;
      case "End":
        l.preventDefault(), u(r.scrollHeight), T() && e.loadMore();
        break;
      case "PageUp":
        l.preventDefault(), u(Math.max(0, r.scrollTop - $));
        break;
      case "PageDown":
        l.preventDefault(), u(Math.min(r.scrollHeight, r.scrollTop + $));
        break;
      default:
        return;
    }
  }, q = () => {
    if (m == null || m(), m = void 0, !r) return;
    const l = r, $ = () => E();
    l.addEventListener("scroll", $, {
      passive: !0
    }), m = () => l.removeEventListener("scroll", $), i == null || i.disconnect(), i = new ResizeObserver(E), i.observe(r), n == null || n.disconnect(), n = new IntersectionObserver((G) => {
      G.some((J) => J.isIntersecting) && T() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${o}px 0px`
    }), s && n.observe(s), k();
  }, W = (l) => {
    r = l, q();
  }, Y = (l) => {
    s = l, n && n.observe(l);
  };
  return O(() => {
    var l, $;
    e.hasMore(), e.loadingMore(), (l = e.visible) == null || l.call(e), ($ = e.items) == null || $.call(e), E(), a();
  }), K(() => {
    m == null || m(), i == null || i.disconnect(), n == null || n.disconnect(), cancelAnimationFrame(f), cancelAnimationFrame(c);
  }), {
    ref: W,
    sentinelRef: Y,
    scrollable: h,
    atTop: y,
    atBottom: P,
    measure: k,
    reset: S,
    toTop: I,
    toBottom: _,
    onKeyDown: N
  };
}
function Xe(e) {
  const t = M();
  return [v(x, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var o = ie();
      return d(o, v(t.ui.Tooltip, {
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
      })), o;
    }
  }), v(x, {
    get when() {
      return L(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var o = se();
      return d(o, v(t.ui.Tooltip, {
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
      })), o;
    }
  })];
}
const ve = le, me = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var ge = /* @__PURE__ */ b("<div class=os-empty><div class=os-empty-title>"), be = /* @__PURE__ */ b("<div class=os-empty-hint>"), fe = /* @__PURE__ */ b("<div class=os-error role=alert><span class=os-error-text>"), he = /* @__PURE__ */ b("<div><span>"), xe = /* @__PURE__ */ b("<div class=os-end>");
function Ze(e) {
  const t = M();
  return (() => {
    var o = ge(), r = o.firstChild;
    return d(o, v(x, {
      get when() {
        return e.icon;
      },
      children: (s) => v(t.ui.Icon, {
        get name() {
          return s();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), r), d(r, () => e.title), d(o, v(x, {
      get when() {
        return e.hint;
      },
      children: (s) => (() => {
        var n = be();
        return d(n, s), n;
      })()
    }), null), o;
  })();
}
function et(e) {
  const t = M();
  return (() => {
    var o = fe(), r = o.firstChild;
    return d(r, () => e.message), d(o, v(x, {
      get when() {
        return L(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return v(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: () => {
            var s;
            return (s = e.onRetry) == null ? void 0 : s.call(e);
          },
          get children() {
            return e.retryLabel;
          }
        });
      }
    }), null), o;
  })();
}
function tt(e) {
  const t = M();
  return (() => {
    var o = he(), r = o.firstChild;
    return d(o, v(t.ui.Loader, {
      size: "small"
    }), r), d(r, () => e.label), C(() => F(o, e.class ? `os-loading ${e.class}` : "os-loading")), o;
  })();
}
function rt(e) {
  return (() => {
    var t = xe();
    return d(t, () => e.label), t;
  })();
}
const pe = me, we = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var $e = /* @__PURE__ */ b("<span>");
function ye(e) {
  const t = () => {
    const o = e.tone ?? "neutral";
    return `os-chip${o === "neutral" ? "" : ` is-${o}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var o = $e();
    return d(o, () => e.label), C((r) => {
      var s = t(), n = e.title;
      return s !== r.e && F(o, r.e = s), n !== r.t && w(o, "title", r.t = n), r;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
const _e = we;
function Ce(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function ke(e, t) {
  return e.name ?? Ce(e.url) ?? t ?? "";
}
function Se(e) {
  const t = [];
  return e.name && t.push(e.name), e.url && t.push(e.url), e.pid !== void 0 && t.push(`pid ${e.pid}`), e.hostname && t.push(`host ${e.hostname}`), e.appVersion && t.push(`version ${e.appVersion}`), e.dbPath && t.push(`db ${e.dbPath}`), t.join(`
`);
}
function Te(e, t) {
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
function nt(e) {
  const t = () => e.identity, o = () => {
    const n = t();
    return n ? ke(n, e.fallback) : "";
  }, r = () => {
    const n = t();
    return n ? n.connected === !1 ? "warning" : e.tone ?? "neutral" : "neutral";
  }, s = () => {
    const n = t();
    return e.title ?? (n ? Se(n) : void 0);
  };
  return v(x, {
    get when() {
      return o();
    },
    get children() {
      return v(ye, {
        get label() {
          return o();
        },
        get tone() {
          return r();
        },
        get title() {
          return s();
        },
        get class() {
          return e.class;
        }
      });
    }
  });
}
function ot(e, t) {
  const [o, r] = D(void 0), [s, n] = D("");
  return O(() => {
    const i = e(), m = i == null ? void 0 : i.id;
    if (!m || t() || s() === m) return;
    n(m);
    let f = !1;
    i.client.server.info().then((c) => {
      f || r({
        pid: c.pid,
        hostname: c.hostname,
        appVersion: c.version
      });
    }).catch(() => {
    }), K(() => {
      f = !0;
    });
  }), z(() => {
    const i = e();
    return Te(i ? {
      name: i.name,
      url: i.url,
      builtin: i.builtin,
      local: i.local,
      connected: i.connected
    } : void 0, t() ?? o());
  });
}
function Le(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function Ee(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Ie(e, t) {
  return e.replace(/\{(\d+)\}/g, (o, r) => String(t[Number(r)] ?? ""));
}
function at(e, t) {
  const o = { "en-us": e, "pt-br": t }, r = () => {
    const i = M();
    return z(() => Le(i.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const i = r();
    return z(() => Ee(i()));
  }, useT: () => {
    const i = r();
    return (m, ...f) => {
      const h = o[i()][m] ?? (typeof f[0] == "string" ? f[0] : m);
      return Ie(h, f);
    };
  }, tables: o };
}
function lt(e, t, o) {
  return new Intl.NumberFormat(t, o).format(e);
}
function it(e, t, o) {
  return new Intl.DateTimeFormat(t, o).format(e);
}
var De = /* @__PURE__ */ b('<span class="oc-ms-btn-label is-placeholder">'), ze = /* @__PURE__ */ b("<span class=oc-ms-tags>"), Me = /* @__PURE__ */ b("<span class=oc-ms-caret aria-hidden=true>"), Pe = /* @__PURE__ */ b("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), Be = /* @__PURE__ */ b("<div class=oc-ms-empty>"), Ae = /* @__PURE__ */ b(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), Fe = /* @__PURE__ */ b("<span class=oc-ms-tag>"), He = /* @__PURE__ */ b('<span class="oc-ms-tag oc-ms-tag-more">+'), Re = /* @__PURE__ */ b("<label class=oc-ms-option><input type=checkbox><span>"), Ne = /* @__PURE__ */ b("<div class=oc-ms-divider>");
const j = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function st(e) {
  const t = M(), o = (c) => {
    var h;
    return ((h = e.display) == null ? void 0 : h.call(e, c)) ?? c;
  }, r = z(() => e.openFilter() === e.which), s = (c, h) => {
    const p = e.value();
    h ? e.onValueChange(p.includes(c) ? p : [...p, c]) : e.onValueChange(p.filter((y) => y !== c));
  }, n = () => e.onValueChange([]), [i, m] = D("");
  O(() => {
    r() || m("");
  });
  const f = z(() => {
    const c = i().trim();
    return c ? e.options.filter((h) => j(h, c) || j(o(h), c)) : e.options;
  });
  return (() => {
    var c = Ae(), h = c.firstChild, p = h.nextSibling, y = p.firstChild, H = y.firstChild, P = p.nextSibling, B = P.firstChild, V = B.firstChild, T = B.nextSibling, k = T.firstChild, E = T.nextSibling;
    return Q(y, "click", e.onOpenChange, !0), d(H, v(x, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var a = De();
        return d(a, () => e.placeholder), a;
      }
    }), null), d(H, v(x, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = ze();
        return d(a, () => e.value().slice(0, 2).map((u) => (() => {
          var g = Fe();
          return d(g, () => o(u)), g;
        })()), null), d(a, (() => {
          var u = L(() => e.value().length > 2);
          return () => u() && (() => {
            var g = He();
            return g.firstChild, d(g, () => e.value().length - 2, null), g;
          })();
        })(), null), a;
      }
    }), null), d(y, v(x, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Me();
      }
    }), null), d(y, v(x, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = Pe();
        return a.$$keydown = (u) => {
          (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.stopPropagation(), n());
        }, a.$$click = (u) => {
          u.stopPropagation(), n();
        }, C(() => w(a, "aria-label", e.t("filter.clearLabel", e.label))), a;
      }
    }), null), d(V, () => e.label), d(B, v(x, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return v(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: n,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), k.$$input = (a) => m(a.target.value), d(E, v(x, {
      get when() {
        return L(() => i().trim() !== "")() && f().length === 0;
      },
      get children() {
        var a = Be();
        return d(a, () => e.t("filter.none")), a;
      }
    }), null), d(E, () => f().map((a, u) => [L(() => L(() => {
      var g;
      return !!(u > 0 && ((g = e.dividerBefore) != null && g.call(e, a)));
    })() ? Ne() : null), (() => {
      var g = Re(), S = g.firstChild, I = S.nextSibling;
      return S.addEventListener("change", (_) => s(a, _.target.checked)), d(I, () => o(a)), C(() => {
        var _;
        return w(g, "title", (_ = e.optionTitle) == null ? void 0 : _.call(e, a));
      }), C(() => S.checked = e.value().includes(a)), g;
    })()]), null), C((a) => {
      var u = e.class ? `oc-ms ${e.class}` : "oc-ms", g = r(), S = e.label, I = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", _ = !r(), R = e.t("filter.searchPlaceholder"), N = e.t("filter.searchLabel", e.label);
      return u !== a.e && F(c, a.e = u), g !== a.t && w(y, "aria-expanded", a.t = g), S !== a.a && w(y, "aria-label", a.a = S), I !== a.o && F(P, a.o = I), _ !== a.i && w(P, "aria-hidden", a.i = _), R !== a.n && w(k, "placeholder", a.n = R), N !== a.s && w(k, "aria-label", a.s = N), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), C(() => k.value = i()), c;
  })();
}
U(["click", "keydown", "input"]);
function A(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function Ve(e, t) {
  return z(() => ({
    id: t.id,
    title: A(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function ct(e, t) {
  const o = Ve(e, {
    id: t.id,
    title: t.title,
    closable: t.closable,
    fallback: t.fallback
  }), r = () => {
    const n = e.sessions.current();
    n && e.layout.open(`${e.id}:${t.id}`, n);
  }, s = {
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
    list: (n) => n.open.includes(t.id) ? [o()] : [],
    render: (n) => v(x, {
      get when() {
        return n.session.key;
      },
      keyed: !0,
      children: (i) => t.view({
        session: n.session
      })
    })
  };
  return e.add(ee, () => s), e.add(te, () => ({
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
  })), e.add(re, () => ({
    menu: "session.panel",
    id: t.id,
    order: t.order,
    get title() {
      return A(e, t.title);
    },
    icon: t.icon,
    run: r
  })), {
    tab: o,
    open: r
  };
}
function dt(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), o = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${o(t.getMonth() + 1)}-${o(t.getDate())}`;
}
const Oe = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function ut(e) {
  const t = Oe.exec(e.trim());
  if (!t) return;
  const o = Number(t[1]), r = Number(t[2]), s = Number(t[3]);
  if (r < 1 || r > 12 || s < 1 || s > 31) return;
  const n = new Date(o, r - 1, s, 12, 0, 0, 0);
  if (!(n.getFullYear() !== o || n.getMonth() !== r - 1 || n.getDate() !== s))
    return new Date(o, r - 1, s).getTime();
}
const je = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var Ue = /* @__PURE__ */ b("<input type=date>");
function vt(e) {
  let t;
  Z(() => {
    e.autofocus && (t == null || t.focus());
  });
  const o = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = Ue();
    r.$$keydown = (n) => {
      n.key === "Enter" && e.onSubmit && (n.preventDefault(), e.onSubmit(n.currentTarget.value));
    }, r.$$input = (n) => e.onInput(n.currentTarget.value);
    var s = t;
    return typeof s == "function" ? X(s, r) : t = r, C((n) => {
      var i = o(), m = e.min, f = e.max, c = e.disabled, h = e.label, p = e.invalid ? "true" : void 0;
      return i !== n.e && F(r, n.e = i), m !== n.t && w(r, "min", n.t = m), f !== n.a && w(r, "max", n.a = f), c !== n.o && (r.disabled = n.o = c), h !== n.i && w(r, "aria-label", n.i = h), p !== n.n && w(r, "aria-invalid", n.n = p), n;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), C(() => r.value = e.value), r;
  })();
}
const Ke = je;
U(["input", "keydown"]);
const qe = ".os-list{display:flex;flex-direction:column;gap:10px}", We = qe, mt = `${ve}${We}${pe}${_e}${Ke}`;
export {
  _e as CHIP_CSS,
  Ke as DATE_INPUT_CSS,
  vt as DateInput,
  Ze as EmptyState,
  rt as EndMarker,
  et as ErrorBanner,
  tt as LoadingRow,
  st as MultiSelect,
  ve as SCROLL_CSS,
  mt as SHARED_CSS,
  pe as STATES_CSS,
  Xe as ScrollNav,
  nt as ServerChip,
  ye as StatusChip,
  at as createI18n,
  Ve as createPanelTab,
  Qe as createScrollNav,
  it as formatDate,
  dt as formatDateValue,
  lt as formatNumber,
  Ce as hostOf,
  Ie as interpolate,
  Ee as intlTag,
  Te as mergeIdentity,
  A as panelText,
  ut as parseDateValue,
  ct as registerSidePanel,
  ae as scrollStep,
  Se as serverDump,
  ke as serverLabel,
  Le as supportedLocale,
  ot as useServerIdentity
};
