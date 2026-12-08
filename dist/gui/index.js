var xs = Object.defineProperty;
var ws = (e, t, n) => t in e ? xs(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var v = (e, t, n) => ws(e, typeof t != "symbol" ? t + "" : t, n);
import { createComponent as T, insert as I, memo as ge, template as A, effect as J, className as Te, setAttribute as z, delegateEvents as Wn, addEventListener as Ss, use as _s } from "solid-js/web";
import { Show as W, createSignal as Ee, createEffect as Wt, onCleanup as Hn, createMemo as ie, For as ks, onMount as Cs } from "solid-js";
import { usePlugin as ve, Panel as Os, Command as $s, MenuItem as Is } from "@opencode/plugin/gui";
const Es = 48, Ts = 48;
function Ps(e) {
  return Math.max(Es, e - Ts);
}
const As = ".os-scroll{scrollbar-width:thin;scrollbar-color:var(--v2-border-border-strong) transparent;scroll-behavior:smooth}.os-scroll::-webkit-scrollbar{width:10px}.os-scroll::-webkit-scrollbar-thumb{background:var(--v2-border-border-strong);border-radius:8px;border:3px solid transparent;background-clip:padding-box}.os-scroll:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:-2px}.os-scroll-btn{position:absolute;left:50%;transform:translate(-50%);z-index:10;display:flex}.os-scroll-btn.is-top{top:8px}.os-scroll-btn.is-bottom{bottom:8px}.os-scroll-btn [data-component=icon-button-v2]{box-shadow:var(--v2-elevation-raised)}.os-scroll-sentinel{height:1px;flex:0 0 auto}";
var Ms = /* @__PURE__ */ A('<div class="os-scroll-btn is-top">'), Fs = /* @__PURE__ */ A('<div class="os-scroll-btn is-bottom">');
const Ns = 24, js = 200, Ls = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='textbox']";
function Ga(e) {
  const t = e.edge ?? Ns, n = e.margin ?? js;
  let r, s, o, i, c, g = 0, m = 0;
  const [a, d] = Ee(!1), [f, b] = Ee(!0), [w, x] = Ee(!1), S = () => {
    var _;
    return (((_ = e.visible) == null ? void 0 : _.call(e)) ?? !0) && document.visibilityState === "visible";
  }, h = () => e.hasMore() && !e.loadingMore() && S(), u = () => {
    if (!r) return;
    const _ = r.scrollHeight - r.clientHeight;
    d(_ > 1), b(r.scrollTop <= t), x(r.scrollTop >= _ - t);
  }, p = () => {
    g || (g = requestAnimationFrame(() => {
      g = 0, u();
    }));
  }, l = () => {
    m || (m = requestAnimationFrame(() => {
      if (m = 0, !r || !s || !h()) return;
      const _ = r.getBoundingClientRect();
      s.getBoundingClientRect().top <= _.bottom + n && e.loadMore();
    }));
  }, y = (_) => r == null ? void 0 : r.scrollTo({
    top: _,
    behavior: "smooth"
  }), k = () => r == null ? void 0 : r.focus({
    preventScroll: !0
  }), $ = () => {
    const _ = r;
    if (!_) return;
    const G = _.style.scrollBehavior;
    _.style.scrollBehavior = "auto", _.scrollTop = 0, _.style.scrollBehavior = G;
  }, E = () => {
    y(0), k();
  }, P = () => {
    r && (y(r.scrollHeight), h() && e.loadMore(), k());
  }, M = (_) => _ instanceof HTMLElement && _.closest(Ls) !== null, R = (_) => {
    if (_.defaultPrevented || _.altKey || _.ctrlKey || _.metaKey || M(_.target) || !r || r.scrollHeight <= r.clientHeight) return;
    const G = Ps(r.clientHeight);
    switch (_.key) {
      case "Home":
        _.preventDefault(), y(0);
        break;
      case "End":
        _.preventDefault(), y(r.scrollHeight), h() && e.loadMore();
        break;
      case "PageUp":
        _.preventDefault(), y(Math.max(0, r.scrollTop - G));
        break;
      case "PageDown":
        _.preventDefault(), y(Math.min(r.scrollHeight, r.scrollTop + G));
        break;
      default:
        return;
    }
  }, D = () => {
    if (c == null || c(), c = void 0, !r) return;
    const _ = r, G = () => p();
    _.addEventListener("scroll", G, {
      passive: !0
    }), c = () => _.removeEventListener("scroll", G), i == null || i.disconnect(), i = new ResizeObserver(p), i.observe(r), o == null || o.disconnect(), o = new IntersectionObserver((ys) => {
      ys.some((vs) => vs.isIntersecting) && h() && e.loadMore();
    }, {
      root: r,
      rootMargin: `${n}px 0px`
    }), s && o.observe(s), u();
  }, U = (_) => {
    r = _, D();
  }, Z = (_) => {
    s = _, o && o.observe(_);
  };
  return Wt(() => {
    var _, G;
    e.hasMore(), e.loadingMore(), (_ = e.visible) == null || _.call(e), (G = e.items) == null || G.call(e), p(), l();
  }), Hn(() => {
    c == null || c(), i == null || i.disconnect(), o == null || o.disconnect(), cancelAnimationFrame(g), cancelAnimationFrame(m);
  }), {
    ref: U,
    sentinelRef: Z,
    scrollable: a,
    atTop: f,
    atBottom: w,
    measure: u,
    reset: $,
    toTop: E,
    toBottom: P,
    onKeyDown: R
  };
}
function Qa(e) {
  const t = ve();
  return [T(W, {
    get when() {
      return ge(() => !!e.nav.scrollable())() && !e.nav.atTop();
    },
    get children() {
      var n = Ms();
      return I(n, T(t.ui.Tooltip, {
        get value() {
          return e.topLabel;
        },
        keys: ["Home"],
        get children() {
          return T(t.ui.IconButton, {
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
  }), T(W, {
    get when() {
      return ge(() => !!e.nav.scrollable())() && !e.nav.atBottom();
    },
    get children() {
      var n = Fs();
      return I(n, T(t.ui.Tooltip, {
        get value() {
          return e.bottomLabel;
        },
        keys: ["End"],
        get children() {
          return T(t.ui.IconButton, {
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
const Rs = As, Us = ".os-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 10px;color:var(--v2-text-text-muted)}.os-empty-icon{color:var(--v2-text-text-faint)}.os-empty-title{font-weight:600;color:var(--v2-text-text-base)}.os-empty-hint{font-size:11.5px;line-height:1.45}.os-error{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 10px;border-radius:6px;color:var(--v2-state-fg-danger);background:var(--v2-state-bg-danger);border:1px solid var(--v2-state-border-danger);white-space:pre-wrap}.os-error-text{font-size:12px;line-height:1.45;overflow-wrap:anywhere}.os-loading{display:flex;align-items:center;gap:8px;padding:8px 2px;color:var(--v2-text-text-muted)}.os-end{color:var(--v2-text-text-faint);font-size:10px;text-align:center;padding:4px 0 8px}";
var Ds = /* @__PURE__ */ A("<div class=os-empty><div class=os-empty-title>"), zs = /* @__PURE__ */ A("<div class=os-empty-hint>"), Vs = /* @__PURE__ */ A("<div class=os-error role=alert><span class=os-error-text>"), Ks = /* @__PURE__ */ A("<div><span>"), Bs = /* @__PURE__ */ A("<div class=os-end>");
function Xa(e) {
  const t = ve();
  return (() => {
    var n = Ds(), r = n.firstChild;
    return I(n, T(W, {
      get when() {
        return e.icon;
      },
      children: (s) => T(t.ui.Icon, {
        get name() {
          return s();
        },
        size: "large",
        class: "os-empty-icon"
      })
    }), r), I(r, () => e.title), I(n, T(W, {
      get when() {
        return e.hint;
      },
      children: (s) => (() => {
        var o = zs();
        return I(o, s), o;
      })()
    }), null), n;
  })();
}
function Za(e) {
  const t = ve();
  return (() => {
    var n = Vs(), r = n.firstChild;
    return I(r, () => e.message), I(n, T(W, {
      get when() {
        return ge(() => !!e.retryLabel)() && e.onRetry;
      },
      get children() {
        return T(t.ui.Button, {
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
    }), null), n;
  })();
}
function eu(e) {
  const t = ve();
  return (() => {
    var n = Ks(), r = n.firstChild;
    return I(n, T(t.ui.Loader, {
      size: "small"
    }), r), I(r, () => e.label), J(() => Te(n, e.class ? `os-loading ${e.class}` : "os-loading")), n;
  })();
}
function tu(e) {
  return (() => {
    var t = Bs();
    return I(t, () => e.label), t;
  })();
}
const Ws = Us, Hs = ".os-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:600;line-height:1.6;white-space:nowrap;background:var(--v2-overlay-simple-overlay-pressed);color:var(--v2-text-text-muted);border:1px solid transparent}.os-chip.is-info{background:var(--v2-state-bg-info);color:var(--v2-state-fg-info);border-color:var(--v2-state-border-info)}.os-chip.is-success{background:var(--v2-state-bg-success);color:var(--v2-state-fg-success);border-color:var(--v2-state-border-success)}.os-chip.is-warning{background:var(--v2-state-bg-warning);color:var(--v2-state-fg-warning);border-color:var(--v2-state-border-warning)}.os-chip.is-danger{background:var(--v2-state-bg-danger);color:var(--v2-state-fg-danger);border-color:var(--v2-state-border-danger)}";
var Js = /* @__PURE__ */ A("<span>");
function Ys(e) {
  const t = () => {
    const n = e.tone ?? "neutral";
    return `os-chip${n === "neutral" ? "" : ` is-${n}`}${e.class ? ` ${e.class}` : ""}`;
  };
  return (() => {
    var n = Js();
    return I(n, () => e.label), J((r) => {
      var s = t(), o = e.title;
      return s !== r.e && Te(n, r.e = s), o !== r.t && z(n, "title", r.t = o), r;
    }, {
      e: void 0,
      t: void 0
    }), n;
  })();
}
const qs = Hs;
function Jn(e) {
  if (e)
    try {
      return new URL(e).host;
    } catch {
      return;
    }
}
function Gs(e, t) {
  return e.name ?? Jn(e.url) ?? t ?? "";
}
function Qs(e) {
  const t = [];
  return e.name && t.push(e.name), e.url && t.push(e.url), e.pid !== void 0 && t.push(`pid ${e.pid}`), e.hostname && t.push(`host ${e.hostname}`), e.appVersion && t.push(`version ${e.appVersion}`), e.dbPath && t.push(`db ${e.dbPath}`), t.join(`
`);
}
function Xs(e, t, n, r) {
  return e && n.includes(e) ? e : t && n.includes(t) ? t : r;
}
function Zs(e, t) {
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
function nu(e) {
  const t = () => e.identity, n = () => {
    const o = t();
    return o ? Gs(o, e.fallback) : "";
  }, r = () => {
    const o = t();
    return o ? o.connected === !1 ? "warning" : e.tone ?? "neutral" : "neutral";
  }, s = () => {
    const o = t();
    return e.title ?? (o ? Qs(o) : void 0);
  };
  return T(W, {
    get when() {
      return n();
    },
    get children() {
      return T(Ys, {
        get label() {
          return n();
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
function ru(e, t) {
  const [n, r] = Ee(void 0), [s, o] = Ee("");
  return Wt(() => {
    const i = e(), c = i == null ? void 0 : i.id;
    if (!c || t() || s() === c) return;
    o(c);
    let g = !1;
    i.client.server.info().then((m) => {
      g || r({
        pid: m.pid,
        hostname: m.hostname,
        appVersion: m.version
      });
    }).catch(() => {
    }), Hn(() => {
      g = !0;
    });
  }), ie(() => {
    const i = e();
    return Zs(i ? {
      name: i.name,
      url: i.url,
      builtin: i.builtin,
      local: i.local,
      connected: i.connected
    } : void 0, t() ?? n());
  });
}
const Ne = (e, t) => {
  switch (t.length) {
    case 0:
      return e;
    case 1:
      return t[0](e);
    case 2:
      return t[1](t[0](e));
    case 3:
      return t[2](t[1](t[0](e)));
    case 4:
      return t[3](t[2](t[1](t[0](e))));
    case 5:
      return t[4](t[3](t[2](t[1](t[0](e)))));
    case 6:
      return t[5](t[4](t[3](t[2](t[1](t[0](e))))));
    case 7:
      return t[6](t[5](t[4](t[3](t[2](t[1](t[0](e)))))));
    case 8:
      return t[7](t[6](t[5](t[4](t[3](t[2](t[1](t[0](e))))))));
    case 9:
      return t[8](t[7](t[6](t[5](t[4](t[3](t[2](t[1](t[0](e)))))))));
    default: {
      let n = e;
      for (let r = 0, s = t.length; r < s; r++)
        n = t[r](n);
      return n;
    }
  }
}, K = function(e, t) {
  if (typeof e == "function")
    return function() {
      return e(arguments) ? t.apply(this, arguments) : (n) => t(n, ...arguments);
    };
  switch (e) {
    case 0:
    case 1:
      throw new RangeError(`Invalid arity ${e}`);
    case 2:
      return function(n, r) {
        return arguments.length >= 2 ? t(n, r) : function(s) {
          return t(s, n);
        };
      };
    case 3:
      return function(n, r, s) {
        return arguments.length >= 3 ? t(n, r, s) : function(o) {
          return t(o, n, r);
        };
      };
    default:
      return function() {
        if (arguments.length >= e)
          return t.apply(this, arguments);
        const n = arguments;
        return function(r) {
          return t(r, ...n);
        };
      };
  }
}, pe = (e) => e, Yn = (e) => () => e, eo = /* @__PURE__ */ Yn(!0), qn = /* @__PURE__ */ Yn(void 0), to = qn;
function no(e) {
  const t = /* @__PURE__ */ new WeakMap();
  return (n) => {
    const r = t.get(n);
    if (r !== void 0) return r;
    const s = e(n);
    return t.set(n, s), s;
  };
}
function at(e) {
  const t = /* @__PURE__ */ new WeakMap();
  return (n) => {
    const r = t.get(n);
    if (r !== void 0) return r;
    const s = e(n);
    return t.set(n, s), s !== n && t.set(s, s), s;
  };
}
const Ct = (e) => {
  const t = new Set(Reflect.ownKeys(e));
  if (e.constructor === Object) return t;
  e instanceof Error && t.delete("stack");
  const n = Object.getPrototypeOf(e);
  let r = n;
  for (; r !== null && r !== Object.prototype; ) {
    const s = Reflect.ownKeys(r);
    for (let o = 0; o < s.length; o++)
      t.add(s[o]);
    r = Object.getPrototypeOf(r);
  }
  return t.has("constructor") && typeof e.constructor == "function" && n === e.constructor.prototype && t.delete("constructor"), t;
}, Ot = /* @__PURE__ */ new WeakSet(), $t = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
let It = 0;
const ro = () => {
  It++;
};
function so(e) {
  return typeof e == "string";
}
function Ht(e) {
  return typeof e == "function";
}
function oo(e) {
  return e != null;
}
function io(e) {
  return !0;
}
function Et(e) {
  return typeof e == "object" && e !== null || Ht(e);
}
const ne = /* @__PURE__ */ K(2, (e, t) => Et(e) && t in e), ee = "~effect/Hash", N = (e) => {
  switch (typeof e) {
    case "number":
      return Qn(e);
    case "bigint":
      return B(e.toString(10));
    case "string":
      return B(e);
    case "function":
    case "object": {
      if (e === null)
        break;
      if (e instanceof Date)
        return Number.isNaN(e.getTime()) ? B("Invalid Date") : B(e.toISOString());
      if (e instanceof RegExp)
        return B(e.toString());
      {
        if (Ot.has(e))
          return Tt(e);
        const t = dn.get(e);
        if (t !== void 0)
          return t;
        if (xt.has(e))
          return ro(), B("[Circular]");
        xt.add(e);
        const n = It;
        let r;
        try {
          ee in e ? r = e[ee]() : typeof e == "function" ? r = Tt(e) : e instanceof DataView ? r = Pt($t(e)) : Array.isArray(e) || ArrayBuffer.isView(e) ? r = Pt(e) : e instanceof Map ? r = uo(e) : e instanceof Set ? r = lo(e) : r = ao(e);
        } finally {
          xt.delete(e);
        }
        return n === It && dn.set(e, r), r;
      }
    }
  }
  return le(Gn(B(String(e))));
}, Tt = (e) => (vt.has(e) || vt.set(e, le(Math.random() * 4294967296 | 0)), vt.get(e)), Gn = (e) => (e ^= e >>> 16, e = Math.imul(e, 2246822507), e ^= e >>> 13, e = Math.imul(e, 3266489909), e ^ e >>> 16), q = /* @__PURE__ */ K(2, (e, t) => Gn(Math.imul(e, 2654435761) + Math.imul(t, 2246822507))), le = (e) => e & 3221225471 | e >>> 1 & 1073741824, yt = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8)), Qn = (e) => {
  const t = e | 0;
  return t === e ? le(t) : (yt.setFloat64(0, e !== e ? NaN : e), le(q(yt.getInt32(0), yt.getInt32(4))));
}, B = (e) => {
  let t = 5381, n = e.length;
  for (; n; )
    t = t * 33 ^ e.charCodeAt(--n);
  return le(t);
}, co = (e, t) => {
  let n = 12289;
  for (const r of t)
    n ^= q(N(r), N(e[r]));
  return le(n);
}, ao = (e) => co(e, Ct(e)), Xn = (e, t) => (n) => {
  let r = e;
  for (const s of n)
    r ^= t(s);
  return le(r);
}, Pt = (e) => {
  let t = 6151;
  for (const n of e)
    t = q(t, N(n));
  return le(t);
}, uo = /* @__PURE__ */ Xn(/* @__PURE__ */ B("Map"), ([e, t]) => q(N(e), N(t))), ln = /* @__PURE__ */ B("Set"), lo = /* @__PURE__ */ Xn(ln, (e) => q(ln, N(e))), vt = /* @__PURE__ */ new WeakMap(), dn = /* @__PURE__ */ new WeakMap(), xt = /* @__PURE__ */ new WeakSet(), re = "~effect/Equal";
function te() {
  return arguments.length === 1 ? (e) => ye(e, arguments[0]) : ye(arguments[0], arguments[1]);
}
function ye(e, t) {
  if (e === t) return !0;
  if (e == null || t == null) return !1;
  const n = typeof e;
  return n !== typeof t ? !1 : n === "number" && e !== e && t !== t ? !0 : n !== "object" && n !== "function" || Ot.has(e) || Ot.has(t) ? !1 : fo(e, t);
}
function fo(e, t) {
  const n = tt.length;
  for (let o = n; o-- > 0; )
    if (tt[o] === e && At[o] === t) return !0;
  if (n) return fn(e, t);
  let r = hn.get(e);
  r || hn.set(e, r = /* @__PURE__ */ new WeakMap());
  let s = r.get(t);
  return s === void 0 && r.set(t, s = fn(e, t)), s;
}
function fn(e, t) {
  tt.push(e), At.push(t);
  try {
    return ho(e, t);
  } finally {
    tt.pop(), At.pop();
  }
}
const tt = [], At = [], hn = /* @__PURE__ */ new WeakMap();
function ho(e, t) {
  if (N(e) !== N(t))
    return !1;
  if (e instanceof Date) {
    if (!(t instanceof Date)) return !1;
    const r = e.getTime(), s = t.getTime();
    return r === s || Number.isNaN(r) && Number.isNaN(s);
  } else if (e instanceof RegExp)
    return t instanceof RegExp && e.toString() === t.toString();
  const n = pn(e);
  if (n !== pn(t) || typeof e == "function" && !n)
    return !1;
  if (n)
    return e[re](t);
  if (Array.isArray(e))
    return !Array.isArray(t) || e.length !== t.length ? !1 : mo(e, t);
  if (ArrayBuffer.isView(e)) {
    const r = e instanceof DataView;
    return !ArrayBuffer.isView(t) || e.byteLength !== t.byteLength || r !== t instanceof DataView ? !1 : r ? mn($t(e), $t(t)) : mn(e, t);
  } else {
    if (e instanceof Map)
      return !(t instanceof Map) || e.size !== t.size ? !1 : gn(e, t, po, bo);
    if (e instanceof Set)
      return !(t instanceof Set) || e.size !== t.size ? !1 : gn(e, t, N, ye);
  }
  return go(e, t);
}
function mo(e, t) {
  for (let n = 0; n < e.length; n++)
    if (!ye(e[n], t[n]))
      return !1;
  return !0;
}
function mn(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
function go(e, t) {
  const n = Ct(e), r = Ct(t);
  if (n.size !== r.size)
    return !1;
  for (const s of n)
    if (!r.has(s) || !ye(e[s], t[s]))
      return !1;
  return !0;
}
function gn(e, t, n, r) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t) {
    const i = n(o), c = s.get(i);
    c ? c.push(o) : s.set(i, [o]);
  }
  e: for (const o of e) {
    const i = s.get(n(o));
    if (i) {
      for (let c = 0; c < i.length; c++)
        if (r(o, i[c])) {
          i[c] = i[i.length - 1], i.pop();
          continue e;
        }
    }
    return !1;
  }
  return !0;
}
const po = (e) => N(e[0]), bo = (e, t) => ye(e[0], t[0]) && ye(e[1], t[1]), pn = (e) => ne(e, re), Jt = /* @__PURE__ */ Symbol.for("~effect/Redactable"), yo = (e) => ne(e, Jt);
function vo(e) {
  return yo(e) ? Zn(e) : e;
}
function Zn(e) {
  var t;
  return e[Jt](((t = globalThis[ze]) == null ? void 0 : t.context) ?? xo);
}
const ze = "~effect/Fiber/currentFiber", bn = /* @__PURE__ */ new Map(), xo = {
  "~effect/Context": {},
  base: bn,
  depth: 0,
  mapUnsafe: bn,
  pipe() {
    return Ne(this, arguments);
  }
};
function xe(e, t) {
  const n = (t == null ? void 0 : t.space) ?? 0, r = /* @__PURE__ */ new WeakSet(), s = n ? typeof n == "number" ? " ".repeat(n) : n : "", o = (a) => s.repeat(a), i = (a, d) => {
    const f = a == null ? void 0 : a.constructor;
    return f && f !== Object.prototype.constructor && f.name ? `${f.name}(${d})` : d;
  }, c = (a) => {
    try {
      return Reflect.ownKeys(a);
    } catch {
      return ["[ownKeys threw]"];
    }
  };
  function g(a, d = 0) {
    try {
      return m(a, d);
    } catch {
      return (typeof a == "object" && a !== null || typeof a == "function") && r.delete(a), "[inspection threw]";
    }
  }
  function m(a, d = 0) {
    if (typeof a == "string") return JSON.stringify(a);
    if (typeof a == "number" || a == null || typeof a == "boolean" || typeof a == "symbol") return String(a);
    if (typeof a == "bigint") return String(a) + "n";
    if (typeof a == "object" || typeof a == "function") {
      if (r.has(a)) return wo;
      r.add(a);
      let f;
      if (Jt in a)
        f = g(Zn(a), d);
      else if (Array.isArray(a))
        f = !s || a.length <= 1 ? `[${a.map((b) => g(b, d)).join(",")}]` : `[
${o(d + 1)}${a.map((b) => g(b, d + 1)).join(`,
` + o(d + 1))}
${o(d)}]`;
      else if (a instanceof Date)
        f = So(a);
      else if (!(t != null && t.ignoreToString) && ne(a, "toString") && typeof a.toString == "function" && a.toString !== Object.prototype.toString && a.toString !== Array.prototype.toString) {
        const b = _o(a);
        f = a instanceof Error && a.cause !== void 0 ? `${b} (cause: ${g(a.cause, d)})` : b;
      } else if (Symbol.iterator in a)
        f = `${a.constructor.name}(${g(Array.from(a), d)})`;
      else {
        const b = c(a);
        if (!s || b.length <= 1) {
          const w = `{${b.map((x) => `${Mt(x)}:${g(yn(a, x), d)}`).join(",")}}`;
          f = i(a, w);
        } else {
          const w = `{
${b.map((x) => `${o(d + 1)}${Mt(x)}: ${g(yn(a, x), d + 1)}`).join(`,
`)}
${o(d)}}`;
          f = i(a, w);
        }
      }
      return r.delete(a), f;
    }
    return String(a);
  }
  return g(e, 0);
}
const wo = "[Circular]";
function Mt(e) {
  return typeof e == "string" ? JSON.stringify(e) : String(e);
}
function So(e) {
  try {
    return e.toISOString();
  } catch {
    return "Invalid Date";
  }
}
function _o(e) {
  try {
    const t = e.toString();
    return typeof t == "string" ? t : String(t);
  } catch {
    return "[toString threw]";
  }
}
function yn(e, t) {
  try {
    return e[t];
  } catch {
    return "[property access threw]";
  }
}
const Yt = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom"), er = (e) => {
  try {
    return e = vo(e), ne(e, "toJSON") && Ht(e.toJSON) && e.toJSON.length === 0 ? e.toJSON() : Array.isArray(e) ? e.map(er) : e;
  } catch {
    return "[toJSON threw]";
  }
}, ko = () => Error.stackTraceLimit;
class tr {
  constructor(t) {
    this.value = t, this.done = !1;
  }
  /**
   * Yields the stored value once, then completes with the value sent back in.
   *
   * **When to use**
   *
   * Use to advance a `SingleShotGen` through its single yield and completion
   * step.
   *
   * @since 2.0.0
   */
  next(t) {
    return this.done ? (this.value = t, this) : (this.done = !0, {
      value: this.value,
      done: !1
    });
  }
}
const Co = () => {
  var s;
  const e = "~effect/Utils/internal", t = {
    [e]: (o) => o()
  }, n = {
    [e]: (o) => {
      try {
        return o();
      } finally {
      }
    }
  };
  return ko() !== 0 && ((s = t[e](() => new Error().stack)) == null ? void 0 : s.includes(e)) === !0 ? t[e] : n[e];
}, Oo = /* @__PURE__ */ Co();
function Ke(e, t, n) {
  t === "__proto__" ? Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = n;
}
function $o(e, t) {
  for (const n of Reflect.ownKeys(t))
    Object.prototype.propertyIsEnumerable.call(t, n) && Ke(e, n, t[n]);
}
const we = "~effect/Effect", Be = "~effect/Exit", Io = {
  _A: pe,
  _E: pe,
  _R: pe
}, qt = `${we}/identifier`, C = `${we}/args`, L = `${we}/evaluate`, H = `${we}/successCont`, ce = `${we}/failureCont`, We = `${we}/ensureCont`, Ce = /* @__PURE__ */ Symbol.for("effect/Effect/Yield"), Gt = {
  pipe() {
    return Ne(this, arguments);
  },
  toJSON() {
    return {
      ...this
    };
  },
  toString() {
    return xe(this.toJSON(), {
      ignoreToString: !0,
      space: 2
    });
  },
  [Yt]() {
    return this.toJSON();
  }
}, Eo = {
  [we]: Io,
  ...Gt,
  [Symbol.iterator]() {
    return new tr(this);
  },
  toJSON() {
    return {
      _id: "Effect",
      op: this[qt],
      ...C in this ? {
        args: this[C]
      } : void 0
    };
  }
}, To = (e) => ne(e, Be), Ft = "~effect/Cause", wt = "~effect/Cause/Reason", nr = (e) => ne(e, Ft);
class je {
  constructor(t) {
    this[Ft] = Ft, this.reasons = t;
  }
  pipe() {
    return Ne(this, arguments);
  }
  toJSON() {
    return {
      _id: "Cause",
      failures: this.reasons.map((t) => t.toJSON())
    };
  }
  toString() {
    return `Cause(${xe(this.reasons)})`;
  }
  [Yt]() {
    return this.toJSON();
  }
  [re](t) {
    return nr(t) && this.reasons.length === t.reasons.length && this.reasons.every((n, r) => te(n, t.reasons[r]));
  }
  [ee]() {
    return Pt(this.reasons);
  }
}
const vn = /* @__PURE__ */ new WeakMap();
var Dn;
class Qt {
  constructor(t, n, r) {
    v(this, Dn);
    v(this, "annotations");
    v(this, "_tag");
    if (this[wt] = wt, this._tag = t, n !== ut && typeof r == "object" && r !== null && n.size > 0) {
      const s = vn.get(r);
      s && (n = new Map([...s, ...n])), vn.set(r, n);
    }
    this.annotations = n;
  }
  annotate(t, n) {
    if (t.mapUnsafe.size === 0) return this;
    const r = new Map(this.annotations);
    t.mapUnsafe.forEach((o, i) => {
      (n == null ? void 0 : n.overwrite) !== !0 && r.has(i) || r.set(i, o);
    });
    const s = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    return s.annotations = r, s;
  }
  pipe() {
    return Ne(this, arguments);
  }
  toString() {
    return xe(this);
  }
  [(Dn = wt, Yt)]() {
    return this.toString();
  }
}
const ut = /* @__PURE__ */ new Map();
class rr extends Qt {
  constructor(t, n = ut) {
    super("Fail", n, t), this.error = t;
  }
  toString() {
    return `Fail(${xe(this.error)})`;
  }
  toJSON() {
    return {
      _tag: "Fail",
      error: this.error
    };
  }
  [re](t) {
    return Zt(t) && te(this.error, t.error) && te(this.annotations, t.annotations);
  }
  [ee]() {
    return q(B(this._tag))(q(N(this.error))(N(this.annotations)));
  }
}
const Xt = (e) => new je(e), Po = (e, t) => {
  const n = /* @__PURE__ */ new Map(), r = [];
  for (const s of e.concat(t)) {
    const o = N(s), i = n.get(o);
    if (i === void 0)
      n.set(o, [s]);
    else {
      if (i.some((c) => te(c, s)))
        continue;
      i.push(s);
    }
    r.push(s);
  }
  return r;
}, lt = /* @__PURE__ */ K(2, (e, t) => {
  if (e.reasons.length === 0)
    return t;
  if (t.reasons.length === 0)
    return e;
  const n = new je(Po(e.reasons, t.reasons));
  return te(e, n) ? e : n;
}), Ao = (e) => new je([new rr(e)]);
class Mo extends Qt {
  constructor(t, n = ut) {
    super("Die", n, t), this.defect = t;
  }
  toString() {
    return `Die(${xe(this.defect)})`;
  }
  toJSON() {
    return {
      _tag: "Die",
      defect: this.defect
    };
  }
  [re](t) {
    return Fo(t) && te(this.defect, t.defect) && te(this.annotations, t.annotations);
  }
  [ee]() {
    return q(B(this._tag))(q(N(this.defect))(N(this.annotations)));
  }
}
const sr = (e) => new je([new Mo(e)]), Nt = /* @__PURE__ */ K((e) => nr(e[0]), (e, t, n) => t.mapUnsafe.size === 0 ? e : new je(e.reasons.map((r) => r.annotate(t, n)))), Zt = (e) => e._tag === "Fail", Fo = (e) => e._tag === "Die", or = (e) => e._tag === "Interrupt";
function No(e) {
  return Pe("Effect.evaluate: Not implemented");
}
const he = (e) => ({
  ...Eo,
  [qt]: e.op,
  [L]: e[L] ?? No,
  [H]: e[H],
  [ce]: e[ce],
  [We]: e[We]
}), Se = (e) => {
  const t = he(e), n = function(r) {
    this[C] = r;
  };
  return n.prototype = t, function(r) {
    return new n(r);
  };
}, ir = (e) => {
  const t = {
    [Be]: Be,
    _tag: e.op,
    get [e.prop]() {
      return this[C];
    },
    ...he(e),
    toString() {
      return `${e.op}(${xe(this[C])})`;
    },
    toJSON() {
      return {
        _id: "Exit",
        _tag: e.op,
        [e.prop]: this[C]
      };
    },
    [re](r) {
      return To(r) && r._tag === this._tag && te(this[C], r[C]);
    },
    [ee]() {
      return q(B(e.op), N(this[C]));
    }
  }, n = function(r) {
    this[C] = r;
  };
  return n.prototype = t, function(r) {
    return new n(r);
  };
}, X = /* @__PURE__ */ ir({
  op: "Success",
  prop: "value",
  [L](e) {
    const t = e.getCont(H);
    return t ? t[H](this[C], e, this) : e.yieldWith(this);
  }
}), cr = {
  key: "effect/Cause/StackTrace"
}, jo = {
  key: "effect/Cause/InterruptorStackTrace"
}, me = /* @__PURE__ */ ir({
  op: "Failure",
  prop: "cause",
  [L](e) {
    let t = this[C], n = !1;
    e.cache.stackFrame && (t = Nt(t, {
      mapUnsafe: /* @__PURE__ */ new Map([[cr.key, e.cache.stackFrame]])
    }), n = !0);
    let r = e.getCont(ce);
    const s = e._interruptedCause;
    if (s && e.interruptible) {
      let o = !1;
      for (; r && e.interruptible; )
        o || (o = qt in r), r = e.getCont(ce);
      o && (t = Xt(t.reasons.filter((i) => i._tag !== "Fail"))), t = lt(t, s), n = !0;
    }
    return r ? r[ce](t, e, n ? void 0 : this) : e.yieldWith(n ? me(t) : this);
  }
}), en = (e) => me(Ao(e)), Pe = (e) => me(sr(e)), nt = /* @__PURE__ */ Se({
  op: "WithFiber",
  [L](e) {
    return this[C](e);
  }
}), Lo = /* @__PURE__ */ function() {
  class e extends globalThis.Error {
  }
  const t = /* @__PURE__ */ he({
    op: "YieldableError",
    [L]() {
      return en(this);
    }
  });
  return delete t.toString, Object.assign(e.prototype, t), e;
}(), Ro = /* @__PURE__ */ function() {
  const e = /* @__PURE__ */ Symbol.for("effect/Data/Error/plainArgs");
  return class extends Lo {
    constructor(n) {
      super(n == null ? void 0 : n.message, n != null && n.cause ? {
        cause: n.cause
      } : void 0), n && ($o(this, n), Object.defineProperty(this, e, {
        value: n,
        enumerable: !1
      }));
    }
    toJSON() {
      return {
        ...this[e],
        ...this
      };
    }
  };
}(), Uo = (e) => {
  class t extends Ro {
    constructor() {
      super(...arguments);
      v(this, "_tag", e);
    }
  }
  return t.prototype.name = e, t;
}, Do = (e) => he({
  op: e.label,
  [L]: e.evaluate
}), ar = "~effect/Option", ur = {
  [ar]: {
    _A: (e) => e
  },
  ...Gt,
  [Symbol.iterator]() {
    return new tr(this);
  }
}, zo = /* @__PURE__ */ Object.defineProperty(/* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(ur), {
  _tag: "Some",
  _op: "Some",
  [re](e) {
    return lr(e) && Wo(e) && te(this.value, e.value);
  },
  [ee]() {
    return q(N(this._tag))(N(this.value));
  },
  toString() {
    return `some(${xe(this.value)})`;
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag,
      value: er(this.value)
    };
  }
}), "valueOrUndefined", {
  get() {
    return this.value;
  }
}), Vo = /* @__PURE__ */ N("None"), Ko = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(ur), {
  _tag: "None",
  _op: "None",
  valueOrUndefined: void 0,
  [re](e) {
    return lr(e) && Bo(e);
  },
  [ee]() {
    return Vo;
  },
  toString() {
    return "none()";
  },
  toJSON() {
    return {
      _id: "Option",
      _tag: this._tag
    };
  }
}), lr = (e) => ne(e, ar), Bo = (e) => e._tag === "None", Wo = (e) => e._tag === "Some", Ho = /* @__PURE__ */ Object.create(Ko), dr = function(e) {
  this.value = e;
};
dr.prototype = zo;
const Jo = (e) => new dr(e), fr = () => Ho, hr = Jo, xn = "~effect/Context/Service", Yo = function() {
  function e() {
  }
  const t = e;
  Object.setPrototypeOf(t, qo);
  const n = (r, s) => (t.key = r, s != null && s.defaultValue && (t[jt] = jt, t.defaultValue = s.defaultValue), s != null && s.make && (t.make = s.make), s != null && s.fiberCached && mr.add(r), t);
  return arguments.length > 0 ? n(arguments[0], arguments[1]) : n;
}, qo = {
  [xn]: xn,
  .../* @__PURE__ */ Do({
    label: "Service",
    evaluate(e) {
      return X(Q(e.context, this));
    }
  }),
  toJSON() {
    return {
      _id: "Service",
      key: this.key
    };
  },
  of(e) {
    return e;
  },
  context(e) {
    return xr(this, e);
  },
  use(e) {
    return nt((t) => e(Q(t.context, this)));
  },
  useSync(e) {
    return nt((t) => X(e(Q(t.context, this))));
  }
}, mr = /* @__PURE__ */ new Set(), jt = "~effect/Context/Reference", gr = "~effect/Context", Go = 8, Qo = 8, Lt = (e, t, n, r) => {
  const s = Object.create(Xo);
  return s.cacheRoot = e ?? s, s.base = t, s.overlay = n, s.depth = r, s._flat = void 0, s.baseHits = 0, s;
}, pr = (e, t) => {
  t && (pr(e, t.parent), e.set(t.key, t.value));
}, br = (e) => {
  if (e._flat) return e._flat;
  if (!e.overlay) return e._flat = e.base;
  const t = new Map(e.base);
  return pr(t, e.overlay), e._flat = t;
}, tn = /* @__PURE__ */ Symbol(), yr = (e, t) => {
  const n = e;
  for (let s = n.overlay; s; s = s.parent)
    if (s.key === t) return s.value;
  const r = n.base.get(t);
  return r === void 0 && !n.base.has(t) ? tn : (n.overlay && ++n.baseHits >= n.base.size && n.baseHits >= Qo && (n.base = br(n), n.overlay = void 0, n.depth = 0), r);
}, nn = (e) => Lt(void 0, e, void 0, 0), Xo = {
  get mapUnsafe() {
    return br(this);
  },
  ...Gt,
  [gr]: {
    _Services: (e) => e
  },
  toJSON() {
    return {
      _id: "Context",
      services: Array.from(this.mapUnsafe).map(([e, t]) => ({
        key: e,
        value: t
      }))
    };
  },
  [re](e) {
    if (!ei(e)) return !1;
    const t = this.mapUnsafe, n = e.mapUnsafe;
    if (t.size !== n.size) return !1;
    for (const [r, s] of t)
      if (!n.has(r) || !te(s, n.get(r))) return !1;
    return !0;
  },
  [ee]() {
    return Qn(this.mapUnsafe.size);
  }
}, Zo = (e, t) => e.cacheRoot === t.cacheRoot, ei = (e) => ne(e, gr), ti = (e) => !!e[jt], vr = () => ni, ni = /* @__PURE__ */ nn(/* @__PURE__ */ new Map()), xr = (e, t) => nn(/* @__PURE__ */ new Map([[e.key, t]])), ri = /* @__PURE__ */ K(3, (e, t, n) => si(e, t.key, n)), si = (e, t, n) => {
  const r = e, s = mr.has(t) ? void 0 : r.cacheRoot;
  if (r.depth >= Go) {
    const o = new Map(r.mapUnsafe);
    return o.set(t, n), Lt(s, o, void 0, 0);
  }
  return Lt(s, r.base, {
    key: t,
    value: n,
    parent: r.overlay
  }, r.depth + 1);
}, St = (e, t) => {
  const n = yr(e, t);
  return n === tn ? void 0 : n;
}, oi = /* @__PURE__ */ K(2, (e, t) => {
  const n = yr(e, t.key);
  if (n === tn) {
    if (ti(t)) return ii(t);
    throw ci(t);
  }
  return n;
}), Q = oi, _t = "~effect/Context/defaultValue", ii = (e) => _t in e ? e[_t] : e[_t] = e.defaultValue(), ci = (e) => {
  const t = new Error(`Service not found${e.key ? `: ${String(e.key)}` : ""}`);
  if (t.stack) {
    const n = t.stack.split(`
`);
    n.splice(1, 3), t.stack = n.join(`
`);
  }
  return t;
}, _e = Yo, ai = (e) => e.length > 0, wr = /* @__PURE__ */ K(2, (e, t) => [...e, t]), ui = ai, Sr = () => [], _r = /* @__PURE__ */ _e("effect/Scheduler", {
  fiberCached: !0,
  defaultValue: () => new Or()
}), kr = (e) => {
  let t = !1;
  return Promise.resolve().then(() => {
    t || e();
  }), () => {
    t = !0;
  };
}, li = "setImmediate" in globalThis ? (e) => {
  const t = globalThis.setImmediate(e);
  return () => globalThis.clearImmediate(t);
} : (e) => {
  const t = setTimeout(e, 0);
  return () => clearTimeout(t);
}, Cr = (e) => {
  try {
    return li(e);
  } catch {
    return kr(e);
  }
};
class di {
  constructor() {
    v(this, "buckets", []);
  }
  scheduleTask(t, n) {
    const r = this.buckets, s = r.length;
    let o, i = 0;
    for (; i < s && !(r[i][0] > n); i++)
      o = r[i];
    o && o[0] === n ? o[1].push(t) : i === s ? r.push([n, [t]]) : r.splice(i, 0, [n, [t]]);
  }
  drain() {
    const t = this.buckets;
    return this.buckets = [], t;
  }
}
class Or {
  constructor(t = "async", n) {
    v(this, "executionMode");
    v(this, "setImmediate");
    this.executionMode = t, this.setImmediate = n ?? (t === "sync" ? kr : Cr);
  }
  /**
   * Returns whether the fiber has reached its operation budget and should yield.
   *
   * **When to use**
   *
   * Use to decide whether a fiber should yield after consuming its current
   * operation budget.
   *
   * @since 2.0.0
   */
  shouldYield(t) {
    return t.currentOpCount >= t.cache.maxOpsBeforeYield;
  }
  /**
   * Creates a dispatcher that schedules work through this scheduler.
   *
   * **When to use**
   *
   * Use when you need a standalone dispatcher from a scheduler instance, for
   * example in tests that enqueue tasks and then flush them deterministically.
   *
   * @since 4.0.0
   */
  makeDispatcher() {
    return new fi(this.setImmediate);
  }
}
class fi {
  constructor(t = Cr) {
    v(this, "tasks", /* @__PURE__ */ new di());
    v(this, "running");
    v(this, "setImmediate");
    /**
     * @since 2.0.0
     */
    v(this, "afterScheduled", () => {
      this.running = void 0, this.runTasks();
    });
    this.setImmediate = t;
  }
  /**
   * @since 2.0.0
   */
  scheduleTask(t, n) {
    this.tasks.scheduleTask(t, n), this.running === void 0 && (this.running = this.setImmediate(this.afterScheduled));
  }
  /**
   * @since 2.0.0
   */
  runTasks() {
    const t = this.tasks.drain();
    for (let n = 0; n < t.length; n++) {
      const r = t[n][1];
      for (let s = 0; s < r.length; s++)
        r[s]();
    }
  }
  /**
   * @since 2.0.0
   */
  flush() {
    for (; this.tasks.buckets.length > 0; )
      this.running !== void 0 && (this.running(), this.running = void 0), this.runTasks();
  }
}
const hi = /* @__PURE__ */ _e("effect/Scheduler/MaxOpsBeforeYield", {
  fiberCached: !0,
  defaultValue: () => 2048
}), mi = /* @__PURE__ */ _e("effect/Scheduler/PreventSchedulerYield", {
  fiberCached: !0,
  defaultValue: () => !1
}), gi = "effect/Tracer/ParentSpan", pi = "effect/Tracer", bi = "effect/Metric/FiberRuntimeMetrics", yi = /* @__PURE__ */ _e("effect/References/CurrentStackFrame", {
  fiberCached: !0,
  defaultValue: qn
}), vi = /* @__PURE__ */ _e("effect/References/TracerEnabled", {
  fiberCached: !0,
  defaultValue: eo
}), xi = /* @__PURE__ */ _e("effect/References/CurrentLogLevel", {
  fiberCached: !0,
  defaultValue: () => "Info"
}), wi = /* @__PURE__ */ _e("effect/References/MinimumLogLevel", {
  fiberCached: !0,
  defaultValue: () => "Info"
});
class Si extends Qt {
  constructor(t, n = ut) {
    super("Interrupt", n, "Interrupted"), this.fiberId = t;
  }
  toString() {
    return `Interrupt(${this.fiberId})`;
  }
  toJSON() {
    return {
      _tag: "Interrupt",
      fiberId: this.fiberId
    };
  }
  [re](t) {
    return or(t) && this.fiberId === t.fiberId && this.annotations === t.annotations;
  }
  [ee]() {
    return q(B(`${this._tag}:${this.fiberId}`))(Tt(this.annotations));
  }
}
const _i = (e) => new je([new Si(e)]), ki = (e) => e.reasons.some(or), Ci = /* @__PURE__ */ K(2, (e, t) => {
  let n = !1;
  const r = e.reasons.map((s) => Zt(s) ? (n = !0, new rr(t(s.error), s.annotations)) : s);
  return n ? Xt(r) : e;
}), Oi = "~effect/Fiber", $i = {
  _A: pe,
  _E: pe
}, Ii = {
  id: 0
}, wn = /* @__PURE__ */ (() => {
  var e, t, n;
  try {
    return (n = (t = (e = globalThis.process) == null ? void 0 : e.getBuiltinModule) == null ? void 0 : t.call(e, "node:async_hooks")) == null ? void 0 : n.AsyncResource;
  } catch {
    return;
  }
})(), $r = () => wn === void 0 ? void 0 : new wn("effect/Fiber"), Ei = () => globalThis[ze];
class Ir {
  constructor(t, n = !0) {
    var r;
    this.setContext(t), this.id = ++Ii.id, this.currentOpCount = 0, this.interruptible = n, this._stack = [], this._observers = void 0, this._exit = void 0, this._children = void 0, this._interruptedCause = void 0, this._yielded = void 0, this._running = !1, this._deferredInterrupt = !1, this._parent = void 0, this._asyncContext = void 0, (r = this.cache.runtimeMetrics) == null || r.recordFiberStart(this.context);
  }
  get [Oi]() {
    return $i;
  }
  get currentDispatcher() {
    return this._dispatcher ?? (this._dispatcher = this.cache.scheduler.makeDispatcher());
  }
  getRef(t) {
    return Q(this.context, t);
  }
  addObserver(t) {
    return this._exit ? (t(this._exit), to) : (this._observers === void 0 ? this._observers = [t] : this._observers.push(t), () => this.removeObserver(t));
  }
  removeObserver(t) {
    if (this._exit || this._observers === void 0) return;
    const n = this._observers.indexOf(t);
    n >= 0 && this._observers.splice(n, 1);
  }
  interruptUnsafe(t, n) {
    if (this._exit)
      return;
    let r = _i(t);
    this.cache.stackFrame && (r = Nt(r, xr(cr, this.cache.stackFrame))), n && (r = Nt(r, n)), this._interruptedCause = this._interruptedCause ? lt(this._interruptedCause, r) : r, this.interruptible && (this._running ? this._deferredInterrupt = !0 : this.evaluate(ae(this._interruptedCause)));
  }
  pollUnsafe() {
    return this._exit;
  }
  evaluate(t) {
    var r, s;
    if (this._exit)
      return;
    if (this._asyncContext !== void 0) {
      const o = this._asyncContext;
      return this._asyncContext = void 0, o.runInAsyncScope(this.evaluate, this, t);
    } else if (this._yielded !== void 0) {
      const o = this._yielded;
      this._yielded = void 0, o();
    }
    const n = this.runLoop(t);
    if (n === Ce) {
      this._asyncContext = $r();
      return;
    }
    if (this._exit = n, (r = this.cache.runtimeMetrics) == null || r.recordFiberEnd(this.context, this._exit), this._parent && ((s = this._parent._children) == null || s.delete(this), this._parent = void 0), this._observers !== void 0) {
      const o = this._observers;
      this._observers = void 0;
      for (let i = 0; i < o.length; i++)
        o[i](n);
    }
    this._stack.length = 0, this._children = void 0, this.context = vr();
  }
  runLoop(t) {
    const n = globalThis[ze];
    globalThis[ze] = this;
    const r = this._running;
    this._running = !0;
    let s = !1, o = t;
    this.currentOpCount = 0;
    try {
      for (; ; ) {
        this._deferredInterrupt && (this._deferredInterrupt = !1, o = ae(this._interruptedCause)), this.currentOpCount++;
        const i = this.cache;
        if (!s && !i.preventYield && i.scheduler.shouldYield(this)) {
          s = !0;
          const c = o;
          o = de(Li, () => c);
        }
        if (o = i.tracerContext ? i.tracerContext(o, this) : o[L](this), o === Ce) {
          const c = this._yielded;
          if (Be in c)
            return this._deferredInterrupt = !1, this._yielded = void 0, c;
          if (this._deferredInterrupt) {
            this._yielded = void 0, c();
            continue;
          }
          return Ce;
        }
      }
    } catch (i) {
      return ne(o, L) ? this.runLoop(Pe(i)) : Pe(`Fiber.runLoop: Not a valid effect: ${String(o)}`);
    } finally {
      this._running = r, globalThis[ze] = n;
    }
  }
  getCont(t) {
    if (this._deferredInterrupt)
      return this._deferredInterrupt = !1, Pi;
    for (; ; ) {
      const n = this._stack.pop();
      if (!n) return;
      const r = n[We];
      if (r !== void 0) {
        const s = r.call(n, this);
        if (s)
          return s[t] = s, s;
      }
      if (n[t]) return n;
    }
  }
  // Passes a success value straight to the next continuation instead of
  // returning an Exit for the run loop to unwrap. Each call counts as an
  // operation, and every `maxInlineSteps`th call returns an Exit instead, so
  // continuations calling continuations never nest deeper than that.
  succeedWith(t) {
    if (!(++this.currentOpCount & Ai - 1))
      return X(t);
    const n = this.getCont(H);
    return n ? n[H](t, this) : this.yieldWith(X(t));
  }
  yieldWith(t) {
    return this._yielded = t, Ce;
  }
  children() {
    return this._children ?? (this._children = /* @__PURE__ */ new Set());
  }
  pipe() {
    return Ne(this, arguments);
  }
  setContext(t) {
    var o;
    const n = this.context;
    if (this.context = t, n !== void 0 && Zo(n, t)) return;
    const r = t.cacheRoot, s = r._fiberCache ?? (r._fiberCache = Ti(t));
    ((o = this.cache) == null ? void 0 : o.scheduler) !== s.scheduler && (this._dispatcher = void 0), this.cache = s;
  }
  get currentSpanLocal() {
    const t = this.cache.span;
    return (t == null ? void 0 : t._tag) === "Span" ? t : void 0;
  }
}
const Ti = (e) => {
  const t = St(e, pi);
  return {
    scheduler: Q(e, _r),
    tracer: t,
    tracerContext: t ? t.context : void 0,
    tracerEnabled: Q(e, vi),
    span: St(e, gi),
    logLevel: Q(e, xi),
    minimumLogLevel: Q(e, wi),
    stackFrame: Q(e, yi),
    runtimeMetrics: St(e, bi),
    maxOpsBeforeYield: Q(e, hi),
    preventYield: Q(e, mi)
  };
}, Pi = {
  [H](e, t) {
    return ae(t._interruptedCause);
  },
  [ce](e, t) {
    return ae(t._interruptedCause);
  }
}, Ai = 32, Er = (e) => {
  if (!e.cache.stackFrame) return;
  const t = /* @__PURE__ */ new Map();
  return t.set(jo.key, e.cache.stackFrame), nn(t);
}, Mi = (e) => Pr((t) => {
  const n = e[Symbol.iterator](), r = [];
  let s;
  function o() {
    let i = n.next();
    for (; !i.done; ) {
      if (i.value._exit) {
        r.push(i.value._exit), i = n.next();
        continue;
      }
      s = i.value.addObserver((c) => {
        r.push(c), o();
      });
      return;
    }
    t(Je(r));
  }
  return o(), Ni(() => s == null ? void 0 : s());
}), Sn = (e) => nt((t) => {
  const n = Er(t);
  let r = Sr();
  for (const s of e)
    s.interruptUnsafe(t.id, n), r.push(s);
  return Yi(Mi(r));
}), Je = X, ae = me, Fi = en, Ni = /* @__PURE__ */ Se({
  op: "Sync",
  [L](e) {
    const t = this[C](), n = e.getCont(H);
    return n ? n[H](t, e) : e.yieldWith(X(t));
  }
}), rt = /* @__PURE__ */ Se({
  op: "Suspend",
  [L](e) {
    return this[C]();
  }
}), ji = /* @__PURE__ */ Se({
  op: "Yield",
  [L](e) {
    let t = !1;
    return e.currentDispatcher.scheduleTask(() => {
      t || e.evaluate(Ae);
    }, this[C] ?? 0), e.yieldWith(() => {
      t = !0;
    });
  }
}), Li = /* @__PURE__ */ ji(0), Ri = (e) => rt(() => ae(e())), Tr = (e) => Pe(e), Le = /* @__PURE__ */ Je(void 0), Ui = /* @__PURE__ */ function() {
  const e = /* @__PURE__ */ he({
    op: "Async",
    [L](n) {
      let r = !1, s = !1;
      const o = this.withSignal ? new AbortController() : void 0, i = this.register.call(n.cache.scheduler, (c) => {
        r || (r = !0, s ? n.evaluate(c) : s = c);
      }, o == null ? void 0 : o.signal);
      return s !== !1 ? s : (s = !0, n._yielded = () => {
        r = !0;
      }, o === void 0 && i === void 0 || n._stack.push(Di(() => (r = !0, o == null || o.abort(), i ?? Ae))), Ce);
    }
  }), t = function(n, r) {
    this.register = n, this.withSignal = r;
  };
  return t.prototype = e, function(n, r) {
    return new t(n, r);
  };
}(), Di = /* @__PURE__ */ Se({
  op: "AsyncFinalizer",
  [We](e) {
    e.interruptible && (e.interruptible = !1, e._stack.push(Lr));
  },
  [ce](e, t) {
    return ki(e) ? de(tc(me(e), this[C]()), () => ae(e)) : ae(e);
  }
}), Pr = (e) => Ui(e, e.length >= 2), zi = (e, t) => Object.defineProperty(t, "length", {
  value: e,
  configurable: !0
}), Vi = (e, ...t) => zi(e.length, t.length === 0 ? function() {
  return _n(() => e.apply(this, arguments));
} : function() {
  let n = _n(() => e.apply(this, arguments));
  for (const r of t)
    n = r(n, ...arguments);
  return n;
}), _n = (e) => {
  try {
    const t = e();
    let n;
    for (; ; ) {
      const r = t.next(n);
      if (r.done)
        return Je(r.value);
      const s = r.value;
      if (s && s._tag === "Success") {
        n = s.value;
        continue;
      } else {
        if (s && s._tag === "Failure")
          return r.value;
        {
          let o = !0;
          return rt(() => o ? (o = !1, de(r.value, (i) => kn(t, i))) : rt(() => kn(e())));
        }
      }
    }
  } catch (t) {
    return Tr(t);
  }
}, kn = /* @__PURE__ */ function() {
  const e = /* @__PURE__ */ he({
    op: "Iterator",
    [H](n, r) {
      const s = this.iterator;
      for (; ; ) {
        const o = s.next(n);
        if (o.done) return Je(o.value);
        if (j(o.value)) {
          if (o.value._tag === "Failure")
            return o.value;
        } else return r._stack.push(this), o.value;
        n = o.value.value;
      }
    },
    [L](n) {
      return this[H](this.initial, n);
    }
  }), t = function(n, r) {
    this.iterator = n, this.initial = r;
  };
  return t.prototype = e, function(n, r) {
    return new t(n, r);
  };
}(), Ar = function(e) {
  return e._stack.push(this), this[C];
}, Ki = /* @__PURE__ */ he({
  op: "OnSuccess",
  [L]: Ar
}), dt = function(e, t, n) {
  this[C] = e, this[H] = t, this.payload = n;
};
dt.prototype = Ki;
const Bi = function() {
  return this.payload;
}, Wi = /* @__PURE__ */ (() => {
  var n;
  const e = "~effect/Effect/stackProbe";
  return ((n = {
    [e]: function() {
      return new Error().stack;
    }
  }[e]()) == null ? void 0 : n.includes("[as " + e + "]")) === !0;
})(), Hi = function(e, t) {
  const n = this.payload;
  return t.succeedWith(Wi ? n(e) : Oo(() => n(e)));
}, Ji = function(e) {
  const t = this.payload;
  return t(e);
}, Yi = (e) => new dt(e, Bi, Ae), de = /* @__PURE__ */ K(2, (e, t) => new dt(e, Ji, t)), j = (e) => e[Be] !== void 0, qi = /* @__PURE__ */ K(2, (e, t) => j(e) ? e._tag === "Success" ? t(e.value) : e : de(e, t)), Gi = /* @__PURE__ */ K(2, (e, t) => new dt(e, Hi, t)), Qi = /* @__PURE__ */ K(2, (e, t) => j(e) ? Xi(e, t) : Gi(e, t)), Mr = (e) => e._tag === "Success", Ae = /* @__PURE__ */ X(void 0), Xi = /* @__PURE__ */ K(2, (e, t) => e._tag === "Success" ? X(t(e.value)) : e), Fr = /* @__PURE__ */ K(2, (e, t) => new Nr(e, t.length !== 1 ? (n) => t(n) : t)), Zi = /* @__PURE__ */ he({
  op: "OnFailure",
  [L]: Ar
}), Nr = function(e, t) {
  this[C] = e, this[ce] = t;
};
Nr.prototype = Zi;
const jr = (e) => j(e) ? X(e) : ec(e), ec = /* @__PURE__ */ Se({
  op: "Exit",
  [L](e) {
    return e._stack.push(this), this[C];
  },
  [H](e, t, n) {
    return t.succeedWith(n ?? X(e));
  },
  [ce](e, t, n) {
    return t.succeedWith(n ?? me(e));
  }
}), tc = (e, t) => Mr(e) ? t : Fr(t, (n) => ae(lt(e.cause, n))), nc = (e) => nt((t) => (t.interruptible && (t.interruptible = !1, t._stack.push(Lr)), e)), rc = /* @__PURE__ */ Se({
  op: "SetInterruptible",
  [We](e) {
    if (e.interruptible = this[C], e._interruptedCause && e.interruptible)
      return () => ae(e._interruptedCause);
  }
}), Lr = /* @__PURE__ */ rc(!0), Cn = (e) => e === "unbounded" ? Number.POSITIVE_INFINITY : Math.max(1, e ?? 1), Rr = () => (e) => {
  const t = e.onItem, n = e.step, r = (o, i, c, g, m) => de(jr(m), (a) => n(o, i[c], a, c) ?? s(o, i, c + 1, g) ?? Le), s = (o, i, c = 0, g = i.length) => {
    for (; c < g; c++) {
      const m = i[c], a = t(o, m, c);
      if (!j(a))
        return r(o, i, c, g, a);
      const d = n(o, m, a, c);
      if (d) return d._tag === "Failure" ? d : void 0;
    }
  };
  return s;
}, sc = (e) => {
  const t = e.onItem, n = e.step;
  return (r, s, o) => {
    let i = 0;
    const c = o.end ?? s.length, g = o.concurrency;
    let m = !1, a, d, f, b, w;
    const x = (h) => {
      const u = Pe(h);
      return b = u, m = !0, d && d.size > 0 ? de(nc(Sn(Array.from(d))), () => b ?? u) : u;
    }, S = () => {
      let h = !1;
      for (; !b && i < c; i++) {
        const u = s[i], p = w ?? t(r, u, i);
        if (j(p)) {
          if (b = n(r, u, p, i), b) break;
        } else if (a) {
          w = void 0;
          const l = oc(a, p, !0, !0, "inherit");
          if (l._exit) {
            if (b = n(r, u, l._exit, i), b) break;
            continue;
          }
          d.add(l);
          const y = i;
          if (l.addObserver((k) => {
            d.delete(l);
            try {
              if (b) {
                if (k._tag === "Failure") {
                  const $ = k.cause.reasons.filter((E) => E._tag !== "Interrupt");
                  if ($.length > 0) {
                    const E = Xt($);
                    b = me(b._tag === "Failure" ? lt(b.cause, E) : E);
                  }
                }
              } else {
                const $ = n(r, u, k, y);
                $ && (b = $, S());
              }
              if (h) {
                const $ = S();
                $ && f($);
              } else m && d.size === 0 && f(b ?? Le);
            } catch ($) {
              f(x($));
            }
          }), d.size < g) continue;
          h = !0, i++;
          return;
        } else
          return Pr((l) => {
            a = Ei(), d = /* @__PURE__ */ new Set(), w = p, f = l;
            let y;
            try {
              y = S();
            } catch (k) {
              return l(x(k));
            }
            return y ? l(y) : rt(() => (b ?? (b = Ae), de(d ? Sn(d) : Le, () => (b == null ? void 0 : b._tag) === "Failure" ? b : Le)));
          });
      }
      if (m = !0, b) {
        if (d && d.size > 0) {
          const u = Er(a);
          d.forEach((p) => p.interruptUnsafe(a.id, u));
          return;
        }
        if (f || b._tag === "Failure")
          return b;
      } else if (f)
        if (d)
          d.size === 0 && f(Le);
        else return Ae;
    };
    return S();
  };
}, Ur = () => (e) => sc(e), oc = (e, t, n = !1, r = !1, s = !1) => {
  const o = e, i = s === "inherit" ? o.interruptible : !s, c = new Ir(o.context, i);
  return n ? c.evaluate(t) : (c._asyncContext = $r(), o.currentDispatcher.scheduleTask(() => c.evaluate(t), 0)), !r && !c._exit && (o.children().add(c), c._parent = o), c;
}, ic = (e) => (t, n) => {
  const r = new Ir(n != null && n.scheduler ? ri(e, _r, n.scheduler) : e, (n == null ? void 0 : n.uninterruptible) !== !0);
  if (r.evaluate(t), r._exit) return r;
  if (n != null && n.signal)
    if (n.signal.aborted)
      r.interruptUnsafe();
    else {
      const s = () => r.interruptUnsafe();
      n.signal.addEventListener("abort", s, {
        once: !0
      }), r.addObserver(() => n.signal.removeEventListener("abort", s));
    }
  return n != null && n.onFiberStart && n.onFiberStart(r), r;
}, cc = (e) => {
  const t = ic(e);
  return (n) => {
    var o;
    if (j(n)) return n;
    const r = new Or("sync"), s = t(n, {
      scheduler: r
    });
    return (o = s._dispatcher) == null || o.flush(), s._exit ?? Pe(new uc(s));
  };
}, ac = /* @__PURE__ */ cc(/* @__PURE__ */ vr()), On = "~effect/Cause/AsyncFiberError";
var zn, Vn;
class uc extends (Vn = /* @__PURE__ */ Uo("AsyncFiberError"), zn = On, Vn) {
  constructor(n) {
    super({
      message: "An asynchronous Effect was executed with Effect.runSync",
      fiber: n
    });
    v(this, zn, On);
  }
}
const lc = Zt, dc = sr, Dr = Ci, fc = X, zr = me, ft = en, Re = Ae, Vr = Mr, Me = Je, V = Fi, hc = Ri, mc = Tr, Oe = de, Ge = jr, Kr = Fr, Br = ac, gc = Qi, ue = qi, pc = Vi, bc = "~structural", yc = "~sentinels", vc = "~constructor", O = /* @__PURE__ */ Symbol(), Y = fc, fe = /* @__PURE__ */ Y(O), F = /* @__PURE__ */ Y(O), Qe = (e) => e === O ? fr() : hr(e), Wr = (e) => e._tag === "None" ? fe : Y(e.value), Ve = "~effect/SchemaIssue/Issue";
function xc(e) {
  return ne(e, Ve) && e[Ve] === Ve;
}
var Kn;
Kn = Ve;
class se {
  constructor(t, n) {
    v(this, Kn, Ve);
    (n == null ? void 0 : n.reportInput) === !0 && t !== O && (this.input = t);
  }
}
const wc = class extends se {
  constructor(t, n, r, s) {
    super(r, s);
    v(this, "_tag", "Filter");
    /**
     * The filter that failed.
     */
    v(this, "filter");
    /**
     * The issue that occurred.
     */
    v(this, "issue");
    this.filter = t, this.issue = n;
  }
}, Sc = class extends se {
  constructor(t, n, r, s) {
    super(r, s);
    v(this, "_tag", "Encoding");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    /**
     * The issue that occurred.
     */
    v(this, "issue");
    this.ast = t, this.issue = n;
  }
}, st = class extends se {
  constructor(t, n) {
    super();
    v(this, "_tag", "Pointer");
    /**
     * The path to the location in the input that caused the issue.
     */
    v(this, "path");
    /**
     * The issue that occurred.
     */
    v(this, "issue");
    this.path = t, this.issue = n;
  }
}, _c = class extends se {
  constructor(t) {
    super();
    v(this, "_tag", "MissingKey");
    /**
     * The metadata for the issue.
     */
    v(this, "annotations");
    this.annotations = t;
  }
}, kc = class extends se {
  constructor(t, n, r) {
    super(n, r);
    v(this, "_tag", "UnexpectedKey");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    this.ast = t;
  }
}, oe = class extends se {
  constructor(t, n, r, s) {
    super(r, s);
    v(this, "_tag", "Composite");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    /**
     * The issues that occurred.
     */
    v(this, "issues");
    this.ast = t, this.issues = n;
  }
}, ot = class extends se {
  constructor(t, n, r) {
    super(n, r);
    v(this, "_tag", "InvalidType");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    this.ast = t;
  }
}, Cc = class extends se {
  constructor(t, n, r) {
    super(n, r);
    v(this, "_tag", "InvalidValue");
    /**
     * The metadata for the issue.
     */
    v(this, "annotations");
    this.annotations = t;
  }
}, ht = class extends se {
  constructor(t, n, r, s) {
    super(r, s);
    v(this, "_tag", "AnyOf");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    /**
     * The issues that occurred.
     */
    v(this, "issues");
    this.ast = t, this.issues = n;
  }
}, Oc = class extends se {
  constructor(t, n, r, s) {
    super(r, s);
    v(this, "_tag", "OneOf");
    /**
     * The schema that caused the issue.
     */
    v(this, "ast");
    /**
     * The schemas that were successful.
     */
    v(this, "successes");
    this.ast = t, this.successes = n;
  }
};
function mt(e) {
  let t;
  for (const n of e.reasons) {
    if (!lc(n) || !xc(n.error))
      return;
    t ?? (t = n.error);
  }
  return t;
}
function rn(e, t) {
  const n = mt(e);
  if (n === void 0)
    throw new Error(t, {
      cause: e
    });
  return n;
}
function ke(e) {
  return (t) => t._tag === e;
}
const Hr = /* @__PURE__ */ ke("Declaration"), $c = /* @__PURE__ */ ke("Never"), Fe = /* @__PURE__ */ ke("Literal"), Rt = /* @__PURE__ */ ke("UniqueSymbol"), Ic = /* @__PURE__ */ ke("Arrays"), Ec = /* @__PURE__ */ ke("Objects"), Jr = /* @__PURE__ */ ke("Suspend"), Ut = class {
  constructor(e, t) {
    v(this, "to");
    v(this, "transformation");
    this.to = e, this.transformation = t;
  }
}, sn = {}, $n = class {
  constructor(e, t, n = void 0, r = void 0) {
    v(this, "isOptional");
    v(this, "isMutable");
    /** Used for constructor default values (e.g. `withConstructorDefault` API) */
    v(this, "constructorDefault");
    v(this, "annotations");
    this.isOptional = e, this.isMutable = t, this.constructorDefault = n, this.annotations = r;
  }
}, In = "~effect/Schema";
var Bn;
Bn = In;
class Ye {
  constructor(t = void 0, n = void 0, r = void 0, s = void 0) {
    v(this, Bn, In);
    v(this, "annotations");
    v(this, "checks");
    v(this, "encoding");
    v(this, "context");
    this.annotations = t, this.checks = n, this.encoding = r, this.context = s;
  }
  toString() {
    return `<${this._tag}>`;
  }
}
const Tc = class extends Ye {
  constructor() {
    super(...arguments);
    v(this, "_tag", "Null");
  }
  /** @internal */
  getParser() {
    return Xc(this, null);
  }
  /** @internal */
  getExpected() {
    return "null";
  }
}, Pc = /* @__PURE__ */ new Tc(), Ac = class extends Ye {
  constructor() {
    super(...arguments);
    v(this, "_tag", "Unknown");
  }
  /** @internal */
  getParser() {
    return an(this, io);
  }
  /** @internal */
  getExpected() {
    return "unknown";
  }
}, En = /* @__PURE__ */ new Ac(), Mc = class extends Ye {
  constructor() {
    super(...arguments);
    v(this, "_tag", "String");
  }
  /** @internal */
  getParser() {
    return an(this, so);
  }
  /** @internal */
  matchPart(n, r) {
    const s = this.checks;
    return s && !r.disableChecks && Ie(s, n, void 0, this, r) ? void 0 : n;
  }
  /** @internal */
  getExpected() {
    return "string";
  }
}, Ue = /* @__PURE__ */ new Mc(), Dt = (e, t, n, r) => {
  if (r.cause.reasons.length === 0)
    return r;
  const s = mt(r.cause);
  if (s === void 0)
    return zr(Dr(r.cause, (i) => new oe(t, [new st([n], i)], e.input, e.options)));
  const o = new st([n], s);
  if (e.options.errors === "all")
    e.issues ? e.issues.push(o) : e.issues = [o];
  else
    return ft(new oe(t, [o], e.input, e.options));
};
function kt(e, t, n = sn) {
  let r, s;
  function o(i) {
    switch (i._tag) {
      case "String":
      case "TemplateLiteral":
        return (r ?? (r = Object.keys(e))).filter((c) => i.matchPart(c, n) !== void 0);
      case "Number":
        return (r ?? (r = Object.keys(e))).filter((c) => i.matchKey(c, n) !== void 0);
      case "Symbol":
        return (s ?? (s = Object.getOwnPropertySymbols(e))).filter((c) => Object.prototype.propertyIsEnumerable.call(e, c) && i.matchKey(c, n) !== void 0);
      case "Union":
        return [...new Set(i.types.flatMap(o))];
      default:
        return [];
    }
  }
  return o(un(as(t)));
}
const Yr = class {
  constructor(e, t) {
    v(this, "name");
    v(this, "type");
    this.name = e, this.type = t;
  }
};
function qr(e) {
  switch (e._tag) {
    case "String":
    case "Number":
    case "Symbol":
    case "TemplateLiteral":
      return !0;
    case "Union":
      return e.types.every(qr);
    default:
      return !1;
  }
}
function Gr(e) {
  const t = os(e);
  switch (t._tag) {
    case "String":
    case "Number":
    case "Symbol":
    case "TemplateLiteral":
      return !0;
    case "Union":
      return t.types.every(Gr);
    default:
      return !1;
  }
}
function Fc(e) {
  return qr(e) && Gr(e);
}
const Nc = class {
  constructor(e, t) {
    v(this, "parameter");
    v(this, "type");
    if (!Fc(e))
      throw new Error(`Invalid index signature parameter ${e._tag}`);
    if (this.parameter = e, this.type = t, it(t) && !us(t))
      throw new Error("Cannot use `Schema.optionalKey` with index signatures, use `Schema.optional` instead.");
  }
}, Qr = class extends Ye {
  constructor(t, n, r, s, o, i, c) {
    super(r, s, o, i);
    v(this, "_tag", "Objects");
    v(this, "propertySignatures");
    v(this, "indexSignatures");
    v(this, "encodingChecks");
    this.propertySignatures = t, this.indexSignatures = n, this.encodingChecks = c;
  }
  /** @internal */
  getParser(t, n = t) {
    const r = this, s = r.propertySignatures.length, o = r.indexSignatures.length;
    if (!s && !o)
      return an(r, oo);
    let i, c;
    const g = () => (i || (i = r.propertySignatures.map((f) => ({
      parser: n(f.type),
      name: f.name,
      type: f.type
    })), c = o ? r.indexSignatures.map((f) => ({
      is: f,
      parserKey: t(un(f.parameter)),
      parserValue: n(f.type)
    })) : void 0), i), m = () => {
      const f = new Set(r.propertySignatures.map((h) => typeof h.name == "number" ? globalThis.String(h.name) : h.name)), b = (h, u, p, l, y) => {
        if (y._tag === "Failure")
          return Dt(h, r, u, y) ?? Re;
        const k = y === F ? l : y[C];
        if (p !== O && k !== O) {
          if (s && (f.has(u) || f.has(typeof p == "number" ? globalThis.String(p) : p))) return Re;
          Ke(h.out, p, k);
        }
        return Re;
      }, w = (h, u, p, l) => {
        if (!l) {
          const E = p.parserKey(u, h.options);
          if (!j(E))
            return Oe(Ge(E), (P) => w(h, u, p, P));
          l = E;
        }
        if (l._tag === "Failure")
          return Dt(h, r, u, l) ?? Re;
        const y = l === F ? u : l[C], k = h.input[u], $ = p.parserValue(k, h.options);
        return j($) ? b(h, u, y, k, $) : Oe(Ge($), (E) => b(h, u, y, k, E));
      }, x = (h, u, p) => {
        const l = h.input[u], y = p.parserValue(l, h.options);
        return j(y) ? b(h, u, u, l, y) : Oe(Ge(y), (k) => b(h, u, u, l, k));
      }, S = o ? Ur()({
        onItem: (h, [u, p]) => p.is.parameter === Ue ? x(h, u, p) : w(h, u, p),
        step: (h, u, p) => p._tag === "Failure" ? p : void 0
      }) : void 0;
      return pc(function* (h, u) {
        if (h === O)
          return O;
        if (!(typeof h == "object" && h !== null && !Array.isArray(h)))
          return yield* V(new ot(r, h, u));
        g();
        const p = h, l = {}, y = {
          ast: r,
          input: p,
          out: l,
          issues: void 0,
          options: u
        }, k = u.errors === "all", $ = u.onExcessProperty === "error", E = u.concurrency === void 0 ? 1 : Cn(u.concurrency), P = o && $ ? r.indexSignatures.map((M) => kt(p, M.parameter, u)) : void 0;
        if ($) {
          const M = P ? new Set(f) : f;
          if (P)
            for (const D of P)
              for (const U of D) M.add(U);
          const R = Reflect.ownKeys(p);
          for (let D = 0; D < R.length; D++) {
            const U = R[D];
            if (!M.has(U) && Object.prototype.propertyIsEnumerable.call(p, U)) {
              const Z = new kc(r, p[U], u), _ = new st([U], Z);
              if (k) {
                y.issues ? y.issues.push(_) : y.issues = [_];
                continue;
              } else
                return yield* V(new oe(r, [_], h, u));
            }
          }
        }
        if (s) {
          const M = E === 1 ? Tn(y, i) : jc(y, i, {
            concurrency: E
          });
          M && (yield* M);
        }
        if (o && E === 1)
          for (let M = 0; M < o; M++) {
            const R = c[M], D = R.is.parameter === Ue ? x : w, U = (P == null ? void 0 : P[M]) ?? (R.is.parameter === Ue ? Object.keys(p) : kt(p, R.is.parameter, u));
            for (let Z = 0; Z < U.length; Z++) {
              const _ = D(y, U[Z], R);
              if (!j(_)) yield* _;
              else if (_._tag === "Failure") return yield* _;
            }
          }
        else if (S) {
          const M = Sr();
          for (let D = 0; D < o; D++) {
            const U = c[D], Z = (P == null ? void 0 : P[D]) ?? (U.is.parameter === Ue ? Object.keys(p) : kt(p, U.is.parameter, u));
            for (let _ = 0; _ < Z.length; _++)
              M.push([Z[_], U]);
          }
          const R = S(y, M, {
            concurrency: E
          });
          R && (yield* R);
        }
        return y.issues ? yield* V(new oe(r, y.issues, h, u)) : l;
      });
    };
    if (o) return m();
    let a;
    const d = (f, b, w) => {
      const x = i[b];
      return Oe(Ge(w), (S) => {
        const h = zt(f, x, S);
        if (h) return h;
        const u = () => Y(f.out), p = Tn(f, i.slice(b + 1));
        return p ? ue(p, u) : u();
      });
    };
    return (f, b) => {
      if (f === O) return fe;
      if (b.errors === "all" || b.onExcessProperty !== void 0 || b.concurrency !== void 0 && Cn(b.concurrency) !== 1)
        return (a ?? (a = m()))(f, b);
      if (!(typeof f == "object" && f !== null && !Array.isArray(f)))
        return V(new ot(r, f, b));
      const w = g(), x = f, S = {}, h = {
        ast: r,
        input: x,
        out: S,
        issues: void 0,
        options: b
      };
      try {
        for (let u = 0; u < w.length; u++) {
          const p = w[u], l = p.name, y = $e(x, l), k = y ? x[l] : O, $ = p.parser(k, b);
          if (!j($))
            return d(h, u, $);
          if ($ === F) {
            y && Ke(S, l, k);
            continue;
          }
          const E = zt(h, p, $);
          if (E) return E;
        }
      } catch (u) {
        return mc(u);
      }
      return Y(S);
    };
  }
  _rebuild(t, n, r, s) {
    const o = Bt(this.propertySignatures, (c) => {
      const g = t(c.type);
      return g === c.type ? c : new Yr(c.name, g);
    }), i = Bt(this.indexSignatures, (c) => {
      const g = n(c.parameter), m = t(c.type);
      return g === c.parameter && m === c.type ? c : new Nc(g, m);
    });
    return o === this.propertySignatures && i === this.indexSignatures && r === this.checks && s === this.encodingChecks ? this : new Qr(o, i, this.annotations, r, void 0, this.context, s);
  }
  /** @internal */
  flip(t) {
    return this._rebuild(t, t, this.encodingChecks, this.checks);
  }
  /** @internal */
  recur(t, n = t) {
    return this._rebuild(t, n, this.checks, this.encodingChecks);
  }
  /** @internal */
  getExpected() {
    return this.propertySignatures.length === 0 && this.indexSignatures.length === 0 ? "object | array" : "object";
  }
};
function zt(e, t, n) {
  var s;
  if (n._tag === "Failure")
    return Dt(e, e.ast, t.name, n);
  if (n === F) return;
  const r = n[C];
  if (r !== O) {
    Ke(e.out, t.name, r);
    return;
  }
  if (delete e.out[t.name], !it(t.type)) {
    const o = new st([t.name], new _c((s = t.type.context) == null ? void 0 : s.annotations));
    if (e.options.errors === "all") {
      e.issues ? e.issues.push(o) : e.issues = [o];
      return;
    } else
      return ft(new oe(e.ast, [o], e.input, e.options));
  }
}
const Xr = {
  onItem(e, t) {
    if (!$e(e.input, t.name))
      return t.parser(O, e.options);
    const n = e.input[t.name];
    return Ke(e.out, t.name, n), t.parser(n, e.options);
  },
  step: zt
}, Tn = /* @__PURE__ */ Rr()(Xr), jc = /* @__PURE__ */ Ur()(Xr);
function Zr(e, t) {
  return e ? t ? [...e, ...t] : e : t;
}
function es(e, t, n) {
  return new Qr(Reflect.ownKeys(e).map((r) => new Yr(r, e[r].ast)), [], n, t);
}
function Lc(e) {
  return e.ast;
}
function ts(e, t, n) {
  return new rs(e.map(Lc), t, void 0, n);
}
const on = /* @__PURE__ */ at((e) => {
  var t;
  for (; ; ) {
    if (Jr(e)) return En;
    const n = e.encoding;
    if (!n)
      return ((t = e.recur) == null ? void 0 : t.call(e, on, pe)) ?? e;
    if (n.some((r) => r.transformation._tag === "Middleware" && r.transformation.decode !== pe)) return En;
    e = n[n.length - 1].to;
  }
});
function ns(e) {
  switch (e._tag) {
    case "Null":
      return ["null"];
    case "Undefined":
      return ["undefined"];
    case "String":
    case "TemplateLiteral":
      return ["string"];
    case "Number":
      return ["number"];
    case "Boolean":
      return ["boolean"];
    case "Symbol":
    case "UniqueSymbol":
      return ["symbol"];
    case "BigInt":
      return ["bigint"];
    case "Arrays":
      return ["array"];
    case "ObjectKeyword":
      return ["object", "array", "function"];
    case "Objects":
      return e.propertySignatures.length || e.indexSignatures.length ? ["object"] : ["string", "number", "boolean", "symbol", "bigint", "object", "array", "function"];
    case "Enum":
      return Array.from(new Set(e.enums.map(([, t]) => typeof t)));
    case "Literal":
      return [typeof e.literal];
    case "Union":
      return Array.from(new Set(e.types.flatMap(ns)));
    default:
      return ["null", "undefined", "string", "number", "boolean", "symbol", "bigint", "object", "array", "function"];
  }
}
function Vt(e) {
  var t;
  switch (e._tag) {
    default:
      return [];
    case "Declaration": {
      const n = (t = e.annotations) == null ? void 0 : t[yc];
      return Array.isArray(n) ? n : [];
    }
    case "Objects":
      return e.propertySignatures.flatMap((n) => {
        const r = n.type;
        if (!it(r)) {
          if (Fe(r))
            return [{
              key: n.name,
              literal: r.literal
            }];
          if (Rt(r))
            return [{
              key: n.name,
              literal: r.symbol
            }];
        }
        return [];
      });
    case "Arrays":
      return e.elements.flatMap((n, r) => {
        if (!it(n)) {
          if (Fe(n))
            return [{
              key: r,
              literal: n.literal
            }];
          if (Rt(n))
            return [{
              key: r,
              literal: n.symbol
            }];
        }
        return [];
      });
    case "Union": {
      if (e.types.length === 0) return [];
      const n = e.types.map((r) => Vt(on(r)));
      return n[0].filter((r) => n.every((s) => s.some((o) => o.key === r.key && o.literal === r.literal)));
    }
    case "Suspend":
      return Vt(e.thunk());
  }
}
const Pn = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ Object.freeze([]), An = (e) => e === null ? "null" : Array.isArray(e) ? "array" : typeof e, $e = (e, t) => t === "__proto__" ? Object.hasOwn(e, t) : t in e;
function Rc(e) {
  let t = Pn.get(e);
  if (t) return t;
  let n, r = 0, s, o, i = !0;
  const c = [];
  for (let a = 0; a < e.length; a++) {
    const d = e[a], f = on(d);
    if ($c(f)) continue;
    if (Fe(f) || Rt(f)) {
      o ?? (o = /* @__PURE__ */ new Map());
      const w = Fe(f) ? f.literal : f.symbol;
      c[a] = w;
      let x = o.get(w);
      x || o.set(w, x = []), x.push(a);
    } else
      i = !1;
    const b = Vt(f);
    if (b.length) {
      n ?? (n = /* @__PURE__ */ new Map()), r++;
      for (const {
        key: w,
        literal: x
      } of b) {
        let S = n.get(w);
        S || n.set(w, S = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Set()]), S[1].add(a);
        let h = S[0].get(x);
        h || S[0].set(x, h = /* @__PURE__ */ new Set()), h.add(a);
      }
    } else {
      s ?? (s = {});
      const w = ns(f);
      for (const x of w) (s[x] ?? (s[x] = [])).push(a);
    }
  }
  const g = {}, m = (a) => g[a] ?? (g[a] = Object.freeze((s == null ? void 0 : s[a]) ?? Xe));
  if (i && o)
    o.forEach(Object.freeze), t = (a) => o.get(a) ?? Xe;
  else if ((n == null ? void 0 : n.size) === 1 && !s) {
    const [a, [d]] = n.entries().next().value, f = /* @__PURE__ */ new Map();
    for (const [w, x] of d)
      f.set(w, Object.freeze(Array.from(x)));
    const b = Object.freeze(e.map((w, x) => x));
    t = (w, x) => {
      if (Et(w)) {
        const S = $e(w, a) ? w[a] : void 0;
        if (S !== void 0) return f.get(S) ?? Xe;
        if (x) return b;
      }
      return Xe;
    };
  } else if (n) {
    let a;
    for (const d of n)
      (!a || d[1][0].size > a[1][0].size) && d[1][1].size === r && (a = d);
    t = (d, f) => {
      const b = An(d);
      if (!Et(d)) return m(b);
      const w = new Set(s == null ? void 0 : s[b]);
      let x;
      if (a) {
        const [S, [h]] = a, u = $e(d, S), p = u ? d[S] : void 0;
        if (u && (!f || p !== void 0)) {
          const l = h.get(p);
          if (!l) return m(b);
          for (const y of l) w.add(y);
          x = S;
        }
      }
      if (x === void 0)
        for (const [S, [h, u]] of n) {
          const p = $e(d, S), l = p ? d[S] : void 0;
          if (p && (!f || l !== void 0)) {
            const y = h.get(l);
            if (y)
              for (const k of y) w.add(k);
          } else if (f)
            for (const y of u) w.add(y);
        }
      for (const [S, [h, u]] of n) {
        if (S === x) continue;
        const p = $e(d, S), l = p ? d[S] : void 0;
        if (p && (!f || l !== void 0)) {
          const y = h.get(l);
          for (const k of w)
            u.has(k) && !(y != null && y.has(k)) && w.delete(k);
        }
      }
      return Array.from(w).sort((S, h) => S - h);
    };
  } else
    t = (a) => {
      const d = m(An(a));
      return o ? d.filter((f) => c[f] === void 0 || c[f] === a) : d;
    };
  return Pn.set(e, t), t;
}
const rs = class extends Ye {
  constructor(n, r, s, o, i, c, g) {
    super(s, o, i, c);
    v(this, "_tag", "Union");
    v(this, "types");
    v(this, "options");
    v(this, "encodingChecks");
    this.types = n, this.options = r, this.encodingChecks = g;
  }
  /** @internal */
  getParser(n, r) {
    const s = this, o = r !== void 0, i = [], c = (m) => i[m] ?? (i[m] = n(s.types[m]));
    let g;
    return (m, a) => {
      if (m === O)
        return fe;
      const d = (g ?? (g = Rc(s.types)))(m, o);
      if (d.length === 0)
        return V(new ht(s, [], m, a));
      if (d.length === 1) {
        const f = c(d[0])(m, a);
        return f._tag === "Success" ? f : j(f) ? ss(s, f.cause, m, a) : Uc(s, f, m, a);
      }
      return Dc(s, c, d, m, a);
    };
  }
  _rebuild(n, r, s) {
    const o = Bt(this.types, n);
    return o === this.types && r === this.checks && s === this.encodingChecks ? this : new rs(o, this.options, this.annotations, r, void 0, this.context, s);
  }
  /** @internal */
  recur(n) {
    return this._rebuild(n, this.checks, this.encodingChecks);
  }
  /** @internal */
  flip(n) {
    return this._rebuild(n, this.encodingChecks, this.checks);
  }
  /** @internal */
  matchPart(n, r) {
    for (const s of this.types) {
      const o = s.matchPart(n, r);
      if (o !== void 0) return o;
    }
  }
  /** @internal */
  getExpected(n) {
    var o;
    const r = (o = this.annotations) == null ? void 0 : o.expected;
    if (typeof r == "string") return r;
    if (this.types.length === 0) return "never";
    const s = this.types.map((i) => {
      const c = as(i);
      switch (c._tag) {
        case "Arrays": {
          const g = c.elements.filter(Fe);
          if (g.length > 0)
            return `${Mn(c.isMutable)}[ ${g.map((m) => {
              var a;
              return n(m) + Fn((a = m.context) == null ? void 0 : a.isOptional);
            }).join(", ")}, ... ]`;
          break;
        }
        case "Objects": {
          const g = c.propertySignatures.filter((m) => Fe(m.type));
          if (g.length > 0)
            return `{ ${g.map((m) => {
              var a, d;
              return `${Mn((a = m.type.context) == null ? void 0 : a.isMutable)}${Mt(m.name)}${Fn((d = m.type.context) == null ? void 0 : d.isOptional)}: ${n(m.type)}`;
            }).join(", ")}, ... }`;
          break;
        }
      }
      return n(c);
    });
    return Array.from(new Set(s)).join(" | ");
  }
};
function ss(e, t, n, r) {
  const s = mt(t);
  return s ? ft(new ht(e, [s], n, r)) : zr(t);
}
function Uc(e, t, n, r) {
  return Kr(t, (s) => ss(e, s, n, r));
}
function Dc(e, t, n, r, s) {
  var c;
  const o = {
    ast: e,
    parser: t,
    input: r,
    out: void 0,
    successes: ((c = e.options) == null ? void 0 : c.mode) === "oneOf" ? [] : void 0,
    issues: void 0,
    options: s
  }, i = Vc(o, n);
  return i ? zc(i, o) : o.out ? o.out : V(new ht(e, o.issues ?? [], r, s));
}
function zc(e, t) {
  return ue(e, (n) => t.out === F ? Me(t.input) : t.out ? t.out : V(new ht(t.ast, t.issues ?? [], t.input, t.options)));
}
const Vc = /* @__PURE__ */ Rr()({
  onItem(e, t) {
    return e.parser(t)(e.input, e.options);
  },
  step(e, t, n) {
    if (n._tag === "Failure") {
      const r = mt(n.cause);
      if (r === void 0)
        return n;
      e.issues ? e.issues.push(r) : e.issues = [r];
    } else {
      if (e.out && e.successes)
        return e.successes.push(e.ast.types[t]), ft(new Oc(e.ast, e.successes, e.input, e.options));
      if (e.out = n, e.successes)
        e.successes.push(e.ast.types[t]);
      else
        return Re;
    }
  }
});
function Mn(e) {
  return e ? "" : "readonly ";
}
function Fn(e) {
  return e ? "?" : "";
}
const Kt = /* @__PURE__ */ new WeakMap();
function qe(e, t) {
  const n = Object.assign(Object.create(Object.getPrototypeOf(e)), e, t);
  return Reflect.ownKeys(t).every((r) => r === "context" || r === "encoding") && Kt.set(n, gt(e)), n;
}
function gt(e) {
  const t = Kt.get(e);
  if (t !== void 0) return t;
  if (e.encoding === void 0) return e;
  const n = Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    encoding: void 0
  });
  return Kt.set(e, n), n;
}
function et(e, t) {
  return e.encoding === t ? e : qe(e, {
    encoding: t
  });
}
function cn(e, t) {
  if (e.context === t)
    return e;
  const n = gt(e);
  return n.context === t && n.encoding === e.encoding ? n : qe(e, {
    context: t
  });
}
function os(e) {
  return e.encoding ? os(e.encoding[e.encoding.length - 1].to) : e;
}
function Kc(e, t) {
  if (e.checks) {
    const n = e.checks[e.checks.length - 1];
    return is(e, wr(e.checks.slice(0, -1), n.annotate(t)));
  }
  return qe(e, {
    annotations: {
      ...e.annotations,
      ...t
    }
  });
}
function is(e, t) {
  if (e._tag === "Suspend" && t)
    throw new Error("Cannot add checks to Suspend");
  return e.checks === t ? e : qe(e, {
    checks: t
  });
}
function Bc(e, t) {
  return is(e, Zr(e.checks, t));
}
function Wc(e, t) {
  const n = t(e.to);
  return n === e.to ? e : new Ut(n, e.transformation);
}
function Hc(e, t) {
  const n = e, r = n[n.length - 1], s = Wc(r, t);
  return s === r ? e : wr(e.slice(0, e.length - 1), s);
}
function Jc(e, t) {
  function n(r) {
    return r.encoding ? (r.encoding[r.encoding.length - 1], et(r, Hc(r.encoding, n))) : e(r);
  }
  return at(n);
}
function Bt(e, t) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const s = e[r], o = t(s);
    if (n)
      n[r] = o;
    else if (o !== s) {
      n = new Array(e.length);
      for (let i = 0; i < r; i++)
        n[i] = e[i];
      n[r] = o;
    }
  }
  return n ?? e;
}
function Yc(e, t) {
  const n = e.context ? new $n(e.context.isOptional, e.context.isMutable, e.context.constructorDefault, {
    ...e.context.annotations,
    ...t
  }) : new $n(!1, !1, void 0, t);
  return cn(e, n);
}
function it(e) {
  var t;
  return ((t = e.context) == null ? void 0 : t.isOptional) ?? !1;
}
function cs(e) {
  var t;
  return ((t = e.annotations) == null ? void 0 : t[bc]) === !0 || e._tag === "FilterGroup" && e.checks.every(cs);
}
function qc(e) {
  function t(r) {
    return cs(r) ? [r] : r._tag === "FilterGroup" ? r.checks.flatMap(t) : [];
  }
  const n = e.flatMap(t);
  return ui(n) ? n : void 0;
}
function Gc(e) {
  let t = !0;
  function n(r) {
    return t = t && !r.encoding && !Jr(r), t && "recur" in r && r.recur(n), r;
  }
  return "recur" in e && e.recur(n), t;
}
const He = /* @__PURE__ */ at((e) => {
  const t = gt(e);
  if (t !== e) {
    const r = He(t);
    return r === t && e.encoding === void 0 ? e : cn(r, e.context);
  }
  const n = "recur" in e ? e.recur(He) : e;
  if ("encodingChecks" in n && n.encodingChecks) {
    const r = Gc(e) ? n.encodingChecks : Ic(n) || Ec(n) || Hr(n) && n.typeParameters.length > 0 ? qc(n.encodingChecks) : void 0;
    return qe(n, {
      encodingChecks: void 0,
      checks: Zr(n.checks, r)
    });
  }
  return n;
}), as = /* @__PURE__ */ at((e) => He(be(e)));
function Qc(e, t) {
  const n = t, r = n.length, s = n[r - 1], o = [new Ut(be(et(e, void 0)), n[0].transformation.flip())];
  for (let c = 1; c < r; c++)
    o.unshift(new Ut(be(n[c - 1].to), n[c].transformation.flip()));
  const i = be(s.to);
  return i.encoding ? et(i, [...i.encoding, ...o]) : et(i, o);
}
const be = /* @__PURE__ */ no((e) => {
  if (e.encoding)
    return Qc(e, e.encoding);
  const t = gt(e);
  if (t !== e) {
    const n = be(t);
    return n === t ? e : cn(n, e.context);
  }
  return "flip" in e ? e.flip(be) : "recur" in e ? e.recur(be) : e;
});
function us(e) {
  switch (e._tag) {
    case "Undefined":
      return !0;
    case "Union":
      return e.types.some(us);
    default:
      return !1;
  }
}
function Xc(e, t) {
  const n = t === 0 ? F : Y(t);
  return (r, s) => r === O ? fe : r === t ? n : V(new ot(e, r, s));
}
function an(e, t) {
  return (n, r) => n === O ? fe : t(n) ? F : V(new ot(e, n, r));
}
const un = /* @__PURE__ */ Jc((e) => {
  switch (e._tag) {
    default:
      return e;
    case "Number":
      return e.toCodecStringTree();
    case "Union":
      return e.recur(un);
  }
});
function Ie(e, t, n, r, s) {
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i._tag === "FilterGroup") {
      if (n = Ie(i.checks, t, n, r, s), n && (s.errors !== "all" || n[n.length - 1].filter.aborted))
        return n;
    } else {
      const c = i.run(t, r, s);
      if (c) {
        const g = new wc(i, c, t, s);
        if (n ? n.push(g) : n = [g], s.errors !== "all" || i.aborted)
          return n;
      }
    }
  }
  return n;
}
function Zc(e) {
  var n;
  if (!Hr(e)) return;
  const t = (n = e.annotations) == null ? void 0 : n[vc];
  return Ht(t) ? t(e.typeParameters) : void 0;
}
const Ze = (e, t, n) => e === F ? n(t) : ue(e, n);
function ls(e) {
  if (e._tag === "Middleware")
    return (n, r, s) => {
      const o = n === F ? e.decode(Y(Qe(r)), s) : e.decode(gc(n, Qe), s);
      return Nn(o);
    };
  const t = e.decode;
  switch (t._tag) {
    case "Passthrough":
      return (n, r) => n === F ? Y(r) : n;
    case "Transform": {
      const n = (r) => r === O ? fe : Y(t.transform(r));
      return (r, s) => Ze(r, s, n);
    }
    case "TransformOptional": {
      const n = (r) => Wr(t.transform(Qe(r)));
      return (r, s) => Ze(r, s, n);
    }
    case "TransformEffect":
      return (n, r, s) => Ze(n, r, (o) => o === O ? fe : t.transform(o, s));
    case "TransformOptionalEffect":
      return (n, r, s) => Ze(n, r, (o) => Nn(t.transform(Qe(o), s)));
  }
}
const Nn = (e) => ue(e, Wr), ds = (e, t, n, r) => Kr(r, (s) => hc(() => Dr(s, (o) => new Sc(e, o, t, n))));
function ea(e, t) {
  const n = ls(e.link.transformation);
  let r;
  return (s, o) => {
    if (s === O) return fe;
    if (e.isConstructed(s)) return F;
    const i = (r ?? (r = t(e.link.to)))(s, o);
    return n(i, s, o);
  };
}
function ta(e, t) {
  const n = e.context.constructorDefault;
  return (r, s) => {
    if (r !== O && r !== void 0) return t(r, s);
    const o = n;
    if (j(o) && o._tag === "Success") {
      const i = t(o[C], s);
      return i === F ? o : i;
    }
    return ue(ds(e, r, s, o), (i) => {
      const c = t(i, s);
      return c === F ? Y(i) : c;
    });
  };
}
function na(e, t) {
  var r;
  const n = t(e);
  return ((r = e.context) == null ? void 0 : r.constructorDefault) === void 0 ? n : ta(e, n);
}
function jn(e, t, n, r, s) {
  if (e._tag === "Declaration")
    for (const w of e.typeParameters) t(w);
  const o = n ? Zc(e) : void 0, i = o ? ea(o, t) : r ?? e.getParser(t, n), c = e.checks, g = e.encoding, m = g == null ? void 0 : g.map((w) => ls(w.transformation)), a = e.encodingChecks;
  if (!g && !c && !a)
    return i;
  let d;
  const f = (w, x) => {
    let S = i(w, x);
    if (a && !x.disableChecks)
      if (j(S)) {
        if (S._tag === "Success") {
          const h = S === F ? w : S[C];
          if (w !== O && h !== O) {
            const u = Ie(a, w, void 0, e, x);
            u && (S = V(new oe(e, u, w, x)));
          }
        }
      } else
        S = Oe(S, (h) => {
          if (w !== O && h !== O) {
            const u = Ie(a, w, void 0, e, x);
            if (u)
              return V(new oe(e, u, w, x));
          }
          return Me(h);
        });
    if (c && !x.disableChecks)
      if (j(S)) {
        if (S._tag === "Success") {
          const h = S === F ? w : S[C];
          if (h === O) return S;
          const u = Ie(c, h, void 0, e, x);
          u && (S = V(new oe(e, u, h, x)));
        }
      } else
        S = Oe(S, (h) => {
          if (h !== O) {
            const u = Ie(c, h, void 0, e, x);
            if (u)
              return V(new oe(e, u, h, x));
          }
          return Me(h);
        });
    return S;
  }, b = s === void 0 ? f : s(f);
  return g ? (w, x) => {
    const S = d ?? (d = g.map((p) => t(p.to)));
    let h = w, u = S[S.length - 1](w, x);
    for (let p = g.length - 1; p >= 0; p--)
      if (u = m[p](u, h, x), p !== 0) {
        const l = S[p - 1];
        u._tag === "Success" ? (h = u[C], u = l(h, x)) : u = ue(u, (y) => {
          const k = l(y, x);
          return k === F ? Y(y) : k;
        });
      }
    if (u._tag === "Success") {
      const p = u[C], l = b(p, x);
      return l === F ? u : l;
    }
    return u = ds(e, w, x, u), ue(u, (p) => {
      const l = b(p, x);
      return l === F ? Y(p) : l;
    });
  } : b;
}
const ra = /* @__PURE__ */ Symbol(), Ln = /* @__PURE__ */ new WeakMap(), sa = (e) => pt(e).parser, fs = (e) => pt(e).makeEffect, oa = (e) => na(e, fs);
class ia {
  constructor(t) {
    v(this, "ast");
    this.ast = t;
  }
  get decodeEffect() {
    return this.cachedDecodeEffect ?? (this.cachedDecodeEffect = jn(this.ast, sa));
  }
  get parser() {
    return this.decodeEffect;
  }
  get makeEffect() {
    return this.cachedMakeEffect ?? (this.cachedMakeEffect = jn(this.ast, fs, oa));
  }
}
function pt(e) {
  const t = Ln.get(e);
  if (t !== void 0) return t;
  const n = new ia(e);
  return Ln.set(e, n), n;
}
function hs(e) {
  const t = e.ast;
  let n;
  return (r, s) => (n ?? (n = la(ha, He(t))))(r, s != null && s.disableChecks ? s != null && s.parseOptions ? {
    ...s.parseOptions,
    disableChecks: !0
  } : {
    disableChecks: !0
  } : s == null ? void 0 : s.parseOptions);
}
function ca(e) {
  const t = hs(e);
  return (n, r) => {
    const s = Br(t(n, r));
    return Vr(s) ? hr(s.value) : (rn(s.cause, "Option adapter can only return none for schema issues"), fr());
  };
}
function aa(e) {
  return fa(He(e.ast));
}
const ct = (e) => e === O ? V(new Cc()) : Me(e);
function ua(e, t) {
  return e === F ? Me(t) : j(e) ? e[C] === O ? ct(O) : e : ue(e, ct);
}
function la(e, t) {
  let n;
  return (r, s) => {
    const o = (n ?? (n = e(t)))(r, s ?? sn);
    return o === F ? Me(r) : j(o) ? o[C] === O ? ct(O) : o : ue(o, ct);
  };
}
function da(e, t) {
  const n = Br(e);
  if (Vr(n))
    return n.value;
  const r = rn(n.cause, t);
  throw new Error("Schema validation failed", {
    cause: r
  });
}
function fa(e) {
  let t, n;
  return (r, s) => {
    t ?? (t = pt(e));
    const o = s != null && s.disableChecks ? s.parseOptions ? {
      ...s.parseOptions,
      disableChecks: !0
    } : {
      disableChecks: !0
    } : (s == null ? void 0 : s.parseOptions) ?? sn, i = t.make;
    if (i !== void 0 && r !== O) {
      let g;
      try {
        g = i(r, o);
      } catch (m) {
        throw rn(dc(m), "Constructor adapter can only throw schema issues"), m;
      }
      if (g !== ra && g !== O) return g;
    }
    const c = (n ?? (n = t.makeEffect))(r, o);
    return da(ua(c, r), "Constructor adapter can only throw schema issues");
  };
}
const ha = (e) => pt(e).makeEffect, Rn = "~effect/Schema/Schema", ms = /* @__PURE__ */ Symbol(), ma = {
  [Rn]: Rn,
  get make() {
    const e = aa(this);
    return Object.defineProperty(this, "make", {
      value: e,
      enumerable: !0
    }), e;
  },
  get makeEffect() {
    const e = hs(this);
    return Object.defineProperty(this, "makeEffect", {
      value: e,
      enumerable: !0
    }), e;
  },
  get makeOption() {
    const e = ca(this);
    return Object.defineProperty(this, "makeOption", {
      value: e,
      enumerable: !0
    }), e;
  },
  pipe() {
    return Ne(this, arguments);
  },
  annotate(e) {
    return this.rebuild(Kc(this.ast, e));
  },
  annotateKey(e) {
    return this.rebuild(Yc(this.ast, e));
  },
  check(...e) {
    return this.rebuild(Bc(this.ast, e));
  },
  rebuild(e) {
    return gs(e, this[ms]);
  }
};
function gs(e, t) {
  function n() {
  }
  const r = Object.setPrototypeOf(n, ma);
  return t && (Object.hasOwn(t, "name") || Object.hasOwn(t, "length") || Object.hasOwn(t, "__proto__")) ? Object.defineProperties(r, Object.getOwnPropertyDescriptors({
    ...t
  })) : Object.assign(r, t), r[ms] = t, r.ast = e, r;
}
const ga = (e) => e, bt = gs, pa = /* @__PURE__ */ bt(Pc), ba = /* @__PURE__ */ bt(Ue);
function ps(e, t) {
  return bt(e, {
    fields: t,
    mapFields(n, r) {
      const s = n(this.fields);
      return ps(es(s, r != null && r.unsafePreserveChecks ? this.ast.checks : void 0), s);
    }
  });
}
function ya(e) {
  return ps(es(e, void 0), e);
}
function bs(e, t) {
  return bt(e, {
    members: t,
    mapMembers(n, r) {
      const s = n(this.members);
      return bs(ts(s, this.ast.options, r != null && r.unsafePreserveChecks ? this.ast.checks : void 0), s);
    }
  });
}
function va(e, t) {
  return bs(ts(e, t, void 0), e);
}
const xa = /* @__PURE__ */ ga((e) => va([e, pa])), wa = ".os-server-select{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:2px 8px;border-radius:6px;border:1px solid var(--v2-border-border-muted);background:var(--v2-background-bg-layer-01);color:var(--v2-text-text-base);font-size:11px;font-weight:500;line-height:1.5;cursor:pointer;white-space:nowrap}.os-server-select:hover{border-color:var(--v2-border-border-strong)}.os-server-select:focus-visible{outline:none;border-color:var(--v2-border-border-focus)}";
var Sa = /* @__PURE__ */ A("<select>"), _a = /* @__PURE__ */ A("<option>");
const ka = wa, Ca = ya({
  serverID: xa(ba)
});
function au(e) {
  const t = ve(), n = ie(() => t.servers.list().map((c) => t.servers.get(c)).filter((c) => c !== void 0)), r = t.storage.store(`server-selection.${e}`, {
    schema: Ca,
    initial: {
      serverID: null
    }
  }), s = ie(() => {
    var c, g, m, a;
    return Xs(((c = r.value) == null ? void 0 : c.serverID) ?? void 0, (m = (g = t.sessions.current()) == null ? void 0 : g.server) == null ? void 0 : m.id, n().map((d) => d.id), (a = n().find((d) => d.builtin)) == null ? void 0 : a.id);
  }), o = ie(() => {
    const c = s();
    return c === void 0 ? void 0 : n().find((g) => g.id === c);
  });
  return {
    servers: n,
    server: o,
    selectedID: s,
    select: (c) => {
      r.set({
        serverID: c
      });
    }
  };
}
function uu(e) {
  const t = (n) => n.name ?? Jn(n.url) ?? e.fallback ?? n.id;
  return (() => {
    var n = Sa();
    return n.addEventListener("change", (r) => {
      const s = r.currentTarget.value;
      s && e.selection.select(s);
    }), I(n, T(ks, {
      get each() {
        return e.selection.servers();
      },
      children: (r) => (() => {
        var s = _a();
        return I(s, () => t(r)), J(() => s.value = r.id), s;
      })()
    })), J((r) => {
      var s = `os-server-select${e.class ? ` ${e.class}` : ""}`, o = e.label, i = e.label;
      return s !== r.e && Te(n, r.e = s), o !== r.t && z(n, "aria-label", r.t = o), i !== r.a && z(n, "title", r.a = i), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), J(() => n.value = e.selection.selectedID() ?? ""), n;
  })();
}
function Oa(e) {
  return (e ?? "").trim().toLowerCase().replace(/[-_]/g, "").startsWith("pt") ? "pt-br" : "en-us";
}
function $a(e) {
  return e === "pt-br" ? "pt-BR" : "en-US";
}
function Ia(e, t) {
  return e.replace(/\{(\d+)\}/g, (n, r) => String(t[Number(r)] ?? ""));
}
function lu(e, t) {
  const n = { "en-us": e, "pt-br": t }, r = () => {
    const i = ve();
    return ie(() => Oa(i.locale.locale()));
  };
  return { useLocale: r, useI18nTag: () => {
    const i = r();
    return ie(() => $a(i()));
  }, useT: () => {
    const i = r();
    return (c, ...g) => {
      const a = n[i()][c] ?? (typeof g[0] == "string" ? g[0] : c);
      return Ia(a, g);
    };
  }, tables: n };
}
function du(e, t, n) {
  return new Intl.NumberFormat(t, n).format(e);
}
function fu(e, t, n) {
  return new Intl.DateTimeFormat(t, n).format(e);
}
var Ea = /* @__PURE__ */ A('<span class="oc-ms-btn-label is-placeholder">'), Ta = /* @__PURE__ */ A("<span class=oc-ms-tags>"), Pa = /* @__PURE__ */ A("<span class=oc-ms-caret aria-hidden=true>"), Aa = /* @__PURE__ */ A("<span class=oc-ms-x role=button tabindex=0><span class=oc-ms-clear aria-hidden=true>×"), Ma = /* @__PURE__ */ A("<div class=oc-ms-empty>"), Fa = /* @__PURE__ */ A(`<div><style>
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
</style><div class=oc-ms-row><button class=oc-ms-btn type=button><div class=oc-ms-btn-content></div></button></div><div><div class=oc-ms-head><span></span></div><div class=oc-ms-search><input type=text class=oc-ms-search-input></div><div class=oc-ms-list>`), Na = /* @__PURE__ */ A("<span class=oc-ms-tag>"), ja = /* @__PURE__ */ A('<span class="oc-ms-tag oc-ms-tag-more">+'), La = /* @__PURE__ */ A("<label class=oc-ms-option><input type=checkbox><span>"), Ra = /* @__PURE__ */ A("<div class=oc-ms-divider>");
const Un = (e, t) => e.toLowerCase().includes(t.toLowerCase());
function hu(e) {
  const t = ve(), n = (m) => {
    var a;
    return ((a = e.display) == null ? void 0 : a.call(e, m)) ?? m;
  }, r = ie(() => e.openFilter() === e.which), s = (m, a) => {
    const d = e.value();
    a ? e.onValueChange(d.includes(m) ? d : [...d, m]) : e.onValueChange(d.filter((f) => f !== m));
  }, o = () => e.onValueChange([]), [i, c] = Ee("");
  Wt(() => {
    r() || c("");
  });
  const g = ie(() => {
    const m = i().trim();
    return m ? e.options.filter((a) => Un(a, m) || Un(n(a), m)) : e.options;
  });
  return (() => {
    var m = Fa(), a = m.firstChild, d = a.nextSibling, f = d.firstChild, b = f.firstChild, w = d.nextSibling, x = w.firstChild, S = x.firstChild, h = x.nextSibling, u = h.firstChild, p = h.nextSibling;
    return Ss(f, "click", e.onOpenChange, !0), I(b, T(W, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        var l = Ea();
        return I(l, () => e.placeholder), l;
      }
    }), null), I(b, T(W, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = Ta();
        return I(l, () => e.value().slice(0, 2).map((y) => (() => {
          var k = Na();
          return I(k, () => n(y)), k;
        })()), null), I(l, (() => {
          var y = ge(() => e.value().length > 2);
          return () => y() && (() => {
            var k = ja();
            return k.firstChild, I(k, () => e.value().length - 2, null), k;
          })();
        })(), null), l;
      }
    }), null), I(f, T(W, {
      get when() {
        return e.value().length === 0;
      },
      get children() {
        return Pa();
      }
    }), null), I(f, T(W, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        var l = Aa();
        return l.$$keydown = (y) => {
          (y.key === "Enter" || y.key === " ") && (y.preventDefault(), y.stopPropagation(), o());
        }, l.$$click = (y) => {
          y.stopPropagation(), o();
        }, J(() => z(l, "aria-label", e.t("filter.clearLabel", e.label))), l;
      }
    }), null), I(S, () => e.label), I(x, T(W, {
      get when() {
        return e.value().length > 0;
      },
      get children() {
        return T(t.ui.Button, {
          size: "small",
          variant: "ghost",
          onClick: o,
          get children() {
            return e.t("filter.clear");
          }
        });
      }
    }), null), u.$$input = (l) => c(l.target.value), I(p, T(W, {
      get when() {
        return ge(() => i().trim() !== "")() && g().length === 0;
      },
      get children() {
        var l = Ma();
        return I(l, () => e.t("filter.none")), l;
      }
    }), null), I(p, () => g().map((l, y) => [ge(() => ge(() => {
      var k;
      return !!(y > 0 && ((k = e.dividerBefore) != null && k.call(e, l)));
    })() ? Ra() : null), (() => {
      var k = La(), $ = k.firstChild, E = $.nextSibling;
      return $.addEventListener("change", (P) => s(l, P.target.checked)), I(E, () => n(l)), J(() => {
        var P;
        return z(k, "title", (P = e.optionTitle) == null ? void 0 : P.call(e, l));
      }), J(() => $.checked = e.value().includes(l)), k;
    })()]), null), J((l) => {
      var y = e.class ? `oc-ms ${e.class}` : "oc-ms", k = r(), $ = e.label, E = r() ? "oc-ms-panel" : "oc-ms-panel is-hidden", P = !r(), M = e.t("filter.searchPlaceholder"), R = e.t("filter.searchLabel", e.label);
      return y !== l.e && Te(m, l.e = y), k !== l.t && z(f, "aria-expanded", l.t = k), $ !== l.a && z(f, "aria-label", l.a = $), E !== l.o && Te(w, l.o = E), P !== l.i && z(w, "aria-hidden", l.i = P), M !== l.n && z(u, "placeholder", l.n = M), R !== l.s && z(u, "aria-label", l.s = R), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), J(() => u.value = i()), m;
  })();
}
Wn(["click", "keydown", "input"]);
function De(e, t) {
  return (e.locale.locale() ?? "").toLowerCase().startsWith("pt") ? t.pt : t.en;
}
function Ua(e, t) {
  return ie(() => ({
    id: t.id,
    title: De(e, t.title),
    closable: t.closable ?? "compact",
    fallback: t.fallback ?? !1
  }));
}
function mu(e, t) {
  const n = Ua(e, {
    id: t.id,
    title: t.title,
    closable: t.closable,
    fallback: t.fallback
  }), r = () => {
    const o = e.sessions.current();
    o && e.layout.open(`${e.id}:${t.id}`, o);
  }, s = {
    id: t.id,
    region: "side",
    mobile: {
      get title() {
        return De(e, t.title);
      },
      order: t.mobileOrder ?? 50,
      kind: "menu",
      icon: t.icon
    },
    closed: () => ({}),
    list: (o) => o.open.includes(t.id) ? [n()] : [],
    render: (o) => T(W, {
      get when() {
        return o.session.key;
      },
      keyed: !0,
      children: (i) => t.view({
        session: o.session
      })
    })
  };
  return e.add(Os, () => s), e.add($s, () => ({
    id: `open-${t.id}`,
    get title() {
      return De(e, t.command.title);
    },
    get description() {
      return t.command.description ? De(e, t.command.description) : void 0;
    },
    ...t.bind ? {
      bind: t.bind
    } : {},
    group: "general",
    run: r
  })), e.add(Is, () => ({
    menu: "session.panel",
    id: t.id,
    order: t.order,
    get title() {
      return De(e, t.title);
    },
    icon: t.icon,
    run: r
  })), {
    tab: n,
    open: r
  };
}
function gu(e) {
  if (e == null || !Number.isFinite(e)) return "";
  const t = new Date(e), n = (r) => String(r).padStart(2, "0");
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}`;
}
const Da = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function pu(e) {
  const t = Da.exec(e.trim());
  if (!t) return;
  const n = Number(t[1]), r = Number(t[2]), s = Number(t[3]);
  if (r < 1 || r > 12 || s < 1 || s > 31) return;
  const o = new Date(n, r - 1, s, 12, 0, 0, 0);
  if (!(o.getFullYear() !== n || o.getMonth() !== r - 1 || o.getDate() !== s))
    return new Date(n, r - 1, s).getTime();
}
const za = ".os-date{-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;width:100%;height:28px;padding:0 8px;font:inherit;font-size:12.5px;color:var(--v2-text-text-base);background:var(--v2-background-bg-layer-01);border:1px solid var(--v2-border-border-muted);border-radius:6px;color-scheme:light dark}.os-date.is-large{height:32px;font-size:13px;border-radius:7px}.os-date:hover:not(:disabled){border-color:var(--v2-border-border-strong)}.os-date:focus-visible{outline:2px solid var(--v2-border-border-focus);outline-offset:1px}.os-date:disabled{opacity:.55;cursor:not-allowed}.os-date[aria-invalid=true]{border-color:var(--v2-state-border-danger)}.os-date::-webkit-calendar-picker-indicator{opacity:.55;cursor:pointer}.os-date:disabled::-webkit-calendar-picker-indicator{cursor:not-allowed}";
var Va = /* @__PURE__ */ A("<input type=date>");
function bu(e) {
  let t;
  Cs(() => {
    e.autofocus && (t == null || t.focus());
  });
  const n = () => `os-date${e.size === "large" ? " is-large" : ""}${e.class ? ` ${e.class}` : ""}`;
  return (() => {
    var r = Va();
    r.$$keydown = (o) => {
      o.key === "Enter" && e.onSubmit && (o.preventDefault(), e.onSubmit(o.currentTarget.value));
    }, r.$$input = (o) => e.onInput(o.currentTarget.value);
    var s = t;
    return typeof s == "function" ? _s(s, r) : t = r, J((o) => {
      var i = n(), c = e.min, g = e.max, m = e.disabled, a = e.label, d = e.invalid ? "true" : void 0;
      return i !== o.e && Te(r, o.e = i), c !== o.t && z(r, "min", o.t = c), g !== o.a && z(r, "max", o.a = g), m !== o.o && (r.disabled = o.o = m), a !== o.i && z(r, "aria-label", o.i = a), d !== o.n && z(r, "aria-invalid", o.n = d), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), J(() => r.value = e.value), r;
  })();
}
const Ka = za;
Wn(["input", "keydown"]);
const Ba = ".os-list{display:flex;flex-direction:column;gap:10px}", Wa = Ba, yu = `${Rs}${Wa}${Ws}${qs}${Ka}${ka}`;
export {
  qs as CHIP_CSS,
  Ka as DATE_INPUT_CSS,
  bu as DateInput,
  Xa as EmptyState,
  tu as EndMarker,
  Za as ErrorBanner,
  eu as LoadingRow,
  hu as MultiSelect,
  Rs as SCROLL_CSS,
  ka as SERVER_SELECT_CSS,
  yu as SHARED_CSS,
  Ws as STATES_CSS,
  Qa as ScrollNav,
  nu as ServerChip,
  uu as ServerSelect,
  Ys as StatusChip,
  lu as createI18n,
  Ua as createPanelTab,
  Ga as createScrollNav,
  fu as formatDate,
  gu as formatDateValue,
  du as formatNumber,
  Jn as hostOf,
  Ia as interpolate,
  $a as intlTag,
  Zs as mergeIdentity,
  De as panelText,
  pu as parseDateValue,
  mu as registerSidePanel,
  Xs as resolveSelection,
  Ps as scrollStep,
  Qs as serverDump,
  Gs as serverLabel,
  Oa as supportedLocale,
  ru as useServerIdentity,
  au as useServerSelection
};
