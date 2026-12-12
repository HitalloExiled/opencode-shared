import { createComponent as v, insert as i, memo as I, template as m, effect as T, className as A, setAttribute as k, delegateEvents as W, use as Y, addEventListener as te } from "solid-js/web";
import { Show as C, createSignal as D, createEffect as V, onCleanup as re, For as j, createMemo as B, onMount as G } from "solid-js";
import { usePlugin as M, Panel as oe, Command as ne, MenuItem as ae } from "@opencode/plugin/gui";
const le = 48, ie = 48;
function se(e) {
  return Math.max(le, e - ie);
}
const ce = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var de = /* @__PURE__ */ m('<div class="os-scroll-btn is-top">'), ue = /* @__PURE__ */ m('<div class="os-scroll-btn is-bottom">');
const ve = 24, be = 200, me = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function xt(e) {
  const t = e.edge ?? ve, o = e.margin ?? be;
  let r, s, n, b, p, g = 0, u = 0;
  const [h, y] = D(!1), [S, R] = D(!0), [P, F] = D(!1), f = () => {
    var c;
    return (((c = e.visible) == null ? void 0 : c.call(e)) ?? !0) && document.visibilityState === "visible";
  }, w = () => e.hasMore() && !e.loadingMore() && f(), x = () => {
    if (!r) return;
    const c = r.scrollHeight - r.clientHeight;
    y(c > 1), R(r.scrollTop <= t), F(r.scrollTop >= c - t);
  }, $ = () => {
    g || (g = requestAnimationFrame(() => {
      g = 0, x();
    }));
  }, a = () => {
    u || (u = requestAnimationFrame(() => {
      if (u = 0, !r || !s || !w()) return;
      const c = r.getBoundingClientRect();
      s.getBoundingClientRect().top <= c.bottom + o && e.loadMore();
    }));
  }, l = (c) => r == null ? void 0 : r.scrollTo({
    top: c,
    behavior: "smooth"
  }), d = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), _ = () => {
    const c = r;
    if (!c) return;
    const L = c.style.scrollBehavior;
    c.style.scrollBehavior = "auto", c.scrollTop = 0, c.style.scrollBehavior = L;
  }, z = () => {
    l(0), d();
  }, E = () => {
    r && (l(r.scrollHeight), w() && e.loadMore(), d());
  }, N = (c) => c instanceof HTMLElement && c.closest(me) !== null, O = (c) => {
    if (c.defaultPrevented || c.altKey || c.ctrlKey || c.metaKey || N(c.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const L = se(r.clientHeight);
    switch (c.key) {
      case "Home":
        c.preventDefault(), l(0);
        break;
      case "End":
        c.preventDefault(), l(r.scrollHeight), w() && e.loadMore();
        break;
      case "PageUp":
        c.preventDefault(), l(Math.max(0, r.scrollTop - L));
        break;
      case "PageDown":
        c.preventDefault(), l(Math.min(r.scrollHeight, r.scrollTop + L));
        break;
      default:
        return;
    }
  }, J = () => {
    if (p == null || p(), p = void 0, !r) return;
    const c = r, L = () => $();
    c.addEventListener("scroll", L, {
      passive: !0
    }), p = () => c.removeEventListener("scroll", L), b == null || b.disconnect(), b = new ResizeObserver($), b.observe(r), n == null || n.disconnect(), n = new IntersectionObserver((Z) => {
      Z.some((ee) => ee.isIntersecting) && w() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${o}px 0px`
    }), s && n.observe(s), x();
  }, Q = (c) => {
    r = c, J();
  }, X = (c) => {
    s = c, n && n.observe(c);
  };
  return V(() => {
    var c, L;
    e.hasMore(), e.loadingMore(), (c = e.visible) == null || c.call(e), (L = e.items) == null || L.call(e), $(), a();
  }), re(() => {
    p == null || p(), b == null || b.disconnect(), n == null || n.disconnect(), cancelAnimationFrame(g), cancelAnimationFrame(u);
  }), {
    ref: Q,
    sentinelRef: X,
    scrollable: h,
    atTop: S,
    atBottom: P,
    measure: x,
    reset: _,
    toTop: z,
    toBottom: E,
    onKeyDown: O
  };
}
function ht(e) {
  const t = M();
  return [v(C, {
    get when() {
      return I(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var o = de();
      return i(o, v(t.ui.Tooltip, {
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
  }), v(C, {
    get when() {
      return I(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var o = ue();
      return i(o, v(t.ui.Tooltip, {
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
const ge = ce, fe = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var xe = /* @__PURE__ */ m("<div class=os-empty><div class=os-empty-title>"), he = /* @__PURE__ */ m("<div class=os-empty-hint>"), pe = /* @__PURE__ */ m("<div class=os-error role=alert><span class=os-error-text>"), we = /* @__PURE__ */ m("<div><span>"), ye = /* @__PURE__ */ m("<div class=os-end>");
function pt(e) {
  const t = M();
  return (() => {
    var o = xe(), r = o.firstChild;
    return i(o, v(C, {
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
    }), r), i(r, () => e.title), i(o, v(C, {
      get when() {
        return e.hint;
      },
      children: (s) => (() => {
        var n = he();
        return i(n, s), n;
      })()
    }), null), o;
  })();
}
function $e(e) {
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
function ke(e) {
  const t = M();
  return (() => {
    var o = pe(), r = o.firstChild;
    return i(r, () => e.message), i(o, v(C, {
      get when() {
        return I(() => !!e.retryLabel)() && e.onRetry;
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
function _e(e) {
  const t = M();
  return (() => {
    var o = we(), r = o.firstChild;
    return i(o, v(t.ui.Loader, {
      size: "small"
    }), r), i(r, () => e.label), T(() => A(o, e.class ? `os-loading ${e.class}` : "os-loading")), o;
  })();
}
function wt(e) {
  return (() => {
    var t = ye();
    return i(t, () => e.label), t;
  })();
}
const Ce = fe, Se = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var Ee = /* @__PURE__ */ m("<span>");
function yt(e) {
  const t = () => {
    const o = e.tone ?? "neutral";
    return `os-chip${o === "neutral" ? "" : ` is-${o}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var o = Ee();
    return i(o, () => e.label), T((r) => {
      var s = t(), n = e.title;
      return s !== r.e && A(o, r.e = s), n !== r.t && k(o, "title", r.t = n), r;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
const Te = Se;
function ze(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function Le(e, t, o, r) {
  return e && o.includes(e) ? e : t && o.includes(t) ? t : r;
}
const De = ".os-server-select{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:2px 8px;border-radius:6px;border:1px solid var(--v2-border-border-muted);background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;line-height:1.5;cursor:pointer;white-space:nowrap}.os-server-select:hover{border-color:var(--v2-border-border-strong)}.os-server-select:focus-visible{outline:none;border-color:var(--v2-border-border-focus)}";
var Be = /* @__PURE__ */ m("<select>"), Ie = /* @__PURE__ */ m("<option>");
const Me = De;
function $t(e) {
  const t = M(), o = B(() => t.servers.list().map((g) => t.servers.get(g)).filter((g) => g !== void 0)), [r, s] = t.storage.memory(`server-selection.${e}`, {
    initial: {
      serverID: null
    }
  }), n = B(() => {
    var g, u, h;
    return Le(r.serverID ?? void 0, (u = (g = t.sessions.current()) == null ? void 0 : g.server) == null ? void 0 : u.id, o().map((y) => y.id), (h = o().find((y) => y.builtin)) == null ? void 0 : h.id);
  }), b = B(() => {
    const g = n();
    return g === void 0 ? void 0 : o().find((u) => u.id === g);
  });
  return {
    servers: o,
    server: b,
    selectedID: n,
    select: (g) => {
      s((u) => {
        u.serverID = g;
      });
    }
  };
}
function kt(e) {
  const t = (o) => o.name ?? ze(o.url) ?? e.fallback ?? o.id;
  return (() => {
    var o = Be();
    return o.addEventListener("change", (r) => {
      const s = r.currentTarget.value;
      s && e.selection.select(s);
    }), i(o, v(j, {
      get each() {
        return e.selection.servers();
      },
      children: (r) => (() => {
        var s = Ie();
        return i(s, () => t(r)), T(() => s.value = r.id), s;
      })()
    })), T((r) => {
      var s = `os-server-select${e.class ? ` ${e.class}` : ""}`, n = e.label, b = e.label;
      return s !== r.e && A(o, r.e = s), n !== r.t && k(o, "aria-label", r.t = n), b !== r.a && k(o, "title", r.a = b), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), T(() => o.value = e.selection.selectedID() ?? ""), o;
  })();
}
const Re = ".os-directory-browser{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;width:min(620px,92vw);max-height:min(86vh,760px);padding:14px;border:1px solid var(--v2-border-border-strong);border-radius:8px;background:var(--v2-background-bg-layer-02);color:var(--v2-text-text-base);box-shadow:var(--v2-elevation-floating);pointer-events:auto}.os-directory-browser-title{margin:0;font-size:13px;font-weight:600;color:var(--v2-text-text-base)}.os-directory-browser-recent{display:flex;flex-direction:column;gap:2px}.os-directory-browser-recent-item{display:flex;align-items:baseline;gap:8px;width:100%;padding:6px 8px;border:none;border-radius:6px;background:transparent;color:var(--v2-text-text-base);font-size:12px;text-align:left;cursor:pointer}.os-directory-browser-recent-item:hover{background:var(--v2-overlay-simple-overlay-hover)}.os-directory-browser-recent-item:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-recent-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}.os-directory-browser-recent-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--v2-text-text-muted);font-size:11px;direction:rtl;text-align:left}.os-directory-browser-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:2px}.os-directory-browser-crumb{padding:2px 6px;border:none;border-radius:6px;background:transparent;color:var(--v2-text-text-muted);font-size:11px;cursor:pointer}.os-directory-browser-crumb:hover{background:var(--v2-overlay-simple-overlay-hover);color:var(--v2-text-text-base)}.os-directory-browser-crumb:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-crumb[aria-current=location]{color:var(--v2-text-text-base);font-weight:500}.os-directory-browser-crumb-sep{color:var(--v2-text-text-faint);font-size:11px;-webkit-user-select:none;user-select:none}.os-directory-browser-list{display:flex;flex-direction:column;gap:2px;min-height:120px;max-height:320px;overflow-y:auto;padding:4px;border:1px solid var(--v2-border-border-muted);border-radius:6px;background:var(--v2-background-bg-layer-01)}.os-directory-browser-folder{display:flex;align-items:center;gap:6px;width:100%;padding:6px 8px;border:none;border-radius:6px;background:transparent;color:var(--v2-text-text-base);font-size:12px;text-align:left;cursor:pointer}.os-directory-browser-folder:hover{background:var(--v2-overlay-simple-overlay-hover)}.os-directory-browser-folder:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-directory-browser-folder-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.os-directory-browser-empty{padding:8px;color:var(--v2-text-text-muted);font-size:11px}.os-directory-browser-actions{display:flex;justify-content:flex-end;gap:8px}";
var Pe = /* @__PURE__ */ m("<style>"), Fe = /* @__PURE__ */ m("<div class=os-directory-browser-recent>"), Ae = /* @__PURE__ */ m("<nav class=os-directory-browser-crumbs><button type=button class=os-directory-browser-crumb aria-label=..>.."), He = /* @__PURE__ */ m("<span class=os-directory-browser-empty>"), Ne = /* @__PURE__ */ m("<div class=os-directory-browser><h2 class=os-directory-browser-title></h2><div class=os-directory-browser-list></div><div class=os-directory-browser-actions>"), Oe = /* @__PURE__ */ m("<button type=button class=os-directory-browser-recent-item><span class=os-directory-browser-recent-name></span><span class=os-directory-browser-recent-path>"), je = /* @__PURE__ */ m("<span class=os-directory-browser-crumb-sep>/"), Ve = /* @__PURE__ */ m("<button type=button class=os-directory-browser-crumb>"), Ue = /* @__PURE__ */ m("<button type=button class=os-directory-browser-folder><span class=os-directory-browser-folder-name>");
const We = Re;
function U(e) {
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
function qe(e, t) {
  return t.startsWith("/") ? U(t) : U(`${e}/${t}`);
}
function Ke(e) {
  const t = e.replace(/\/+$/, ""), o = t.lastIndexOf("/");
  return o <= 0 ? "/" : t.slice(0, o);
}
function q(e) {
  const t = e.replace(/\/+$/, ""), o = t.lastIndexOf("/");
  return o < 0 ? t : t.slice(o + 1);
}
function _t(e) {
  const t = M(), [o, r] = D(U(e.start ?? "/")), [s, n] = D([]), [b, p] = D([]), [g, u] = D(!0), [h, y] = D(null);
  let S;
  G(() => {
    queueMicrotask(() => {
      var f;
      (f = S == null ? void 0 : S.querySelector("button")) == null || f.focus();
    });
  }), V(() => {
    e.server.client.project.list().then((f) => {
      var $;
      const w = /* @__PURE__ */ new Set(), x = [];
      for (const a of f ?? [])
        w.has(a.canonical) || (w.add(a.canonical), x.push({
          name: (($ = a.name) == null ? void 0 : $.trim()) || q(a.canonical) || a.canonical,
          path: a.canonical
        }));
      p(x.slice(0, 6));
    }).catch(() => p([]));
  }), V(() => {
    const f = o();
    u(!0), y(null), e.server.client.file.list({
      location: {
        directory: f
      }
    }).then((w) => {
      var a;
      const x = ((a = w.location) == null ? void 0 : a.directory) || f, $ = w.data.filter((l) => l.type === "directory").map((l) => ({
        entry: l,
        absolute: qe(x, l.path)
      })).filter(({
        entry: l
      }) => {
        const d = l.path.replace(/\/+$/, "");
        return d && d !== "." && !d.startsWith("..") && !d.includes("/");
      }).map(({
        entry: l,
        absolute: d
      }) => ({
        name: l.path.replace(/\/+$/, "") || q(d),
        path: d
      })).sort((l, d) => l.name.localeCompare(d.name));
      n($);
    }).catch((w) => {
      n([]), y($e(w));
    }).finally(() => u(!1));
  });
  const R = B(() => {
    const f = o();
    if (f === "/") return [];
    const w = [];
    let x = "";
    for (const $ of f.split("/").filter(Boolean))
      x = `${x}/${$}`, w.push({
        name: $,
        path: U(x)
      });
    return w;
  }), P = (f) => r(f.path), F = () => r(Ke(o()));
  return [(() => {
    var f = Pe();
    return i(f, We), f;
  })(), (() => {
    var f = Ne(), w = f.firstChild, x = w.nextSibling, $ = x.nextSibling, a = S;
    return typeof a == "function" ? Y(a, f) : S = f, i(w, () => e.title), i(f, v(C, {
      get when() {
        return b().length > 0;
      },
      get children() {
        var l = Fe();
        return i(l, v(j, {
          get each() {
            return b();
          },
          children: (d) => (() => {
            var _ = Oe(), z = _.firstChild, E = z.nextSibling;
            return _.$$click = () => e.onSelect(d.path), i(z, () => d.name), i(E, () => d.path), _;
          })()
        })), T(() => k(l, "aria-label", e.labels.recent)), l;
      }
    }), x), i(f, v(C, {
      get when() {
        return o() !== "/";
      },
      get children() {
        var l = Ae(), d = l.firstChild;
        return d.$$click = F, i(l, v(j, {
          get each() {
            return R();
          },
          children: (_, z) => [je(), (() => {
            var E = Ve();
            return E.$$click = () => r(_.path), i(E, () => _.name), T(() => k(E, "aria-current", z() === R().length - 1 ? "location" : void 0)), E;
          })()]
        }), null), T(() => k(l, "aria-label", e.labels.location)), l;
      }
    }), x), i(x, v(C, {
      get when() {
        return g();
      },
      get children() {
        return v(_e, {
          get label() {
            return e.labels.loading;
          }
        });
      }
    }), null), i(x, v(C, {
      get when() {
        return I(() => !g() && !h())() && s().length === 0;
      },
      get children() {
        var l = He();
        return i(l, () => e.labels.empty), l;
      }
    }), null), i(x, v(j, {
      get each() {
        return s();
      },
      children: (l) => (() => {
        var d = Ue(), _ = d.firstChild;
        return d.$$click = () => P(l), i(_, () => l.name), d;
      })()
    }), null), i(f, v(C, {
      get when() {
        return h();
      },
      get children() {
        return v(ke, {
          get message() {
            return h();
          }
        });
      }
    }), $), i($, v(t.ui.Button, {
      size: "small",
      variant: "ghost",
      get onClick() {
        return e.onCancel;
      },
      get children() {
        return e.labels.cancel;
      }
    }), null), i($, v(t.ui.Button, {
      size: "small",
      variant: "contrast",
      onClick: () => e.onSelect(o()),
      get children() {
        return e.labels.select;
      }
    }), null), T(() => k(x, "aria-label", e.labels.folders)), f;
  })()];
}
W(["click"]);
function Ye(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function Ge(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Je(e, t) {
  return e.replace(/\{(\d+)\}/g, (o, r) => String(t[Number(r)] ?? ""));
}
function Ct(e, t) {
  const o = { "en-us": e, "pt-br": t }, r = () => {
    const b = M();
    return B(() => Ye(b.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const b = r();
    return B(() => Ge(b()));
  }, useT: () => {
    const b = r();
    return (p, ...g) => {
      const h = o[b()][p] ?? (typeof g[0] == "string" ? g[0] : p);
      return Je(h, g);
    };
  }, tables: o };
}
function St(e, t, o) {
  return new Intl.NumberFormat(t, o).format(e);
}
function Et(e, t, o) {
  return new Intl.DateTimeFormat(t, o).format(e);
}
var Qe = /* @__PURE__ */ m('<span class="oc-ms-btn-label is-placeholder">'), Xe = /* @__PURE__ */ m("<span class=oc-ms-tags>"), Ze = /* @__PURE__ */ m("<span class=oc-ms-caret aria-hidden=true>"), et = /* @__PURE__ */ m("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), tt = /* @__PURE__ */ m("<div class=oc-ms-empty>"), rt = /* @__PURE__ */ m(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), ot = /* @__PURE__ */ m("<span class=oc-ms-tag>"), nt = /* @__PURE__ */ m('<span class="oc-ms-tag oc-ms-tag-more">+'), at = /* @__PURE__ */ m("<label class=oc-ms-option><input type=checkbox><span>"), lt = /* @__PURE__ */ m("<div class=oc-ms-divider>");
const K = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function Tt(e) {
  const t = M(), o = (u) => {
    var h;
    return ((h = e.display) == null ? void 0 : h.call(e, u)) ?? u;
  }, r = B(() => e.openFilter() === e.which), s = (u, h) => {
    const y = e.value();
    h ? e.onValueChange(y.includes(u) ? y : [...y, u]) : e.onValueChange(y.filter((S) => S !== u));
  }, n = () => e.onValueChange([]), [b, p] = D("");
  V(() => {
    r() || p("");
  });
  const g = B(() => {
    const u = b().trim();
    return u ? e.options.filter((h) => K(h, u) || K(o(h), u)) : e.options;
  });
  return (() => {
    var u = rt(), h = u.firstChild, y = h.nextSibling, S = y.firstChild, R = S.firstChild, P = y.nextSibling, F = P.firstChild, f = F.firstChild, w = F.nextSibling, x = w.firstChild, $ = w.nextSibling;
    return te(S, "click", e.onOpenChange, !0), i(R, v(C, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var a = Qe();
        return i(a, () => e.placeholder), a;
      }
    }), null), i(R, v(C, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = Xe();
        return i(a, () => e.value().slice(0, 2).map((l) => (() => {
          var d = ot();
          return i(d, () => o(l)), d;
        })()), null), i(a, (() => {
          var l = I(() => e.value().length > 2);
          return () => l() && (() => {
            var d = nt();
            return d.firstChild, i(d, () => e.value().length - 2, null), d;
          })();
        })(), null), a;
      }
    }), null), i(S, v(C, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Ze();
      }
    }), null), i(S, v(C, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var a = et();
        return a.$$keydown = (l) => {
          (l.key === "Enter" || l.key === " ") && (l.preventDefault(), l.stopPropagation(), n());
        }, a.$$click = (l) => {
          l.stopPropagation(), n();
        }, T(() => k(a, "aria-label", e.t("filter.clearLabel", e.label))), a;
      }
    }), null), i(f, () => e.label), i(F, v(C, {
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
    }), null), x.$$input = (a) => p(a.target.value), i($, v(C, {
      get when() {
        return I(() => b().trim() !== "")() && g().length === 0;
      },
      get children() {
        var a = tt();
        return i(a, () => e.t("filter.none")), a;
      }
    }), null), i($, () => g().map((a, l) => [I(() => I(() => {
      var d;
      return !!(l > 0 && ((d = e.dividerBefore) != null && d.call(e, a)));
    })() ? lt() : null), (() => {
      var d = at(), _ = d.firstChild, z = _.nextSibling;
      return _.addEventListener("change", (E) => s(a, E.target.checked)), i(z, () => o(a)), T(() => {
        var E;
        return k(d, "title", (E = e.optionTitle) == null ? void 0 : E.call(e, a));
      }), T(() => _.checked = e.value().includes(a)), d;
    })()]), null), T((a) => {
      var l = e.class ? `oc-ms ${e.class}` : "oc-ms", d = r(), _ = e.label, z = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", E = !r(), N = e.t("filter.searchPlaceholder"), O = e.t("filter.searchLabel", e.label);
      return l !== a.e && A(u, a.e = l), d !== a.t && k(S, "aria-expanded", a.t = d), _ !== a.a && k(S, "aria-label", a.a = _), z !== a.o && A(P, a.o = z), E !== a.i && k(P, "aria-hidden", a.i = E), N !== a.n && k(x, "placeholder", a.n = N), O !== a.s && k(x, "aria-label", a.s = O), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), T(() => x.value = b()), u;
  })();
}
W(["click", "keydown", "input"]);
function H(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function it(e, t) {
  return B(() => ({
    id: t.id,
    title: H(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function zt(e, t) {
  const o = it(e, {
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
        return H(e, t.title);
      },
      order: t.mobileOrder ?? 50,
      kind: "menu",
      icon: t.icon
    },
    closed: () => ({}),
    list: (n) => n.open.includes(t.id) ? [o()] : [],
    render: (n) => v(C, {
      get when() {
        return n.session.key;
      },
      keyed: !0,
      children: (b) => t.view({
        session: n.session
      })
    })
  };
  return e.add(oe, () => s), e.add(ne, () => ({
    id: `open-${t.id}`,
    get title() {
      return H(e, t.command.title);
    },
    get description() {
      return t.command.description ? H(e, t.command.description) : void 0;
    },
    ...t.bind ? {
      bind: t.bind
    } : {},
    group: "general",
    run: r
  })), e.add(ae, () => ({
    menu: "session.panel",
    id: t.id,
    order: t.order,
    get title() {
      return H(e, t.title);
    },
    icon: t.icon,
    run: r
  })), {
    tab: o,
    open: r
  };
}
function Lt(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), o = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${o(t.getMonth() + 1)}-${o(t.getDate())}`;
}
const st = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function Dt(e) {
  const t = st.exec(e.trim());
  if (!t) return;
  const o = Number(t[1]), r = Number(t[2]), s = Number(t[3]);
  if (r < 1 || r > 12 || s < 1 || s > 31) return;
  const n = new Date(o, r - 1, s, 12, 0, 0, 0);
  if (!(n.getFullYear() !== o || n.getMonth() !== r - 1 || n.getDate() !== s))
    return new Date(o, r - 1, s).getTime();
}
const ct = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var dt = /* @__PURE__ */ m("<input type=date>");
function Bt(e) {
  let t;
  G(() => {
    e.autofocus && (t == null || t.focus());
  });
  const o = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = dt();
    r.$$keydown = (n) => {
      n.key === "Enter" && e.onSubmit && (n.preventDefault(), e.onSubmit(n.currentTarget.value));
    }, r.$$input = (n) => e.onInput(n.currentTarget.value);
    var s = t;
    return typeof s == "function" ? Y(s, r) : t = r, T((n) => {
      var b = o(), p = e.min, g = e.max, u = e.disabled, h = e.label, y = e.invalid ? "true" : void 0;
      return b !== n.e && A(r, n.e = b), p !== n.t && k(r, "min", n.t = p), g !== n.a && k(r, "max", n.a = g), u !== n.o && (r.disabled = n.o = u), h !== n.i && k(r, "aria-label", n.i = h), y !== n.n && k(r, "aria-invalid", n.n = y), n;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), T(() => r.value = e.value), r;
  })();
}
const ut = ct;
W(["input", "keydown"]);
const vt = ".os-list{display:flex;flex-direction:column;gap:10px}", bt = vt, It = `${ge}${bt}${Ce}${Te}${ut}${Me}`;
export {
  Te as CHIP_CSS,
  ut as DATE_INPUT_CSS,
  We as DIRECTORY_BROWSER_CSS,
  Bt as DateInput,
  _t as DirectoryBrowser,
  pt as EmptyState,
  wt as EndMarker,
  ke as ErrorBanner,
  _e as LoadingRow,
  Tt as MultiSelect,
  ge as SCROLL_CSS,
  Me as SERVER_SELECT_CSS,
  It as SHARED_CSS,
  Ce as STATES_CSS,
  ht as ScrollNav,
  kt as ServerSelect,
  yt as StatusChip,
  Ct as createI18n,
  it as createPanelTab,
  xt as createScrollNav,
  Et as formatDate,
  Lt as formatDateValue,
  St as formatNumber,
  ze as hostOf,
  Je as interpolate,
  Ge as intlTag,
  H as panelText,
  Dt as parseDateValue,
  zt as registerSidePanel,
  Le as resolveSelection,
  $e as rpcErrorMessage,
  se as scrollStep,
  Ye as supportedLocale,
  $t as useServerSelection
};
