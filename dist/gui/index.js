import { createComponent as v, insert as s, memo as E, template as b, effect as _, className as P, setAttribute as p, delegateEvents as j, addEventListener as J, use as Q } from "solid-js/web";
import { Show as w, createSignal as R, createEffect as K, onCleanup as X, createMemo as A, onMount as Z } from "solid-js";
import { usePlugin as D, Panel as ee, Command as te, MenuItem as re } from "@opencode/plugin/gui";
const ne = 48, oe = 48;
function ae(e) {
  return Math.max(ne, e - oe);
}
const le = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var ie = /* @__PURE__ */ b('<div class="os-scroll-btn is-top">'), se = /* @__PURE__ */ b('<div class="os-scroll-btn is-bottom">');
const ce = 24, de = 200, ue = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function qe(e) {
  const r = e.edge ?? ce, n = e.margin ?? de;
  let t, i, o, d, g, x = 0, c = 0;
  const [f, h] = R(!1), [$, H] = R(!0), [M, I] = R(!1), O = () => {
    var l;
    return (((l = e.visible) == null ? void 0 : l.call(e)) ?? !0) && document.visibilityState === "visible";
  }, T = () => e.hasMore() && !e.loadingMore() && O(), C = () => {
    if (!t) return;
    const l = t.scrollHeight - t.clientHeight;
    h(l > 1), H(t.scrollTop <= r), I(t.scrollTop >= l - r);
  }, L = () => {
    x || (x = requestAnimationFrame(() => {
      x = 0, C();
    }));
  }, a = () => {
    c || (c = requestAnimationFrame(() => {
      if (c = 0, !t || !i || !T()) return;
      const l = t.getBoundingClientRect();
      i.getBoundingClientRect().top <= l.bottom + n && e.loadMore();
    }));
  }, u = (l) => t == null ? void 0 : t.scrollTo({
    top: l,
    behavior: "smooth"
  }), m = () => t == null ? void 0 : t.focus({
    preventScroll: !0
  }), S = () => {
    const l = t;
    if (!l) return;
    const y = l.style.scrollBehavior;
    l.style.scrollBehavior = "auto", l.scrollTop = 0, l.style.scrollBehavior = y;
  }, z = () => {
    u(0), m();
  }, k = () => {
    t && (u(t.scrollHeight), T() && e.loadMore(), m());
  }, F = (l) => l instanceof HTMLElement && l.closest(ue) !== null, N = (l) => {
    if (l.defaultPrevented || l.altKey || l.ctrlKey || l.metaKey || F(l.target) || !t || t.scrollHeight <= t.clientHeight) return;
    const y = ae(t.clientHeight);
    switch (l.key) {
      case "Home":
        l.preventDefault(), u(0);
        break;
      case "End":
        l.preventDefault(), u(t.scrollHeight), T() && e.loadMore();
        break;
      case "PageUp":
        l.preventDefault(), u(Math.max(0, t.scrollTop - y));
        break;
      case "PageDown":
        l.preventDefault(), u(Math.min(t.scrollHeight, t.scrollTop + y));
        break;
      default:
        return;
    }
  }, U = () => {
    if (g == null || g(), g = void 0, !t) return;
    const l = t, y = () => L();
    l.addEventListener("scroll", y, {
      passive: !0
    }), g = () => l.removeEventListener("scroll", y), d == null || d.disconnect(), d = new ResizeObserver(L), d.observe(t), o == null || o.disconnect(), o = new IntersectionObserver((Y) => {
      Y.some((G) => G.isIntersecting) && T() && e.loadMore();
    }, {
      root: t,
      rootMargin: `${n}px 0px`
    }), i && o.observe(i), C();
  }, q = (l) => {
    t = l, U();
  }, W = (l) => {
    i = l, o && o.observe(l);
  };
  return K(() => {
    var l, y;
    e.hasMore(), e.loadingMore(), (l = e.visible) == null || l.call(e), (y = e.items) == null || y.call(e), L(), a();
  }), X(() => {
    g == null || g(), d == null || d.disconnect(), o == null || o.disconnect(), cancelAnimationFrame(x), cancelAnimationFrame(c);
  }), {
    ref: q,
    sentinelRef: W,
    scrollable: f,
    atTop: $,
    atBottom: M,
    measure: C,
    reset: S,
    toTop: z,
    toBottom: k,
    onKeyDown: N
  };
}
function We(e) {
  const r = D();
  return [v(w, {
    get when() {
      return E(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var n = ie();
      return s(n, v(r.ui.Tooltip, {
        get value() {
          return e.topLabel;
        },
        keys: ["Home"],
        get children() {
          return v(r.ui.IconButton, {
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
      return E(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var n = se();
      return s(n, v(r.ui.Tooltip, {
        get value() {
          return e.bottomLabel;
        },
        keys: ["End"],
        get children() {
          return v(r.ui.IconButton, {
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
const ve = le, me = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var be = /* @__PURE__ */ b("<div class=os-empty><div class=os-empty-title>"), ge = /* @__PURE__ */ b("<div class=os-empty-hint>"), fe = /* @__PURE__ */ b("<div class=os-error role=alert><span class=os-error-text>"), xe = /* @__PURE__ */ b("<div><span>"), he = /* @__PURE__ */ b("<div class=os-end>");
function Ye(e) {
  const r = D();
  return (() => {
    var n = be(), t = n.firstChild;
    return s(n, v(w, {
      get when() {
        return e.icon;
      },
      children: (i) => v(r.ui.Icon, {
        get name() {
          return i();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), t), s(t, () => e.title), s(n, v(w, {
      get when() {
        return e.hint;
      },
      children: (i) => (() => {
        var o = ge();
        return s(o, i), o;
      })()
    }), null), n;
  })();
}
function Ge(e) {
  const r = D();
  return (() => {
    var n = fe(), t = n.firstChild;
    return s(t, () => e.message), s(n, v(w, {
      get when() {
        return E(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return v(r.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: () => {
            var i;
            return (i = e.onRetry) == null ? void 0 : i.call(e);
          },
          get children() {
            return e.retryLabel;
          }
        });
      }
    }), null), n;
  })();
}
function Je(e) {
  const r = D();
  return (() => {
    var n = xe(), t = n.firstChild;
    return s(n, v(r.ui.Loader, {
      size: "small"
    }), t), s(t, () => e.label), _(() => P(n, e.class ? `os-loading ${e.class}` : "os-loading")), n;
  })();
}
function Qe(e) {
  return (() => {
    var r = he();
    return s(r, () => e.label), r;
  })();
}
const pe = me, we = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var ye = /* @__PURE__ */ b("<span>");
function Xe(e) {
  const r = () => {
    const n = e.tone ?? "neutral";
    return `os-chip${n === "neutral" ? "" : ` is-${n}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var n = ye();
    return s(n, () => e.label), _((t) => {
      var i = r(), o = e.title;
      return i !== t.e && P(n, t.e = i), o !== t.t && p(n, "title", t.t = o), t;
    }, {
      e: void 0,
      t: void 0
    }), n;
  })();
}
const $e = we;
function ke(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function _e(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Ce(e, r) {
  return e.replace(/\{(\d+)\}/g, (n, t) => String(r[Number(t)] ?? ""));
}
function Ze(e, r) {
  const n = { "en-us": e, "pt-br": r }, t = () => {
    const d = D();
    return A(() => ke(d.locale.locale()));
  };
  return { useLocale: t, useI18nTag: () => {
    const d = t();
    return A(() => _e(d()));
  }, useT: () => {
    const d = t();
    return (g, ...x) => {
      const f = n[d()][g] ?? (typeof x[0] == "string" ? x[0] : g);
      return Ce(f, x);
    };
  }, tables: n };
}
function et(e, r, n) {
  return new Intl.NumberFormat(r, n).format(e);
}
function tt(e, r, n) {
  return new Intl.DateTimeFormat(r, n).format(e);
}
var Se = /* @__PURE__ */ b('<span class="oc-ms-btn-label is-placeholder">'), Te = /* @__PURE__ */ b("<span class=oc-ms-tags>"), Ee = /* @__PURE__ */ b("<span class=oc-ms-caret aria-hidden=true>"), Le = /* @__PURE__ */ b("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), ze = /* @__PURE__ */ b("<div class=oc-ms-empty>"), De = /* @__PURE__ */ b(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), Me = /* @__PURE__ */ b("<span class=oc-ms-tag>"), Ie = /* @__PURE__ */ b('<span class="oc-ms-tag oc-ms-tag-more">+'), Be = /* @__PURE__ */ b("<label class=oc-ms-option><input type=checkbox><span>"), Pe = /* @__PURE__ */ b("<div class=oc-ms-divider>");
const V = (e, r) => e.toLowerCase().includes(r.toLowerCase());
function rt(e) {
  const r = D(), n = (c) => {
    var f;
    return ((f = e.display) == null ? void 0 : f.call(e, c)) ?? c;
  }, t = A(() => e.openFilter() === e.which), i = (c, f) => {
    const h = e.value();
    f ? e.onValueChange(h.includes(c) ? h : [...h, c]) : e.onValueChange(h.filter(($) => $ !== c));
  }, o = () => e.onValueChange([]), [d, g] = R("");
  K(() => {
    t() || g("");
  });
  const x = A(() => {
    const c = d().trim();
    return c ? e.options.filter((f) => V(f, c) || V(n(f), c)) : e.options;
  });
  return (() => {
    var c = De(), f = c.firstChild, h = f.nextSibling, $ = h.firstChild, H = $.firstChild, M = h.nextSibling, I = M.firstChild, O = I.firstChild, T = I.nextSibling, C = T.firstChild, L = T.nextSibling;
    return J($, "click", e.onOpenChange, !0), s(H, v(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var a = Se();
        return s(a, () => e.placeholder), a;
      }
    }), null), s(H, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = Te();
        return s(a, () => e.value().slice(0, 2).map((u) => (() => {
          var m = Me();
          return s(m, () => n(u)), m;
        })()), null), s(a, (() => {
          var u = E(() => e.value().length > 2);
          return () => u() && (() => {
            var m = Ie();
            return m.firstChild, s(m, () => e.value().length - 2, null), m;
          })();
        })(), null), a;
      }
    }), null), s($, v(w, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Ee();
      }
    }), null), s($, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = Le();
        return a.$$keydown = (u) => {
          (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.stopPropagation(), o());
        }, a.$$click = (u) => {
          u.stopPropagation(), o();
        }, _(() => p(a, "aria-label", e.t("filter.clearLabel", e.label))), a;
      }
    }), null), s(O, () => e.label), s(I, v(w, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return v(r.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: o,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), C.$$input = (a) => g(a.target.value), s(L, v(w, {
      get when() {
        return E(() => d().trim() !== "")() && x().length === 0;
      },
      get children() {
        var a = ze();
        return s(a, () => e.t("filter.none")), a;
      }
    }), null), s(L, () => x().map((a, u) => [E(() => E(() => {
      var m;
      return !!(u > 0 && ((m = e.dividerBefore) != null && m.call(e, a)));
    })() ? Pe() : null), (() => {
      var m = Be(), S = m.firstChild, z = S.nextSibling;
      return S.addEventListener("change", (k) => i(a, k.target.checked)), s(z, () => n(a)), _(() => {
        var k;
        return p(m, "title", (k = e.optionTitle) == null ? void 0 : k.call(e, a));
      }), _(() => S.checked = e.value().includes(a)), m;
    })()]), null), _((a) => {
      var u = e.class ? `oc-ms ${e.class}` : "oc-ms", m = t(), S = e.label, z = t() ? "oc-ms-panel" : "oc-ms-panel is-hidden", k = !t(), F = e.t("filter.searchPlaceholder"), N = e.t("filter.searchLabel", e.label);
      return u !== a.e && P(c, a.e = u), m !== a.t && p($, "aria-expanded", a.t = m), S !== a.a && p($, "aria-label", a.a = S), z !== a.o && P(M, a.o = z), k !== a.i && p(M, "aria-hidden", a.i = k), F !== a.n && p(C, "placeholder", a.n = F), N !== a.s && p(C, "aria-label", a.s = N), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), _(() => C.value = d()), c;
  })();
}
j(["click", "keydown", "input"]);
function B(e, r) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? r.pt : r.en;
}
function Ae(e, r) {
  return A(() => ({
    id: r.id,
    title: B(e, r.title),
    closable: r.closable ?? "compact",
    fallback: r.fallback ?? !1
  }));
}
function nt(e, r) {
  const n = Ae(e, {
    id: r.id,
    title: r.title,
    closable: r.closable,
    fallback: r.fallback
  }), t = () => {
    const o = e.sessions.current();
    o && e.layout.open(`${e.id}:${r.id}`, o);
  }, i = {
    id: r.id,
    region: "side",
    mobile: {
      get title() {
        return B(e, r.title);
      },
      order: r.mobileOrder ?? 50,
      kind: "menu",
      icon: r.icon
    },
    closed: () => ({}),
    list: (o) => o.open.includes(r.id) ? [n()] : [],
    render: (o) => v(w, {
      get when() {
        return o.session.key;
      },
      keyed: !0,
      children: (d) => r.view({
        session: o.session
      })
    })
  };
  return e.add(ee, () => i), e.add(te, () => ({
    id: `open-${r.id}`,
    get title() {
      return B(e, r.command.title);
    },
    get description() {
      return r.command.description ? B(e, r.command.description) : void 0;
    },
    ...r.bind ? {
      bind: r.bind
    } : {},
    group: "general",
    run: t
  })), e.add(re, () => ({
    menu: "session.panel",
    id: r.id,
    order: r.order,
    get title() {
      return B(e, r.title);
    },
    icon: r.icon,
    run: t
  })), {
    tab: n,
    open: t
  };
}
function ot(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const r = new Date(e), n = (t) => String(t).padStart(2, "0");
  return `${r.getFullYear()}-${n(r.getMonth() + 1)}-${n(r.getDate())}`;
}
const He = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function at(e) {
  const r = He.exec(e.trim());
  if (!r) return;
  const n = Number(r[1]), t = Number(r[2]), i = Number(r[3]);
  if (t < 1 || t > 12 || i < 1 || i > 31) return;
  const o = new Date(n, t - 1, i, 12, 0, 0, 0);
  if (!(o.getFullYear() !== n || o.getMonth() !== t - 1 || o.getDate() !== i))
    return new Date(n, t - 1, i).getTime();
}
const Fe = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var Ne = /* @__PURE__ */ b("<input type=date>");
function lt(e) {
  let r;
  Z(() => {
    e.autofocus && (r == null || r.focus());
  });
  const n = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var t = Ne();
    t.$$keydown = (o) => {
      o.key === "Enter" && e.onSubmit && (o.preventDefault(), e.onSubmit(o.currentTarget.value));
    }, t.$$input = (o) => e.onInput(o.currentTarget.value);
    var i = r;
    return typeof i == "function" ? Q(i, t) : r = t, _((o) => {
      var d = n(), g = e.min, x = e.max, c = e.disabled, f = e.label, h = e.invalid ? "true" : void 0;
      return d !== o.e && P(t, o.e = d), g !== o.t && p(t, "min", o.t = g), x !== o.a && p(t, "max", o.a = x), c !== o.o && (t.disabled = o.o = c), f !== o.i && p(t, "aria-label", o.i = f), h !== o.n && p(t, "aria-invalid", o.n = h), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), _(() => t.value = e.value), t;
  })();
}
const Re = Fe;
j(["input", "keydown"]);
const Oe = ".os-list{display:flex;flex-direction:column;gap:10px}", Ve = Oe, it = `${ve}${Ve}${pe}${$e}${Re}`;
export {
  $e as CHIP_CSS,
  Re as DATE_INPUT_CSS,
  lt as DateInput,
  Ye as EmptyState,
  Qe as EndMarker,
  Ge as ErrorBanner,
  Je as LoadingRow,
  rt as MultiSelect,
  ve as SCROLL_CSS,
  it as SHARED_CSS,
  pe as STATES_CSS,
  We as ScrollNav,
  Xe as StatusChip,
  Ze as createI18n,
  Ae as createPanelTab,
  qe as createScrollNav,
  tt as formatDate,
  ot as formatDateValue,
  et as formatNumber,
  Ce as interpolate,
  _e as intlTag,
  B as panelText,
  at as parseDateValue,
  nt as registerSidePanel,
  ae as scrollStep,
  ke as supportedLocale
};
