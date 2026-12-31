/* Air overlay study. Generated; see OVERLAY_LICENSES.txt. */
// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var O = /\/+/g;
	function k(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function A(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function j(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, j(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + k(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(O, "$&/") + "/"), j(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = function(e, t) {
			return E(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(O, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += j(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += j(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return j(A(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function M(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return j(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function N(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var P = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function F(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, P);
		} catch (e) {
			P(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function I(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else F(I.bind(null, e));
	}
	var L = {
		map: M,
		forEach: function(e, t, n) {
			M(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return M(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return M(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = L, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = I, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = D, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: N
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = F, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.alternate;
		if (!t) {
			if ((t = a(e)) === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var o = n.return;
			if (o === null) break;
			var s = o.alternate;
			if (s === null) {
				if ((r = o.return) !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (o.child === s.child) {
				for (s = o.child; s;) {
					if (s === n) return c(o), e;
					if (s === r) return c(o), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = o, r = s;
			else {
				for (var l = !1, u = o.child; u;) {
					if (u === n) {
						l = !0, n = o, r = s;
						break;
					}
					if (u === r) {
						l = !0, r = o, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!l) {
					for (u = s.child; u;) {
						if (u === n) {
							l = !0, n = s, r = o;
							break;
						}
						if (u === r) {
							l = !0, r = s, n = o;
							break;
						}
						u = u.sibling;
					}
					if (!l) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = d(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var b = null, x = null;
	function S(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function C(e, t, n) {
		return e === n ? (x = e, !1) : e === t && (x !== null && (b = e), !0);
	}
	function w(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function T(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var E = Object.assign, D = Symbol.for("react.element"), O = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), P = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), L = Symbol.for("react.suspense_list"), R = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), B = Symbol.for("react.activity"), ee = Symbol.for("react.legacy_hidden"), te = Symbol.for("react.memo_cache_sentinel"), ne = Symbol.for("react.view_transition"), V = Symbol.for("react.recoverable"), re = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : typeof (e = re && e[re] || e["@@iterator"]) == "function" ? e : null;
	}
	var ae = Symbol.for("react.client.reference");
	function H(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case A: return "Fragment";
			case M: return "Profiler";
			case j: return "StrictMode";
			case I: return "Suspense";
			case L: return "SuspenseList";
			case B: return "Activity";
			case ne: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case k: return "Portal";
			case P: return e.displayName || "Context";
			case N: return (e._context.displayName || "Context") + ".Consumer";
			case F:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case R: return (t = e.displayName || null) === null ? H(e.type) || "Memo" : t;
			case z:
				t = e._payload, e = e._init;
				try {
					return H(e(t));
				} catch {}
		}
		return null;
	}
	var oe = Array.isArray, U = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ce = [], le = -1;
	function ue(e) {
		return { current: e };
	}
	function de(e) {
		0 > le || (e.current = ce[le], ce[le] = null, le--);
	}
	function G(e, t) {
		le++, ce[le] = e.current, e.current = t;
	}
	var fe = ue(null), pe = ue(null), me = ue(null), he = ue(null);
	function ge(e, t) {
		switch (G(me, t), G(pe, e), G(fe, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? ib(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = ib(t), e = ab(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		de(fe), G(fe, e);
	}
	function _e() {
		de(fe), de(pe), de(me);
	}
	function ve(e) {
		var t = e.memoizedState;
		t !== null && (_5._currentValue = t.memoizedState, G(he, e)), t = fe.current;
		var n = ab(t, e.type);
		t !== n && (G(pe, e), G(fe, n));
	}
	function ye(e) {
		pe.current === e && (de(fe), de(pe)), he.current === e && (de(he), _5._currentValue = se);
	}
	var be, xe;
	function Se(e) {
		if (be === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			be = t && t[1] || "", xe = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + be + e + xe;
	}
	var Ce = !1;
	function we(e, t) {
		if (!e || Ce) return "";
		Ce = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ce = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Se(n) : "";
	}
	function Te(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Se(e.type);
			case 16: return Se("Lazy");
			case 13: return e.child !== t && t !== null ? Se("Suspense Fallback") : Se("Suspense");
			case 19: return Se("SuspenseList");
			case 0:
			case 15: return we(e.type, !1);
			case 11: return we(e.type.render, !1);
			case 1: return we(e.type, !0);
			case 31: return Se("Activity");
			case 30: return Se("ViewTransition");
			default: return "";
		}
	}
	function Ee(e) {
		try {
			var t = "", n = null;
			do
				t += Te(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var et = Object.prototype.hasOwnProperty, tt = t.unstable_scheduleCallback, nt = t.unstable_cancelCallback, rt = t.unstable_shouldYield, it = t.unstable_requestPaint, at = t.unstable_now, ot = t.unstable_getCurrentPriorityLevel, st = t.unstable_ImmediatePriority, ct = t.unstable_UserBlockingPriority, lt = t.unstable_NormalPriority, ut = t.unstable_LowPriority, dt = t.unstable_IdlePriority, ft = t.log, pt = t.unstable_setDisableYieldValue, mt = null, ht = null;
	function gt(e) {
		if (typeof ft == "function" && pt(e), ht && typeof ht.setStrictMode == "function") try {
			ht.setStrictMode(mt, e);
		} catch {}
	}
	var _t = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (vt(e) / yt | 0) | 0;
	}, vt = Math.log, yt = Math.LN2, bt = 256, xt = 262144, St = 4194304;
	function Ct(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function wt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = Ct(n)) : i = Ct(o) : i = Ct(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = Ct(n)) : i = Ct(o) : i = Ct(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Tt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Et(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - _t(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function en(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function tn() {
		var e = St;
		return !((St <<= 1) & 62914560) && (St = 4194304), e;
	}
	function nn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function rn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function an(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - _t(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && on(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function on(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - _t(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function sn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - _t(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function cn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : ln(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ln(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function un(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function dn() {
		var e = W.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : a7(e.type) : e;
	}
	function fn(e, t) {
		var n = W.p;
		try {
			return W.p = e, t();
		} finally {
			W.p = n;
		}
	}
	var pn = Math.random().toString(36).slice(2), mn = "__reactFiber$" + pn, hn = "__reactProps$" + pn, gn = "__reactContainer$" + pn, _n = "__reactEvents$" + pn, vn = "__reactListeners$" + pn, K = "__reactHandles$" + pn, yn = "__reactResources$" + pn, bn = "__reactMarker$" + pn, q = "__reactLoad$" + pn;
	function xn(e) {
		delete e[mn], delete e[hn], delete e[vn], delete e[K];
	}
	function Sn(e) {
		var t;
		if (t = e[mn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[gn] || n[mn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ax(e); e !== null;) {
					if (n = e[mn]) return n;
					e = ax(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Cn(e) {
		if (e = e[mn] || e[gn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function wn(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Tn(e) {
		var t = e[yn];
		return t ||= e[yn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function En(e) {
		e[bn] = !0;
	}
	function er(e) {
		e[q] = void 0;
	}
	var tr = /* @__PURE__ */ new Set(), nr = {};
	function rr(e, t) {
		ir(e, t), ir(e + "Capture", t);
	}
	function ir(e, t) {
		for (nr[e] = t, e = 0; e < t.length; e++) tr.add(t[e]);
	}
	var ar = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), or = {}, sr = {};
	function cr(e) {
		return et.call(sr, e) ? !0 : et.call(or, e) ? !1 : ar.test(e) ? sr[e] = !0 : (or[e] = !0, !1);
	}
	var J = !1;
	function lr() {
		var e = J;
		return J = !1, e;
	}
	function Y(e, t, n) {
		if (cr(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function ur(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function dr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function fr(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function pr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function mr(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function hr(e) {
		if (!e._valueTracker) {
			var t = pr(e) ? "checked" : "value";
			e._valueTracker = mr(e, t, "" + e[t]);
		}
	}
	function gr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = pr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var _r = /[\n"\\]/g;
	function vr(e) {
		return e.replace(_r, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function yr(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + fr(t)) : e.value !== "" + fr(t) && (e.value = "" + fr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : xr(e, fr(n)) : o === "number" && e.value == t ? xr(e, fr(e.value)) : xr(e, fr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + fr(s) : e.removeAttribute("name");
	}
	function br(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				hr(e);
				return;
			}
			n = n == null ? "" : "" + fr(n), t = t == null ? n : "" + fr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), hr(e);
	}
	function xr(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function Sr(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + fr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Cr(e, t, n) {
		t != null && ((t = "" + fr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + fr(n);
	}
	function wr(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (oe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = fr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), hr(e);
	}
	function Tr(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Er = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ei(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Er.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function ti(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", J = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ei(e, a, r), J = !0);
		} else for (var o in t) t.hasOwnProperty(o) && ei(e, o, t[o]);
	}
	function ni(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ri = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), ii = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ai(e) {
		return ii.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function oi() {}
	var si = null;
	function ci(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var li = null, ui = null;
	function di(e) {
		var t = Cn(e);
		if (t && (e = t.stateNode)) {
			var n = e[hn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (yr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + vr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[hn] || null;
								if (!a) throw Error(i(90));
								yr(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && gr(r);
					}
					break;
				case "textarea":
					Cr(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && Sr(e, !!n.multiple, t, !1);
			}
		}
	}
	var fi = !1;
	function pi(e, t, n) {
		if (fi) return e(t, n);
		fi = !0;
		try {
			return e(t);
		} finally {
			if (fi = !1, (li !== null || ui !== null) && (o4(), li && (t = li, e = ui, ui = li = null, di(t), e))) for (t = 0; t < e.length; t++) di(e[t]);
		}
	}
	function mi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[hn] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var hi = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, gi = !1;
	if (hi) try {
		var _i = {};
		Object.defineProperty(_i, "passive", { get: function() {
			gi = !0;
		} }), window.addEventListener("test", _i, _i), window.removeEventListener("test", _i, _i);
	} catch {
		gi = !1;
	}
	var vi = null, yi = null, bi = null;
	function xi() {
		if (bi) return bi;
		var e, t = yi, n = t.length, r, i = "value" in vi ? vi.value : vi.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return bi = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Si(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Ci() {
		return !0;
	}
	function wi() {
		return !1;
	}
	function Ti(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Ci : wi, this.isPropagationStopped = wi, this;
		}
		return E(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Ci);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Ci);
			},
			persist: function() {},
			isPersistent: Ci
		}), t;
	}
	var Ei = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ea = Ti(Ei), ta = E({}, Ei, {
		view: 0,
		detail: 0
	}), na = Ti(ta), ra, ia, aa, oa = E({}, ta, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ga,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== aa && (aa && e.type === "mousemove" ? (ra = e.screenX - aa.screenX, ia = e.screenY - aa.screenY) : ia = ra = 0, aa = e), ra);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ia;
		}
	}), sa = Ti(oa), ca = Ti(E({}, oa, { dataTransfer: 0 })), la = Ti(E({}, ta, { relatedTarget: 0 })), ua = Ti(E({}, Ei, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), X = Ti(E({}, Ei, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), da = Ti(E({}, Ei, { data: 0 })), fa = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, pa = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, ma = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ha(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ma[e]) ? !!t[e] : !1;
	}
	function ga() {
		return ha;
	}
	var _a = Ti(E({}, ta, {
		key: function(e) {
			if (e.key) {
				var t = fa[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Si(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? pa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ga,
		charCode: function(e) {
			return e.type === "keypress" ? Si(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Si(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Z = Ti(E({}, oa, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), va = Ti(E({}, Ei, { submitter: 0 })), ya = Ti(E({}, ta, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ga
	})), ba = Ti(E({}, Ei, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), xa = Ti(E({}, oa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Sa = Ti(E({}, Ei, {
		newState: 0,
		oldState: 0,
		source: 0
	})), Ca = [
		9,
		13,
		27,
		32
	], wa = hi && "CompositionEvent" in window, Ta = null;
	hi && "documentMode" in document && (Ta = document.documentMode);
	var Ea = hi && "TextEvent" in window && !Ta, eo = hi && (!wa || Ta && 8 < Ta && 11 >= Ta), to = " ", no = !1;
	function ro(e, t) {
		switch (e) {
			case "keyup": return Ca.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function io(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var ao = !1;
	function oo(e, t) {
		switch (e) {
			case "compositionend": return io(t);
			case "keypress": return t.which === 32 ? (no = !0, to) : null;
			case "textInput": return (e = t.data) === to && no ? null : e;
			default: return null;
		}
	}
	function so(e, t) {
		if (ao) return e === "compositionend" || !wa && ro(e, t) ? (e = xi(), bi = yi = vi = null, ao = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return eo && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var co = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function lo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!co[e.type] : t === "textarea";
	}
	function uo(e, t, n, r) {
		li ? ui ? ui.push(r) : ui = [r] : li = r, t = m6(t, "onChange"), 0 < t.length && (n = new ea("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var fo = null, po = null;
	function mo(e) {
		o6(e, 0);
	}
	function ho(e) {
		if (gr(wn(e))) return e;
	}
	function go(e, t) {
		if (e === "change") return t;
	}
	var _o = !1;
	if (hi) {
		var vo;
		if (hi) {
			var yo = "oninput" in document;
			if (!yo) {
				var bo = document.createElement("div");
				bo.setAttribute("oninput", "return;"), yo = typeof bo.oninput == "function";
			}
			vo = yo;
		} else vo = !1;
		_o = vo && (!document.documentMode || 9 < document.documentMode);
	}
	function xo() {
		fo && (fo.detachEvent("onpropertychange", So), po = fo = null);
	}
	function So(e) {
		if (e.propertyName === "value" && ho(po)) {
			var t = [];
			uo(t, po, e, ci(e)), pi(mo, t);
		}
	}
	function Co(e, t, n) {
		e === "focusin" ? (xo(), fo = t, po = n, fo.attachEvent("onpropertychange", So)) : e === "focusout" && xo();
	}
	function wo(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ho(po);
	}
	function To(e, t) {
		if (e === "click") return ho(t);
	}
	function Eo(e, t) {
		if (e === "input" || e === "change") return ho(t);
	}
	var es = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ts(e, t) {
		if (es(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!et.call(t, i) || !es(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ns(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function rs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function is(e, t) {
		var n = rs(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = rs(n);
		}
	}
	function as(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? as(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function os(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ns(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ns(e.document);
		}
		return t;
	}
	function ss(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var cs = hi && "documentMode" in document && 11 >= document.documentMode, ls = null, us = null, ds = null, fs = !1;
	function ps(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		fs || ls == null || ls !== ns(r) || (r = ls, "selectionStart" in r && ss(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ds && ts(ds, r) || (ds = r, r = m6(us, "onSelect"), 0 < r.length && (t = new ea("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ls)));
	}
	function ms(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var hs = {
		animationend: ms("Animation", "AnimationEnd"),
		animationiteration: ms("Animation", "AnimationIteration"),
		animationstart: ms("Animation", "AnimationStart"),
		transitionrun: ms("Transition", "TransitionRun"),
		transitionstart: ms("Transition", "TransitionStart"),
		transitioncancel: ms("Transition", "TransitionCancel"),
		transitionend: ms("Transition", "TransitionEnd")
	}, gs = {}, _s = {};
	hi && (_s = document.createElement("div").style, "AnimationEvent" in window || (delete hs.animationend.animation, delete hs.animationiteration.animation, delete hs.animationstart.animation), "TransitionEvent" in window || delete hs.transitionend.transition);
	function vs(e) {
		if (gs[e]) return gs[e];
		if (!hs[e]) return e;
		var t = hs[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in _s) return gs[e] = t[n];
		return e;
	}
	var ys = vs("animationend"), bs = vs("animationiteration"), xs = vs("animationstart"), Ss = vs("transitionrun"), Cs = vs("transitionstart"), ws = vs("transitioncancel"), Ts = vs("transitionend"), Es = /* @__PURE__ */ new Map(), ec = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ec.push("scrollEnd");
	function tc(e, t) {
		Es.set(e, t), rr(t, [e]);
	}
	var nc = 0;
	function rc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = m2.identifierPrefix;
		var n = nc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ic(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = S2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function ac(e, t) {
		return e = ic(e), (t = ic(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var oc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, sc = [], cc = 0, lc = 0;
	function uc() {
		for (var e = cc, t = lc = cc = 0; t < e;) {
			var n = sc[t];
			sc[t++] = null;
			var r = sc[t];
			sc[t++] = null;
			var i = sc[t];
			sc[t++] = null;
			var a = sc[t];
			if (sc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && mc(n, i, a);
		}
	}
	function dc(e, t, n, r) {
		sc[cc++] = e, sc[cc++] = t, sc[cc++] = n, sc[cc++] = r, lc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function fc(e, t, n, r) {
		return dc(e, t, n, r), hc(e);
	}
	function pc(e, t) {
		return dc(e, null, null, t), hc(e);
	}
	function mc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - _t(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function hc(e) {
		if (50 < C2) throw C2 = 0, w2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var gc = {};
	function _c(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function vc(e, t, n, r) {
		return new _c(e, t, n, r);
	}
	function yc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function bc(e, t) {
		var n = e.alternate;
		return n === null ? (n = vc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function xc(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Sc(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") yc(r) && (s = 1);
		else if (typeof r == "string") s = r5(e, n, fe.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case B: return e = vc(31, n, t, a), e.elementType = B, e.lanes = o, e;
			case A: return Cc(n.children, a, o, t);
			case j:
				s = 8, a |= 24;
				break;
			case M: return e = vc(12, n, t, a | 2), e.elementType = M, e.lanes = o, e;
			case I: return e = vc(13, n, t, a), e.elementType = I, e.lanes = o, e;
			case L: return e = vc(19, n, t, a), e.elementType = L, e.lanes = o, e;
			case ee:
			case ne: return e = a | 32, e = vc(30, n, t, e), e.elementType = ne, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case P:
						s = 10;
						break e;
					case N:
						s = 9;
						break e;
					case F:
						s = 11;
						break e;
					case R:
						s = 14;
						break e;
					case z:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = vc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Cc(e, t, n, r) {
		return e = vc(7, e, r, t), e.lanes = n, e;
	}
	function wc(e, t, n) {
		return e = vc(6, e, null, t), e.lanes = n, e;
	}
	function Tc(e) {
		var t = vc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ec(e, t, n) {
		return t = vc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var el = /* @__PURE__ */ new WeakMap();
	function tl(e, t) {
		if (typeof e == "object" && e) {
			var n = el.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ee(t)
			}, el.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ee(t)
		};
	}
	var nl = [], rl = 0, il = null, al = 0, ol = [], sl = 0, cl = null, ll = 1, ul = "";
	function dl(e, t) {
		nl[rl++] = al, nl[rl++] = il, il = e, al = t;
	}
	function fl(e, t, n) {
		ol[sl++] = ll, ol[sl++] = ul, ol[sl++] = cl, cl = e;
		var r = ll;
		e = ul;
		var i = 32 - _t(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - _t(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ll = 1 << 32 - _t(t) + i | n << i | r, ul = a + e;
		} else ll = 1 << a | n << i | r, ul = e;
	}
	function pl(e) {
		e.return !== null && (dl(e, 1), fl(e, 1, 0));
	}
	function ml(e) {
		for (; e === il;) il = nl[--rl], nl[rl] = null, al = nl[--rl], nl[rl] = null;
		for (; e === cl;) cl = ol[--sl], ol[sl] = null, ul = ol[--sl], ol[sl] = null, ll = ol[--sl], ol[sl] = null;
	}
	function hl(e, t) {
		ol[sl++] = ll, ol[sl++] = ul, ol[sl++] = cl, ll = t.id, ul = t.overflow, cl = e;
	}
	var gl = null, _l = null, Q = !1, vl = null, yl = !1, bl = Error(i(519));
	function xl(e) {
		throw eu(tl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), bl;
	}
	function Sl(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[mn] = e, t[hn] = r, n) {
			case "dialog":
				s6("cancel", t), s6("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				s6("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < i6.length; n++) s6(i6[n], t);
				break;
			case "source":
				s6("error", t);
				break;
			case "img":
			case "image":
			case "link":
				s6("error", t), s6("load", t);
				break;
			case "details":
				s6("toggle", t);
				break;
			case "input":
				s6("invalid", t), br(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				s6("invalid", t);
				break;
			case "textarea": s6("invalid", t), wr(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || b6(t.textContent, n) ? (r.popover != null && (s6("beforetoggle", t), s6("toggle", t)), r.onScroll != null && s6("scroll", t), r.onScrollEnd != null && s6("scrollend", t), r.onClick != null && (t.onclick = oi), t = !0) : t = !1, t || xl(e, !0);
	}
	function Cl(e) {
		for (gl = e.return; gl;) switch (gl.tag) {
			case 5:
			case 31:
			case 13:
				yl = !1;
				return;
			case 27:
			case 3:
				yl = !0;
				return;
			default: gl = gl.return;
		}
	}
	function wl(e) {
		if (e !== gl) return !1;
		if (!Q) return Cl(e), Q = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || sb(e.type, e.memoizedProps)), n = !n), n && _l && xl(e), Cl(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			_l = ix(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			_l = ix(e);
		} else t === 27 ? (t = _l, hb(e.type) ? (e = rx, rx = null, _l = e) : _l = t) : _l = gl ? nx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Tl() {
		_l = gl = null, Q = !1;
	}
	function El() {
		var e = vl;
		return e !== null && (o2 === null ? o2 = e : o2.push.apply(o2, e), vl = null), e;
	}
	function eu(e) {
		vl === null ? vl = [e] : vl.push(e);
	}
	var tu = ue(null), nu = null, ru = null;
	function iu(e, t, n) {
		G(tu, t._currentValue), t._currentValue = n;
	}
	function au(e) {
		e._currentValue = tu.current, de(tu);
	}
	function ou(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function su(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), ou(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), ou(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), ou(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function cu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					es(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === he.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [_5] : e.push(_5));
			}
			a = a.return;
		}
		return e !== null && su(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function lu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!es(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function uu(e) {
		nu = e, ru = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function du(e) {
		return pu(nu, e);
	}
	function fu(e, t) {
		return nu === null && uu(e), pu(e, t);
	}
	function pu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ru === null) {
			if (e === null) throw Error(i(308));
			ru = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ru = ru.next = t;
		return n;
	}
	var mu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, hu = t.unstable_scheduleCallback, gu = t.unstable_NormalPriority, _u = {
		$$typeof: P,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function vu() {
		return {
			controller: new mu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function yu(e) {
		e.refCount--, e.refCount === 0 && hu(gu, function() {
			e.controller.abort();
		});
	}
	function bu(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var xu = null, Su = null, Cu = 0, wu = 0, Tu = null;
	function Eu(e, t) {
		if (Su === null) {
			var n = Su = [];
			Cu = 0, wu = E3(), Tu = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Cu++, t.then(ed, ed), t;
	}
	function ed() {
		if (--Cu === 0 && (xu = null, Su !== null)) {
			Tu !== null && (Tu.status = "fulfilled");
			var e = Su;
			Su = null, wu = 0, Tu = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function td(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var nd = U.S;
	U.S = function(e, t) {
		if (l2 = at(), typeof t == "object" && t && typeof t.then == "function" && Eu(e, t), xu !== null) for (var n = p3; n !== null;) bu(n, xu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = p3; r !== null;) bu(r, n), r = r.next;
			if (wu !== 0) {
				(r = xu) === null && (r = xu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		nd !== null && nd(e, t);
	};
	var rd = ue(null);
	function id() {
		var e = rd.current;
		return e === null ? _y.pooledCache : e;
	}
	function ad(e, t) {
		t === null ? G(rd, rd.current) : G(rd, t.pool);
	}
	function od() {
		var e = id();
		return e === null ? null : {
			parent: _u._currentValue,
			pool: e
		};
	}
	var sd = Error(i(460)), cd = Error(i(474)), ld = Error(i(542)), ud = { then: function() {} };
	function dd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function fd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(oi, oi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, gd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(oi, oi);
				else {
					if ((e = _y) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, gd(e), e;
				}
				throw md = t, sd;
		}
	}
	function pd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (md = e, sd) : e;
		}
	}
	var md = null;
	function hd() {
		if (md === null) throw Error(i(459));
		var e = md;
		return md = null, e;
	}
	function gd(e) {
		if (e === sd || e === ld) throw Error(i(483));
	}
	var _d = null, vd = 0;
	function yd(e) {
		var t = vd;
		return vd += 1, _d === null && (_d = []), fd(_d, e, t);
	}
	function bd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function xd(e, t) {
		throw t.$$typeof === D ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Sd(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = bc(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = wc(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === A ? (e = d(e, t, n.props.children, r, n.key), bd(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === z && pd(i) === t.type) ? (t = a(t, n.props), bd(t, n), t.return = e, t) : (t = Sc(n.type, n.key, n.props, null, e.mode, r), bd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ec(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Cc(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = wc("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case O: return n = Sc(t.type, t.key, t.props, null, e.mode, n), bd(n, t), n.return = e, n;
					case k: return t = Ec(t, e.mode, n), t.return = e, t;
					case z: return t = pd(t), f(e, t, n);
				}
				if (oe(t) || ie(t)) return t = Cc(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, yd(t), n);
				if (t.$$typeof === P) return f(e, fu(e, t), n);
				xd(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case O: return n.key === i ? l(e, t, n, r) : null;
					case k: return n.key === i ? u(e, t, n, r) : null;
					case z: return n = pd(n), p(e, t, n, r);
				}
				if (oe(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, yd(n), r);
				if (n.$$typeof === P) return p(e, t, fu(e, n), r);
				xd(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case O: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case k: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case z: return r = pd(r), m(e, t, n, r, i);
				}
				if (oe(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, yd(r), i);
				if (r.$$typeof === P) return m(e, t, n, fu(t, r), i);
				xd(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Q && dl(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Q && dl(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Q && dl(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Q && dl(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Q && dl(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Q && dl(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === A && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case O:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if ((l = o.type) === A) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), bd(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === z && pd(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), bd(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === A ? (c = Cc(o.props.children, e.mode, c, o.key), bd(c, o), c.return = e, e = c) : (c = Sc(o.type, o.key, o.props, null, e.mode, c), bd(c, o), c.return = e, e = c);
						}
						return s(e);
					case k:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ec(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case z: return o = pd(o), _(e, r, o, c);
				}
				if (oe(o)) return h(e, r, o, c);
				if (ie(o)) {
					if (typeof (l = ie(o)) != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, yd(o), c);
				if (o.$$typeof === P) return _(e, r, fu(e, o), c);
				xd(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = wc(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				vd = 0;
				var i = _(e, t, n, r);
				return _d = null, i;
			} catch (t) {
				if (t === sd || t === ld) throw t;
				var a = vc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Cd = Sd(!0), wd = Sd(!1), Td = !1;
	function Ed(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ef(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function tf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function nf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, gy & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = hc(e), mc(e, null, n), t;
		}
		return dc(e, r, t, n), hc(e);
	}
	function rf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, sn(e, n);
		}
	}
	function af(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var of = !1;
	function sf() {
		if (of) {
			var e = Tu;
			if (e !== null) throw e;
		}
	}
	function cf(e, t, n, r) {
		of = !1;
		var i = e.updateQueue;
		Td = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (yy & f) === f : (r & f) === f) {
					f !== 0 && f === wu && (of = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = E({}, d, f);
								break e;
							case 2: Td = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), e2 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function lf(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function uf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) lf(n[e], t);
	}
	var df = ue(null), ff = ue(0);
	function pf(e, t) {
		e = Ty, G(ff, e), G(df, t), Ty = e | t.baseLanes;
	}
	function mf() {
		G(ff, Ty), G(df, df.current);
	}
	function hf() {
		Ty = ff.current, de(df), de(ff);
	}
	var gf = ue(null), _f = null;
	function vf(e) {
		var t = e.alternate;
		G(Cf, Cf.current & 1), G(gf, e), _f === null && (t === null || df.current !== null || t.memoizedState !== null) && (_f = e);
	}
	function yf(e) {
		G(Cf, Cf.current), G(gf, e), _f === null && (_f = e);
	}
	function bf(e) {
		e.tag === 22 ? (G(Cf, Cf.current), G(gf, e), _f === null && (_f = e)) : xf();
	}
	function xf() {
		G(Cf, Cf.current), G(gf, gf.current);
	}
	function Sf(e) {
		de(gf), _f === e && (_f = null), de(Cf);
	}
	var Cf = ue(0);
	function wf(e, t) {
		G(gf, gf.current), G(Cf, t);
	}
	function Tf(e) {
		de(Cf), de(gf), _f === e && (_f = null);
	}
	function Ef(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || E8(n) || ex(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var ep = 0, $ = null, tp = null, np = null, rp = !1, ip = !1, ap = !1, op = 0, sp = 0, cp = null, lp = 0;
	function up() {
		throw Error(i(321));
	}
	function dp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!es(e[n], t[n])) return !1;
		return !0;
	}
	function fp(e, t, n, r, i, a) {
		return ep = a, $ = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = e === null || e.memoizedState === null ? ng : rg, ap = !1, a = n(r, i), ap = !1, ip && (a = mp(t, n, r, i)), pp(e), a;
	}
	function pp(e) {
		U.H = tg;
		var t = tp !== null && tp.next !== null;
		if (ep = 0, np = tp = $ = null, rp = !1, sp = 0, cp = null, t) throw Error(i(300));
		e === null || bg || (e = e.dependencies) !== null && lu(e) && (bg = !0);
	}
	function mp(e, t, n, r) {
		$ = e;
		var a = 0;
		do {
			if (ip && (cp = null), sp = 0, ip = !1, 25 <= a) throw Error(i(301));
			if (a += 1, np = tp = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			U.H = ig, o = t(n, r);
		} while (ip);
		return o;
	}
	function hp() {
		var e = U.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Sp(t) : t, e = e.useState()[0], (tp === null ? null : tp.memoizedState) !== e && ($.flags |= 1024), t;
	}
	function gp() {
		var e = op !== 0;
		return op = 0, e;
	}
	function _p(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function vp(e) {
		if (rp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			rp = !1;
		}
		ep = 0, np = tp = $ = null, ip = !1, sp = op = 0, cp = null;
	}
	function yp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return np === null ? $.memoizedState = np = e : np = np.next = e, np;
	}
	function bp() {
		if (tp === null) {
			var e = $.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = tp.next;
		var t = np === null ? $.memoizedState : np.next;
		if (t !== null) np = t, tp = e;
		else {
			if (e === null) throw $.alternate === null ? Error(i(467)) : Error(i(310));
			tp = e, e = {
				memoizedState: tp.memoizedState,
				baseState: tp.baseState,
				baseQueue: tp.baseQueue,
				queue: tp.queue,
				next: null
			}, np === null ? $.memoizedState = np = e : np = np.next = e;
		}
		return np;
	}
	function xp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Sp(e) {
		var t = sp;
		return sp += 1, cp === null && (cp = []), e = fd(cp, e, t), t = $, (np === null ? t.memoizedState : np.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? ng : rg), e;
	}
	function Cp(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Sp(e);
			if (e.$$typeof === V) return;
			if (e.$$typeof === P) return du(e);
		}
		throw Error(i(438, String(e)));
	}
	function wp(e) {
		var t = null, n = $.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = $.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = xp(), $.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = te;
		return t.index++, n;
	}
	function Tp(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ep(e) {
		return em(bp(), tp, e);
	}
	function em(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (ep & f) === f : (yy & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === wu && (d = !0);
					else if ((ep & p) === p) {
						u = u.next, p === wu && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, $.lanes |= p, e2 |= p;
					f = u.action, ap && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, $.lanes |= f, e2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !es(o, e.memoizedState) && (bg = !0, d && (n = Tu) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function tm(e) {
		var t = bp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			es(o, t.memoizedState) || (bg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function nm(e, t, n) {
		var r = $, a = bp(), o = Q;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !es((tp || a).memoizedState, n);
		if (s && (a.memoizedState = n, bg = !0), a = a.queue, eh(am.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || np !== null && !!(np.memoizedState.tag & 1), Sm(e ? 9 : 8, { destroy: void 0 }, im.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, _y === null) throw Error(i(349));
			o || ep & 127 || rm(r, t, n);
		}
		return n;
	}
	function rm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = $.updateQueue) === null ? (t = xp(), $.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function im(e, t, n, r) {
		t.value = n, t.getSnapshot = r, om(t) && sm(e);
	}
	function am(e, t, n) {
		return n(function() {
			om(t) && sm(e);
		});
	}
	function om(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !es(e, n);
		} catch {
			return !0;
		}
	}
	function sm(e) {
		var t = pc(e, 2);
		t !== null && t4(t, e, 2);
	}
	function cm(e) {
		var t = yp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), ap) {
				gt(!0);
				try {
					n();
				} finally {
					gt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Tp,
			lastRenderedState: e
		}, t;
	}
	function lm(e, t, n, r) {
		return e.baseState = n, em(e, tp, typeof r == "function" ? r : Tp);
	}
	function um(e, t, n, r, a) {
		if (Th(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			U.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, dm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function dm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = U.T, o = {};
			o.types = a === null ? null : a.types, U.T = o;
			try {
				var s = n(i, r), c = U.S;
				c !== null && c(o, s), fm(e, t, s);
			} catch (n) {
				mm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), U.T = a;
			}
		} else try {
			a = n(i, r), fm(e, t, a);
		} catch (n) {
			mm(e, t, n);
		}
	}
	function fm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			pm(e, t, n);
		}, function(n) {
			return mm(e, t, n);
		}) : pm(e, t, n);
	}
	function pm(e, t, n) {
		t.status = "fulfilled", t.value = n, hm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, dm(e, n)));
	}
	function mm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, hm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function hm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function gm(e, t) {
		return t;
	}
	function _m(e, t) {
		if (Q) {
			var n = _y.formState;
			if (n !== null) {
				e: {
					var r = $;
					if (Q) {
						if (_l) {
							t: {
								for (var i = _l, a = yl; i.nodeType !== 8;) if (!a || (i = nx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								_l = nx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						xl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = yp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: gm,
			lastRenderedState: t
		}, n.queue = r, n = Sh.bind(null, $, r), r.dispatch = n, r = cm(!1), a = wh.bind(null, $, !1, r.queue), r = yp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = um.bind(null, $, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function vm(e) {
		return ym(bp(), tp, e);
	}
	function ym(e, t, n) {
		if (t = em(e, t, gm)[0], e = Ep(Tp)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Sp(t);
		} catch (e) {
			throw e === sd ? ld : e;
		}
		else r = t;
		t = bp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && ($.flags |= 2048, Sm(9, { destroy: void 0 }, bm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function bm(e, t) {
		e.action = t;
	}
	function xm(e) {
		var t = bp(), n = tp;
		if (n !== null) return ym(t, n, e);
		bp(), t = t.memoizedState, n = bp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Sm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = $.updateQueue) === null && (t = xp(), $.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Cm() {
		return bp().memoizedState;
	}
	function wm(e, t, n, r) {
		var i = yp();
		$.flags |= e, i.memoizedState = Sm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Tm(e, t, n, r) {
		var i = bp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		tp !== null && r !== null && dp(r, tp.memoizedState.deps) ? i.memoizedState = Sm(t, a, n, r) : ($.flags |= e, i.memoizedState = Sm(1 | t, a, n, r));
	}
	function Em(e, t) {
		wm(8390656, 8, e, t);
	}
	function eh(e, t) {
		Tm(2048, 8, e, t);
	}
	function th(e) {
		$.flags |= 4;
		var t = $.updateQueue;
		if (t === null) t = xp(), $.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function nh(e) {
		var t = bp().memoizedState;
		return th({
			ref: t,
			nextImpl: e
		}), function() {
			if (gy & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function rh(e, t) {
		return Tm(4, 2, e, t);
	}
	function ih(e, t) {
		return Tm(4, 4, e, t);
	}
	function ah(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function oh(e, t, n) {
		n = n == null ? null : n.concat([e]), Tm(4, 4, ah.bind(null, t, e), n);
	}
	function sh() {}
	function ch(e, t) {
		var n = bp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && dp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function lh(e, t) {
		var n = bp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && dp(t, r[1])) return r[0];
		if (r = e(), ap) {
			gt(!0);
			try {
				e();
			} finally {
				gt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function uh(e, t, n) {
		return n === void 0 || ep & 0x40000000 && !(yy & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = E2(), $.lanes |= e, e2 |= e, n);
	}
	function dh(e, t, n, r) {
		return es(n, t) ? n : df.current === null ? !(ep & 106) || ep & 0x40000000 && !(yy & 261930) ? (bg = !0, e.memoizedState = n) : (e = E2(), $.lanes |= e, e2 |= e, t) : (e = uh(e, n, r), es(e, t) || (bg = !0), e);
	}
	function fh(e, t, n, r, i) {
		var a = W.p;
		W.p = a !== 0 && 8 > a ? a : 8;
		var o = U.T, s = {};
		s.types = o === null ? null : o.types, U.T = s, wh(e, !1, t, n);
		try {
			var c = i(), l = U.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ch(e, t, td(c, r), T2(e)) : Ch(e, t, r, T2(e));
		} catch (n) {
			Ch(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, T2());
		} finally {
			W.p = a, o !== null && s.types !== null && (o.types = s.types), U.T = o;
		}
	}
	function ph() {}
	function mh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		fh(e, hh(e).queue, t, se, n === null ? ph : function() {
			return gh(e), n(r);
		});
	}
	function hh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: se,
			baseState: se,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Tp,
				lastRenderedState: se
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Tp,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function gh(e) {
		var t = hh(e);
		t.next === null && (t = e.alternate.memoizedState), Ch(e, t.next.queue, {}, T2());
	}
	function _h() {
		return du(_5);
	}
	function vh() {
		return bp().memoizedState;
	}
	function yh() {
		return bp().memoizedState;
	}
	function bh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = T2();
					e = tf(n);
					var r = nf(t, e, n);
					r !== null && (t4(r, t, n), rf(r, t, n)), t = { cache: vu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function xh(e, t, n) {
		var r = T2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Th(e) ? Eh(t, n) : (n = fc(e, t, n, r)) !== null && (t4(n, e, r), eg(n, t, r));
	}
	function Sh(e, t, n) {
		Ch(e, t, n, T2());
	}
	function Ch(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Th(e)) Eh(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, es(s, o)) return dc(e, t, i, 0), _y === null && uc(), !1;
			} catch {}
			if ((n = fc(e, t, i, r)) !== null) return t4(n, e, r), eg(n, t, r), !0;
		}
		return !1;
	}
	function wh(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: E3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Th(e)) {
			if (t) throw Error(i(479));
		} else (t = fc(e, n, r, 2)) !== null && t4(t, e, 2);
	}
	function Th(e) {
		var t = e.alternate;
		return e === $ || t !== null && t === $;
	}
	function Eh(e, t) {
		ip = rp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function eg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, sn(e, n);
		}
	}
	var tg = {
		readContext: du,
		use: Cp,
		useCallback: up,
		useContext: up,
		useEffect: up,
		useImperativeHandle: up,
		useLayoutEffect: up,
		useInsertionEffect: up,
		useMemo: up,
		useReducer: up,
		useRef: up,
		useState: up,
		useDebugValue: up,
		useDeferredValue: up,
		useTransition: up,
		useSyncExternalStore: up,
		useId: up,
		useHostTransitionStatus: up,
		useFormState: up,
		useActionState: up,
		useOptimistic: up,
		useMemoCache: up,
		useCacheRefresh: up,
		useEffectEvent: up
	}, ng = {
		readContext: du,
		use: Cp,
		useCallback: function(e, t) {
			return yp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: du,
		useEffect: Em,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), wm(4194308, 4, ah.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return wm(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			wm(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = yp();
			t = t === void 0 ? null : t;
			var r = e();
			if (ap) {
				gt(!0);
				try {
					e();
				} finally {
					gt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = yp();
			if (n !== void 0) {
				var i = n(t);
				if (ap) {
					gt(!0);
					try {
						n(t);
					} finally {
						gt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = xh.bind(null, $, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = yp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = cm(e);
			var t = e.queue, n = Sh.bind(null, $, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: sh,
		useDeferredValue: function(e, t) {
			return uh(yp(), e, t);
		},
		useTransition: function() {
			var e = cm(!1);
			return e = fh.bind(null, $, e.queue, !0, !1), yp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = $, a = yp();
			if (Q) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), _y === null) throw Error(i(349));
				yy & 127 || rm(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Em(am.bind(null, r, o, e), [e]), r.flags |= 2048, Sm(9, { destroy: void 0 }, im.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = yp(), t = _y.identifierPrefix;
			if (Q) {
				var n = ul, r = ll;
				n = (r & ~(1 << 32 - _t(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = op++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = lp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: _h,
		useFormState: _m,
		useActionState: _m,
		useOptimistic: function(e) {
			var t = yp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = wh.bind(null, $, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: wp,
		useCacheRefresh: function() {
			return yp().memoizedState = bh.bind(null, $);
		},
		useEffectEvent: function(e) {
			var t = yp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (gy & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, rg = {
		readContext: du,
		use: Cp,
		useCallback: ch,
		useContext: du,
		useEffect: eh,
		useImperativeHandle: oh,
		useInsertionEffect: rh,
		useLayoutEffect: ih,
		useMemo: lh,
		useReducer: Ep,
		useRef: Cm,
		useState: function() {
			return Ep(Tp);
		},
		useDebugValue: sh,
		useDeferredValue: function(e, t) {
			return dh(bp(), tp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ep(Tp)[0], t = bp().memoizedState;
			return [typeof e == "boolean" ? e : Sp(e), t];
		},
		useSyncExternalStore: nm,
		useId: vh,
		useHostTransitionStatus: _h,
		useFormState: vm,
		useActionState: vm,
		useOptimistic: function(e, t) {
			return lm(bp(), tp, e, t);
		},
		useMemoCache: wp,
		useCacheRefresh: yh,
		useEffectEvent: nh
	}, ig = {
		readContext: du,
		use: Cp,
		useCallback: ch,
		useContext: du,
		useEffect: eh,
		useImperativeHandle: oh,
		useInsertionEffect: rh,
		useLayoutEffect: ih,
		useMemo: lh,
		useReducer: tm,
		useRef: Cm,
		useState: function() {
			return tm(Tp);
		},
		useDebugValue: sh,
		useDeferredValue: function(e, t) {
			var n = bp();
			return tp === null ? uh(n, e, t) : dh(n, tp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = tm(Tp)[0], t = bp().memoizedState;
			return [typeof e == "boolean" ? e : Sp(e), t];
		},
		useSyncExternalStore: nm,
		useId: vh,
		useHostTransitionStatus: _h,
		useFormState: xm,
		useActionState: xm,
		useOptimistic: function(e, t) {
			var n = bp();
			return tp === null ? (n.baseState = e, [e, n.queue.dispatch]) : lm(n, tp, e, t);
		},
		useMemoCache: wp,
		useCacheRefresh: yh,
		useEffectEvent: nh
	};
	function ag(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var og = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = T2(), i = tf(r);
			i.payload = t, n != null && (i.callback = n), (t = nf(e, i, r)) !== null && (t4(t, e, r), rf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = T2(), i = tf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = nf(e, i, r)) !== null && (t4(t, e, r), rf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = T2(), r = tf(n);
			r.tag = 2, t != null && (r.callback = t), (t = nf(e, r, n)) !== null && (t4(t, e, n), rf(t, e, n));
		}
	};
	function sg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ts(n, r) || !ts(i, a) : !0;
	}
	function cg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && og.enqueueReplaceState(t, t.state, null);
	}
	function lg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = E({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function ug(e) {
		oc(e);
	}
	function dg(e) {
		console.error(e);
	}
	function fg(e) {
		oc(e);
	}
	function pg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function mg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function hg(e, t, n) {
		return n = tf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			pg(e, t);
		}, n;
	}
	function gg(e) {
		return e = tf(e), e.tag = 3, e;
	}
	function _g(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				mg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			mg(t, n, r), typeof i != "function" && (f2 === null ? f2 = /* @__PURE__ */ new Set([this]) : f2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function vg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && cu(t, n, a, !0), (n = gf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return _f === null ? p4() : n.alternate === null && Ey === 0 && (Ey = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ud ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), c3(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ud ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), c3(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return c3(e, r, a), p4(), !1;
		}
		if (Q) return (t = gf.current) === null ? (r !== bl && (t = Error(i(423), { cause: r }), eu(tl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = tl(r, n), a = hg(e.stateNode, r, a), af(e, a), Ey !== 4 && (Ey = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== bl && (e = Error(i(422), { cause: r }), eu(tl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = tl(o, n), a2 === null ? a2 = [o] : a2.push(o), Ey !== 4 && (Ey = 2), t === null) return !0;
		r = tl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = hg(n.stateNode, r, e), af(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (f2 === null || !f2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = gg(a), _g(a, e, n, r), af(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var yg = Error(i(461)), bg = !1;
	function xg(e, t, n, r) {
		t.child = e === null ? wd(t, null, n, r) : Cd(t, e.child, n, r);
	}
	function Sg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return uu(t), r = fp(e, t, n, o, a, i), s = gp(), e !== null && !bg ? (_p(e, t, i), C_(e, t, i)) : (Q && s && pl(t), t.flags |= 1, xg(e, t, r, i), t.child);
	}
	function Cg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !yc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, wg(e, t, a, r, i)) : (e = Sc(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !w_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ts : n, n(o, r) && e.ref === t.ref) return C_(e, t, i);
		}
		return t.flags |= 1, e = bc(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function wg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ts(a, r) && e.ref === t.ref) {
				if (bg = !1, t.pendingProps = r = a, w_(e, i)) e.flags & 131072 && (bg = !0);
				else return t.lanes = e.lanes, C_(e, t, i);
			}
		}
		return a_(e, t, n, r, i);
	}
	function Tg(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return e_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ad(t, a === null ? null : a.cachePool), a === null ? mf() : pf(t, a), bf(t);
			else return r = t.lanes = 536870912, e_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ad(t, null), mf(), xf()) : (ad(t, a.cachePool), pf(t, a), xf(), t.memoizedState = null);
		return xg(e, t, i, n), t.child;
	}
	function Eg(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function e_(e, t, n, r, i) {
		var a = id();
		return a = a === null ? null : {
			parent: _u._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ad(t, null), mf(), bf(t), e !== null && cu(e, t, r, !0), t.childLanes = i, null;
	}
	function t_(e, t) {
		return t = m_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function n_(e, t, n) {
		return Cd(t, e.child, null, n), e = t_(t, t.pendingProps), e.flags |= 2, Sf(t), t.memoizedState = null, e;
	}
	function r_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (Q) {
				if (r.mode === "hidden") return e = t_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Eg(null, e);
				if (yf(t), (e = _l) ? (e = T8(e, yl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: cl === null ? null : {
						id: ll,
						overflow: ul
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Tc(e), n.return = t, t.child = n, gl = t, _l = null)) : e = null, e === null) throw xl(t);
				return t.lanes = 536870912, null;
			}
			return t_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (yf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = n_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (bg || cu(e, t, n, !1), a = (n & e.childLanes) !== 0, bg || a) {
				if (df.current === null) {
					if ((r = _y) !== null && (s = cn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, pc(e, s), t4(r, e, s), yg;
					p4();
				}
				t = n_(e, t, n);
			} else e = o.treeContext, _l = nx(s.nextSibling), gl = t, Q = !0, vl = null, yl = !1, e !== null && hl(t, e), t = t_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = bc(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function i_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function a_(e, t, n, r, i) {
		return uu(t), n = fp(e, t, n, r, void 0, i), r = gp(), e !== null && !bg ? (_p(e, t, i), C_(e, t, i)) : (Q && r && pl(t), t.flags |= 1, xg(e, t, n, i), t.child);
	}
	function o_(e, t, n, r, i, a) {
		return uu(t), t.updateQueue = null, n = mp(t, r, n, i), pp(e), r = gp(), e !== null && !bg ? (_p(e, t, a), C_(e, t, a)) : (Q && r && pl(t), t.flags |= 1, xg(e, t, n, a), t.child);
	}
	function s_(e, t, n, r, i) {
		if (uu(t), t.stateNode === null) {
			var a = gc, o = n.contextType;
			typeof o == "object" && o && (a = du(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = og, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ed(t), o = n.contextType, a.context = typeof o == "object" && o ? du(o) : gc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (ag(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && og.enqueueReplaceState(a, a.state, null), cf(t, r, a, i), sf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = lg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = gc, typeof u == "object" && u && (o = du(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && cg(t, a, r, o), Td = !1;
			var f = t.memoizedState;
			a.state = f, cf(t, r, a, i), sf(), l = t.memoizedState, s || f !== l || Td ? (typeof d == "function" && (ag(t, n, d, r), l = t.memoizedState), (c = Td || sg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ef(e, t), o = t.memoizedProps, u = lg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = gc, typeof l == "object" && l && (c = du(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && cg(t, a, r, c), Td = !1, f = t.memoizedState, a.state = f, cf(t, r, a, i), sf();
			var p = t.memoizedState;
			o !== d || f !== p || Td || e !== null && e.dependencies !== null && lu(e.dependencies) ? (typeof s == "function" && (ag(t, n, s, r), p = t.memoizedState), (u = Td || sg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && lu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, i_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Cd(t, e.child, null, i), t.child = Cd(t, null, n, i)) : xg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = C_(e, t, i), e;
	}
	function c_(e, t, n, r) {
		return Tl(), t.flags |= 256, xg(e, t, n, r), t.child;
	}
	var l_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function u_(e) {
		return {
			baseLanes: e,
			cachePool: od()
		};
	}
	function d_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= r2), e;
	}
	function f_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Cf.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (Q) {
				if (i ? vf(t) : xf(), (e = _l) ? (e = T8(e, yl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: cl === null ? null : {
						id: ll,
						overflow: ul
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Tc(e), n.return = t, t.child = n, gl = t, _l = null)) : e = null, e === null) throw xl(t);
				return t.lanes = ex(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (xf(), i = t.mode, a = m_({
				mode: "hidden",
				children: a
			}, i), r = Cc(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = u_(n), r.childLanes = d_(e, o, n), t.memoizedState = l_, Eg(null, r)) : (vf(t), p_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return g_(e, t, a, o, r, c, s, n);
		}
		return i ? (xf(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = bc(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Cc(i, a, n, null), i.flags |= 2) : i = bc(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Eg(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = u_(n) : ((a = i.cachePool) === null ? a = od() : (s = _u._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = d_(e, o, n), t.memoizedState = l_, Eg(e.child, r)) : (vf(t), n = e.child, e = n.sibling, n = bc(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function p_(e, t) {
		return t = m_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function m_(e, t) {
		return e = vc(22, e, null, t), e.lanes = 0, e;
	}
	function h_(e, t, n) {
		return Cd(t, e.child, null, n), e = p_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function g_(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (vf(t), t.flags &= -257, h_(e, t, c)) : t.memoizedState === null ? (xf(), o = a.fallback, s = t.mode, a = m_({
			mode: "visible",
			children: a.children
		}, s), o = Cc(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Cd(t, e.child, null, c), a = t.child, a.memoizedState = u_(c), a.childLanes = d_(e, r, c), t.memoizedState = l_, Eg(null, a)) : (xf(), t.child = e.child, t.flags |= 128, null);
		if (vf(t), ex(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
			return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, eu({
				value: a,
				source: null,
				stack: null
			})), h_(e, t, c);
		}
		if (bg || cu(e, t, c, !1), r = (c & e.childLanes) !== 0, bg || r) {
			if (df.current !== null) return h_(e, t, c);
			if ((r = _y) !== null && (a = cn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, pc(e, a), t4(r, e, a), yg;
			return E8(o) || p4(), h_(e, t, c);
		}
		return E8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, _l = nx(o.nextSibling), gl = t, Q = !0, vl = null, yl = !1, e !== null && hl(t, e), t = p_(t, a.children), t.flags |= 0x8001000, t);
	}
	function __(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ou(e.return, t, n);
	}
	function v_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Ef(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function y_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function b_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function x_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Cf.current;
		if (t.flags & 128) return wf(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, wf(t, o), i === "backwards" && e !== null ? (b_(e), xg(e, t, r, n), b_(e)) : xg(e, t, r, n), r = Q ? al : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && __(e, n, t);
			else if (e.tag === 19) __(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, b_(t)), y_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && Ef(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				y_(t, !0, n, null, a, r);
				break;
			case "together":
				y_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = v_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), y_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function S_(e, t, n) {
		var r = t.pendingProps;
		return iu(t, t.type, r.value), xg(e, t, r.children, n), t.child;
	}
	function C_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), e2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (cu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = bc(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = bc(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function w_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && lu(e));
	}
	function T_(e, t, n) {
		switch (t.tag) {
			case 3:
				ge(t, t.stateNode.containerInfo), iu(t, _u, e.memoizedState.cache), Tl();
				break;
			case 27:
			case 5:
				ve(t);
				break;
			case 4:
				ge(t, t.stateNode.containerInfo);
				break;
			case 10:
				iu(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, yf(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return vf(t), t.flags |= 128, null;
					r = cu(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? f_(e, t, n) : (vf(t), (e = C_(e, t, n)) === null ? null : e.sibling);
				}
				vf(t);
				break;
			case 19:
				if (t.flags & 128) return x_(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (cu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return x_(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), wf(t, Cf.current), r) break;
				return null;
			case 22: return t.lanes = 0, Tg(e, t, n, t.pendingProps);
			case 24: iu(t, _u, e.memoizedState.cache);
		}
		return C_(e, t, n);
	}
	function E_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) bg = !0;
			else {
				if (!w_(e, n) && !(t.flags & 128)) return bg = !1, T_(e, t, n);
				bg = !!(e.flags & 131072);
			}
		} else bg = !1, Q && t.flags & 1048576 && fl(t, al, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = pd(t.elementType), t.type = e, typeof e == "function") yc(e) ? (r = lg(e, r), t.tag = 1, t = s_(null, t, e, r, n)) : (t.tag = 0, t = a_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === F) {
								t.tag = 11, t = Sg(null, t, e, r, n);
								break e;
							}
							if (a === R) {
								t.tag = 14, t = Cg(null, t, e, r, n);
								break e;
							}
							if (a === P) {
								t.tag = 10, t.type = e, t = S_(null, t, n);
								break e;
							}
						}
						throw t = H(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return a_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = lg(r, t.pendingProps), s_(e, t, r, a, n);
			case 3:
				e: {
					if (ge(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ef(e, t), cf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, iu(t, _u, r), r !== o.cache && su(t, [_u], n, !0), sf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = c_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = tl(Error(i(424)), t), eu(a), t = c_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, _l = nx(e.firstChild), gl = t, Q = !0, vl = null, yl = !0, n = wd(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (Tl(), r === a) {
							t = C_(e, t, n);
							break e;
						}
						xg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return i_(e, t), e === null ? (n = gx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Q || (t.stateNode = ob(t.type, t.pendingProps, me.current, t)) : t.memoizedState = gx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ve(t), e === null && Q && (r = t.stateNode = sx(t.type, t.pendingProps, me.current), gl = t, yl = !0, a = _l, hb(t.type) ? (rx = a, _l = nx(r.firstChild)) : _l = a), xg(e, t, t.pendingProps.children, n), i_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Q && ((a = r = _l) && ((r = C8(r, t.type, t.pendingProps, yl)) === null ? a = !1 : (t.stateNode = r, gl = t, _l = nx(r.firstChild), yl = !1, a = !0)), a || xl(t)), ve(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, sb(a, o) ? r = null : s !== null && sb(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = fp(e, t, hp, null, null, n), _5._currentValue = a), i_(e, t), xg(e, t, r, n), t.child;
			case 6: return e === null && Q && ((e = n = _l) && ((n = w8(n, t.pendingProps, yl)) === null ? e = !1 : (t.stateNode = n, gl = t, _l = null, e = !0)), e || xl(t)), null;
			case 13: return f_(e, t, n);
			case 4: return ge(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Cd(t, null, r, n) : xg(e, t, r, n), t.child;
			case 11: return Sg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, i_(e, t), xg(e, t, r, n), t.child;
			case 8:
			case 12: return xg(e, t, t.pendingProps.children, n), t.child;
			case 10: return S_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, uu(t), a = du(a), r = r(a), t.flags |= 1, xg(e, t, r, n), t.child;
			case 14: return Cg(e, t, t.type, t.pendingProps, n);
			case 15: return wg(e, t, t.type, t.pendingProps, n);
			case 19: return x_(e, t, n);
			case 31: return r_(e, t, n);
			case 22: return Tg(e, t, n, t.pendingProps);
			case 24: return uu(t), r = du(_u), e === null ? ((a = id()) === null && (a = _y, o = vu(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ed(t), iu(t, _u, a)) : ((e.lanes & n) !== 0 && (ef(e, t), cf(t, null, null, n), sf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, iu(t, _u, r), r !== a.cache && su(t, [_u], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), iu(t, _u, r))), xg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Q && pl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : i_(e, t), xg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function e1(e) {
		e.flags |= 4;
	}
	function t1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? i5(t, r) : i5(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (u4()) e.flags |= 8192;
				else throw md = ud, cd;
			}
		} else e.flags &= -16777217;
	}
	function n1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !a5(t)) {
			if (u4()) e.flags |= 8192;
			else throw md = ud, cd;
		}
	}
	function r1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : tn(), e.lanes |= t, i2 |= t);
	}
	function i1(e, t) {
		if (!Q) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function a1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function o1(e, t, n) {
		var r = t.pendingProps;
		switch (ml(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return a1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), au(_u), _e(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (wl(t) ? e1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, El())), a1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (e1(t), o === null ? (a1(t), t1(t, a, null, r, n)) : (a1(t), n1(t, o))) : o ? o === e.memoizedState ? (a1(t), t.flags &= -16777217) : (e1(t), a1(t), n1(t, o)) : ((e = e.memoizedProps) !== r && e1(t), a1(t), t1(t, a, e, r, n)), null;
			case 27:
				if (ye(t), n = me.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return a1(t), t.subtreeFlags &= -33554433, null;
					}
					e = fe.current, wl(t) ? Sl(t, e) : (e = sx(a, r, n), t.stateNode = e, e1(t));
				}
				return a1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ye(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return a1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = fe.current, wl(t)) Sl(t, o);
					else {
						var s = rb(me.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[mn] = t, o[hn] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, C6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && e1(t);
					}
				}
				return a1(t), t.subtreeFlags &= -33554433, t1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && e1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = me.current, wl(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = gl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[mn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || b6(e.nodeValue, n))) || xl(t, !0);
					} else e = rb(e).createTextNode(r), e[mn] = t, t.stateNode = e;
				}
				return a1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = wl(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[mn] = t;
						} else Tl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						a1(t), e = !1;
					} else n = El(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Sf(t), t) : (Sf(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return a1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = wl(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[mn] = t;
						} else Tl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						a1(t), a = !1;
					} else a = El(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Sf(t), t) : (Sf(t), null);
				}
				return Sf(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), r1(t, t.updateQueue), a1(t), null);
			case 4: return _e(), e === null && u6(t.stateNode.containerInfo), t.flags |= 67108864, a1(t), null;
			case 10: return au(t.type), a1(t), null;
			case 19:
				if (Tf(t), (r = t.memoizedState) === null) return a1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) i1(r, !1);
					else {
						if (Ey !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = Ef(e)) !== null) {
								for (t.flags |= 128, i1(r, !1), e = o.updateQueue, t.updateQueue = e, r1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) xc(n, e), n = n.sibling;
								return wf(t, Cf.current & 1 | 2), Q && dl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && at() > u2 && (t.flags |= 128, a = !0, i1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = Ef(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, r1(t, e), i1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !Q) return a1(t), null;
						} else 2 * at() - r.renderingStartTime > u2 && n !== 536870912 && (t.flags |= 128, a = !0, i1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = at(), e.sibling = null, o = Cf.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || Q ? wf(t, o) : (n = o, G(gf, t), G(Cf, n), _f === null && (_f = t)), Q && dl(t, r.treeForkCount), e;
				}
				return a1(t), null;
			case 22:
			case 23: return Sf(t), hf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (a1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : a1(t), (n = t.updateQueue) !== null && r1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && de(rd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), au(_u), a1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, a1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function s1(e, t) {
		switch (ml(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return au(_u), _e(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ye(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Sf(t), t.alternate === null) throw Error(i(340));
					Tl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Sf(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Tl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Tf(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return _e(), null;
			case 10: return au(t.type), null;
			case 22:
			case 23: return Sf(t), hf(), e !== null && de(rd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return au(_u), null;
			default: return null;
		}
	}
	function c1(e, t) {
		switch (ml(t), t.tag) {
			case 3:
				au(_u), _e();
				break;
			case 26:
			case 27:
			case 5:
				ye(t);
				break;
			case 4:
				_e();
				break;
			case 31:
				t.memoizedState !== null && Sf(t);
				break;
			case 13:
				Sf(t);
				break;
			case 19:
				Tf(t);
				break;
			case 10:
				au(t.type);
				break;
			case 22:
			case 23:
				Sf(t), hf(), e !== null && de(rd);
				break;
			case 24: au(_u);
		}
	}
	function l1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			s3(t, t.return, e);
		}
	}
	function u1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								s3(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			s3(t, t.return, e);
		}
	}
	function d1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				uf(t, n);
			} catch (t) {
				s3(e, e.return, t);
			}
		}
	}
	function f1(e, t, n) {
		n.props = lg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			s3(e, t, n);
		}
	}
	function p1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = rc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = e8(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new t8(e);
							p(e.child, !1, v8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			s3(e, t, n);
		}
	}
	function m1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				s3(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				s3(e, t, n);
			}
			else n.current = null;
		}
	}
	function h1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) b8(e.stateNode, t[n]);
	}
	function g1(e) {
		for (var t = e.return; t !== null && (y1(t) && b8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function _1(e) {
		for (var t = e.return; t !== null && (y1(t) && x8(e.stateNode, t.stateNode), !v1(t));) t = t.return;
	}
	function v1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function y1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function b1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			s3(e, e.return, t);
		}
	}
	function x1(e, t, n) {
		try {
			var r = e.stateNode;
			T6(r, e.type, n, t), r[hn] = t;
		} catch (t) {
			s3(e, e.return, t);
		}
	}
	function S1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hb(e.type) || e.tag === 4;
	}
	function C1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || S1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && hb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function w1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = oi)), h1(e, r), J = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, hb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (w1(e, t, n, r), e = e.sibling; e !== null;) w1(e, t, n, r), e = e.sibling;
	}
	function T1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), h1(e, r), J = !0;
		else if (i !== 4 && (i === 27 && (h1(e, r), r = null, hb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (T1(e, t, n, r), e = e.sibling; e !== null;) T1(e, t, n, r), e = e.sibling;
	}
	function E1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			C6(t, r, n), t[mn] = e, t[hn] = n;
		} catch (t) {
			s3(e, e.return, t);
		}
	}
	var e0 = !1, t0 = null;
	function n0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (e0 = !0);
	}
	var r0 = null;
	function i0() {
		var e = r0;
		return r0 = null, e;
	}
	var a0 = 0;
	function o0(e, t, n, r, i) {
		return a0 = 0, s0(e.child, t, n, r, i);
	}
	function s0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = xb(o);
					r.push(s), s.view && (a = !0);
				} else a || xb(o).view && (a = !0);
				e0 = !0, vb(o, a0 === 0 ? t : t + "_" + a0, n), a0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || s0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function c0(e, t) {
		for (; e !== null;) e.tag === 5 ? yb(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || c0(e.child, t), e = e.sibling;
	}
	function l0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (l0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = ac(t.default, t.share)) !== "none" && (o0(e, n, t, null, !1) || c0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function u0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = rc(r, n), a = ac(r.default, n.paired ? r.share : r.enter);
			a === "none" ? l0(e) : o0(e, i, a, null, !1) ? (l0(e), n.paired || t || e4(e, r.onEnter)) : c0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) u0(e, t), e = e.sibling;
		else l0(e);
	}
	function d0(e) {
		if (t0 !== null && t0.size !== 0) {
			var t = t0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = ac(n.default, n.share);
								if (a !== "none" && (o0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, e4(e, n.onShare)) : c0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					d0(e);
				}
				e = e.sibling;
			}
		}
	}
	function f0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = rc(t, e.stateNode), r = t0 === null ? void 0 : t0.get(n), i = ac(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (o0(e, n, i, null, !1) ? r === void 0 ? e4(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, t0.delete(n), e4(e, t.onShare)) : c0(e.child, !1)), t0 !== null && d0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) f0(e), e = e.sibling;
		else t0 !== null && d0(e);
	}
	function p0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = rc(t, e.stateNode);
				t = ac(t.default, t.update), e.flags &= -5, t !== "none" && o0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && p0(e);
			e = e.sibling;
		}
	}
	function m0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, c0(e.child, !1));
				}
				m0(e);
			}
			e = e.sibling;
		}
	}
	function h0(e) {
		if (e.tag === 30) e.stateNode.paired = null, c0(e.child, !1), m0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) h0(e), e = e.sibling;
		else m0(e);
	}
	function g0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? c0(e.child, !1) : e.subtreeFlags & 33554432 && g0(e), e = e.sibling;
	}
	function _0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && a0 < a.length) {
					var l = a[a0], u = xb(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && vb(c, a0 === 0 ? n : n + "_" + a0, i), s && e.flags & 4 || (r0 === null && (r0 = []), r0.push(c, a0 === 0 ? r : r + "_" + a0, t.memoizedProps)), a0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : _0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function v0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = rc(n, r), a = ac(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				a0 = 0, i = _0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || e4(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && v0(e, t);
			e = e.sibling;
		}
	}
	var y0 = !1, b0 = !1, x0 = !1, S0 = !1, C0 = typeof WeakSet == "function" ? WeakSet : Set, w0 = null, T0 = !1, E0 = !1, ev = !1, tv = !1;
	function nv(e, t, n) {
		if (e = e.containerInfo, tb = T5, e = os(e), ss(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (nb = {
			focusedElem: e,
			selectionRange: r
		}, T5 = !1, n = (n & 335544064) === n, w0 = t, t = n ? 9270 : 1024; w0 !== null;) {
			if (e = w0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && f0(r[a]);
			if (e.alternate === null && e.flags & 2) n && n0(e), rv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && f0(r), rv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && n0(e), rv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, w0 = r) : (n && p0(e), rv(n));
			}
		}
		t0 = null;
	}
	function rv(e) {
		for (; w0 !== null;) {
			var t = w0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = lg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							s3(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) S8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								S8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = rc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = ac(a.default, a.update)) !== "none" && o0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, w0 = r;
				break;
			}
			w0 = t.return;
		}
	}
	function iv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				wv(e, n), r & 4 && l1(5, n);
				break;
			case 1:
				if (wv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						s3(n, n.return, e);
					}
					else {
						var i = lg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							s3(n, n.return, e);
						}
					}
				}
				r & 64 && d1(n), r & 512 && p1(n, n.return);
				break;
			case 3:
				if (wv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						uf(e, t);
					} catch (e) {
						s3(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && E1(n);
			case 26:
			case 5:
				wv(e, n), t === null && r & 4 && b1(n), r & 512 && p1(n, n.return);
				break;
			case 12:
				wv(e, n);
				break;
			case 31:
				wv(e, n), r & 4 && pv(e, n);
				break;
			case 13:
				wv(e, n), r & 4 && mv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = d3.bind(null, n), tx(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || y0)) {
					var a = t !== null && t.memoizedState !== null || b0;
					t = y0, i = b0, y0 = r, (b0 = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Ev(e, n, r)) : wv(e, n), y0 = t, b0 = i;
				}
				break;
			case 30:
				wv(e, n), r & 512 && p1(n, n.return);
				break;
			case 7: r & 512 && p1(n, n.return);
			default: wv(e, n);
		}
	}
	function av(e, t) {
		for (e = e.child; e !== null;) ov(e, t), e = e.sibling;
	}
	function ov(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					s3(e, e.return, t);
				}
				sv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, J = !0;
				} catch (t) {
					s3(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? _b(s, !0) : _b(e.stateNode, !1);
				} catch (t) {
					s3(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && av(e, t);
				break;
			default: av(e, t);
		}
	}
	function sv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						ov(n, r);
						break e;
					case 22:
						n.memoizedState === null && sv(n, r);
						break e;
					default: sv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function cv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, cv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && xn(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var lv = null, uv = !1;
	function dv(e, t, n) {
		for (n = n.child; n !== null;) fv(e, t, n), n = n.sibling;
	}
	function fv(e, t, n) {
		if (ht && typeof ht.onCommitFiberUnmount == "function") try {
			ht.onCommitFiberUnmount(mt, n);
		} catch {}
		switch (n.tag) {
			case 26:
				b0 || m1(n, t), dv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !b0 && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				b0 || m1(n, t), _1(n);
				var r = lv, i = uv;
				hb(n.type) && (lv = n.stateNode, uv = !1), dv(e, t, n), cx(n.stateNode, n.type, n.memoizedProps), lv = r, uv = i;
				break;
			case 5: b0 || m1(n, t), _1(n);
			case 6:
				if (n.tag === 6 && _1(n), r = lv, i = uv, lv = null, dv(e, t, n), lv = r, uv = i, lv !== null) {
					if (uv) try {
						(lv.nodeType === 9 ? lv.body : lv.nodeName === "HTML" ? lv.ownerDocument.body : lv).removeChild(n.stateNode), J = !0;
					} catch (e) {
						s3(n, t, e);
					}
					else try {
						lv.removeChild(n.stateNode), J = !0;
					} catch (e) {
						s3(n, t, e);
					}
				}
				break;
			case 18:
				lv !== null && (uv ? (e = lv, gb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), w7(e)) : gb(lv, n.stateNode));
				break;
			case 4:
				r = lv, i = uv, lv = n.stateNode.containerInfo, uv = !0, dv(e, t, n), lv = r, uv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				u1(2, n, t), b0 || u1(4, n, t), dv(e, t, n);
				break;
			case 1:
				b0 || (m1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && f1(n, t, r)), dv(e, t, n);
				break;
			case 21:
				dv(e, t, n);
				break;
			case 22:
				b0 = (r = b0) || n.memoizedState !== null, dv(e, t, n), b0 = r;
				break;
			case 30:
				m1(n, t), dv(e, t, n);
				break;
			case 7:
				b0 || m1(n, t), dv(e, t, n);
				break;
			default: dv(e, t, n);
		}
	}
	function pv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				w7(e);
			} catch (e) {
				s3(t, t.return, e);
			}
		}
	}
	function mv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			w7(e);
		} catch (e) {
			s3(t, t.return, e);
		}
	}
	function hv(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new C0()), t;
			case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new C0()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function gv(e, t) {
		var n = hv(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = f3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function _v(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (hb(l.type)) {
							lv = l.stateNode, uv = !1;
							break e;
						}
						break;
					case 5:
						lv = l.stateNode, uv = !1;
						break e;
					case 3:
					case 4:
						lv = l.stateNode.containerInfo, uv = !0;
						break e;
				}
				l = l.return;
			}
			if (lv === null) throw Error(i(160));
			fv(s, c, o), lv = null, uv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) yv(t, e, n), t = t.sibling;
	}
	var vv = null;
	function yv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				_v(t, e, n), bv(e), a & 4 && (u1(3, e, e.return), l1(3, e), u1(5, e, e.return));
				break;
			case 1:
				_v(t, e, n), bv(e), a & 512 && (b0 || r === null || m1(r, r.return)), a & 64 && y0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = vv, _v(t, e, n), bv(e), a & 512 && (b0 || r === null || m1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (y0) e.stateNode = ob(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[bn] || r[mn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), C6(r, t, n), r[mn] = e, En(r), t = r;
												break e;
											case "link":
												if (o = t5("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), C6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = t5("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), C6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[mn] = e, En(r), t = r;
									}
									e.stateNode = t;
								}
							} else y0 || n5(o, e.type, e.stateNode);
						} else e.stateNode = Cx(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && x1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || b0 || t.parentNode.removeChild(t) : a.count--, n === null ? y0 || n5(o, e.type, e.stateNode) : Cx(o, n, e.memoizedProps));
				}
				break;
			case 27:
				_v(t, e, n), bv(e), a & 512 && (b0 || r === null || m1(r, r.return)), r !== null && a & 4 && x1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = x0, x0 = !1, _v(t, e, n), x0 = o, bv(e), a & 512 && (b0 || r === null || m1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						Tr(t, ""), J = !0;
					} catch (t) {
						s3(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, x1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (S0 = !0);
				break;
			case 6:
				if (_v(t, e, n), bv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, J = !0;
					} catch (t) {
						s3(e, e.return, t);
					}
				}
				break;
			case 3:
				if (J = !1, e5 = null, o = vv, vv = fx(t.containerInfo), _v(t, e, n), vv = o, bv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					w7(t.containerInfo);
				} catch (t) {
					s3(e, e.return, t);
				}
				S0 && (S0 = !1, xv(e)), J = !1;
				break;
			case 4:
				a = x0, x0 = y0, r = lr(), o = vv, vv = fx(e.stateNode.containerInfo), _v(t, e, n), bv(e), vv = o, J && E0 && (ev = !0), J = r, x0 = a;
				break;
			case 12:
				_v(t, e, n), bv(e);
				break;
			case 31:
				_v(t, e, n), bv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 13:
				_v(t, e, n), bv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (c2 = at()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = y0, l = b0, u = x0;
				y0 = c || o, x0 = u || o, b0 = l || s, _v(t, e, n), b0 = l, x0 = u, y0 = c, bv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || y0 || b0 || (t = s || b0, n = y0, r = b0, y0 = o || y0, b0 = t, Tv(e, 2), y0 = n, b0 = r), !o && x0 || av(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, gv(e, n));
				break;
			case 19:
				_v(t, e, n), bv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, gv(e, t));
				break;
			case 30:
				a & 512 && (b0 || r === null || m1(r, r.return)), a = lr(), o = E0, s = (n & 335544064) === n, c = e.memoizedProps, E0 = s && ac(c.default, c.update) !== "none", _v(t, e, n), bv(e), s && r !== null && J && (e.flags |= 4), E0 = o, J = a;
				break;
			case 21: break;
			case 7: a & 512 && (b0 || r === null || m1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: _v(t, e, n), bv(e);
		}
	}
	function bv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (S1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (y1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (v1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						T1(e, C1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (Tr(l, ""), n.flags &= -33), T1(e, C1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						w1(e, C1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				s3(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function xv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			xv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, T5 = !0, t.reset(), T5 = !1), e = e.sibling;
		}
	}
	function Sv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Cv(t, e), t = t.sibling;
		else v0(t, !1);
	}
	function Cv(e, t) {
		var n = e.alternate;
		if (n === null) u0(e, !1);
		else switch (e.tag) {
			case 3:
				if (tv = T0 = !1, i0(), Sv(t, e), !T0 && !ev) {
					if ((e = r0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						yb(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), tv = !0;
				}
				r0 = null;
				break;
			case 5:
				Sv(t, e);
				break;
			case 4:
				r = T0, T0 = !1, Sv(t, e), T0 && (ev = !0), T0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Sv(t, e) : u0(e, !1));
				break;
			case 30:
				r = T0, i = i0(), T0 = !1, Sv(t, e), T0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = rc(a, o), o = rc(n.memoizedProps, o);
				var s = ac(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, a0 = 0, t = _0(e, n, t, o, s, a, !0), a0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (e4(e, e.memoizedProps.onUpdate), r0 = i) : i !== null && (i.push.apply(i, r0), r0 = i), T0 = e.flags & 32 ? !0 : r;
				break;
			default: Sv(t, e);
		}
	}
	function wv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) iv(e, t.alternate, t), t = t.sibling;
	}
	function Tv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					u1(4, n, n.return), Tv(n, r);
					break;
				case 1:
					m1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && f1(n, n.return, i), Tv(n, r);
					break;
				case 27: r & 2 && cx(n.stateNode, n.type, n.memoizedProps);
				case 5:
					m1(n, n.return), n.tag !== 5 && n.tag !== 27 || _1(n), Tv(n, r);
					break;
				case 6:
					_1(n);
					break;
				case 26:
					m1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || b0 || i.parentNode.removeChild(i), Tv(n, r);
					break;
				case 22:
					n.memoizedState === null && Tv(n, r);
					break;
				case 30:
					m1(n, n.return), Tv(n, r);
					break;
				case 7: m1(n, n.return);
				default: Tv(n, r);
			}
			e = e.sibling;
		}
	}
	function Ev(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ev(i, a, n), l1(4, a);
					break;
				case 1:
					if (Ev(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						s3(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) lf(l[i], c);
						} catch (e) {
							s3(r, r.return, e);
						}
					}
					s && o & 64 && d1(a), p1(a, a.return);
					break;
				case 27: n & 2 && E1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || g1(a), Ev(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 6:
					g1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || y0 || n5(fx(c.ownerDocument), a.type, c), Ev(i, a, n), s && r === null && o & 4 && b1(a), p1(a, a.return);
					break;
				case 12:
					Ev(i, a, n);
					break;
				case 31:
					Ev(i, a, n), s && o & 4 && pv(i, a);
					break;
				case 13:
					Ev(i, a, n), s && o & 4 && mv(i, a);
					break;
				case 22:
					a.memoizedState === null && Ev(i, a, n), p1(a, a.return);
					break;
				case 30:
					Ev(i, a, n), p1(a, a.return);
					break;
				case 7: p1(a, a.return);
				default: Ev(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ey(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && yu(n));
	}
	function ty(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && yu(e));
	}
	function ny(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ry(e, t, n, r), t = t.sibling;
		else i && g0(t);
	}
	function ry(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && h0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				ny(e, t, n, r), a & 2048 && l1(9, t);
				break;
			case 1:
				ny(e, t, n, r);
				break;
			case 3:
				ny(e, t, n, r), i && tv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && yu(a)));
				break;
			case 12:
				if (a & 2048) {
					ny(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						s3(t, t.return, e);
					}
				} else ny(e, t, n, r);
				break;
			case 31:
			case 13:
				ny(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && h0(t), o._visibility & 2 ? ny(e, t, n, r) : (o._visibility |= 2, iy(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && h0(s), o._visibility & 2 ? ny(e, t, n, r) : ay(e, t)), a & 2048 && ey(s, t);
				break;
			case 24:
				ny(e, t, n, r), a & 2048 && ty(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (c0(a.child, !0), c0(t.child, !0)), ny(e, t, n, r);
				break;
			default: ny(e, t, n, r);
		}
	}
	function iy(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					iy(a, o, s, c, i), l1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, iy(a, o, s, c, i)) : u._visibility & 2 ? iy(a, o, s, c, i) : ay(a, o), i && l & 2048 && ey(o.alternate, o);
					break;
				case 24:
					iy(a, o, s, c, i), i && l & 2048 && ty(o.alternate, o);
					break;
				default: iy(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ay(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ay(n, r), i & 2048 && ey(r.alternate, r);
					break;
				case 24:
					ay(n, r), i & 2048 && ty(r.alternate, r);
					break;
				default: ay(n, r);
			}
			t = t.sibling;
		}
	}
	var oy = 8192;
	function sy(e, t, n) {
		if (e.subtreeFlags & oy) for (e = e.child; e !== null;) cy(e, t, n), e = e.sibling;
	}
	function cy(e, t, n) {
		switch (e.tag) {
			case 26:
				sy(e, t, n), e.flags & oy && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && s5(n, e)) : c5(n, vv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				sy(e, t, n), e.flags & oy && (e = e.stateNode, (t & 335544128) === t && s5(n, e));
				break;
			case 3:
			case 4:
				var r = vv;
				vv = fx(e.stateNode.containerInfo), sy(e, t, n), vv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = oy, oy = 16777216, sy(e, t, n), oy = r) : sy(e, t, n));
				break;
			case 30:
				if ((e.flags & oy) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, t0 === null && (t0 = /* @__PURE__ */ new Map()), t0.set(r, i);
				}
				sy(e, t, n);
				break;
			default: sy(e, t, n);
		}
	}
	function ly(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function uy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, py(r, e);
			}
			ly(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) dy(e), e = e.sibling;
	}
	function dy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				uy(e), e.flags & 2048 && u1(9, e, e.return);
				break;
			case 3:
			case 12:
				uy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, fy(e)) : uy(e);
				break;
			default: uy(e);
		}
	}
	function fy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, py(r, e);
			}
			ly(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					u1(8, t, t.return), fy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, fy(t));
					break;
				default: fy(t);
			}
			e = e.sibling;
		}
	}
	function py(e, t) {
		for (; w0 !== null;) {
			var n = w0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					u1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: yu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, w0 = r;
			else for (n = e; w0 !== null;) {
				r = w0;
				var i = r.sibling, a = r.return;
				if (cv(r), r === n) {
					w0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, w0 = i;
					break;
				}
				w0 = a;
			}
		}
	}
	var my = {
		getCacheForType: function(e) {
			var t = du(_u), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return du(_u).controller.signal;
		}
	}, hy = typeof WeakMap == "function" ? WeakMap : Map, gy = 0, _y = null, vy = null, yy = 0, by = 0, xy = null, Sy = !1, Cy = !1, wy = !1, Ty = 0, Ey = 0, e2 = 0, t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = null, o2 = null, s2 = !1, c2 = 0, l2 = 0, u2 = 1e400, d2 = null, f2 = null, p2 = 0, m2 = null, h2 = null, g2 = 0, _2 = 0, v2 = null, y2 = null, b2 = null, x2 = null, S2 = null, C2 = 0, w2 = null;
	function T2() {
		return gy & 2 && yy !== 0 ? yy & -yy : U.T === null ? dn() : E3();
	}
	function E2() {
		if (r2 === 0) {
			if (!(yy & 536870912) || Q) {
				var e = xt;
				!((xt <<= 1) & 3932160) && (xt = 262144), r2 = e;
			} else r2 = 536870912;
		}
		return (e = gf.current) !== null && (e.flags |= 32), r2;
	}
	function e4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = e8(rc(e.memoizedProps, n))), x2 === null && (x2 = []), x2.push(t.bind(null, r));
		}
	}
	function t4(e, t, n) {
		(e === _y && (by === 2 || by === 9) || e.cancelPendingCommit !== null) && (c4(e, 0), a4(e, yy, r2, !1)), rn(e, n), gy & 2 && e === _y || (e === _y && (!(gy & 2) && (t2 |= n), Ey === 4 && a4(e, yy, r2, !1)), y3(e));
	}
	function n4(e, t, n) {
		if (gy & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Tt(e, t), a = r ? g4(e, t) : m4(e, t, !0), o = r;
		do {
			if (a === 0) {
				Cy && !r && a4(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !i4(n)) a = m4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = a2;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (c4(c, s).flags |= 256), (s = m4(c, s, !1)) !== 2 && s !== 6) {
								if (wy && !l) {
									c.errorRecoveryDisabledLanes |= o, t2 |= o, a = 4;
									break e;
								}
								o = o2, o2 = a, o !== null && (o2 === null ? o2 = o : o2.push.apply(o2, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					c4(e, 0), a4(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							a4(r, t, r2, !Sy);
							break e;
						case 2:
							o2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = c2 + 300 - at(), 10 < a)) {
						if (a4(r, t, r2, !Sy), wt(r, 0, !0) !== 0) break e;
						g2 = t, r.timeoutHandle = lb(r4.bind(null, r, n, o2, d2, s2, t, r2, t2, i2, Sy, o, "Throttled", -0, 0), a);
						break e;
					}
					r4(r, n, o2, d2, s2, t, r2, t2, i2, Sy, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		y3(e);
	}
	function r4(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: oi
		}, t0 = null, cy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = f5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? c2 - at() : (a & 4194048) === a ? l2 - at() : 0, (m = u5(d, m)) !== null) ? (g2 = a, e.cancelPendingCommit = m(C4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), a4(e, a, o, !l)) : C4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function i4(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!es(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function a4(e, t, n, r) {
		t = Et(e, t), t &= ~n2, t &= ~t2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - _t(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && on(e, n, t);
	}
	function o4() {
		return gy & 6 ? !0 : (b3(0, !1), !1);
	}
	function s4() {
		if (vy !== null) {
			if (by === 0) var e = vy.return;
			else e = vy, ru = nu = null, vp(e), _d = null, vd = 0, e = vy;
			for (; e !== null;) c1(e.alternate, e), e = e.return;
			vy = null;
		}
	}
	function c4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, ub(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), g2 = 0, s4(), _y = e, vy = n = bc(e.current, null), yy = t, by = 0, xy = null, Sy = !1, Cy = Tt(e, t), wy = !1, i2 = r2 = n2 = t2 = e2 = Ey = 0, o2 = a2 = null, s2 = !1, Ty = Et(e, t), uc(), n;
	}
	function l4(e, t) {
		$ = null, U.H = tg, t === sd || t === ld ? (t = hd(), by = 3) : t === cd ? (t = hd(), by = 4) : by = t === yg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, xy = t, vy === null && (Ey = 1, pg(e, tl(t, e.current)));
	}
	function u4() {
		var e = gf.current;
		return e === null ? !0 : (yy & 4194048) === yy ? _f === null : (yy & 62914560) === yy || yy & 536870912 ? e === _f : !1;
	}
	function d4() {
		var e = U.H;
		return U.H = tg, e === null ? tg : e;
	}
	function f4() {
		var e = U.A;
		return U.A = my, e;
	}
	function p4() {
		Ey = 4, Sy || (yy & 4194048) !== yy && gf.current !== null || (Cy = !0), !(e2 & 0x7ffffff) && !(t2 & 0x7ffffff) || _y === null || a4(_y, yy, r2, !1);
	}
	function m4(e, t, n) {
		var r = gy;
		gy |= 2;
		var i = d4(), a = f4();
		(_y !== e || yy !== t) && (d2 = null, c4(e, t)), t = !1;
		var o = Ey;
		e: do
			try {
				if (by !== 0 && vy !== null) {
					var s = vy, c = xy;
					switch (by) {
						case 8:
							s4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							gf.current === null && (t = !0);
							var l = by;
							if (by = 0, xy = null, b4(e, s, c, l), n && Cy) {
								o = 0;
								break e;
							}
							break;
						default: l = by, by = 0, xy = null, b4(e, s, c, l);
					}
				}
				h4(), o = Ey;
				break;
			} catch (t) {
				l4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ru = nu = null, gy = r, U.H = i, U.A = a, vy === null && (_y = null, yy = 0, uc()), o;
	}
	function h4() {
		for (; vy !== null;) v4(vy);
	}
	function g4(e, t) {
		var n = gy;
		gy |= 2;
		var r = d4(), a = f4();
		_y !== e || yy !== t ? (d2 = null, u2 = at() + 500, c4(e, t)) : Cy = Tt(e, t);
		e: do
			try {
				if (by !== 0 && vy !== null) {
					t = vy;
					var o = xy;
					t: switch (by) {
						case 1:
							by = 0, xy = null, b4(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (dd(o)) {
								by = 0, xy = null, y4(t);
								break;
							}
							t = function() {
								by !== 2 && by !== 9 || _y !== e || (by = 7), y3(e);
							}, o.then(t, t);
							break e;
						case 3:
							by = 7;
							break e;
						case 4:
							by = 5;
							break e;
						case 7:
							dd(o) ? (by = 0, xy = null, y4(t)) : (by = 0, xy = null, b4(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (vy.tag) {
								case 26: s = vy.memoizedState;
								case 5:
								case 27:
									var c = vy;
									if (s ? a5(s) : c.stateNode.complete) {
										by = 0, xy = null;
										var l = c.sibling;
										if (l !== null) vy = l;
										else {
											var u = c.return;
											u === null ? vy = null : (vy = u, x4(u));
										}
										break t;
									}
							}
							by = 0, xy = null, b4(e, t, o, 5);
							break;
						case 6:
							by = 0, xy = null, b4(e, t, o, 6);
							break;
						case 8:
							s4(), Ey = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				_4();
				break;
			} catch (t) {
				l4(e, t);
			}
		while (1);
		return ru = nu = null, U.H = r, U.A = a, gy = n, vy === null ? (_y = null, yy = 0, uc(), Ey) : 0;
	}
	function _4() {
		for (; vy !== null && !rt();) v4(vy);
	}
	function v4(e) {
		var t = E_(e.alternate, e, Ty);
		e.memoizedProps = e.pendingProps, t === null ? x4(e) : vy = t;
	}
	function y4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = o_(n, t, t.pendingProps, t.type, void 0, yy);
				break;
			case 11:
				t = o_(n, t, t.pendingProps, t.type.render, t.ref, yy);
				break;
			case 5:
				vp(t);
				var r = t;
				r === gl && (Q ? (Cl(r), r.tag === 5 && r.stateNode != null && (_l = r.stateNode)) : (Cl(r), Q = !0));
			default: c1(n, t), t = vy = xc(t, Ty), t = E_(n, t, Ty);
		}
		e.memoizedProps = e.pendingProps, t === null ? x4(e) : vy = t;
	}
	function b4(e, t, n, r) {
		ru = nu = null, vp(t), _d = null, vd = 0;
		var i = t.return;
		try {
			if (vg(e, i, t, n, yy)) {
				Ey = 1, pg(e, tl(n, e.current)), vy = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw vy = i, t;
			Ey = 1, pg(e, tl(n, e.current)), vy = null;
			return;
		}
		t.flags & 32768 ? (Q || r === 1 ? e = !0 : Cy || yy & 536870912 ? e = !1 : (Sy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = gf.current) !== null && r.tag === 13 && (r.flags |= 16384)), S4(t, e)) : x4(t);
	}
	function x4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				S4(t, Sy);
				return;
			}
			e = t.return;
			var n = o1(t.alternate, t, Ty);
			if (n !== null) {
				vy = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				vy = t;
				return;
			}
			vy = t = e;
		} while (t !== null);
		Ey === 0 && (Ey = 5);
	}
	function S4(e, t) {
		do {
			var n = s1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, vy = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				vy = e;
				return;
			}
			vy = e = n;
		} while (e !== null);
		Ey = 6, vy = null;
	}
	function C4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			i3();
		while (p2 !== 0);
		if (gy & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === _y && (vy = _y = null, yy = 0), h2 = t, m2 = e, g2 = n, v2 = a, y2 = r, w4(e, t, n, s, c, l, f);
		}
	}
	function w4(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (_2 = s, s |= lc, an(e, n, s, r, i, a), x2 = null, (n & 335544064) === n ? (S2 = function(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}(e), r = 10262) : (S2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
			return tt(e, t);
		}(lt, function() {
			return a3(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), e0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = U.T, U.T = null, i = W.p, W.p = 2, a = gy, gy |= 4;
			try {
				nv(e, t, n);
			} finally {
				gy = a, W.p = i, U.T = r;
			}
		}
		p2 = 1, e0 ? b2 = Tb(o, e.containerInfo, S2, e3, t3, E4, n3, a3, T4, null, null) : (e3(), t3(), n3());
	}
	function T4(e) {
		p2 !== 0 && (0, m2.onRecoverableError)(e, { componentStack: null });
	}
	function E4() {
		p2 === 3 && (p2 = 0, Cv(h2, m2), p2 = 4);
	}
	function e3() {
		if (p2 === 1) {
			p2 = 0;
			var e = m2, t = h2, n = g2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = U.T, U.T = null;
				var i = W.p;
				W.p = 2;
				var a = gy;
				gy |= 4;
				try {
					E0 = ev = !1, yv(t, e, n), n = nb;
					var o = os(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && as(s.ownerDocument.documentElement, s)) {
						if (c !== null && ss(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = is(s, h), v = is(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					T5 = !!tb, nb = tb = null;
				} finally {
					gy = a, W.p = i, U.T = r;
				}
			}
			e.current = t, p2 = 2;
		}
	}
	function t3() {
		if (p2 === 2) {
			p2 = 0;
			var e = m2, t = h2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = U.T, U.T = null;
				var r = W.p;
				W.p = 2;
				var i = gy;
				gy |= 4;
				try {
					iv(e, t.alternate, t);
				} finally {
					gy = i, W.p = r, U.T = n;
				}
			}
			p2 = 3;
		}
	}
	function n3() {
		if (p2 === 4 || p2 === 3) {
			p2 = 0;
			var e = b2;
			b2 = null, it();
			var t = m2, n = h2, r = g2, i = y2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? p2 = 5 : (p2 = 0, h2 = m2 = null, r3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (f2 = null), un(r), n = n.stateNode, ht && typeof ht.onCommitFiberRoot == "function") try {
				ht.onCommitFiberRoot(mt, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = U.T, a = W.p, W.p = 2, U.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					U.T = n, W.p = a;
				}
			}
			if (i = x2, o = S2, S2 = null, i !== null && (x2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			g2 & 3 && i3(), y3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === w2 ? C2++ : (C2 = 0, w2 = t) : (C2 = 0, w2 = null), b3(0, !1);
		}
	}
	function r3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, yu(t));
	}
	function i3() {
		return b2 !== null && (b2.skipTransition(), b2 = null), e3(), t3(), n3(), a3();
	}
	function a3() {
		if (p2 !== 5) return !1;
		var e = m2, t = _2;
		_2 = 0;
		var n = un(g2), r = U.T, a = W.p;
		try {
			W.p = 32 > n ? 32 : n, U.T = null, n = v2, v2 = null;
			var o = m2, s = g2;
			if (p2 = 0, h2 = m2 = null, g2 = 0, gy & 6) throw Error(i(331));
			var c = gy;
			if (gy |= 4, dy(o.current), ry(o, o.current, s, n), gy = c, b3(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function") try {
				ht.onPostCommitFiberRoot(mt, o);
			} catch {}
			return !0;
		} finally {
			W.p = a, U.T = r, r3(e, t);
		}
	}
	function o3(e, t, n) {
		t = tl(n, t), t = hg(e.stateNode, t, 2), (e = nf(e, t, 2)) !== null && (rn(e, 2), y3(e));
	}
	function s3(e, t, n) {
		if (e.tag === 3) o3(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				o3(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (f2 === null || !f2.has(r))) {
					e = tl(n, e), n = gg(2), (r = nf(t, n, 2)) !== null && (_g(n, r, t, e), rn(r, 2), y3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function c3(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new hy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (wy = !0, i.add(n), e = l3.bind(null, e, t, n), t.then(e, e));
	}
	function l3(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, _y === e && (yy & n) === n && (Ey === 4 || Ey === 3 && (yy & 62914560) === yy && 300 > at() - c2 ? gy & 2 ? n2 |= n : c4(e, 0) : n2 |= n, i2 === yy && (i2 = 0)), y3(e);
	}
	function u3(e, t) {
		t === 0 && (t = tn()), (e = pc(e, t)) !== null && (rn(e, t), y3(e));
	}
	function d3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), u3(e, n);
	}
	function f3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), u3(e, n);
	}
	var p3 = null, m3 = null, h3 = !1, g3 = !1, _3 = !1, v3 = 0;
	function y3(e) {
		e !== m3 && e.next === null && (m3 === null ? p3 = m3 = e : m3 = m3.next = e), g3 = !0, h3 || (h3 = !0, pb(function() {
			gy & 6 ? tt(st, x3) : S3();
		}));
	}
	function b3(e, t) {
		if (!_3 && g3) {
			_3 = !0;
			do
				for (var n = !1, r = p3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - _t(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, T3(r, a));
						} else a = yy, !((a = wt(r, r === _y ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || Tt(r, a) || (n = !0, T3(r, a));
					}
					r = r.next;
				}
			while (n);
			_3 = !1;
		}
	}
	function x3() {
		S3();
	}
	function S3() {
		g3 = h3 = !1;
		var e = 0;
		v3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== cb && (cb = e, !0) : (cb = null, !1);
		}() && (e = v3);
		for (var t = at(), n = null, r = p3; r !== null;) {
			var i = r.next, a = C3(r, t);
			a === 0 ? (r.next = null, n === null ? p3 = i : n.next = i, i === null && (m3 = n)) : (n = r, (e !== 0 || a & 3) && (g3 = !0)), r = i;
		}
		p2 !== 0 && p2 !== 5 || b3(e, !1), v3 !== 0 && (v3 = 0);
	}
	function C3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - _t(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = en(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = _y, n = yy, n = wt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (by === 2 || by === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && nt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Tt(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && nt(r), un(n)) {
				case 2:
				case 8:
					n = ct;
					break;
				case 32:
					n = lt;
					break;
				case 268435456:
					n = dt;
					break;
				default: n = lt;
			}
			return r = w3.bind(null, e), n = tt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && nt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function w3(e, t) {
		if (p2 !== 0 && p2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (i3() && e.callbackNode !== n) return null;
		var r = yy;
		return (r = wt(e, e === _y ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (n4(e, r, t), C3(e, at()), e.callbackNode != null && e.callbackNode === n ? w3.bind(null, e) : null);
	}
	function T3(e, t) {
		if (i3()) return null;
		n4(e, t, !0);
	}
	function E3() {
		if (v3 === 0) {
			var e = wu;
			e === 0 && (e = bt, !((bt <<= 1) & 261888) && (bt = 256)), v3 = e;
		}
		return v3;
	}
	function e6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ai(e);
	}
	function t6(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = e6((i[hn] || null).action), o = r.submitter;
			o && (t = (t = o[hn] || null) ? e6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new ea("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (v3 !== 0) {
								var e = new FormData(i, o);
								mh(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), mh(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var n6 = 0; n6 < ec.length; n6++) {
		var r6 = ec[n6];
		tc(r6.toLowerCase(), "on" + (r6[0].toUpperCase() + r6.slice(1)));
	}
	tc(ys, "onAnimationEnd"), tc(bs, "onAnimationIteration"), tc(xs, "onAnimationStart"), tc("dblclick", "onDoubleClick"), tc("focusin", "onFocus"), tc("focusout", "onBlur"), tc(Ss, "onTransitionRun"), tc(Cs, "onTransitionStart"), tc(ws, "onTransitionCancel"), tc(Ts, "onTransitionEnd"), ir("onMouseEnter", ["mouseout", "mouseover"]), ir("onMouseLeave", ["mouseout", "mouseover"]), ir("onPointerEnter", ["pointerout", "pointerover"]), ir("onPointerLeave", ["pointerout", "pointerover"]), rr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), rr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), rr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), rr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), rr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), rr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var i6 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), a6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(i6));
	function o6(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						oc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						oc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function s6(e, t) {
		var n = t[_n];
		n === void 0 && (n = t[_n] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (d6(t, e, 2, !1), n.add(r));
	}
	function c6(e, t, n) {
		var r = 0;
		t && (r |= 4), d6(n, e, r, t);
	}
	var l6 = "_reactListening" + Math.random().toString(36).slice(2);
	function u6(e) {
		if (!e[l6]) {
			e[l6] = !0, tr.forEach(function(t) {
				t !== "selectionchange" && (a6.has(t) || c6(t, !1, e), c6(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[l6] || (t[l6] = !0, c6("selectionchange", !1, t));
		}
	}
	function d6(e, t, n, r) {
		switch (a7(t)) {
			case 2:
				var i = E5;
				break;
			case 8:
				i = e7;
				break;
			default: i = t7;
		}
		n = i.bind(null, t, n, e), i = void 0, !gi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function f6(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = Sn(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		pi(function() {
			var r = o, i = ci(n), s = [];
			e: {
				var c = Es.get(e);
				if (c !== void 0) {
					var l = ea, u = e;
					switch (e) {
						case "keypress": if (Si(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = _a;
							break;
						case "focusin":
							u = "focus", l = la;
							break;
						case "focusout":
							u = "blur", l = la;
							break;
						case "beforeblur":
						case "afterblur":
							l = la;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = sa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ca;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ya;
							break;
						case ys:
						case bs:
						case xs:
							l = ua;
							break;
						case Ts:
							l = ba;
							break;
						case "scroll":
						case "scrollend":
							l = na;
							break;
						case "wheel":
							l = xa;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = X;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Z;
							break;
						case "submit":
							l = va;
							break;
						case "toggle":
						case "beforetoggle": l = Sa;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = mi(m, p)) != null && d.push(p6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== si && (u = n.relatedTarget || n.fromElement) && (Sn(u) || u[gn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? Sn(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = sa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Z, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : wn(c), h = l == null ? u : wn(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Sn(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? T(c, l, h6) : null, c !== null && g6(s, u, c, d, !1), l !== null && f !== null && g6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? wn(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = go;
					else if (lo(c)) {
						if (_o) _ = Eo;
						else {
							_ = wo;
							var v = Co;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ni(r.elementType) && (_ = go) : _ = To;
					if (_ &&= _(e, r)) {
						uo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? wn(r) : window, e) {
					case "focusin":
						(lo(v) || v.contentEditable === "true") && (ls = v, us = r, ds = null);
						break;
					case "focusout":
						ds = us = ls = null;
						break;
					case "mousedown":
						fs = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						fs = !1, ps(s, n, i);
						break;
					case "selectionchange": if (cs) break;
					case "keydown":
					case "keyup": ps(s, n, i);
				}
				var y;
				if (wa) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else ao ? ro(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (eo && n.locale !== "ko" && (ao || b !== "onCompositionStart" ? b === "onCompositionEnd" && ao && (y = xi()) : (vi = i, yi = "value" in vi ? vi.value : vi.textContent, ao = !0)), v = m6(r, b), 0 < v.length && (b = new da(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = io(n)) !== null) && (b.data = y))), (y = Ea ? oo(e, n) : so(e, n)) && (b = m6(r, "onBeforeInput"), 0 < b.length && (v = new da("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), t6(s, e, r, n, i);
			}
			o6(s, t);
		});
	}
	function p6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function m6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = mi(e, n)) != null && r.unshift(p6(e, i, a)), (i = mi(e, t)) != null && r.push(p6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function h6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function g6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = mi(n, a)) != null && o.unshift(p6(n, l, c)) : i || (l = mi(n, a)) != null && o.push(p6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var _6 = /\r\n?/g, v6 = /\u0000|\uFFFD/g;
	function y6(e) {
		return (typeof e == "string" ? e : "" + e).replace(_6, "\n").replace(v6, "");
	}
	function b6(e, t) {
		return t = y6(t), y6(e) === t;
	}
	function x6(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || Tr(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && Tr(e, "" + r);
				else return;
				break;
			case "className":
				ur(e, "class", r);
				break;
			case "tabIndex":
				ur(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				ur(e, n, r);
				break;
			case "style":
				ti(e, r, o);
				return;
			case "data": if (t !== "object") {
				ur(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ai(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && x6(e, t, "name", a.name, a, null), x6(e, t, "formEncType", a.formEncType, a, null), x6(e, t, "formMethod", a.formMethod, a, null), x6(e, t, "formTarget", a.formTarget, a, null)) : (x6(e, t, "encType", a.encType, a, null), x6(e, t, "method", a.method, a, null), x6(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ai(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = oi);
				return;
			case "onScroll":
				r != null && s6("scroll", e);
				return;
			case "onScrollEnd":
				r != null && s6("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = ai(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				s6("beforetoggle", e), s6("toggle", e), Y(e, "popover", r);
				break;
			case "xlinkActuate":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				dr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				dr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				dr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				dr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Y(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ri.get(n) || n, Y(e, n, r);
			else return;
		}
		J = !0;
	}
	function S6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				ti(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") Tr(e, r);
				else if (typeof r == "number" || typeof r == "bigint") Tr(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && s6("scroll", e);
				return;
			case "onScrollEnd":
				r != null && s6("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = oi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!nr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[hn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					J = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Y(e, n, r);
				}
				return;
		}
		J = !0;
	}
	function C6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				s6("error", e), s6("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: x6(e, t, o, s, n, null);
					}
				}
				a && x6(e, t, "srcSet", n.srcSet, n, null), r && x6(e, t, "src", n.src, n, null);
				return;
			case "input":
				s6("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: x6(e, t, r, d, n, null);
					}
				}
				br(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in s6("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: x6(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Sr(e, !!r, n, !0) : Sr(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in s6("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: x6(e, t, s, c, n, null);
				}
				wr(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : x6(e, t, l, r, n, null));
				return;
			case "dialog":
				s6("beforetoggle", e), s6("toggle", e), s6("cancel", e), s6("close", e);
				break;
			case "iframe":
			case "object":
				s6("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < i6.length; r++) s6(i6[r], e);
				break;
			case "image":
				s6("error", e), s6("load", e);
				break;
			case "details":
				s6("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": s6("error", e), s6("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: x6(e, t, u, r, n, null);
				}
				return;
			default: if (ni(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && S6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && x6(e, t, c, r, n, null);
	}
	var w6 = {};
	function T6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || x6(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (J = !0), o = m;
							break;
						case "name":
							m !== f && (J = !0), a = m;
							break;
						case "checked":
							m !== f && (J = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (J = !0), d = m;
							break;
						case "value":
							m !== f && (J = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (J = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && x6(e, t, p, m, r, f);
					}
				}
				yr(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || x6(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (J = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (J = !0), c = o;
						break;
					case "multiple": o !== l && (J = !0), s = o;
					default: o !== l && x6(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Sr(e, !!n, n ? [] : "", !1) : Sr(e, !!n, t, !0)) : Sr(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: x6(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (J = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (J = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && x6(e, t, s, a, r, o);
				}
				Cr(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : x6(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (J = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : x6(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && x6(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: x6(e, t, u, p, r, m);
				}
				return;
			default: if (ni(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && S6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || S6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && x6(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || x6(e, t, f, p, r, m);
	}
	function E6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function eb() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && E6(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && E6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
	}
	var tb = null, nb = null;
	function rb(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function ib(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function ab(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function ob(e, t, n, r) {
		return n = rb(n).createElement(e), n[mn] = r, n[hn] = t, C6(n, e, t), En(n), n;
	}
	function sb(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var cb = null, lb = typeof setTimeout == "function" ? setTimeout : void 0, ub = typeof clearTimeout == "function" ? clearTimeout : void 0, db = typeof Promise == "function" ? Promise : void 0, fb = typeof requestAnimationFrame == "function" ? requestAnimationFrame : lb, pb = typeof queueMicrotask == "function" ? queueMicrotask : db === void 0 ? lb : function(e) {
		return db.resolve(null).then(e).catch(mb);
	};
	function mb(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function hb(e) {
		return e === "head";
	}
	function gb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), w7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") lx(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, lx(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[bn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && lx(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		w7(t);
	}
	function _b(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function vb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function yb(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function bb(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function xb(e) {
		return bb(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return bb(t, n, e);
	}
	function Cb(e) {
		return e.documentElement.clientHeight;
	}
	function wb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Tb(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if ((u += o5(f)) > l5) {
									s.length = o;
									break;
								}
								f = new Promise(wb.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Eb(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Eb.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : E({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Eb.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Eb.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function e8(e) {
		return {
			name: e,
			group: new Eb("group", e),
			imagePair: new Eb("image-pair", e),
			old: new Eb("old", e),
			new: new Eb("new", e)
		};
	}
	function t8(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	t8.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (o8(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = i8(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), p(this._fragmentFiber.child, !1, n8, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function n8(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	t8.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = o8(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = i8(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, r8, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function r8(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function i8(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function a8(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function o8(e, t, n, r) {
		if (e.length === 0) return -1;
		r = a8(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && a8(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	t8.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, t8.prototype.focus = function(e) {
		p(this._fragmentFiber.child, !0, s8, e, void 0, void 0);
	};
	function s8(e, t) {
		return e.tag !== 6 && (e = y(e), ox(e, t));
	}
	t8.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, c8, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !s8(t[n], e); n--);
	};
	function c8(e, t) {
		return t.push(e), !1;
	}
	t8.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), (e = rb(e).activeElement) !== null && p(this._fragmentFiber.child, !1, l8, e, void 0, void 0));
	};
	function l8(e, t) {
		return e.tag === 6 ? !1 : (e = y(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	t8.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, u8, e, void 0, void 0);
	};
	function u8(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	t8.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, d8, e, void 0, void 0);
			for (var n = t = 0; n < f8.length; n++) {
				var r = f8[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : f8[t++] = r;
			}
			f8.length = t;
		}
	};
	function d8(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var f8 = [], p8 = !1;
	function m8(e, t, n) {
		f8.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), p8 || (p8 = !0, function(e) {
			fb(function() {
				fb(function(t) {
					return e(t);
				});
			});
		}(function() {
			p8 = !1;
			var e = f8;
			f8 = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	t8.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, h8, e, void 0, void 0), e;
	};
	function h8(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	t8.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, t8.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, c8, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = _(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || g8(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function g8(e, t, n, r, i) {
		var a = Sn(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = h(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = T(n, a, w)) === null ? t = !1 : (p(t, !0, S, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = T(r, a, w)) === null ? t = !1 : (p(t, !0, C, a, r), a = b, x = b = null, t = a !== null)), t) : !1;
	}
	function _8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	t8.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		p(this._fragmentFiber.child, !1, c8, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = y(r), _8(e, n);
				return;
			}
			if ((r = y(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = y(a), _8(a, n)) : y(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function v8(e, t) {
		return e = y(e), y8(e, t), !1;
	}
	function y8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function b8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < f8.length; i++) {
				var a = f8[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (f8[r++] = a);
			}
			f8.length = r, n.observe(e);
		}), y8(e, t));
	}
	function x8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? m8(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function S8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					S8(n), xn(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function C8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[bn]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = nx(e.nextSibling)) === null) break;
		}
		return null;
	}
	function w8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function T8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function E8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function ex(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function tx(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function nx(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var rx = null;
	function ix(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return nx(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ax(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ox(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function sx(e, t, n) {
		switch (t = rb(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function cx(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && x6(e, t, r, null, w6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === oi && (e.onclick = null), xn(e);
	}
	function lx(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		xn(e);
	}
	var ux = /* @__PURE__ */ new Map(), dx = /* @__PURE__ */ new Set();
	function fx(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var px = W.d;
	W.d = {
		f: function() {
			var e = px.f(), t = o4();
			return e || t;
		},
		r: function(e) {
			var t = Cn(e);
			t !== null && t.tag === 5 && t.type === "form" ? gh(t) : px.r(e);
		},
		D: function(e) {
			px.D(e), hx("dns-prefetch", e, null);
		},
		C: function(e, t) {
			px.C(e, t), hx("preconnect", e, t);
		},
		L: function(e, t, n) {
			px.L(e, t, n);
			var r = mx;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + vr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + vr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + vr(n.imageSizes) + "\"]")) : i += "[href=\"" + vr(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = _x(e);
						break;
					case "script": a = xx(e);
				}
				if (!(ux.has(a) || (e = E({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), ux.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(vx(a)) || t === "script" && r.querySelector(Sx(a))))) {
					var o = r.createElement("link");
					C6(o, "link", e), t === "style" && (o[q] = !0, o.onload = o.onerror = function() {
						er(o);
					}), En(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			px.m(e, t);
			var n = mx;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + vr(r) + "\"][href=\"" + vr(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = xx(e);
				}
				if (!ux.has(a) && (e = E({
					rel: "modulepreload",
					href: e
				}, t), ux.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(Sx(a))) return;
					}
					r = n.createElement("link"), C6(r, "link", e), En(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			px.X(e, t);
			var n = mx;
			if (n && e) {
				var r = Tn(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = E({
					src: e,
					async: !0
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), En(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			px.S(e, t, n);
			var r = mx;
			if (r && e) {
				var i = Tn(r).hoistableStyles, a = _x(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(vx(a))) s.loading = 5;
					else {
						e = E({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = ux.get(a)) && Tx(e, n);
						var c = o = r.createElement("link");
						En(c), C6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, wx(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			px.M(e, t);
			var n = mx;
			if (n && e) {
				var r = Tn(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = E({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), En(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var mx = typeof document > "u" ? null : document;
	function hx(e, t, n) {
		var r = mx;
		if (r && typeof t == "string" && t) {
			var i = vr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), dx.has(i) || (dx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), C6(t, "link", e), En(t), r.head.appendChild(t)));
		}
	}
	function gx(e, t, n, r) {
		var a = (a = me.current) ? fx(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = _x(n.href), t = Tn(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = _x(n.href);
					var o = Tn(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(vx(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = ux.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, ux.set(e, o)), bx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = xx(n), t = Tn(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function _x(e) {
		return "href=\"" + vr(e) + "\"";
	}
	function vx(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function yx(e) {
		return E({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function bx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[q]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[q] = !0, t.onload = t.onerror = er.bind(null, t), C6(t, "link", n), En(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function xx(e) {
		return "[src=\"" + vr(e) + "\"]";
	}
	function Sx(e) {
		return "script[async]" + e;
	}
	function Cx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + vr(n.href) + "\"]");
				if (r) return t.instance = r, En(r), r;
				var a = E({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), En(r), C6(r, "style", a), wx(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = _x(n.href);
				var o = e.querySelector(vx(a));
				if (o) return t.state.loading |= 4, t.instance = o, En(o), o;
				r = yx(n), (a = ux.get(a)) && Tx(r, a), o = (e.ownerDocument || e).createElement("link"), En(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), C6(o, "link", r), t.state.loading |= 4, wx(o, n.precedence, e), t.instance = o;
			case "script": return o = xx(n.src), (a = e.querySelector(Sx(o))) ? (t.instance = a, En(a), a) : (r = n, (a = ux.get(o)) && (r = E({}, n), Ex(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), En(a), C6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, wx(r, n.precedence, e));
		return t.instance;
	}
	function wx(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function Tx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Ex(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var e5 = null;
	function t5(e, t, n) {
		if (e5 === null) {
			var r = /* @__PURE__ */ new Map(), i = e5 = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = e5, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[bn] || a[mn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function n5(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function r5(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function i5(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function a5(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function o5(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function s5(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += o5(t), e.suspenseyImages.push(t)), e = p5.bind(e), t.decode().then(e, e));
	}
	function c5(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = _x(r.href), a = t.querySelector(vx(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = f5.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, En(a);
					return;
				}
				a = t.ownerDocument || t, r = yx(r), (i = ux.get(i)) && Tx(r, i), a = a.createElement("link"), En(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), C6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = f5.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var l5 = 0;
	function u5(e, t) {
		return e.stylesheets && e.count === 0 && h5(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && h5(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && l5 === 0 && (l5 = 62500 * eb());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && h5(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > l5 ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function d5(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) h5(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function f5() {
		this.count--, d5(this);
	}
	function p5() {
		this.imgCount--, d5(this);
	}
	var m5 = null;
	function h5(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, m5 = /* @__PURE__ */ new Map(), t.forEach(g5, e), m5 = null, f5.call(e));
	}
	function g5(e, t) {
		if (!(t.state.loading & 4)) {
			var n = m5.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), m5.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = f5.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var _5 = {
		$$typeof: P,
		Provider: null,
		Consumer: null,
		_currentValue: se,
		_currentValue2: se,
		_threadCount: 0
	};
	function v5(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = nn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = nn(0), this.hiddenUpdates = nn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function y5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new v5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = vc(3, null, null, t), e.current = a, a.stateNode = e, t = vu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ed(a), e;
	}
	function b5(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = gc : gc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = tf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = nf(e, r, t)) !== null && (t4(n, e, t), rf(n, e, t));
	}
	function x5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function S5(e, t) {
		x5(e, t), (e = e.alternate) && x5(e, t);
	}
	function C5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = pc(e, 67108864);
			t !== null && t4(t, e, 67108864), S5(e, 67108864);
		}
	}
	function w5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = T2();
			t = ln(t);
			var n = pc(e, t);
			n !== null && t4(n, e, t), S5(e, t);
		}
	}
	var T5 = !0;
	function E5(e, t, n, r) {
		var i = U.T;
		U.T = null;
		var a = W.p;
		try {
			W.p = 2, t7(e, t, n, r);
		} finally {
			W.p = a, U.T = i;
		}
	}
	function e7(e, t, n, r) {
		var i = U.T;
		U.T = null;
		var a = W.p;
		try {
			W.p = 8, t7(e, t, n, r);
		} finally {
			W.p = a, U.T = i;
		}
	}
	function t7(e, t, n, r) {
		if (T5) {
			var i = n7(r);
			if (i === null) f6(e, t, r, r7, n), m7(e, r);
			else if (g7(i, e, t, n, r)) r.stopPropagation();
			else if (m7(e, r), t & 4 && -1 < p7.indexOf(e)) {
				for (; i !== null;) {
					var a = Cn(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = Ct(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - _t(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									y3(a), !(gy & 6) && (u2 = at() + 500, b3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = pc(a, 2)) !== null && t4(s, a, 2), o4(), S5(a, 2);
					}
					if ((a = n7(r)) === null && f6(e, t, r, r7, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else f6(e, t, r, null, n);
		}
	}
	function n7(e) {
		return e = ci(e), i7(e);
	}
	var r7 = null;
	function i7(e) {
		if (r7 = null, (e = Sn(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return r7 = e, null;
	}
	function a7(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (ot()) {
				case st: return 2;
				case ct: return 8;
				case lt:
				case ut: return 32;
				case dt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var o7 = !1, s7 = null, c7 = null, l7 = null, u7 = /* @__PURE__ */ new Map(), d7 = /* @__PURE__ */ new Map(), f7 = [], p7 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function m7(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				s7 = null;
				break;
			case "dragenter":
			case "dragleave":
				c7 = null;
				break;
			case "mouseover":
			case "mouseout":
				l7 = null;
				break;
			case "pointerover":
			case "pointerout":
				u7.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": d7.delete(t.pointerId);
		}
	}
	function h7(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Cn(t)) !== null && C5(t), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function g7(e, t, n, r, i) {
		switch (t) {
			case "focusin": return s7 = h7(s7, e, t, n, r, i), !0;
			case "dragenter": return c7 = h7(c7, e, t, n, r, i), !0;
			case "mouseover": return l7 = h7(l7, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return u7.set(a, h7(u7.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, d7.set(a, h7(d7.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function _7(e) {
		var t = Sn(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, fn(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, fn(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function v7(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = n7(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				si = r, n.target.dispatchEvent(r), si = null;
			} else return (t = Cn(n)) !== null && C5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function y7(e, t, n) {
		v7(e) && n.delete(t);
	}
	function b7() {
		o7 = !1, s7 !== null && v7(s7) && (s7 = null), c7 !== null && v7(c7) && (c7 = null), l7 !== null && v7(l7) && (l7 = null), u7.forEach(y7), d7.forEach(y7);
	}
	function x7(e, n) {
		e.blockedOn === n && (e.blockedOn = null, o7 || (o7 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, b7)));
	}
	var S7 = null;
	function C7(e) {
		S7 !== e && (S7 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			S7 === e && (S7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (i7(r || n) === null) continue;
					break;
				}
				var a = Cn(n);
				a !== null && (e.splice(t, 3), t -= 3, mh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function w7(e) {
		function t(t) {
			return x7(t, e);
		}
		s7 !== null && x7(s7, e), c7 !== null && x7(c7, e), l7 !== null && x7(l7, e), u7.forEach(t), d7.forEach(t);
		for (var n = 0; n < f7.length; n++) {
			var r = f7[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < f7.length && (n = f7[0]).blockedOn === null;) _7(n), n.blockedOn === null && f7.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[hn] || null;
			if (typeof a == "function") o || C7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[hn] || null) s = o.formAction;
					else if (i7(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), C7(n);
			}
		}
	}
	function T7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function E7(e) {
		this._internalRoot = e;
	}
	e9.prototype.render = E7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		b5(t.current, T2(), e, t, null, null);
	}, e9.prototype.unmount = E7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			b5(e.current, 2, null, e, null, null), o4(), t[gn] = null;
		}
	};
	function e9(e) {
		this._internalRoot = e;
	}
	e9.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = dn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < f7.length && t !== 0 && t < f7[n].priority; n++);
			f7.splice(n, 0, e), n === 0 && _7(e);
		}
	};
	var t9 = n.version;
	if (t9 !== "19.3.1") throw Error(i(527, t9, "19.3.1"));
	W.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = l(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode;
	};
	var n9 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: U,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var r9 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!r9.isDisabled && r9.supportsFiber) try {
			mt = r9.inject(n9), ht = r9;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = ug, o = dg, s = fg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = y5(e, 1, !1, null, null, n, r, null, a, o, s, T7), e[gn] = t.current, u6(e), new E7(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = function(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}("https://base-ui.com/production-error", "Base UI"), v = /* @__PURE__ */ c(u(), 1), y = /*#__PURE__*/ v.createContext(void 0);
function b() {
	let e = v.useContext(y);
	if (e === void 0) throw Error(_(33));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var x = /*#__PURE__*/ v.createContext(void 0), S = /*#__PURE__*/ v.createContext(!1);
function C(e) {
	let t = v.useContext(x);
	if (t === void 0 && !e) throw Error(_(36));
	return t;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useRefWithInit.mjs
var w = {};
function T(e, t) {
	let n = v.useRef(w);
	return n.current === w && (n.current = e(t)), n;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useMergedRefs.mjs
function E(e, t, n, r) {
	let i = T(D).current;
	return function(e, t, n, r, i) {
		return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
	}(i, e, t, n, r) && O(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function D() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function O(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (typeof i == "function") {
					let t = i(n);
					typeof t == "function" && (r[e] = t);
				} else typeof i == "object" && i && (i.current = n);
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (typeof n == "function") {
						let t = r[e];
						typeof t == "function" ? t() : n(null);
					} else typeof n == "object" && n && (n.current = null);
				}
			};
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/reactVersion.mjs
var k = 19;
function A(e) {
	return k >= e;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/getReactElementRef.mjs
function j(e) {
	if (!/*#__PURE__*/ v.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (A(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeObjects.mjs
function M(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/empty.mjs
function N() {}
var P = Object.freeze([]), F = Object.freeze({});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function I(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i && (n[`data-${r.toLowerCase()}`] = i === !0 ? "" : i.toString());
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var L = {};
function R(e, t, n, r, i) {
	if (!n && !r && !i && !e) return B(t);
	let a = B(e);
	return t && (a = ee(a, t)), n && (a = ee(a, n)), r && (a = ee(a, r)), i && (a = ee(a, i)), a;
}
function z(e) {
	if (e.length === 0) return L;
	if (e.length === 1) return B(e[0]);
	let t = B(e[0]);
	for (let n = 1; n < e.length; n += 1) t = ee(t, e[n]);
	return t;
}
function B(e) {
	if (V(e)) return { ...e(L) };
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		ne(e, n) && (t[e] = re(n));
	}
	return t;
}
function ee(e, t) {
	return V(t) ? t(e) : te(e, t);
}
function te(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = M(e.style, r);
				break;
			case "className":
				e[n] = ae(e.className, r);
				break;
			default: e[n] = ne(n, r) ? re(r, e[n]) : r;
		}
	}
	return e;
}
function ne(e, t) {
	if (!e.startsWith("on")) return !1;
	let n = e.charCodeAt(2);
	return n >= 65 && n <= 90 && (typeof t == "function" || t === void 0);
}
function V(e) {
	return typeof e == "function";
}
function re(e, t) {
	return e ? (...n) => {
		let r = n[0], i = typeof r == "object" && r && "nativeEvent" in r ? ie(r) : null, a = e(...n);
		return t && !i?.baseUIHandlerPrevented && t(...n), a;
	} : t;
}
function ie(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function ae(e, t) {
	return t ? e ? t + " " + e : t : e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useRenderElement.mjs
function H(e, t, n = {}) {
	var r;
	let { ref: i, props: a } = n, o = n.state ?? F, s = typeof document < "u";
	if (n.enabled === !1) return s && E(null, null), null;
	let c = U(t.render), l = function(e, t) {
		return typeof e == "function" ? e(t) : e;
	}(t.className, o), u = function(e, t) {
		return typeof e == "function" ? e(t) : e;
	}(t.style, o), d = I(o, n.stateAttributesMapping), f = a ? {
		...d,
		...(r = a, Array.isArray(r) ? z(r) : R(void 0, r))
	} : d;
	return s && (f.ref = Array.isArray(i) ? function(e) {
		let t = T(D).current;
		return function(e, t) {
			return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
		}(t, e) && O(t, e), t.callback;
	}([
		f.ref,
		j(c),
		...i
	]) : E(f.ref, j(c), i)), l !== void 0 && (f.className = ae(f.className, l)), u !== void 0 && (f.style = M(f.style, u)), W(e, c, f, o);
}
var oe = Symbol.for("react.lazy");
function U(e) {
	if (e?.$$typeof !== oe) return e;
	let t;
	return v.Children.forEach(e, (e) => {
		t ??= e;
	}), /*#__PURE__*/ v.isValidElement(t) ? t : e;
}
function W(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = R(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ v.cloneElement(t, e);
	}
	return function(e, t) {
		return e === "button" ? /*#__PURE__*/ v.createElement("button", {
			type: "button",
			...t,
			key: t.key
		}) : e === "img" ? /*#__PURE__*/ v.createElement("img", {
			alt: "",
			...t,
			key: t.key
		}) : /*#__PURE__*/ v.createElement(e, t);
	}(e, n);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
var se = "data-starting-style", ce = { [se]: "" }, le = { "data-ending-style": "" }, ue = { transitionStatus(e) {
	return e === "starting" ? ce : e === "ending" ? le : null;
} }, de = "data-popup-open", G = { [de]: "" }, fe = {
	[de]: "",
	"data-pressed": ""
}, pe = { "data-open": "" }, me = { "data-closed": "" }, he = { "data-anchor-hidden": "" }, ge = { open(e) {
	return e ? G : null;
} }, _e = { open(e) {
	return e ? fe : null;
} }, ve = {
	open(e) {
		return e ? pe : me;
	},
	anchorHidden(e) {
		return e ? he : null;
	}
}, ye = {
	...ve,
	...ue
}, be = /*#__PURE__*/ v.createContext(void 0);
function xe(e = !0) {
	let t = v.useContext(be);
	if (t === void 0 && !e) throw Error(_(25));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/reason-parts.mjs
var Se = "none", Ce = "trigger-press", we = "trigger-hover", Te = "outside-press", Ee = "item-press", et = "close-press", tt = "focus-out", nt = "escape-key", rt = "list-navigation", it = "keyboard", at = "pointer", ot = "cancel-open", st = "sibling-open", ct = "imperative-action", lt = "window-resize";
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useControlled.mjs
function ut({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = v.useRef(e !== void 0), [a, o] = v.useState(() => t);
	return [i && e !== void 0 ? e : a, v.useCallback((e) => {
		i || o(e);
	}, [])];
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/filter-root/MenuFilterContext.mjs
var dt = /*#__PURE__*/ v.createContext(null);
function ft(e = "root") {
	let t = v.useContext(dt), n = v.useContext(x);
	return t === null || n === void 0 ? null : (e === "submenu-trigger" ? n.virtualFocus || n.parentVirtualFocus : n.virtualFocus) ? t : null;
}
var pt = {
	visible: !0,
	ref: null
};
function mt() {
	return pt;
}
function ht(e, t, n = "root") {
	let r = ft(n), i = ((n === "submenu-trigger" ? r?.useSubmenuTrigger : r?.useItem) ?? mt)({
		label: e.label,
		children: e.children,
		render: e.render
	}), a = E(t, i.ref);
	return {
		visible: i.visible,
		ref: a,
		props: i.props
	};
}
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function gt() {
	return typeof window < "u";
}
function _t(e) {
	return bt(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function vt(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function yt(e) {
	return ((bt(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function bt(e) {
	return gt() ? e instanceof Node || e instanceof vt(e).Node : !1;
}
function xt(e) {
	return gt() ? e instanceof Element || e instanceof vt(e).Element : !1;
}
function St(e) {
	return gt() ? e instanceof HTMLElement || e instanceof vt(e).HTMLElement : !1;
}
function Ct(e) {
	return !gt() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof vt(e).ShadowRoot;
}
function wt(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = un(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Tt(e) {
	return /^(table|td|th)$/.test(_t(e));
}
var Et = [":popover-open", ":modal"];
function en(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < Et.length;) try {
		if (e.matches(Et[t])) return !0;
		t++;
	} catch {
		Et.splice(t, 1);
	}
	return !1;
}
var tn = /transform|translate|scale|rotate|perspective|filter/, nn = /paint|layout|strict|content/, rn = (e) => !!e && e !== "none", an;
function on(e) {
	let t = xt(e) ? un(e) : e;
	return rn(t.transform) || rn(t.translate) || rn(t.scale) || rn(t.rotate) || rn(t.perspective) || !cn() && (rn(t.backdropFilter) || rn(t.filter)) || tn.test(t.willChange || "") || nn.test(t.contain || "");
}
function sn(e) {
	let t = fn(e);
	for (; St(t) && !ln(t);) {
		if (on(t)) return t;
		if (en(t)) return null;
		t = fn(t);
	}
	return null;
}
function cn() {
	return an ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function ln(e) {
	return /^(html|body|#document)$/.test(_t(e));
}
function un(e) {
	return vt(e).getComputedStyle(e);
}
function dn(e) {
	return xt(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function fn(e) {
	if (_t(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Ct(e) && e.host || yt(e);
	return Ct(t) ? t.host : t;
}
function pn(e) {
	let t = fn(e);
	return ln(t) ? (e.ownerDocument || e).body || yt(e) : St(t) && wt(t) ? t : pn(t);
}
function mn(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = pn(e), i = r === e.ownerDocument?.body || r === yt(e), a = vt(r);
	if (i) {
		let e = hn(a);
		return t.concat(a, a.visualViewport || [], r && wt(r) ? r : [], e && n ? mn(e) : []);
	}
	return t.concat(r, mn(r, [], n));
}
function hn(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/safeReact.mjs
var gn = { ...v }, _n = gn.useInsertionEffect, vn = _n && _n !== gn.useLayoutEffect ? _n : (e) => e();
function K(e) {
	let t = T(yn).current;
	return t.next = e, vn(t.effect), t.trampoline;
}
function yn() {
	let e = {
		next: void 0,
		callback: bn,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function bn() {}
var q = typeof document < "u" ? v.useLayoutEffect : () => {}, xn = /*#__PURE__*/ v.createContext(void 0);
function Sn(e) {
	let t = v.useContext(xn);
	if (t === void 0 && !e) throw Error(_(16));
	return t;
}
var { userAgent: Cn, platform: wn, maxTouchPoints: Tn } = typeof navigator > "u" ? {
	userAgent: "",
	platform: "",
	maxTouchPoints: 0
} : {
	userAgent: navigator.userAgent,
	platform: navigator.platform ?? "",
	maxTouchPoints: navigator.maxTouchPoints ?? 0
}, En = Cn.toLowerCase(), er = wn.toLowerCase(), tr = /^i(os$|p)/.test(er) || er === "macintel" && Tn > 1, nr = "android", rr = er === nr || En.includes(nr), ir = !tr && er.startsWith("mac");
er.startsWith("win"), !rr && /^(linux|chrome os)/.test(er);
var ar = ir || tr, or = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!or && En.includes("firefox"), !or && En.includes("chrom");
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/platform/screen-reader.mjs
var sr = ar, cr = /jsdom|happydom/.test(En);
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/owner.mjs
function J(e) {
	return e?.ownerDocument || document;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/shadowDom.mjs
function lr(e) {
	let t;
	if (xt(e)) {
		let n = e.getRootNode();
		t = Ct(n) ? n : J(e);
	} else t = e;
	let n = t.activeElement;
	for (; n?.shadowRoot?.activeElement != null;) n = n.shadowRoot.activeElement;
	return n;
}
function Y(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && Ct(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function ur(e, t) {
	let n = e;
	for (; n;) {
		if (xt(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (Ct(n) ? n.host : null);
	}
	return null;
}
function dr(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
var fr = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", pr = "ArrowLeft", mr = "ArrowRight", hr = "ArrowUp", gr = "ArrowDown", _r = "data-trigger-disabled";
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/element.mjs
function vr(e, t) {
	if (!xt(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(_r);
	for (let [, e] of t.entries()) if (Y(e, n)) return !e.hasAttribute(_r);
	return !1;
}
function yr(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && Y(t, n.target);
}
function br(e) {
	return e.target === e.currentTarget || yr(e.nativeEvent, e.currentTarget);
}
function xr(e) {
	return St(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Sr(e, t) {
	let n = ur(e, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${fr}`);
	return n ? !t || n !== t && Y(t, n) : !1;
}
function Cr(e) {
	return e ? e.getAttribute("role") === "combobox" && xr(e) : !1;
}
function wr(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function Tr(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, disabledKeys: i = "all", tabIndex: a = 0, isNativeButton: o } = e, s = r && t !== !1, c = r && t === !1;
	return { props: v.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && (i === "all" || e.key === " " || e.key === "Enter") && br(e) && e.preventDefault();
		} };
		return r || (e.tabIndex = a, !o && n && (e.tabIndex = t ? a : -1)), (o && (t || s) || !o && n) && (e["aria-disabled"] = n), o && (!t || c) && (e.disabled = n), e;
	}, [
		r,
		n,
		i,
		t,
		s,
		c,
		o,
		a
	]) };
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function Er(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (vt(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/use-button/useButton.mjs
function ei(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = v.useRef(null), s = Sn(!0), c = a ?? s !== void 0, { props: l } = Tr({
		focusableWhenDisabled: n,
		disabledKeys: e.disabledKeys,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = v.useCallback(() => {
		let e = o.current;
		ti(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return q(u, [u]), {
		getButtonProps: v.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return R({
				onClick(e) {
					t ? br(e) && e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (ie(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = ti(r), s = !i && St(r) && r.tagName === "A" && !!r.href, l = e.key === "Enter", u = e.key === " ", d = r.getAttribute("role"), f = d?.startsWith("menuitem") || d === "option" || d === "gridcell";
					if (n && c && u) {
						if (e.defaultPrevented && f) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), Er(r, e));
					} else i || !n || s || !u && !l ? n && s && u && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), l && (e.preventBaseUIHandler(), Er(r, e)));
				},
				onKeyUp(e) {
					t || (ie(e), a?.(e), e.target === e.currentTarget && i && c && ti(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), Er(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? br(e) && e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: K((e) => {
			o.current = e, u();
		})
	};
}
function ti(e) {
	return St(e) && e.tagName === "BUTTON";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/createEventEmitter.mjs
function ni() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/utils/menuTreeEvents.mjs
var ri = /* @__PURE__ */ new WeakMap();
function ii(e) {
	let t = ri.get(e);
	return t || (t = ni(), ri.set(e, t)), t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function ai(e) {
	e.preventDefault();
}
function oi(e) {
	let { closeOnClick: t, highlighted: n, id: r, itemRef: i, isSubmenuTrigger: a } = e, o = C(), s = xe(!0), { store: c } = o, l = a ? o.parentVirtualFocus : o.virtualFocus, u = a && o.parent.type === "menu" ? o.parent.store : c, d = u.useState("webkitAriaSelected", n), f = u.useState("popupNodeId"), p = u.context.typingRef, m = ii(c.useState("popupTree")), h = c.useState("highlightedWhileOpen", n);
	return {
		id: r,
		role: "menuitem",
		tabIndex: !l && h ? 0 : -1,
		"aria-selected": d,
		onMouseDown: l ? ai : void 0,
		onKeyDown(e) {
			e.key === " " && p.current && e.preventDefault();
		},
		onMouseMove(e) {
			f && m.emit("nodeItemHover", {
				nodeId: f,
				target: e.currentTarget
			});
		},
		onClick(e) {
			t && m.emit("treeClose", {
				domEvent: e.nativeEvent,
				reason: Ee
			});
		},
		onMouseUp(e) {
			if (s) {
				let t = s.initialCursorPointRef.current;
				if (s.initialCursorPointRef.current = null, t && Math.abs(e.clientX - t.x) <= 1 && Math.abs(e.clientY - t.y) <= 1 || !ir && e.button === 2) return;
			}
			i.current && !a && c.context.allowMouseUpTriggerRef.current && (!s || e.button === 2) && (l || i.current.focus({ preventScroll: !0 }), Er(i.current, e, {
				detail: 1,
				pointerType: "mouse"
			}));
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useForcedRerendering.mjs
function si() {
	return v.useReducer(ci, 0)[1];
}
function ci(e) {
	return e + 1;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useId.mjs
var li = 0;
function ui(e, t = "base-ui") {
	let n = v.useRef(void 0), r = si(), i = e ?? n.current;
	return v.useEffect(() => {
		n.current ?? (li += 1, n.current = `${t}-${li}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var di = gn.useId;
function fi(e, t) {
	if (di !== void 0) {
		let n = di();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return ui(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useBaseUiId.mjs
function pi(e) {
	return fi(e, "base-ui");
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var mi = /*#__PURE__*/ v.createContext({
	register: N,
	unregister: N,
	subscribeMapChange: () => N,
	guessIndex: () => -1
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function hi(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a, list: o } = e, s = v.useContext(mi), { register: c, unregister: l, guessIndex: u } = o ?? s, d = -1, [f, p] = v.useState(a == null && t ? () => (d === -1 && (d = u()), d) : -1), m = a ?? f, h = T(() => function(e, t) {
		let n = {
			element: null,
			index: e,
			setIndex(e) {
				n.index !== e && (n.index = e, t(e));
			}
		};
		return n;
	}(f, p)).current;
	return {
		ref: v.useCallback((e) => {
			h.element && l(h.element), h.element = e, e && c(e, {
				metadata: r ?? null,
				index: a ?? null,
				label: n,
				textRef: i,
				setIndex: h.setIndex
			});
		}, [
			a,
			c,
			l,
			r,
			n,
			i,
			h
		]),
		index: m
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/item/useMenuItem.mjs
function gi(e) {
	let { closeOnClick: t, disabled: n, highlighted: r, id: i, nativeButton: a, isSubmenuTrigger: o } = e, s = v.useRef(null), { getButtonProps: c, buttonRef: l } = ei({
		disabled: n,
		focusableWhenDisabled: !0,
		native: a,
		composite: !0
	}), u = oi({
		closeOnClick: t,
		highlighted: r,
		id: i,
		itemRef: s,
		isSubmenuTrigger: o
	});
	return {
		getItemProps: function(e) {
			return R(u, e, c);
		},
		itemRef: E(s, l)
	};
}
function _i(e, t) {
	let { store: n } = C(), r = hi({
		guess: !0,
		label: e.label
	}), i = pi(e.id), a = n.useState("disabled"), o = n.useState("isActive", r.index), s = n.useState("itemProps"), c = e.disabled || a, { getItemProps: l, itemRef: u } = gi({
		closeOnClick: e.closeOnClick,
		disabled: c,
		highlighted: o,
		id: i,
		nativeButton: e.nativeButton
	});
	return {
		disabled: c,
		highlighted: o,
		itemProps: s,
		getItemProps: l,
		ref: [
			u,
			t,
			r.ref
		]
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function vi(e, t, n, r) {
	let i = !1, a = !1, o = r ?? F;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
function yi(e, t, n) {
	let r = n ?? F;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js
var bi = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), xi = /* @__PURE__ */ o(((e, t) => {
	t.exports = bi();
}));
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useOnMount.mjs
function Si(e) {
	v.useEffect(e, P);
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useAnimationFrame.mjs
var Ci = null;
globalThis.requestAnimationFrame;
var wi = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), Ti = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return wi.request(e);
	}
	static cancel(e) {
		return wi.cancel(e);
	}
	currentId = Ci;
	request(e) {
		this.cancel(), this.currentId = wi.request(() => {
			this.currentId = Ci, e();
		});
	}
	cancel = () => {
		this.currentId !== Ci && (wi.cancel(this.currentId), this.currentId = Ci);
	};
	disposeEffect = () => this.cancel;
};
function Ei() {
	let e = T(Ti.create).current;
	return Si(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function ea(e, t = !1, n = !1, r) {
	let [i, a] = v.useState(e && t ? "idle" : void 0), [o, s] = v.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), q(() => {
		if (!e && o && i !== "ending" && n) {
			let e = Ti.request(() => {
				a("ending");
			});
			return () => {
				Ti.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), q(() => {
		if (!e || t || i === void 0) return;
		let n = Ti.request(() => {
			a(void 0);
		});
		return () => {
			Ti.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), q(() => {
		if (!e || !t) return;
		o && i !== "idle" && a("starting");
		let n = Ti.request(() => {
			a("idle");
		});
		return () => {
			Ti.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/resolveRef.mjs
function ta(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function na(e) {
	let t = e.effect?.getTiming();
	return t?.duration !== 1e400 && t?.iterations !== 1e400;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/createFlushBeforePaint.mjs
var ra = /* @__PURE__ */ c(m(), 1);
function ia() {
	let e = null;
	return function(t) {
		if (!e) {
			let t = [];
			e = t, queueMicrotask(() => {
				e = null, ra.flushSync(() => {
					for (let e of t) e();
				});
			});
		}
		e.push(t);
	};
}
var aa = function(e) {
	let t = [];
	return (n) => {
		t.length || queueMicrotask(() => {
			let n = t;
			t = [], e(n);
		}), t.push(n);
	};
}((e) => {
	let t = /* @__PURE__ */ new Map();
	for (let [n] of e) t.set(n, void 0);
	let n = t.size, r, i;
	for (let [a, o] of e) {
		let e = t.get(a);
		if (!e) {
			--n;
			let o = a.getRootNode();
			if (o === r && !i) {
				i = /* @__PURE__ */ new Map();
				for (let e of o.getAnimations()) {
					let t = e.effect;
					t.pseudoElement || i.set(t.target, [...i.get(t.target) ?? [], e]);
				}
			}
			e = o === r ? i.get(a) ?? [] : a.getAnimations(), n > 1 && e.length && a.isConnected && o.getAnimations && (r ??= o), t.set(a, e);
		}
		o(e);
	}
}), oa = ia();
function sa(e, t, n) {
	let r = Ei();
	return K((i, a) => {
		r.cancel();
		let o = ta(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? oa(() => {
				a?.aborted || i();
			}) : ra.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			aa([s, u]);
		}
		function u(e) {
			Promise.all(e.filter(na).map((e) => e.finished.then(N))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || l();
			});
		}
		if (t) {
			let e = se;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function ca(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i, restartKey: a, onComplete: o } = e, s = K(o), c = sa(r, n, i);
	v.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return c(s, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		s,
		c,
		a
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
var la = /*#__PURE__*/ v.createContext(void 0);
function ua() {
	let e = v.useContext(la);
	if (e === void 0) throw Error(_(31));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/group/MenuGroup.mjs
var X = xi(), da = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, [o, s] = v.useState(void 0), c = H("div", e, {
		ref: t,
		props: {
			role: "group",
			"aria-labelledby": o,
			...a
		}
	});
	return /*#__PURE__*/ X.jsx(la.Provider, {
		value: s,
		children: c
	});
}), fa = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = ft()?.Group ?? da;
	return /*#__PURE__*/ X.jsx(n, {
		...e,
		ref: t
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/resolveRenderedId.mjs
function pa(e, t) {
	let n = U(e.render);
	if (/*#__PURE__*/ v.isValidElement(n)) {
		let e = n.props;
		if (Object.hasOwn(e, "id")) return e.id ?? "";
	}
	return e.id ?? t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function ma(e, t) {
	let n = pa(e, pi(e.id)) || void 0;
	return q(() => {
		if (n !== void 0) return t(n), () => {
			t((e) => e === n ? void 0 : e);
		};
	}, [n, t]), n;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/group-label/MenuGroupLabel.mjs
var ha = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return H("div", e, {
		ref: t,
		props: {
			id: ma(e, ua()),
			"aria-hidden": !0,
			...o
		}
	});
}), ga = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !0, style: l, ...u } = e, { disabled: d, highlighted: f, itemProps: p, getItemProps: m, ref: h } = _i({
		label: a,
		id: i,
		disabled: s,
		closeOnClick: c,
		nativeButton: o
	}, t);
	return H("div", e, {
		state: {
			disabled: d,
			highlighted: f
		},
		props: [
			p,
			u,
			m
		],
		ref: h
	});
}), _a = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = ht(e, t);
	return n.visible ? /*#__PURE__*/ X.jsx(ga, {
		...e,
		ref: n.ref
	}) : null;
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/addEventListener.mjs
function Z(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeCleanups.mjs
function va(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useValueAsRef.mjs
function ya(e) {
	let t = T(ba, e).current;
	return t.next = e, q(t.effect), t;
}
function ba(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useTimeout.mjs
var xa = 0, Sa = class e {
	static create() {
		return new e();
	}
	currentId = xa;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = xa, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== xa;
	}
	clear = () => {
		this.currentId !== xa && (clearTimeout(this.currentId), this.currentId = xa);
	};
	disposeEffect = () => this.clear;
};
function Ca() {
	let e = T(Sa.create).current;
	return Si(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/visuallyHidden.mjs
var wa = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, Ta = {
	...wa,
	position: "fixed",
	margin: 0,
	top: -1,
	left: 0
}, Ea = {
	...wa,
	position: "absolute"
}, eo = {
	...Ta,
	width: 0,
	height: 0,
	top: 0
}, to = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let [n, r] = v.useState();
	q(() => {
		sr && or && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ X.jsx("span", {
		...e,
		ref: t,
		style: Ta,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/event.mjs
function no(e) {
	e.preventDefault(), e.stopPropagation();
}
function ro(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : rr && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function io(e) {
	return cr ? !1 : !rr && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (rr || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ao(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function oo(e) {
	return or && e.movementX === 0 && e.movementY === 0;
}
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var so = Math.min, co = Math.max, lo = Math.round, uo = Math.floor, fo = (e) => ({
	x: e,
	y: e
}), po = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function mo(e, t, n) {
	return co(e, so(t, n));
}
function ho(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function go(e) {
	return e.split("-")[0];
}
function _o(e) {
	return e.split("-")[1];
}
function vo(e) {
	return e === "x" ? "y" : "x";
}
function yo(e) {
	return e === "y" ? "height" : "width";
}
function bo(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function xo(e) {
	return vo(bo(e));
}
function So(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Co(e) {
	let t = go(e);
	return po[t] + e.slice(t.length);
}
function wo(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function To(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/isElementDisabled.mjs
function Eo(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/listIndex.mjs
function es(e, t) {
	return t < 0 || t >= e.length;
}
function ts(e, t) {
	return is(e.current, { disabledIndices: t });
}
function ns(e, t) {
	return is(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function rs(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => is(e, {
		startingIndex: t,
		decrement: r,
		disabledIndices: o
	}), u, d = !1;
	if (!i) u = r ? Math.max(s, l()) : Math.min(c, l());
	else if (r ? t <= s : t >= c) {
		let n = r ? -1 : e.length;
		a && t !== n ? u = -1 : (u = r ? c : s, d = !0);
	} else u = l();
	return {
		index: es(e, u) ? -1 : u,
		wrapped: d
	};
}
function is(e, { startingIndex: t = -1, decrement: n, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && as(e, a, r));
	return a;
}
function as(e, t, n, r = !1) {
	if (typeof n == "function" ? n(t) : n?.includes(t)) return !0;
	let i = e[t];
	return i ? i.matches(":disabled") || !n && Eo(i) ? !0 : r ? i.hidden : !os(i) : !1;
}
function os(e, t = e ? un(e) : null) {
	return !e || !e.isConnected || !t || t.visibility === "hidden" || t.visibility === "collapse" ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/tabbable.mjs
var ss = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function cs(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return Ct(n) ? n.host : null;
}
function ls(e) {
	return Array.from(e.children).find((e) => _t(e) === "summary");
}
function us(e) {
	let t = e ? _t(e) : "";
	return e != null && e.matches(ss) && (t !== "summary" || e.parentElement != null && _t(e.parentElement) === "details" && ls(e.parentElement) === e) && (t !== "details" || ls(e) == null) && (t !== "input" || e.type !== "hidden");
}
function ds(e) {
	if (!us(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = cs(t)) {
		let n = t !== e, r = _t(t) === "slot";
		if (t.hasAttribute("inert") || n && _t(t) === "details" && !t.open && !Y(ls(t), e) || t.hasAttribute("hidden") || !r && !fs(t, n)) return !1;
	}
	return !0;
}
function fs(e, t) {
	let n = un(e);
	return t ? n.display !== "none" : os(e, n);
}
function ps(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = _t(e);
		if (t === "details" || t === "audio" || t === "video" || St(e) && e.isContentEditable) return 0;
	}
	return t;
}
function ms(e) {
	if (_t(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function hs(e, t) {
	let n = ms(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = ms(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = ms(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function gs(e) {
	if (St(e) && _t(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return St(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function _s(e, t, n) {
	gs(e).forEach((e) => {
		t(e) && n.push(e), _s(e, t, n);
	});
}
function vs(e) {
	return ds(e) && ps(e) >= 0;
}
function ys(e) {
	let t = [];
	return _s(e, us, t), t.filter(ds);
}
function bs(e) {
	let t = ys(e);
	return t.filter((e) => ps(e) >= 0 && hs(e, t));
}
function xs(e, t) {
	let n = bs(e), r = n.length;
	if (r === 0) return;
	let i = lr(J(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function Ss(e) {
	return xs(J(e).body, 1) || e;
}
function Cs(e) {
	return xs(J(e).body, -1) || e;
}
function ws(e, t, n) {
	if (!e) return null;
	let r = [];
	_s(J(e).body, us, r);
	let i = r.indexOf(e);
	if (i === -1) return null;
	let a = r.filter(ds);
	for (let e = 1; e < r.length; e += 1) {
		let o = r[(i + t * e + r.length) % r.length];
		if (!Y(n, o) && vs(o) && hs(o, a)) return o;
	}
	return r[i];
}
function Ts(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Y(n, r);
}
function Es(e) {
	let t = [];
	_s(e, (e) => St(e) && e.matches("[data-tabindex]"), t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/createAttribute.mjs
function ec(e) {
	return `data-base-ui-${e}`;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/enqueueFocus.mjs
var tc = 0;
function nc(e, t) {
	let { preventScroll: n, sync: r, shouldFocus: i } = t;
	cancelAnimationFrame(tc);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), N;
	let o = requestAnimationFrame(a);
	return tc = o, () => {
		tc === o && (cancelAnimationFrame(o), tc = 0);
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/markOthers.mjs
var rc = "data-base-ui-inert", ic = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakSet(), oc = /* @__PURE__ */ new WeakMap(), sc = 0;
function cc(e) {
	return e ? Ct(e) ? e.host : cc(e.parentNode) : null;
}
var lc = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = cc(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), uc = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, dc = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			_t(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function fc(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = J(e[0]).body, a = lc(i, e), o = r ? dc(i, uc(a), new Set(a)) : [], s = [], c = [];
	if (n) {
		let e = lc(i, Array.from(i.querySelectorAll("[aria-live]:not([aria-live=\"off\" i])"))), t = a.concat(e);
		dc(i, uc(t), new Set(t)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (ic.get(e) || 0) + 1;
			ic.set(e, r), s.push(e), r === 1 && n && ac.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return o.forEach((e) => {
		let t = (oc.get(e) || 0) + 1;
		oc.set(e, t), c.push(e), t === 1 && e.setAttribute(rc, "");
	}), sc += 1, () => {
		s.forEach((e) => {
			let t = (ic.get(e) || 0) - 1;
			ic.set(e, t), t || (ac.has(e) || e.removeAttribute("aria-hidden"), ac.delete(e));
		}), c.forEach((e) => {
			let t = (oc.get(e) || 0) - 1;
			oc.set(e, t), t || e.removeAttribute(rc);
		}), --sc || (ic = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakSet(), oc = /* @__PURE__ */ new WeakMap());
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/constants.mjs
var pc = { style: { transition: "none" } }, mc = { fallbackAxisSide: "none" }, hc = { fallbackAxisSide: "end" }, gc = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, _c = /*#__PURE__*/ v.createContext(null), vc = () => v.useContext(_c), yc = ec("portal"), bc = ia();
function xc(e) {
	let { node: t } = e, [n] = v.useState(t);
	return t && t !== n ? /*#__PURE__*/ ra.createPortal(e.children, t) : null;
}
function Sc(e) {
	let { ref: t, container: n, componentProps: r, elementProps: i, children: a } = e, o = fi(), s = vc()?.portalNode, [c, l] = v.useState(null), [u, d] = v.useState(null), f = K((e) => {
		e !== null && d(e);
	}), p = v.useRef(null), [m, h] = v.useState(0), g = v.useRef(null);
	q(() => {
		let e = g.current;
		e && (g.current = null, bc(e));
	}, [m]), q(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), l(null));
			return;
		}
		let e = !1;
		function t() {
			if (e) return;
			let t = (n && (bt(n) ? n : n.current)) ?? s ?? document.body;
			p.current !== t && (p.current = t, d(null), l(t));
		}
		return n && !bt(n) && !n.current ? (g.current = t, h((e) => e + 1)) : t(), () => {
			e = !0, g.current === t && (g.current = null);
		};
	}, [n, s]);
	let _ = H("div", r, {
		ref: [t, f],
		props: [{
			id: o,
			[yc]: ""
		}, i]
	}), y = /*#__PURE__*/ v.isValidElement(_) ? _.props : null, b = /*#__PURE__*/ X.jsx(xc, {
		node: u,
		children: a
	}), x = null;
	return c && _ && (x = y && typeof _.type == "string" && yc in y ? /*#__PURE__*/ ra.createPortal(/*#__PURE__*/ v.cloneElement(_, void 0, y.children, b), c) : /*#__PURE__*/ X.jsxs(v.Fragment, { children: [/*#__PURE__*/ ra.createPortal(_, c), b] })), {
		node: u,
		nodeId: y?.id,
		subtree: x
	};
}
var Cc = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = Sc({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c,
		children: a
	}), f = v.useRef(null), p = v.useRef(null), m = v.useRef(null), h = v.useRef(null), [g, _] = v.useState(null), y = v.useRef(!1), b = g?.modal, x = g?.open, S = !!g && !g.modal && g.open && !!l;
	v.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && Ts(e) && (e.type === "focusin" ? y.current &&= (Es(l), !1) : e.relatedTarget && (function(e) {
				bs(e).forEach((e) => {
					e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
				});
			}(l), y.current = !0));
		}
		return va(Z(l, "focusin", e, !0), Z(l, "focusout", e, !0));
	}, [l, b]), q(() => {
		l && x === !0 && y.current && (Es(l), y.current = !1);
	}, [x, l]);
	let C = v.useMemo(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: _
	}), [l]);
	return /*#__PURE__*/ X.jsxs(_c.Provider, {
		value: C,
		children: [
			d,
			S && /*#__PURE__*/ X.jsx(to, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					Ts(e, l) ? m.current?.focus() : Cs(g.domReference)?.focus();
				}
			}),
			S && /*#__PURE__*/ X.jsx("span", {
				role: s,
				"aria-owns": u,
				style: gc
			}),
			S && /*#__PURE__*/ X.jsx(to, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					Ts(e, l) ? h.current?.focus() : (Ss(g.domReference)?.focus(), g.closeOnFocusOut && g.onOpenChange(!1, vi("focus-out", e.nativeEvent)));
				}
			})
		]
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/FloatingFocusManager.mjs
function wc(e, t) {
	let n = vt(dr(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (ro(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var Tc = 20, Ec = [];
function el() {
	Ec = Ec.filter((e) => e.deref()?.isConnected);
}
function tl(e) {
	el(), e && _t(e) !== "body" && (Ec.push(new WeakRef(e)), Ec.length > Tc && (Ec = Ec.slice(-20)));
}
function nl(e) {
	el();
	for (let t = Ec.length - 1; t >= 0; --t) {
		let n = Ec[t].deref();
		if (!e || !ur(n, "[hidden],[data-base-ui-inert]")) return n;
	}
}
function rl(e) {
	if (!e) return [];
	let t = vt(e);
	return e instanceof t.HTMLInputElement || e instanceof t.HTMLTextAreaElement ? Array.from(e.labels ?? []) : [];
}
function il(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = ys(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return vs(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function al(e) {
	let { store: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, getInsideElements: m } = e, h = t.useState("open"), g = t.useState("anchorElement"), _ = t.useState("positionerElement"), y = t.context, { events: b } = y, x = i === !1, S = Cr(g) && x, C = ya(i), w = ya(a), T = ya(o), D = ya(u), O = ya(h), k = t.useState("popupTree"), A = vc(), j = v.useRef(!1), M = v.useRef(!1), N = v.useRef(!1), P = v.useRef(null), F = v.useRef(""), I = v.useRef(""), L = v.useRef(null), R = v.useRef(null), z = E(L, p, A?.beforeInsideRef), B = E(R, A?.afterInsideRef), ee = Ca(), te = Ca(), ne = Ei(), V = wr(_), re = K((e = V) => e ? bs(e) : []), ie = K(() => m?.().filter((e) => e != null) ?? []);
	v.useEffect(() => r || !c ? void 0 : Z(J(V), "keydown", function(e) {
		e.key === "Tab" && Y(V, lr(J(V))) && re().length === 0 && !S && no(e);
	}), [
		r,
		V,
		c,
		S,
		re
	]), v.useEffect(() => {
		if (r || !h) return;
		let e = J(V);
		function t() {
			N.current = !1;
		}
		return va(Z(e, "pointerdown", function(e) {
			let t = dr(e), n = ie(), r = Y(_, t) || Y(g, t) || Y(A?.portalNode, t) || n.some((e) => Y(e, t));
			N.current = !r, I.current = e.pointerType || "keyboard", ur(t, "[data-base-ui-click-trigger]") && (M.current = !0, te.start(0, () => {
				M.current = !1;
			}));
		}, !0), Z(e, "pointerup", t, !0), Z(e, "pointercancel", t, !0), Z(e, "keydown", function() {
			I.current = "keyboard";
		}, !0), t);
	}, [
		r,
		_,
		g,
		V,
		h,
		A,
		te,
		ie
	]), v.useEffect(() => {
		if (r || !l) return;
		let e = J(V), n = /* @__PURE__ */ new WeakSet();
		function i(r) {
			let i = r.relatedTarget, a = r.currentTarget, o = dr(r);
			c && i == null && o != null && Y(_, o) && tl(o), queueMicrotask(() => {
				let l = t.select("popupNodeId"), u = t.context.triggerElements, p = ie(), m = i?.hasAttribute(ec("focus-guard")) && [
					L.current,
					R.current,
					A?.beforeInsideRef.current,
					A?.afterInsideRef.current,
					A?.beforeOutsideRef.current,
					A?.afterOutsideRef.current,
					ta(f),
					ta(d)
				].includes(i), h = !(Y(g, i) || Y(_, i) || Y(i, _) || Y(A?.portalNode, i) || p.some((e) => Y(e, i)) || u.hasMatchingElement((e) => Y(e, i)) || m || k?.descendantContains(l, i, !1, !0) || k?.ancestors(l).some((e) => [e.context?.elements.floating, wr(e.context?.elements.floating)].includes(i) || e.context?.elements.domReference === i));
				if (a === g && V && il(V), s && a !== g && !os(o) && lr(e) === e.body) {
					if (St(V) && (V.focus(), s === "popup")) {
						ne.request(() => {
							let t = lr(e);
							(t == null || t === e.body) && V.focus();
						});
						return;
					}
					let t = re(), n = P.current, r = (n && t.includes(n) ? n : null) || t[t.length - 1] || V;
					St(r) && r.focus();
				}
				n.has(r) || y.insideReactTree ? y.insideReactTree = !1 : (S || !c) && i && h && !M.current && (S || i !== nl()) && (j.current = !0, t.select("open") && t.setOpen(!1, vi(tt, r)));
			});
		}
		let a = St(g) ? g : null;
		if (_ || a) return va(a && Z(a, "focusout", i), a && Z(a, "pointerdown", function() {
			M.current = !0, te.start(0, () => {
				M.current = !1;
			});
		}), _ && Z(_, "focusin", function(e) {
			let t = dr(e);
			vs(t) && (P.current = t);
		}), _ && Z(_, "focusout", i), _ && A && Z(_, "focusout", function(e) {
			N.current || (n.add(e), y.insideReactTree = !0, ee.start(0, () => {
				y.insideReactTree = !1;
			}));
		}, !0));
	}, [
		r,
		g,
		_,
		V,
		c,
		k,
		A,
		t,
		l,
		s,
		re,
		S,
		y,
		ee,
		te,
		ne,
		d,
		f,
		ie
	]), v.useEffect(() => {
		if (r || !_ || !h) return;
		let e = Array.from(A?.portalNode?.querySelectorAll(`[${ec("portal")}]`) || []), n = k?.ancestors(t.select("popupNodeId")).find((e) => Cr(e.context?.elements.domReference || null))?.context?.elements.domReference, i = fc([
			_,
			...e,
			L.current,
			R.current,
			A?.beforeOutsideRef.current,
			A?.afterOutsideRef.current,
			...ie(),
			n,
			ta(f),
			ta(d),
			S ? g : null,
			...S ? rl(g) : []
		].filter((e) => e != null), {
			ariaHidden: c || S,
			mark: !1
		}), a = fc([_, ...e].filter((e) => e != null));
		return () => {
			a(), i();
		};
	}, [
		h,
		r,
		g,
		_,
		c,
		A,
		S,
		k,
		t,
		d,
		f,
		ie
	]), q(() => {
		if (!h || r || !St(V)) return;
		F.current = "", I.current = "";
		let e = J(V), t = lr(e);
		queueMicrotask(() => {
			let n = C.current, r = typeof n == "function" ? n(D.current || "") : n;
			if (r === void 0 || r === !1 || Y(V, t)) return;
			let i = null, a = () => (i ??= re(V))[0] || V, o;
			o = r === !0 || r === null ? a() : ta(r), o ||= a();
			let s = Y(V, lr(e)), c = y.openEvent, l = c?.type === "mousedown" && ro(c);
			nc(o, {
				sync: l,
				preventScroll: o === V,
				shouldFocus() {
					if (!O.current) return !1;
					if (s) return !0;
					let t = lr(e);
					return !(t !== o && Y(V, t));
				}
			});
		});
	}, [
		r,
		h,
		V,
		re,
		C,
		D,
		O,
		y
	]);
	let ae = v.useRef(null);
	q(() => {
		if (r || !V) {
			ae.current = null;
			return;
		}
		ae.current &&= (ae.current.cancelled = !0, null);
		let e = J(V), n = lr(e), i = D.current == null;
		tl(n === e.body && !i ? g : n);
		function a(e) {
			if (e.open || (F.current = wc(e.nativeEvent, I.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(ec("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (j.current = !0), e.reason !== "outside-press") return;
			let n = t.select("popupParentNodeId") != null || ro(e.nativeEvent) || io(e.nativeEvent);
			n || J(V).createElement("div").focus({ get preventScroll() {
				return n = !0, !1;
			} }), j.current = !n;
		}
		b.on("openChange", a);
		function o() {
			let e = g?.isConnected ? g : null, t = n?.isConnected && _t(n) !== "body" ? n : null;
			return (i ? t || e : e || t) || nl() || null;
		}
		return () => {
			b.off("openChange", a);
			let n = lr(e), r = ie(), i = Y(_, n) || r.some((e) => Y(e, n)) || k?.descendantContains(t.select("popupNodeId"), n, !0), s = w.current, c = F.current, l = typeof s == "function" ? s(c) : s, u = typeof l == "object" && ta(l), d = o(), f = ur(d, `[${ec("portal")}]`), p = ur(_, `[${ec("portal")}]`), m = Y(p, n), h = { cancelled: !1 };
			ae.current = h, queueMicrotask(() => {
				var t;
				ae.current === h && (ae.current = null);
				let r = (t = l === void 0 || l === !1 ? null : u || (f?.isConnected === !1 ? o() : d)) ? vs(t) ? t : bs(t)[0] || t : null;
				r?.isConnected && ur(r, "[hidden]") && (r = [n, e.body].includes(lr(e)) && nl(!0) || null);
				let a = T.current ?? typeof s != "boolean";
				if (!h.cancelled && s && !j.current && St(r) && (a || r === n || n === e.body || m && !p?.isConnected || i)) {
					let e = { preventScroll: !0 };
					c === "keyboard" && (e.focusVisible = !0), r.focus(e);
				}
				j.current = !1;
			});
		};
	}, [
		r,
		_,
		V,
		w,
		T,
		D,
		b,
		k,
		g,
		ie,
		t
	]), q(() => {
		if (!or || h || !_) return;
		let e = lr(J(_));
		St(e) && xr(e) && Y(_, e) && e.blur();
	}, [h, _]), q(() => {
		if (!r && A) return A.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: h,
			onOpenChange: t.setOpen,
			domReference: g
		}), () => {
			A.setFocusManagerState(null);
		};
	}, [
		r,
		A,
		c,
		h,
		t,
		l,
		g
	]), q(() => {
		if (!r && V) return il(V), () => {
			queueMicrotask(el);
		};
	}, [r, V]);
	let H = !r && (c ? !S : A != null);
	return /*#__PURE__*/ X.jsxs(v.Fragment, { children: [
		H && /*#__PURE__*/ X.jsx(to, {
			"data-type": "inside",
			ref: z,
			onFocus: (e) => {
				if (c) {
					let e = re();
					e[e.length - 1]?.focus();
				} else A?.portalNode && (j.current = !1, Ts(e, A.portalNode) ? Ss(g)?.focus() : (ta(f) ?? A.beforeOutsideRef.current)?.focus());
			}
		}),
		n,
		H && /*#__PURE__*/ X.jsx(to, {
			"data-type": "inside",
			ref: B,
			onFocus: (e) => {
				c ? re()[0]?.focus() : A?.portalNode && (l && (j.current = !0), Ts(e, A.portalNode) ? Cs(g)?.focus() : (ta(d) ?? A.afterOutsideRef.current ?? ws(g, 1, _))?.focus());
			}
		})
	] });
}
function ol(e, t, n) {
	let r = function(e, t) {
		return t != null && !ao(t) ? 0 : typeof e == "function" ? e() : e;
	}(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function sl(e) {
	return typeof e == "function" ? e() : e;
}
function cl(e, t) {
	return t || e === "click" || e === "mousedown";
}
function ll(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/hoverIntent.mjs
var ul = /* @__PURE__ */ new WeakMap(), dl = class {
	pointerType = void 0;
	interactedInside = !1;
	safePolygonHandler = void 0;
	blockMouseMove = !0;
	blockedPointerEvents = null;
	restTimeoutPending = !1;
	openChangeTimeout = new Sa();
	restTimeout = new Sa();
	handleCloseOptions = void 0;
	constructor(e) {
		this.store = e, e.context.events.on("droppedClose", () => this.cancel());
	}
	isClickLikeOpen() {
		return cl(this.store.context.openEvent?.type, this.interactedInside);
	}
	cancelPendingOpen() {
		this.openChangeTimeout.clear(), this.restTimeout.clear(), this.restTimeoutPending = !1;
	}
	cancel() {
		this.stopSafePolygon(), this.cancelPendingOpen(), this.blockMouseMove = !0;
	}
	reset() {
		this.pointerType = void 0, this.restTimeoutPending = !1, this.interactedInside = !1, this.restoreOutsidePointerEvents();
	}
	stopSafePolygon = () => {
		this.safePolygonHandler &&= (J(this.store.select("anchorElement")).removeEventListener("mousemove", this.safePolygonHandler), void 0);
	};
	blockOutsidePointerEvents(e) {
		let { scopeElement: t, triggerElement: n, positionerElement: r } = e, i = ul.get(t);
		i && i !== this && i.restoreOutsidePointerEvents(), this.restoreOutsidePointerEvents(), this.blockedPointerEvents = e, ul.set(t, this), t.style.pointerEvents = "none", n.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
	}
	restoreOutsidePointerEvents = () => {
		let e = this.blockedPointerEvents;
		if (!e) return;
		let { scopeElement: t, triggerElement: n, positionerElement: r } = e;
		ul.get(t) === this && (t.style.removeProperty("pointer-events"), n.style.removeProperty("pointer-events"), r.style.removeProperty("pointer-events"), ul.delete(t)), this.blockedPointerEvents = null;
	};
	onTriggerMouseEnter(e, t) {
		let { store: n } = this;
		if (this.openChangeTimeout.clear(), this.blockMouseMove = !1, t.mouseOnly && !ao(this.pointerType)) return;
		let r = sl(t.restMs.current), i = ol(t.delay.current, "open", this.pointerType), a = dr(e), o = e.currentTarget ?? null, s = n.select("anchorElement"), c = o;
		if (xt(a) && !n.context.triggerElements.hasElement(a)) {
			for (let e of n.context.triggerElements.elements()) if (Y(e, a)) {
				c = e;
				break;
			}
		}
		xt(o) && xt(s) && !n.context.triggerElements.hasElement(o) && Y(o, s) && (c = s);
		let l = c != null && this.isOverInactiveTrigger(s, c, a), u = n.select("open"), d = n.select("transitionStatus") === "ending", f = !u && d && t.isHoverCloseActive.current, p = !l && xt(c) && xt(s) && Y(s, c) && f, m = r > 0 && !i, h = l && (u || f) || p, g = !u || l, _ = () => {
			t.shouldOpen() && n.setOpen(!0, vi(we, e, c));
		};
		h ? (this.cancelPendingOpen(), _()) : !m && g && (i ? this.openChangeTimeout.start(i, _) : _());
	}
	onTriggerMouseLeave(e, t) {
		let { store: n } = this;
		if (this.isClickLikeOpen()) {
			this.restoreOutsidePointerEvents();
			return;
		}
		this.stopSafePolygon();
		let r = J(n.select("anchorElement"));
		this.restTimeout.clear(), this.restTimeoutPending = !1;
		let i = this.store.context.positioning ?? t.getHandleCloseContext?.();
		if (vr(e.relatedTarget, n.context.triggerElements)) return;
		let a = t.handleClose.current;
		if (a && i) {
			n.select("open") || this.openChangeTimeout.clear();
			let o = t.triggerElementRef.current, s = n.select("popupTree");
			this.safePolygonHandler = a({
				...i,
				tree: s,
				nodeId: n.select("popupNodeId"),
				x: e.clientX,
				y: e.clientY,
				onClose: () => {
					this.restoreOutsidePointerEvents(), this.stopSafePolygon(), t.enabled.current && !this.isClickLikeOpen() && o === n.select("anchorElement") && this.closeWithDelay(e, t.delay.current);
				}
			}), r.addEventListener("mousemove", this.safePolygonHandler), this.safePolygonHandler(e);
		} else this.pointerType === "touch" && Y(n.select("positionerElement"), e.relatedTarget) || this.closeWithDelay(e, t.delay.current);
	}
	onTriggerMouseMove(e, t) {
		let { store: n } = this, { nativeEvent: r } = e, i = e.currentTarget, a = n.select("anchorElement"), o = n.select("open"), s = this.isOverInactiveTrigger(a, i, e.target);
		if (t.mouseOnly && !ao(this.pointerType)) return;
		if (o && s && this.handleCloseOptions?.blockPointerEvents) {
			let e = n.select("positionerElement");
			if (e) {
				let t = this.handleCloseOptions?.getScope?.() ?? i.ownerDocument.body;
				this.blockOutsidePointerEvents({
					scopeElement: t,
					triggerElement: i,
					positionerElement: e
				});
			}
		}
		let c = sl(t.restMs.current);
		if (o && !s || c === 0 || !s && this.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) return;
		this.restTimeout.clear();
		let l = () => {
			if (this.restTimeoutPending = !1, this.isClickLikeOpen()) return;
			let e = n.select("open");
			!this.blockMouseMove && (!e || s) && t.shouldOpen() && n.setOpen(!0, vi(we, r, i));
		};
		this.pointerType === "touch" ? ra.flushSync(l) : s && o ? l() : (this.restTimeoutPending = !0, this.restTimeout.start(c, l));
	}
	blockOutsidePointerEventsForPopup(e, t, n, r) {
		if (!this.handleCloseOptions?.blockPointerEvents || !ll(this.store.context.openEvent?.type)) return !1;
		let i = J(t), a = n?.getNode(r)?.context?.elements.floating;
		a && (a.style.pointerEvents = "");
		let o = this.blockedPointerEvents?.scopeElement ?? null, s = o === t ? null : o, c = a === t ? null : a, l = this.handleCloseOptions?.getScope?.() ?? s ?? c ?? ur(e, "[data-rootownerid]") ?? i.body;
		return this.blockOutsidePointerEvents({
			scopeElement: l,
			triggerElement: e,
			positionerElement: t
		}), !0;
	}
	onPopupMouseEnter() {
		this.openChangeTimeout.clear(), this.restoreOutsidePointerEvents();
	}
	onPopupMouseLeave(e, t) {
		let { store: n } = this;
		vr(e.relatedTarget, n.context.triggerElements) || n.select("popupTree")?.descendantContains(n.select("popupNodeId"), e.relatedTarget, !0) || (this.safePolygonHandler ? this.safePolygonHandler(e) : (this.restoreOutsidePointerEvents(), ll(this.store.context.openEvent?.type) && !this.isClickLikeOpen() && this.closeWithDelay(e, t)));
	}
	onPopupPointerDown(e) {
		let t = dr(e), n = e.currentTarget;
		if (!Sr(t, n)) {
			this.interactedInside = !1;
			return;
		}
		let r = ur(t, "[aria-haspopup]");
		this.interactedInside = r !== n && Y(n, r);
	}
	closeWithDelay(e, t) {
		let n = () => {
			this.store.setOpen(!1, vi(we, e)), this.store.select("popupTree")?.events.emit("nodeHoverClose", e);
		}, r = ol(t, "close", this.pointerType);
		r ? this.openChangeTimeout.start(r, n) : (this.openChangeTimeout.clear(), n());
	}
	isOverInactiveTrigger(e, t, n) {
		let r = this.store.context.triggerElements;
		if (r.hasElement(t)) return !e || !Y(e, t);
		if (!xt(n)) return !1;
		let i = n;
		return r.hasMatchingElement((e) => Y(e, i)) && (!e || !Y(e, i));
	}
}, fl = /* @__PURE__ */ new WeakMap();
function pl(e) {
	let t = fl.get(e.context);
	return t || (t = new dl(e), fl.set(e.context, t)), t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useHoverPopupInteraction.mjs
function ml(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0 } = t, i = e.useState("open"), a = e.useState("positionerElement"), o = e.useState("anchorElement"), s = e.useState("popupTree"), c = e.useState("popupNodeId"), l = e.useState("popupParentNodeId"), u = c ?? l, d = pl(e), f = Ca();
	q(() => {
		i || d.reset();
	}, [i, d]), v.useEffect(() => () => {
		d.cancelPendingOpen(), d.restoreOutsidePointerEvents();
	}, [d]), q(() => {
		if (n && i && xt(o) && a && d.blockOutsidePointerEventsForPopup(o, a, s, u)) return d.restoreOutsidePointerEvents;
	}, [
		n,
		i,
		o,
		a,
		d,
		s,
		u
	]), v.useEffect(() => {
		if (!n) return;
		function t() {
			return !!(u && s?.descendants(u).length);
		}
		function i(n) {
			s && u && !t() && f.start(0, () => {
				s.events.off("nodeHoverClose", i), e.setOpen(!1, vi(we, n)), s.events.emit("nodeHoverClose", n);
			});
		}
		let o = a;
		return va(o && Z(o, "mouseenter", function() {
			d.onPopupMouseEnter(), f.clear(), s?.events.off("nodeHoverClose", i);
		}), o && Z(o, "mouseleave", function(e) {
			t() && s ? s.events.on("nodeHoverClose", i) : d.onPopupMouseLeave(e, r);
		}), o && Z(o, "pointerdown", function(e) {
			d.onPopupPointerDown(e);
		}, !0), () => {
			s?.events.off("nodeHoverClose", i);
		});
	}, [
		n,
		a,
		e,
		r,
		d,
		s,
		u,
		f
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
var hl = /*#__PURE__*/ v.createContext(void 0);
function gl(e) {
	let t = v.useContext(hl);
	if (t === void 0 && !e) throw Error(_(69));
	return t;
}
var _l = /* @__PURE__ */ new Set([
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
]);
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Q(e) {
	return e === "starting" ? pc : F;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
var vl = /*#__PURE__*/ v.createContext(void 0);
function yl() {
	return v.useContext(vl);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
var bl = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, id: o, initialFocus: s, ...c } = e, { store: l, generatedPopupId: u, setRenderedPopupId: d, virtualFocus: f, orientation: p } = C(), m = yl(), { side: h, align: g } = b(), _ = gl(!0) != null, y = l.useState("open"), x = l.useState("transitionStatus"), S = l.useState("popupProps"), w = l.useState("mounted"), T = l.useState("instantType"), E = l.useState("activeTriggerElement"), D = l.useState("parent"), O = l.useState("lastOpenChangeReason"), k = l.useState("rootId"), A = l.useState("popupTree"), j = l.useState("closeDelay"), M = l.useState("hoverEnabled"), N = l.useState("disabled"), P = l.useState("openMethod"), F = l.useState("activeTriggerId"), I = l.useState("listElement"), [L, R] = function(e, t, n) {
		let r = pa(e, t), i = r === t ? void 0 : r;
		return [r, v.useCallback((e) => n?.(e ? i : void 0), [i, n])];
	}(e, u, d), z = function(e, t, n) {
		let r = U(e.render), i = /*#__PURE__*/ v.isValidElement(r) ? r.props : void 0, a = e["aria-label"] ?? i?.["aria-label"], o = e["aria-labelledby"] ?? i?.["aria-labelledby"];
		return o == null && !a && (o = t ? t.id || void 0 : n || void 0), o;
	}(e, E, F), B = D.type === "menu" ? m : void 0, ee = D.type === "context-menu", te = s ?? D.type !== "menu";
	s === void 0 && I && D.type !== "menu" && (te = () => l.state.activeIndex === null && I), ca({
		open: y,
		ref: l.context.popupRef,
		onComplete() {
			y && l.context.onOpenChangeComplete?.(!0);
		}
	}), v.useEffect(() => {
		function e(e) {
			l.setOpen(!1, vi(e.reason, e.domEvent));
		}
		let t = ii(A);
		return t.on("treeClose", e), () => {
			t.off("treeClose", e);
		};
	}, [A, l]), ml(l, {
		enabled: M && !N && !ee && D.type !== "menubar",
		closeDelay: j
	});
	let ne = l.useStateSetter("popupElement"), { parentVirtualFocusRef: V, handleFocus: re } = (v.useContext(dt)?.useParentHandoff ?? Sl)(l, D, y, f), ie = H("div", e, {
		state: {
			transitionStatus: x,
			side: h,
			align: g,
			open: y,
			nested: D.type === "menu",
			instant: T
		},
		ref: [
			t,
			l.context.popupRef,
			ne,
			R
		],
		stateAttributesMapping: ye,
		props: [
			S,
			{
				id: L,
				...I ? { role: "presentation" } : {
					role: "menu",
					"aria-orientation": p === "horizontal" ? "horizontal" : void 0,
					"aria-labelledby": z
				},
				onKeyDown(e) {
					B?.onPopupKeyDown?.(e), _ && _l.has(e.key) && e.stopPropagation();
				},
				onFocus: re
			},
			Q(x),
			c,
			{ "data-rootownerid": k }
		]
	}), ae = D.type === void 0 || ee || E != null || D.type === "menubar" && O !== "outside-press", oe = B?.getReturnElement ?? V;
	return /*#__PURE__*/ X.jsx(al, {
		store: l,
		openInteractionType: P,
		modal: ee,
		disabled: !w,
		returnFocus: a ?? oe ?? ae,
		explicitReturnFocus: a === void 0 && oe ? !1 : void 0,
		initialFocus: te,
		restoreFocus: !0,
		getInsideElements: D.type === void 0 ? () => [l.context.beforeTriggerFocusGuardRef.current] : void 0,
		previousFocusableElement: E,
		nextFocusableElement: D.type === void 0 ? l.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
		children: ie
	});
}), xl = {
	parentVirtualFocusRef: void 0,
	handleFocus: void 0
};
function Sl() {
	return xl;
}
var Cl = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = ft()?.Popup ?? bl;
	return /*#__PURE__*/ X.jsx(n, {
		...e,
		ref: t
	});
}), wl = /*#__PURE__*/ v.createContext(void 0);
function Tl() {
	let e = v.useContext(wl);
	if (e === void 0) throw Error(_(32));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
var El = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i, parent: a } = C();
	if (!(i.useState("mounted") || n)) return null;
	let o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ X.jsx(wl.Provider, {
		value: n,
		children: /*#__PURE__*/ X.jsx(Cc, {
			ref: t,
			...r,
			portalOwnerRole: o
		})
	});
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/inertValue.mjs
function eu(e) {
	return A(19) ? e : e ? "true" : void 0;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/tree/PopupTreeRegistry.mjs
var tu = class {
	nodes = [];
	events = ni();
	addNode(e) {
		this.nodes.push(e);
	}
	removeNode(e) {
		let t = this.nodes.indexOf(e);
		t !== -1 && this.nodes.splice(t, 1);
	}
	getNode(e) {
		return this.nodes.find((t) => t.id === e);
	}
	descendants(e, t = !0) {
		return this.nodes.filter((t) => t.parentId === e).flatMap((e) => [...!t || e.context?.open ? [e] : [], ...this.descendants(e.id, t)]);
	}
	ancestors(e) {
		let t = [], n = this.getNode(this.getNode(e)?.parentId);
		for (; n;) t.push(n), n = this.getNode(n.parentId);
		return t;
	}
	hasBlockingChild(e, t) {
		return this.descendants(e).some((e) => !e.context.rootStore.context[t]);
	}
	descendantContains(e, t, n = !1, r = !1) {
		return this.descendants(e, !n).some((e) => Y(e.context?.elements.floating, t) || r && Y(e.context?.elements.domReference, t));
	}
}, nu = /*#__PURE__*/ v.createContext(void 0), ru = /*#__PURE__*/ v.createContext(null), iu = () => v.useContext(nu) || null, au = () => v.useContext(ru);
function ou(e) {
	let { children: t, id: n } = e;
	return /*#__PURE__*/ X.jsx(nu.Provider, {
		value: n,
		children: t
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/list/CompositeListModel.mjs
var su = class {
	dirty = !0;
	#e = null;
	#t = null;
	#n = null;
	#r = null;
	#i = 0;
	#a = null;
	#o = P;
	constructor(e) {
		this.elementsRef = e.elementsRef, this.labelsRef = e.labelsRef, this.onMapChange = e.onMapChange, this.requestFlush = e.requestFlush;
	}
	get context() {
		return this.#e ??= {
			register: (e, t) => {
				this.#t ??= /* @__PURE__ */ new Map();
				let n = this.#t.get(e);
				this.#t.set(e, n && n.setIndex !== t.setIndex ? lu(n, t) : t), this.#l();
			},
			unregister: (e) => {
				this.#t?.delete(e) && this.#l();
			},
			subscribeMapChange: (e) => {
				this.#n ??= /* @__PURE__ */ new Set();
				let t = this.#n;
				return t.add(e), () => {
					t.delete(e);
				};
			},
			guessIndex: () => {
				let e = this.#i;
				return this.#i += 1, e;
			}
		}, this.#e;
	}
	setRefs(e, t) {
		(this.elementsRef !== e || this.labelsRef !== t) && (this.#d(), this.elementsRef = e, this.labelsRef = t, e.current.length = 0, t && (t.current.length = 0), this.dirty = !0);
	}
	flush() {
		if (this.dirty = !1, !this.#t?.size) {
			this.#s();
			return;
		}
		let e = this.#r, [t, n] = mu(this.#t);
		this.#r = t, this.#u(t), hu(this.#o, n) || this.#f(n), e && fu(e, t) || (t.forEach((e) => {
			uu(e.registration) && e.registration.setIndex(e.index);
		}), this.#c(t));
	}
	dispose() {
		this.#p(), this.#d(), this.#r = null, this.dirty = !0;
	}
	#s() {
		this.#i = 0, this.#r?.length !== 0 && (this.#r = P, this.#p(), this.elementsRef.current.length = 0, this.labelsRef && (this.labelsRef.current.length = 0), this.#c(P));
	}
	#c(e) {
		if (!this.#n?.size && !this.onMapChange) return;
		let t = pu(e);
		this.#n?.forEach((e) => e(t)), this.onMapChange?.(t);
	}
	#l() {
		this.dirty || (this.dirty = !0, this.requestFlush());
	}
	#u(e) {
		let t = this.elementsRef.current, n = this.labelsRef?.current;
		t.length = 0, n && (n.length = 0), e.forEach((e) => {
			t[e.index] = e.element, n && (n[e.index] = du(e));
		}), this.#i = t.length;
	}
	#d() {
		this.elementsRef.current = [], this.labelsRef && (this.labelsRef.current = []);
	}
	#f(e) {
		if (this.#p(), this.#o = e, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((t) => {
			vu(t) && !gu(e) && (this.#p(), this.#l());
		});
		this.#a = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = _u(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	#p() {
		this.#a?.disconnect(), this.#a = null, this.#o = P;
	}
}, cu = /* @__PURE__ */ new WeakSet();
function lu(e, t) {
	let n = {
		...t,
		setIndex(n) {
			uu(e) && e.setIndex(n), t.index === null && t.setIndex(n);
		}
	};
	return cu.add(n), n;
}
function uu(e) {
	return e.index === null || cu.has(e);
}
function du(e) {
	let { label: t, textRef: n } = e.registration;
	return t === void 0 ? n?.current?.textContent ?? e.element.textContent : t;
}
function fu(e, t) {
	return e.length === t.length && t.every((t, n) => {
		let r = e[n];
		return t.index === r.index && t.element === r.element && t.registration.index === r.registration.index && t.registration.metadata === r.registration.metadata;
	});
}
function pu(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		t.set(e.element, {
			...e.registration.metadata,
			index: e.index
		});
	}), t;
}
function mu(e) {
	let t = [], n = [];
	e.forEach((e, r) => {
		if (!r.isConnected) return;
		let i = e.index, a = {
			index: i ?? -1,
			element: r,
			registration: e
		};
		i === null ? n.push(a) : i >= 0 && t.push(a);
	}), n.sort((e, t) => yu(e.element, t.element));
	let r = n.map((e) => e.element);
	if (t.length === 0) return n.forEach((e, t) => {
		e.index = t;
	}), [n, r];
	let i = new Set(t.map((e) => e.index)), a = 0;
	return n.forEach((e) => {
		for (; i.has(a);) a += 1;
		e.index = a, t.push(e), a += 1;
	}), t.sort((e, t) => e.index - t.index), [t, r];
}
function hu(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function gu(e) {
	let t = null;
	for (let n of e) if (n.isConnected) {
		if (t && yu(t, n) > 0) return !1;
		t = n;
	}
	return !0;
}
function _u(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function vu(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function yu(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
function bu(e) {
	let t = function(e) {
		let { elementsRef: t, labelsRef: n, onMapChange: r } = e, i = si(), a = T(() => new su({
			elementsRef: t,
			labelsRef: n,
			requestFlush: i
		})).current;
		return q(() => {
			a.onMapChange = r, a.setRefs(t, n), a.dirty && a.flush();
		}), q(() => () => a.dispose(), [a]), a.context;
	}(e);
	return /*#__PURE__*/ X.jsx(mi.Provider, {
		value: t,
		children: e.children
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/InternalBackdrop.mjs
var xu = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ X.jsx("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTriggerSwitchTransition.mjs
function Su(e) {
	let { store: t, domReference: n, positionerElement: r, open: i } = e, a = v.useRef(null), o = v.useRef(null), s = sa(r);
	q(() => {
		i || (o.current?.abort(), o.current = null, t.state.instantType === "trigger-change" && t.set("instantType", void 0));
	}, [i, t]), q(() => {
		let e = n, r = a.current;
		if (e && (a.current = e), !r || !e || e === r || !t.select("open")) return;
		t.set("instantType", void 0);
		let i = new AbortController();
		return o.current = i, s(() => {
			t.select("open") && t.set("instantType", "trigger-change");
		}, i.signal), () => {
			i.abort();
		};
	}, [
		n,
		s,
		t
	]);
}
// node_modules/.pnpm/@floating-ui+core@1.8.1/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Cu(e, t, n) {
	let { reference: r, floating: i } = e, a = bo(t), o = xo(t), s = yo(a), c = yo(o), l = go(t), u = _o(t), d = r[c] / 2 - i[c] / 2;
	return {
		[a]: l === "top" || l === "left" ? r[a] - i[s] : r[a] + r[s],
		[o]: r[o] + r[c] / 2 - i[c] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
	};
}
async function wu(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = ho(t, e), p = wo(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = To(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = To(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g), y = g.width ? v.width / g.width : 0, b = g.height ? v.height / g.height : 0, x = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: y || b || 1,
		y: b || y || 1
	};
	return {
		top: (h.top - v.top + p.top) / x.y,
		bottom: (v.bottom - h.bottom + p.bottom) / x.y,
		left: (h.left - v.left + p.left) / x.x,
		right: (v.right - h.right + p.right) / x.x
	};
}
var Tu = 50, Eu = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: wu
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Cu(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Tu && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Cu(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ed = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = ho(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = go(a), y = bo(c), b = go(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [Co(c)] : (n = c, r = Co(n), [
				So(n),
				r,
				So(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = _o(e), a = function(e, t, n) {
					return bo(e) === "y" ? t === !!n ? ["right", "left"] : ["left", "right"] : t ? ["top", "bottom"] : ["bottom", "top"];
				}(e, n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(So)))), a;
			}(c, g, h, x));
			let w = [c, ...S], T = await l.detectOverflow(t, _), E = [], D = o.flip?.overflows || [];
			if (d && E.push(T[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = _o(e), i = xo(e), a = yo(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = Co(o)), [o, Co(o)];
				}(a, s, x);
				E.push(T[e[0]], T[e[1]]);
			}
			if (D = [...D, {
				placement: a,
				overflows: E
			}], !E.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === bo(t) || D.every((e) => bo(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: D
					},
					reset: { placement: t }
				};
				let n = D.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (n || (m === "bestFit" ? n = D.filter((e) => {
					let t = bo(e.placement);
					return !C || t === y || t === "y";
				}).map((e) => [e.placement, e.overflows.reduce((e, t) => e + (t > 0 ? t : 0), 0)]).sort((e, t) => e[1] - t[1])[0]?.[0] : m === "initialPlacement" && (n = c)), a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, td = /*#__PURE__*/ new Set(["left", "top"]);
async function nd(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = go(n), s = _o(n), c = bo(n) === "y", l = td.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = ho(t, e), f, p = 0, m;
	return typeof d == "number" ? f = d : (f = d.mainAxis || 0, p = d.crossAxis || 0, m = d.alignmentAxis), s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var rd = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await nd(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, id = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = ho(e, t), u = await a.detectOverflow(t, l), d = bo(i), f = vo(d), p = t[f], m = t[d], h = (e, t) => mo(t + u[e === "y" ? "top" : "left"], t, t - u[e === "y" ? "bottom" : "right"]);
			o && (p = h(f, p)), s && (m = h(d, m));
			let g = c.fn({
				...t,
				[f]: p,
				[d]: m
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[f]: o,
						[d]: s
					}
				}
			};
		}
	};
}, ad = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, { offset: a = 0, mainAxis: o = !0, crossAxis: s = !0 } = ho(e, t), c = bo(n), l = vo(c), u = t[l], d = t[c], f = ho(a, t), { mainAxis: p = 0, crossAxis: m = 0 } = typeof f == "number" ? { mainAxis: f } : f;
			if (o) {
				let e = l === "y" ? "height" : "width", t = r.reference[l] - r.floating[e] + p, n = r.reference[l] + r.reference[e] - p;
				u < t ? u = t : u > n && (u = n);
			}
			if (s) {
				let e = l === "y" ? "width" : "height", t = td.has(go(n)), a = i.offset?.[c] || 0, o = r.reference[c] - r.floating[e] + (t ? a : m), s = r.reference[c] + r.reference[e] + (t ? -m : a);
				d < o ? d = o : d > s && (d = s);
			}
			return {
				[l]: u,
				[c]: d
			};
		}
	};
}, od = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = ho(e, t), c = await i.detectOverflow(t, s), l = go(n), u = _o(n), d = bo(n) === "y", { width: f, height: p } = r.floating, m, h;
			d ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = so(p - c[m], g), y = so(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * co(c.left, c.right) : S = p - 2 * co(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/.pnpm/@floating-ui+dom@1.8.1/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function sd(e) {
	let t = un(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = St(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = lo(n) !== a || lo(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function cd(e) {
	return xt(e) ? e : e.contextElement;
}
function ld(e) {
	let t = cd(e);
	if (!St(t)) return fo(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = sd(t), o = (a ? lo(n.width) : n.width) / r, s = (a ? lo(n.height) : n.height) / i;
	return {
		x: o && Number.isFinite(o) ? o : 1,
		y: s && Number.isFinite(s) ? s : 1
	};
}
var ud = /*#__PURE__*/ fo(0);
function dd(e) {
	let t = vt(e);
	return !cn() || !t.visualViewport ? ud : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function fd(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = cd(e), o = t && (!r || xt(r)) ? ld(r || e) : fo(1), s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === vt(e);
	}(a, n, r) ? dd(a) : fo(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = vt(a), t = xt(r) ? vt(r) : r, n = e, i = hn(n);
		for (; i && t !== n;) {
			let e = ld(i), t = i.getBoundingClientRect(), r = un(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = vt(i), i = hn(n);
		}
	}
	return To({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function pd(e) {
	return e.currentCSSZoom || 1;
}
function md(e, t) {
	return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function hd(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - md(e, n),
		y: n.top + t.scrollTop
	};
}
function gd(e) {
	let t = dn(e), n = e.ownerDocument.body || e, r = co(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = co(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + md(e), o = -t.scrollTop;
	return un(n).direction === "rtl" && (a += co(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var _d = 25;
function vd(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = vt(e), a = yt(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !cn() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	let d = md(a, a.getBoundingClientRect()), f = i.document.compatMode === "BackCompat" ? s - a.clientWidth : a.clientWidth - a.offsetWidth * pd(a);
	if (d <= 0 && f > 0 && f / pd(a.ownerDocument.body || a) <= _d) {
		let e = un(a).scrollbarGutter;
		e && e !== "auto" && (s -= f);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function yd(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = vd(e, n, t);
	else if (t === "document") r = gd(yt(e));
	else if (xt(t)) r = function(e, t) {
		let n = fd(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = ld(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = dd(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return To(r);
}
function bd(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = mn(e, [], !1).filter((e) => xt(e) && !ln(e)), i = null, a = un(e).position === "fixed", o = a ? fn(e) : e;
	for (; xt(o) && !ln(o);) {
		let e = un(o), t = on(o), n = i ? i.position : a ? "fixed" : "";
		if (!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, en(o)) {
			let e = mn(o, [], !1);
			r = r.filter((t) => !e.includes(t));
			break;
		}
		o = fn(o);
	}
	return t.set(e, r), r;
}
function xd(e, t, n, r) {
	let i = St(t), a = yt(t), o = n === "fixed", s = fd(e, !0, o, t), c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = 0, u = 0;
	if ((i || !o) && ((_t(t) !== "body" || wt(a)) && (c = dn(t)), i)) {
		let e = fd(t, !0, o, t);
		l = e.x + t.clientLeft, u = e.y + t.clientTop;
	}
	i || (l = md(a));
	let d = !i && !o ? hd(a, c) : fo(0), f = xt(t) ? 1 : pd(r);
	return {
		x: (s.left + c.scrollLeft - l - d.x) / f,
		y: (s.top + c.scrollTop - u - d.y) / f,
		width: s.width / f,
		height: s.height / f
	};
}
function Sd(e) {
	return un(e).position === "static";
}
function Cd(e, t) {
	if (!St(e) || un(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return yt(e) === n && (n = n.ownerDocument.body), n;
}
function wd(e, t) {
	let n = vt(e);
	if (en(e)) return n;
	if (!St(e)) {
		let t = fn(e);
		for (; t && !ln(t);) {
			if (xt(t) && !Sd(t)) return t;
			t = fn(t);
		}
		return n;
	}
	let r = Cd(e, t);
	for (; r && Tt(r) && Sd(r);) r = Cd(r, t);
	return r && ln(r) && Sd(r) && !on(r) ? n : r || sn(e) || n;
}
var Td = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = yt(r);
		if (r === o) return n;
		let s = {
			scrollLeft: 0,
			scrollTop: 0
		}, c = fo(1), l = 0, u = 0, d = St(r);
		if ((d || !a) && ((_t(r) !== "body" || wt(o)) && (s = dn(r)), d)) {
			let e = fd(r);
			c = ld(r), l = e.x + r.clientLeft * c.x, u = e.y + r.clientTop * c.y;
		}
		let f = !d && !a ? hd(o, s) : fo(0);
		return !xt(r) && t && (c = fo(pd(t.floating))), {
			width: n.width * c.x,
			height: n.height * c.y,
			x: n.x * c.x - s.scrollLeft * (d ? c.x : 1) + l + f.x,
			y: n.y * c.y - s.scrollTop * (d ? c.y : 1) + u + f.y
		};
	},
	getDocumentElement: yt,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? en(t) ? [] : bd(t, this._c) : [].concat(n), r], o = yd(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = yd(t, a[e], i);
			s = co(n.top, s), c = so(n.right, c), l = so(n.bottom, l), u = co(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: wd,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || wd, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: xd(e.reference, await t(e.floating), e.strategy, e.floating),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = sd(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: ld,
	isElement: xt,
	isRTL: function(e) {
		return un(e).direction === "rtl";
	}
};
function Ed(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ef(e, t, n) {
	let r = null, i, a = yt(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = uo(d), h = uo(a.clientWidth - (u + f)), g = uo(a.clientHeight - (d + p)), _ = uo(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: mo(0, c, 1) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Ed(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = vt(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function tf(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = cd(e), u = i || a ? [...l ? mn(l) : [], ...t ? mn(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? ef(l, n, a) : null, f = -1, p = null, m = -1, h = -1, g = !1;
	o && (p = new ResizeObserver((e) => {
		let r = !1, i = !1;
		e.forEach((e) => {
			let { target: n, contentRect: a } = e;
			if (n !== t) {
				r = !0, i = !0;
				return;
			}
			g && (g = !1, r = !0);
			let { width: o, height: s } = a;
			(o !== m || s !== h) && (r = !0), m = o, h = s;
		}), r && (p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		}), g = i), n());
	}), l && !c && p.observe(l), t && p.observe(t));
	let _, v = null, y = !1;
	c && b();
	function b() {
		let t = fd(e);
		v && !Ed(v, t) && n(), v = t, y || (_ = requestAnimationFrame(b));
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && (y = !0, cancelAnimationFrame(_));
	};
}
var nf = rd, rf = id, af = ed, of = od, sf = ad, cf = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Td,
		...i.platform,
		_c: r
	};
	return Eu(e, t, {
		...i,
		platform: a
	});
}, lf = typeof document < "u" ? v.useLayoutEffect : function() {};
function uf(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if ((n = e.length) !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!uf(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), (n = i.length) !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !uf(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function df(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ff(e, t) {
	let n = df(e);
	return Math.round(t * n) / n;
}
var pf = { ...v }.useInsertionEffect || ((e) => e());
function mf(e) {
	let t = v.useRef(e);
	return pf(() => {
		t.current = e;
	}), t;
}
function hf(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = v.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = v.useState(r);
	uf(f, r) || p(r);
	let [m, h] = v.useState(null), [g, _] = v.useState(null), y = v.useCallback((e) => {
		e !== C.current && (C.current = e, h(e));
	}, []), b = v.useCallback((e) => {
		e !== w.current && (w.current = e, _(e));
	}, []), x = a || m, S = o || g, C = v.useRef(null), w = v.useRef(null), T = v.useRef(u), E = c != null, D = mf(c), O = mf({
		placement: t,
		strategy: n,
		middleware: f,
		...i && { platform: i },
		open: l
	}), k = v.useCallback(() => {
		C.current && w.current && cf(C.current, w.current, O.current).then((e) => {
			let t = {
				...e,
				isPositioned: O.current.open !== !1
			};
			A.current && !uf(T.current, t) && (T.current = t, ra.flushSync(() => {
				d(t);
			}));
		});
	}, [O]);
	lf(() => {
		l === !1 && T.current.isPositioned && (T.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = v.useRef(!1);
	lf(() => (A.current = !0, () => {
		A.current = !1;
	}), []);
	let j = v.useRef(!1);
	lf(() => {
		if (x && (C.current = x), S && (w.current = S), x && S) {
			if (j.current = !0, D.current) return D.current(x, S, k);
			k();
		}
	}, [
		x,
		S,
		k,
		D,
		E
	]), lf(() => {
		x && S && !j.current && k(), j.current = !1;
	}, [
		x,
		S,
		k,
		E,
		t,
		n,
		f
	]);
	let M = v.useMemo(() => ({
		reference: C,
		floating: w,
		setReference: y,
		setFloating: b
	}), [y, b]), N = v.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), P = v.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!N.floating) return e;
		let t = ff(N.floating, u.x), r = ff(N.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...df(N.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		N.floating,
		u.x,
		u.y
	]);
	return v.useMemo(() => ({
		...u,
		update: k,
		refs: M,
		elements: N,
		floatingStyles: P
	}), [
		u,
		k,
		M,
		N,
		P
	]);
}
var gf = (e) => (t, n) => ({
	...e(t),
	options: [t, n]
}), _f = /* #__PURE__ */ gf(nf), vf = /* #__PURE__ */ gf(rf), yf = /* #__PURE__ */ gf(sf), bf = /* #__PURE__ */ gf(af), xf = /* #__PURE__ */ gf(of);
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/useFloating.mjs
function Sf(e) {
	let { rootStore: t } = e, n = t.useState("anchor"), r = t.useState("positionerElement"), i = t.useState("anchorElement"), a = t.useState("open"), [o, s] = v.useState(null), c = t.useState("popupTree"), l = v.useMemo(() => ({
		reference: n,
		floating: r
	}), [n, r]), u = hf({
		...e,
		elements: {
			...l,
			...o && { reference: o }
		}
	}), d = v.useCallback((e) => {
		let t = xt(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		s(t), u.refs.setReference(t);
	}, [u.refs]), f = v.useMemo(() => ({
		...u.refs,
		setPositionReference: d
	}), [u.refs, d]), p = v.useMemo(() => ({
		...u.elements,
		domReference: i
	}), [u.elements, i]), m = v.useMemo(() => ({
		...u,
		open: a,
		refs: f,
		elements: p,
		rootStore: t
	}), [
		u,
		f,
		p,
		t,
		a
	]);
	return q(() => {
		t.context.positioning = m;
		let e = c?.getNode(t.select("popupNodeId"));
		e && (e.context = m);
	}), v.useMemo(() => ({
		...u,
		context: m,
		refs: f,
		elements: p
	}), [
		u,
		f,
		p,
		m
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
var Cf = /*#__PURE__*/ v.createContext(void 0);
function wf() {
	return v.useContext(Cf)?.direction ?? "ltr";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/arrow.mjs
var Tf = (e, t) => ({
	name: "arrow",
	options: t,
	async fn(n) {
		let { placement: r, rects: i, platform: a, elements: o, middlewareData: s } = n, c = e.current, l = xo(r), u = yo(l), d = (await (c && a.getDimensions(c)))?.[u] ?? 0, f = i.reference[u] + i.reference[l] - n[l] - i.floating[u], p = n[l] - i.reference[l], m = o.floating[l === "y" ? "clientHeight" : "clientWidth"] || i.floating[u], h = f / 2 - p / 2, g = m / 2 - d / 2, _ = Math.min(c ? t : 0, g - 1), v = g + h, y = mo(_, v, m - d - _), b = !s.arrow && _o(r) != null && v !== y && i.reference[u] / 2 - _ - d / 2 < 0, x = b ? v - y : 0;
		return {
			[l]: n[l] + x,
			data: {
				[l]: y,
				centerOffset: v - y - x,
				...b && { alignmentOffset: x }
			},
			reset: b
		};
	}
}), Ef = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, ep = "--anchor-width", $ = "--anchor-height", tp = "--transform-origin", np = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, rp = /* @__PURE__ */ o(((e) => {
	var t = u(), n = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}, r = t.useState, i = t.useEffect, a = t.useLayoutEffect, o = t.useDebugValue;
	function s(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var r = t();
			return !n(e, r);
		} catch {
			return !0;
		}
	}
	var c = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? function(e, t) {
		return t();
	} : function(e, t) {
		var n = t(), c = r({ inst: {
			value: n,
			getSnapshot: t
		} }), l = c[0].inst, u = c[1];
		return a(function() {
			l.value = n, l.getSnapshot = t, s(l) && u({ inst: l });
		}, [
			e,
			n,
			t
		]), i(function() {
			return s(l) && u({ inst: l }), e(function() {
				s(l) && u({ inst: l });
			});
		}, [e]), o(n), n;
	};
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? c : t.useSyncExternalStore;
})), ip = /* @__PURE__ */ o(((e, t) => {
	t.exports = rp();
})), ap = /* @__PURE__ */ o(((e) => {
	var t = u(), n = ip(), r = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}, i = n.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, c = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, l, u) {
		var d = a(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = s(function() {
			function e(e) {
				if (!i) {
					if (i = !0, a = e, e = l(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return o = t;
					}
					return o = e;
				}
				if (t = o, r(a, e)) return t;
				var n = l(e);
				return u !== void 0 && u(t, n) ? (a = e, t) : (a = e, o = n);
			}
			var i = !1, a, o, s = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, s === null ? void 0 : function() {
				return e(s());
			}];
		}, [
			t,
			n,
			l,
			u
		]);
		var p = i(e, d[0], d[1]);
		return o(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), c(p), p;
	};
})), op = /* @__PURE__ */ o(((e, t) => {
	t.exports = ap();
})), sp = [], cp = void 0;
function lp(e) {
	let t = (t, n) => {
		let r = T(up).current, i;
		try {
			cp = r;
			for (let e of sp) e.before(r);
			i = e(t, n);
			for (let e of sp) e.after(r);
			r.didInitialize = !0;
		} finally {
			cp = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function up() {
	return { didInitialize: !1 };
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/store/useStore.mjs
var dp = ip(), fp = op(), pp = A(19) ? function(e, t, n, r, i) {
	let a = cp;
	if (!a) return function(e, t, n, r, i) {
		let a = v.useCallback(() => t(e.getSnapshot(), n, r, i), [
			e,
			t,
			n,
			r,
			i
		]);
		return (0, dp.useSyncExternalStore)(e.subscribe, a, a);
	}(e, t, n, r, i);
	let o = a.syncIndex, s;
	return a.syncIndex += 1, a.didInitialize ? (s = a.syncHooks[o]).store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i)) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
} : function(e, t, n, r, i) {
	return fp.useSyncExternalStoreWithSelector(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
};
function mp(e, t, n, r, i) {
	return pp(e, t, n, r, i);
}
sp.push({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, dp.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/store/Store.mjs
var hp = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return mp(this, e, t, n, r);
	}
}, gp = class extends hp {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		v.useDebugValue(e);
		let n = this;
		q(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		q(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		q(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		v.useDebugValue(e);
		let n = this, r = t !== void 0;
		q(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		return (0, this.selectors[e])(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return v.useDebugValue(e), mp(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		v.useDebugValue(e);
		let n = K(t ?? N);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = v.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/floating-root/dispatchOpenChange.mjs
function _p(e, t, n, r, i = !1) {
	let a = r.event;
	(!n || !t || i || a != null && function(e) {
		let t = e.type;
		return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
	}(a)) && (e.openEvent = n ? a : void 0);
	let o = {
		open: n,
		reason: r.reason,
		nativeEvent: a,
		triggerElement: r.trigger
	};
	e.events.emit("openChange", o);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
var vp = "--available-width", yp = "--available-height";
function bp(e, t, n) {
	return (e === "inline-start" || e === "inline-end") && (t === "right" || t === "left") ? t === "right" === n ? "inline-start" : "inline-end" : t;
}
function xp(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: bp(t, go(i), n),
		align: _o(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function Sp(e) {
	let { anchor: t, positionMethod: n = "absolute", side: r = "bottom", sideOffset: i = 0, align: a = "center", alignOffset: o = 0, collisionBoundary: s = "clipping-ancestors", collisionPadding: c = 5, sticky: l = !1, arrowPadding: u = 5, disableAnchorTracking: d = !1, inline: f, keepMounted: p, interactionStore: m, mounted: h, collisionAvoidance: g, shift: _, adaptiveOrigin: y, lazyFlip: b } = e, x = g.side || "flip", S = g.align || "flip", C = g.fallbackAxisSide || "end", w = _?.crossAxis, T = _?.rootBoundary, E = typeof t == "function" || t, D = ya({
		anchor: t,
		mounted: h,
		sideOffset: i,
		alignOffset: o
	}), O = wf() === "rtl", [k, A] = v.useState(null);
	!h && k !== null && A(null);
	let j = b === "placement", M = k ? go(k) : null, N = k && j ? _o(k) || "center" : null, P = M || function(e, t) {
		return e === "inline-start" ? t ? "right" : "left" : e === "inline-end" ? t ? "left" : "right" : e;
	}(r, O), F = N || a, I = F === "center" ? P : `${P}-${F}`, L = wo(0), R = wo(0);
	function z(e, t) {
		let n = typeof c == "number" ? c : c[e] || 0;
		L[e] = n, R[e] = n + 1 + +(r === t);
	}
	z("top", "bottom"), z("right", "left"), z("bottom", "top"), z("left", "right");
	let B = {
		boundary: s === "clipping-ancestors" ? "clippingAncestors" : s,
		padding: L
	}, ee = v.useRef(null), te = typeof i == "function" ? 0 : i, ne = typeof o == "function" ? 0 : o, V = [];
	f && V.push(f), V.push(_f((e) => {
		let { sideOffset: t, alignOffset: n } = D.current;
		if (typeof t == "function" || typeof n == "function") {
			let i = xp(e, r, O);
			t = ho(t, i), n = ho(n, i);
		}
		return {
			mainAxis: t,
			crossAxis: n,
			alignmentAxis: n
		};
	}, [
		te,
		ne,
		O,
		r
	]));
	let re = S === "none" && x !== "shift", ie = !re && (l || w || x === "shift"), ae = {
		...B,
		padding: R,
		mainAxis: !w && x === "flip",
		crossAxis: S === "flip" && "alignment",
		fallbackAxisSideDirection: C
	}, H = x === "none" ? null : bf(({ middlewareData: e }) => e.size ? {
		...ae,
		padding: L
	} : ae, [ae]), oe = re ? null : vf({
		...B,
		rootBoundary: T,
		mainAxis: S !== "none",
		crossAxis: ie,
		limiter: l || w ? void 0 : yf((e) => {
			if (!ee.current) return {};
			let { width: t, height: n } = ee.current.getBoundingClientRect(), r = bo(e.placement), i = r === "y" ? t : n, a = r === "y" ? L.left + L.right : L.top + L.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		B,
		l,
		w,
		T,
		L,
		S
	]);
	x === "shift" || S === "shift" || F === "center" ? V.push(oe, H) : V.push(H, oe), V.push(xf({
		...B,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!D.current.mounted) return;
			let i = e.style;
			i.setProperty(vp, `${t}px`), i.setProperty(yp, `${n}px`);
			let a = vt(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(ep, `${u}px`), i.setProperty($, `${d}px`);
		}
	}), Tf(ee, u), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: a, platform: o, rects: s, y: c } = e, l = go(a), u = _o(a), d = xo(a), f = d === "x", p = ee.current, m = typeof i == "function" ? i(xp(e, r, O)) : i, h;
			h = !p && u && Math.abs(n.shift?.[d] || 0) <= 1 ? u === "start" === (f && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(n.arrow?.[d] || 0) + (p?.[f ? "clientWidth" : "clientHeight"] || 0) / 2}px`;
			let g = l === "top" || l === "left" ? `calc(100% + ${m}px)` : `${-m}px`;
			return ie && f && Math.abs(n.shift?.y || 0) > m && (g = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(tp, f ? `${h} ${g}` : `${g} ${h}`), {};
		}
	}, Ef, y), q(() => {
		h || m.clearPositioning();
	}, [h, m]);
	let U = v.useMemo(() => ({
		ancestorScroll: !d,
		elementResize: !d && typeof ResizeObserver < "u",
		layoutShift: !d && typeof IntersectionObserver < "u"
	}), [d]), { refs: W, elements: se, x: ce, y: le, middlewareData: ue, update: de, placement: G, context: fe, isPositioned: pe, floatingStyles: me } = Sf({
		rootStore: m,
		open: p ? h : void 0,
		placement: I,
		middleware: V,
		strategy: n,
		whileElementsMounted: p ? void 0 : (...e) => tf(...e, U)
	}), he = K(de), ge = K((e) => {
		ee.current = e, pe && queueMicrotask(he);
	}), _e = ue.adaptiveOrigin, ve = pe ? n : "fixed", ye = v.useMemo(() => {
		let e;
		return e = pe ? y ? {
			position: ve,
			..._e ?? {
				left: ce,
				top: le
			}
		} : {
			...me,
			position: ve
		} : {
			position: ve,
			top: 0,
			left: 0
		}, e[vp] = "100vw", e[yp] = "100vh", pe || (e.opacity = 0), e;
	}, [
		y,
		ve,
		_e,
		ce,
		le,
		me,
		pe
	]), be = v.useRef(null);
	q(() => {
		if (!h) return;
		let e = D.current.anchor, t = typeof e == "function" ? e() : e, n = (Cp(t) ? t.current : t) || null;
		n !== be.current && (W.setPositionReference(n), be.current = n);
	}, [
		h,
		W,
		E,
		D
	]), v.useEffect(() => {
		if (!h) return;
		let e = D.current.anchor;
		typeof e != "function" && Cp(e) && e.current !== be.current && (W.setPositionReference(e.current), be.current = e.current);
	}, [
		h,
		W,
		E,
		D
	]), v.useEffect(() => {
		if (p && h && se.reference && se.floating) return tf(se.reference, se.floating, de, U);
	}, [
		p,
		h,
		se,
		de,
		U
	]);
	let xe = go(G), Se = bp(r, xe, O), Ce = _o(G) || "center", we = !!ue.hide?.referenceHidden;
	q(() => {
		b && h && pe && (xe !== P || j && Ce !== F) && A(G);
	}, [
		b,
		j,
		h,
		pe,
		G,
		xe,
		Ce,
		P,
		F
	]);
	let Te = v.useMemo(() => ({
		position: "absolute",
		top: ue.arrow?.y,
		left: ue.arrow?.x
	}), [ue.arrow]), Ee = ue.arrow?.centerOffset !== 0;
	return v.useMemo(() => ({
		positionerStyles: ye,
		arrowStyles: Te,
		arrowRef: ge,
		arrowUncentered: Ee,
		side: Se,
		align: Ce,
		physicalSide: xe,
		anchorHidden: we,
		refs: W,
		context: fe,
		isPositioned: pe,
		update: de
	}), [
		ye,
		Te,
		ge,
		Ee,
		Se,
		Ce,
		xe,
		we,
		W,
		fe,
		pe,
		de
	]);
}
function Cp(e) {
	return e != null && "current" in e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/usePositioner.mjs
function wp(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), H("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Q(r),
			i
		],
		stateAttributesMapping: ve
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupPositioner.mjs
function Tp(e, t, n) {
	let { render: r, className: i, style: a, anchor: o, positionMethod: s, side: c, align: l, sideOffset: u, alignOffset: d, collisionBoundary: f, collisionPadding: p, arrowPadding: m, sticky: h, disableAnchorTracking: g, collisionAvoidance: _, ...y } = t, { forwardedRef: b, keepMounted: x, positioning: S } = n, C = e.useState("open"), w = e.useState("mounted"), T = e.useState("transitionStatus"), E = e.useState("instantType"), D = e.useState("adaptiveOrigin"), O = Sp({
		anchor: o,
		interactionStore: e,
		positionMethod: s,
		mounted: w,
		side: c,
		sideOffset: u,
		align: l,
		alignOffset: d,
		arrowPadding: m,
		collisionBoundary: f,
		collisionPadding: p,
		sticky: h,
		disableAnchorTracking: g,
		keepMounted: x,
		collisionAvoidance: _ ?? hc,
		adaptiveOrigin: D,
		...S
	}), k = n.state, A = k ? Object.values(k) : P;
	return {
		element: wp(t, v.useMemo(() => ({
			open: C,
			side: O.side,
			align: O.align,
			anchorHidden: O.anchorHidden,
			instant: E,
			...k
		}), [
			C,
			O.side,
			O.align,
			O.anchorHidden,
			E,
			...A
		]), {
			styles: O.positionerStyles,
			transitionStatus: T,
			props: y,
			refs: [b, e.useStateSetter("positionerElement")],
			hidden: !w,
			inert: n.inert ?? !C
		}),
		positioning: O,
		open: C,
		mounted: w
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useScrollLock.mjs
var Ep = {}, em = {}, tm = "";
function nm(e, t) {
	return wt(e) ? e : t;
}
function rm(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(nm(t, n)).overflowY);
}
function im(e) {
	if (typeof document > "u") return !1;
	let t = J(e);
	return vt(t).innerWidth - t.documentElement.clientWidth > 0;
}
function am(e, t) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable"))) return !1;
	let n = nm(e, t), r = n.style.overflowY, i = e.style.scrollbarGutter;
	e.style.scrollbarGutter = "stable", n.style.overflowY = "scroll";
	let a = n.offsetWidth;
	n.style.overflowY = "hidden";
	let o = n.offsetWidth;
	return n.style.overflowY = r, e.style.scrollbarGutter = i, a === o;
}
function om(e, t) {
	let n = nm(e, t), r = {
		overflowY: n.style.overflowY,
		overflowX: n.style.overflowX
	};
	return Object.assign(n.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(n.style, r);
	};
}
function sm(e, t, n) {
	let r = 0, i = 0, a = !1, o = Ti.create();
	if (or && (e.visualViewport?.scale ?? 1) !== 1) return () => {};
	function s() {
		let o = e.getComputedStyle(t), s = e.getComputedStyle(n), c = (o.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		r = t.scrollTop, i = t.scrollLeft, Ep = {
			scrollbarGutter: t.style.scrollbarGutter,
			overflowY: t.style.overflowY,
			overflowX: t.style.overflowX
		}, tm = t.style.scrollBehavior, em = {
			position: n.style.position,
			height: n.style.height,
			width: n.style.width,
			boxSizing: n.style.boxSizing,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX,
			scrollBehavior: n.style.scrollBehavior
		};
		let l = t.scrollHeight > t.clientHeight, u = t.scrollWidth > t.clientWidth, d = o.overflowY === "scroll" || s.overflowY === "scroll", f = o.overflowX === "scroll" || s.overflowX === "scroll", p = Math.max(0, e.innerWidth - n.clientWidth), m = Math.max(0, e.innerHeight - n.clientHeight), h = parseFloat(s.marginTop) + parseFloat(s.marginBottom), g = parseFloat(s.marginLeft) + parseFloat(s.marginRight), _ = nm(t, n);
		(a = am(t, n)) ? (t.style.scrollbarGutter = c, _.style.overflowY = "hidden", _.style.overflowX = "hidden") : (Object.assign(t.style, {
			scrollbarGutter: c,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (l || d) && (t.style.overflowY = "scroll"), (u || f) && (t.style.overflowX = "scroll"), Object.assign(n.style, {
			position: "relative",
			height: h || m ? `calc(100dvh - ${h + m}px)` : "100dvh",
			width: g || p ? `calc(100vw - ${g + p}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), n.scrollTop = r, n.scrollLeft = i, t.setAttribute("data-base-ui-scroll-locked", ""), t.style.scrollBehavior = "unset");
	}
	function c() {
		Object.assign(t.style, Ep), Object.assign(n.style, em), a || (t.scrollTop = r, t.scrollLeft = i, t.removeAttribute("data-base-ui-scroll-locked"), t.style.scrollBehavior = tm);
	}
	s();
	let l = Z(e, "resize", function() {
		c(), o.request(s);
	});
	return () => {
		o.cancel(), c(), typeof e.removeEventListener == "function" && l();
	};
}
var cm = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = Sa.create();
	timeoutUnlock = Sa.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = J(e), n = t.documentElement, r = t.body, i = vt(n);
		if (rm(i, n, r)) {
			let t = new i.MutationObserver(() => {
				rm(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = tr || !im(e);
		this.restore = a ? om(n, r) : sm(i, n, r);
	}
}();
function lm(e = !0, t = null) {
	q(() => {
		if (e) return cm.acquire(t);
	}, [e, t]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useAnchoredPopupScrollLock.mjs
var um = 20;
function dm(e, t, n, r) {
	let [i, a] = v.useState(!1);
	q(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = J(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - um);
	}, [
		e,
		t,
		n
	]), lm(e && (!t || i), r);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
var fm = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { store: n, virtualFocus: r, syncHighlightedItem: i } = C(), a = Tl(), o = xe(!0), s = n.useState("parent"), c = ii(n.useState("popupTree")), l = n.useState("modal"), u = n.useState("openMethod"), d = n.useState("activeTriggerElement"), f = n.useState("positionerElement"), p = n.useState("lastOpenChangeReason"), m = n.useState("popupNodeId"), h = n.useState("popupParentNodeId"), g = n.useState("anchorElement"), { anchor: _, side: b, sideOffset: x, align: S, alignOffset: w } = e;
	s.type !== void 0 && (S ??= "start"), s.type === "context-menu" ? (_ ??= s.context?.anchor, !b && S !== "center" && (w ??= 2, x ??= -5)) : s.type === "menu" ? b ??= "inline-end" : s.type === "menubar" && (b ??= s.context.orientation === "vertical" ? "inline-end" : "bottom");
	let T = s.type === "menu" ? hc : mc, E = e.collisionAvoidance ?? T, D = s.type === "context-menu", { element: O, positioning: k, open: A, mounted: j } = Tp(n, e, {
		forwardedRef: t,
		keepMounted: a,
		positioning: {
			anchor: _,
			collisionAvoidance: E,
			positionMethod: o ? "fixed" : e.positionMethod,
			side: b,
			sideOffset: x,
			align: S,
			alignOffset: w,
			arrowPadding: D ? 0 : e.arrowPadding,
			shift: D ? {
				crossAxis: !("side" in E && E.side === "flip"),
				rootBoundary: "layoutViewport"
			} : void 0,
			lazyFlip: r ? "placement" : !1
		},
		state: { nested: s.type === "menu" }
	});
	v.useEffect(() => {
		function e(e) {
			e.open && (e.parentNodeId === m && n.set("hoverEnabled", !1), e.nodeId !== m && e.parentNodeId === n.select("popupParentNodeId") && (n.state.open || n.state.openProp) && n.setOpen(!1, vi(st)));
		}
		return c.on("nodeOpenChange", e), () => {
			c.off("nodeOpenChange", e);
		};
	}, [
		n,
		c,
		m
	]), v.useEffect(() => {
		if (n.select("popupParentNodeId") == null) return;
		function e(e) {
			if (e.open || e.nodeId !== n.select("popupParentNodeId")) return;
			let t = e.reason ?? "sibling-open";
			n.setOpen(!1, vi(t));
		}
		return c.on("nodeOpenChange", e), () => {
			c.off("nodeOpenChange", e);
		};
	}, [c, n]);
	let M = Ca();
	v.useEffect(() => {
		A || M.clear();
	}, [A, M]), v.useEffect(() => {
		function e(e) {
			if (A && e.nodeId === n.select("popupParentNodeId")) {
				if (e.target && d && d !== e.target) {
					let e = n.select("closeDelay");
					e > 0 ? M.isStarted() || M.start(e, () => {
						n.setOpen(!1, vi(st));
					}) : n.setOpen(!1, vi(st));
				} else M.clear();
			}
		}
		return c.on("nodeItemHover", e), () => {
			c.off("nodeItemHover", e);
		};
	}, [
		c,
		A,
		d,
		n,
		M
	]), v.useEffect(() => {
		let e = {
			open: A,
			nodeId: m,
			parentNodeId: h,
			reason: n.select("lastOpenChangeReason")
		};
		c.emit("nodeOpenChange", e);
	}, [
		c,
		A,
		n,
		m,
		h
	]), Su({
		store: n,
		domReference: g,
		positionerElement: f,
		open: A
	});
	let N = s.type === "menubar" && s.context.modal || l && p !== "trigger-hover";
	dm(A && N, u === "touch", f, d);
	let P = null;
	return s.type === "menubar" ? P = s.context.contentElement : s.type === void 0 && (P = d), /*#__PURE__*/ X.jsxs(y.Provider, {
		value: k,
		children: [j && N && /*#__PURE__*/ X.jsx(xu, {
			ref: s.type === "context-menu" ? s.context.internalBackdropRef : null,
			inert: eu(!A),
			cutout: P
		}), /*#__PURE__*/ X.jsx(ou, {
			id: m,
			children: /*#__PURE__*/ X.jsx(bu, {
				elementsRef: n.context.itemDomElements,
				labelsRef: n.context.itemLabels,
				onMapChange: i,
				children: O
			})
		})]
	});
}), pm = 0, mm = /* @__PURE__ */ new WeakMap(), hm = /* @__PURE__ */ new WeakMap(), gm = () => !0;
function _m(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = gm, outsidePressEvent: a = "sloppy", referencePress: o, bubbles: s } = t, c = e.useState("open"), l = e.useState("positionerElement"), u = e.context, { events: d } = u, f = e.useState("popupTree"), p = K(i), m = K(() => a), h = typeof s == "boolean" ? s : s?.escapeKey ?? !1, g = s !== !1, _ = v.useRef(!1), y = v.useRef(!1), b = v.useRef(!1), x = v.useRef(!1), S = v.useRef(!1), C = v.useRef(""), w = v.useRef(null), T = Ca(), E = Ca(), D = Ca(), O = K(() => {
		E.clear(), u.insideReactTree = !1;
	}), k = K((t) => yr(t, e.select("positionerElement")) || yr(t, e.select("anchorElement"))), A = K((t) => {
		o?.() && e.setOpen(!1, vi(Ce, t.nativeEvent));
	}), j = K((t) => {
		if (!c || !n || !r || t.key !== "Escape") return;
		let i = function(e) {
			return "nativeEvent" in e;
		}(t) ? t.nativeEvent : t, a = i.keyCode === 229;
		if (S.current || i.isComposing || a || !h && f?.hasBlockingChild(e.select("popupNodeId"), "escapeKeyBubbles")) return;
		let o = vi(nt, i);
		e.setOpen(!1, o), o.isCanceled || t.preventDefault(), !h && !o.isPropagationAllowed && t.stopPropagation();
	}), M = v.useMemo(() => c ? pm += 1 : 0, [c]), N = K(() => {
		u.insideReactTree = !0, E.start(0, O);
	}), P = K((t) => {
		if (!c || !n || t.button !== 0) return;
		let r = dr(t.nativeEvent);
		Y(e.select("positionerElement"), r) && (_.current || (_.current = !0, y.current = !1));
	}), F = K((e) => {
		c && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && _.current && (y.current = !0);
	});
	v.useEffect(() => {
		function e(e) {
			e.open || (x.current = !1);
		}
		return d.on("openChange", e), () => {
			d.off("openChange", e);
		};
	}, [d]), v.useEffect(() => O, [O]), v.useEffect(() => {
		if (!c || !n) return c || (x.current = !1, S.current = !1, C.current = "", w.current = null), O;
		u.escapeKeyBubbles = h, u.outsidePressBubbles = g;
		let t = new Sa(), i = J(l);
		function a() {
			b.current = !0, t.start(0, () => {
				b.current = !1;
			});
		}
		function o() {
			_.current = !1, y.current = !1;
		}
		function s() {
			let e = C.current, t = e === "pen" || !e ? "mouse" : e, n = m(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function d(t) {
			return k(t) || f?.descendants(e.select("popupNodeId")).some((e) => yr(t, e.context?.elements.floating));
		}
		function v(n) {
			if (function(e) {
				let t = s();
				return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
			}(n)) {
				n.type !== "click" && !k(n) && (t.clear(), b.current = !1), O();
				return;
			}
			if (u.insideReactTree) {
				O();
				return;
			}
			if ((hm.get(n) ?? 0) > M) return;
			let r = dr(n), i = `[${ec("inert")}]`, a = xt(r) ? r.getRootNode() : null, o = Array.from((Ct(a) ? a : J(e.select("positionerElement"))).querySelectorAll(i));
			if (e.context.triggerElements.hasMatchingElement((e) => Y(e, r))) return;
			let c = xt(r) ? r : null;
			for (; c && !ln(c);) {
				let e = fn(c);
				if (ln(e) || !xt(e)) break;
				c = e;
			}
			if (!(o.length && xt(r) && !r.matches("html,body") && !Y(r, e.select("positionerElement")) && o.every((e) => !Y(c, e)))) {
				if (St(r) && !("touches" in n)) {
					let e = ln(r), t = un(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!d(n)) {
					if (s() === "intentional") {
						if (n.detail !== 0 && !ro(n) && !x.current) return;
						if (b.current) {
							t.clear(), b.current = !1;
							return;
						}
					}
					p(n) && (f?.hasBlockingChild(e.select("popupNodeId"), "outsidePressBubbles") || (e.setOpen(!1, vi(Te, n)), O()));
				}
			}
		}
		function E(t) {
			if (s() !== "sloppy" || !e.select("open") || k(t)) return;
			let n = t.touches[0];
			n && (w.current = {
				startTime: Date.now(),
				startX: n.clientX,
				startY: n.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, T.start(1e3, () => {
				w.current && (w.current.dismissOnTouchEnd = !1, w.current.dismissOnMouseDown = !1);
			}));
		}
		function A(e, t) {
			let n = dr(e);
			if (!n) return;
			let r = Z(n, e.type, (n) => {
				r(), n === e && t(e);
			});
		}
		function N(t) {
			T.clear(), t.type === "pointerdown" && (t.button === 0 && (x.current = !0), C.current = t.pointerType), (t.type !== "mousedown" || !w.current || w.current.dismissOnMouseDown) && A(t, (t) => {
				t.type === "pointerdown" ? function(t) {
					s() === "sloppy" && t.pointerType !== "touch" && e.select("open") && !k(t) && v(t);
				}(t) : v(t);
			});
		}
		function P(e) {
			if (e.type === "pointercancel" && (x.current = !1), !_.current) return;
			let n = y.current;
			o(), s() === "intentional" && (e.type === "pointercancel" ? n && a() : d(e) || (n ? a() : p(e) && (t.clear(), b.current = !0, O())));
		}
		function F(e) {
			if (s() !== "sloppy" || !w.current || k(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - w.current.startX), r = Math.abs(t.clientY - w.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (w.current.dismissOnTouchEnd = !0), i > 10 && (v(e), T.clear(), w.current = null);
		}
		function I(e) {
			s() === "sloppy" && w.current && !k(e) && (w.current.dismissOnTouchEnd && v(e), T.clear(), w.current = null);
		}
		function L(t) {
			yr(t, e.select("positionerElement")) && hm.set(t, Math.max(hm.get(t) ?? 0, M));
		}
		let R = va(Z(i, "pointerdown", L, !0), Z(i, "mousedown", L, !0), Z(i, "click", L, !0), Z(i, "touchmove", L, {
			capture: !0,
			passive: !0
		}), Z(i, "touchend", L, {
			capture: !0,
			passive: !0
		}), r && va(Z(i, "keydown", (e) => {
			h || mm.set(e, Math.max(mm.get(e) ?? 0, M));
		}, !0), Z(i, "keydown", (e) => {
			M >= (mm.get(e) ?? 0) && j(e);
		}), Z(i, "compositionend", function() {
			S.current = !0, D.start(or ? 5 : 0, () => {
				S.current = !1;
			});
		})), Z(i, "click", N, !0), Z(i, "pointerdown", N, !0), Z(i, "pointerup", P, !0), Z(i, "pointercancel", P, !0), Z(i, "mousedown", N, !0), Z(i, "mouseup", P, !0), Z(i, "touchstart", function(e) {
			C.current = "touch", A(e, E);
		}, {
			capture: !0,
			passive: !0
		}), Z(i, "touchmove", function(e) {
			A(e, F);
		}, {
			capture: !0,
			passive: !0
		}), Z(i, "touchend", function(e) {
			A(e, I);
		}, {
			capture: !0,
			passive: !0
		}));
		return () => {
			R(), t.clear(), o(), b.current = !1;
		};
	}, [
		u,
		l,
		r,
		p,
		c,
		n,
		h,
		g,
		j,
		M,
		O,
		m,
		k,
		f,
		e,
		T,
		D
	]);
	let I = v.useMemo(() => ({
		onKeyDown: j,
		onPointerDown: A,
		onClick: A
	}), [j, A]), L = v.useMemo(() => ({
		onKeyDown: j,
		onPointerDown: F,
		onMouseDown: F,
		onClickCapture: N,
		onMouseDownCapture(e) {
			N(), P(e);
		},
		onPointerDownCapture(e) {
			N(), P(e);
		},
		onMouseUpCapture: N,
		onTouchEndCapture: N,
		onTouchMoveCapture: N
	}), [
		j,
		N,
		P,
		F
	]);
	return v.useMemo(() => n ? {
		reference: I,
		floating: L,
		trigger: I
	} : {}, [
		n,
		I,
		L
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useListNavigation.mjs
function vm(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function ym(e, t) {
	return vm(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function bm(e, t, n) {
	return vm(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function xm(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", triggerOrientation: _ = g, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, nestedReturnFocusRef: S, grid: C, closeOnTab: w = !1 } = t, T = C != null, E = e.useState("open"), D = e.useState("positionerElement"), O = e.useState("anchorElement"), k = e.context, A = wr(D), j = Cr(O), M = ya(A), N = e.useState("popupTree"), P = v.useRef(f), F = v.useRef(o ?? -1), I = v.useRef(null), L = v.useRef(!0), R = K((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), z = v.useRef(!!D), B = v.useRef(E), ee = v.useRef(!1), te = v.useRef(!1), ne = v.useRef(null), V = ya(h), re = ya(E), ie = ya(o), ae = ya(x), H = Ei(), oe = Ei(), U = K(() => {
		H.cancel();
		function e(e) {
			d || (ne.current = nc(e, {
				sync: ee.current,
				preventScroll: !0
			}));
		}
		let t = n.current[F.current], r = te.current;
		t && e(t);
		let i = () => {
			let i = n.current[F.current] || t;
			i && (t || e(i), r || !L.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			});
		};
		ee.current ? i() : H.request(i);
	});
	q(() => {
		k.orientation = g;
	}, [k, g]), q(() => {
		E || (I.current = null);
	}, [E]), q(() => {
		E && f === "auto" || (P.current = f);
	}, [E, f]), q(() => {
		a && (E && D ? (F.current = o ?? -1, P.current && o != null && (te.current = !0, R())) : z.current && (F.current = -1, R()));
	}, [
		a,
		E,
		D,
		o,
		R
	]), q(() => {
		if (a) {
			if (!E) ee.current = !1;
			else if (D) {
				if (r == null) {
					if (ee.current = !1, ie.current != null) return;
					if (z.current && (F.current = -1, U()), (!B.current || !z.current) && P.current && (I.current != null || P.current === !0)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e === 0 ? queueMicrotask(t) : e === 1 && oe.request(t), e += 1) : (F.current = I.current == null || bm(I.current, _, u) || l ? ts(n) : ns(n), I.current = null, R());
						};
						t();
					}
				} else es(n.current, r) || (F.current = r, U(), te.current = !1);
			}
		}
	}, [
		a,
		E,
		D,
		r,
		ie,
		l,
		n,
		_,
		u,
		R,
		U,
		oe
	]), q(() => {
		if (!a || D || !N || d || !z.current) return;
		let t = N.getNode(e.select("popupParentNodeId"))?.context?.elements.floating, n = lr(J(O ?? t ?? null)), r = N.nodes.some((e) => Y(e.context?.elements.floating, n));
		t && !r && L.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		O,
		N,
		e,
		d
	]), q(() => {
		B.current = E, z.current = !!D;
	});
	let W = r != null, se = K((e) => {
		if (!re.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, R(e));
	}), ce = K(() => y ?? N?.getNode(e.select("popupParentNodeId"))?.context?.rootStore.context.orientation), le = K(() => ts(n, V.current)), ue = K((t) => {
		if (L.current = !1, ee.current = !0, t.which === 229 || !re.current && t.currentTarget === M.current) return;
		if (l && function(e, t, n, r) {
			return t === "both" || t === "horizontal" && r ? e === "Escape" : vm(t, n ? e === mr : e === pr, e === hr);
		}(t.key, g, u, T)) {
			ym(t.key, ce()) || no(t), e.setOpen(!1, vi(rt, t.nativeEvent));
			let n = S?.current ?? O;
			St(n) && n.focus();
			return;
		}
		r != null && r !== F.current && !es(n.current, r) && (F.current = r);
		let i = F.current, a = ts(n, h), o = ns(n, h);
		if (j || (t.key === "Home" && (no(t), F.current = a, R(t)), t.key === "End" && (no(t), F.current = o, R(t))), C != null) {
			let e = C(t, F.current, n, g, c, u, h, a, o);
			if (e != null && e !== F.current && (F.current = e, R(t)), g === "both") return;
		}
		if (ym(t.key, g)) {
			no(t);
			let e = lr(t.currentTarget.ownerDocument);
			if (E && !d && Y(t.currentTarget, e) && !n.current.some((t) => t != null && Y(t, e))) {
				F.current = bm(t.key, g, u) ? a : o, R(t), r === F.current && U();
				return;
			}
			let { index: l, wrapped: f } = rs(n.current, i, {
				decrement: !bm(t.key, g, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: h,
				minIndex: a,
				maxIndex: o
			});
			f && (ee.current = !1), F.current = l, R(t);
		}
	}), de = v.useMemo(() => ({
		onFocus(e) {
			ee.current = !0, se(e);
		},
		onMouseMove(e) {
			oo(e) || (ee.current = !0, te.current = !1, p && se(e));
		},
		onPointerLeave(e) {
			if (!re.current || !L.current || e.pointerType === "touch" || (ee.current = !0, !ae.current)) return;
			let t = xt(e.relatedTarget) ? e.relatedTarget : null;
			if (p && !n.current.some((e) => Y(e, t)) && (ne.current?.(), ne.current = null, F.current = -1, R(e), !d)) {
				let e = M.current, t = lr(J(e));
				e && Y(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		se,
		re,
		M,
		p,
		n,
		R,
		ae,
		d
	]), G = v.useMemo(() => d && E && W && { "aria-activedescendant": `${b}-${r}` }, [
		d,
		E,
		W,
		b,
		r
	]), fe = v.useMemo(() => ({
		...j ? {} : G,
		onKeyDown(t) {
			if (t.key === "Tab" && (t.shiftKey || w) && E && !d) {
				let n = dr(t.nativeEvent);
				if (n && !Y(M.current, n)) return;
				no(t);
				let r = vi(tt, t.nativeEvent);
				e.setOpen(!1, r);
				let i = S?.current ?? O;
				!r.isCanceled && St(i) && i.focus();
			} else ue(t);
		},
		onPointerMove(e) {
			oo(e) || (L.current = !0);
		}
	}), [
		G,
		ue,
		M,
		j,
		e,
		E,
		d,
		O,
		S,
		w
	]), pe = v.useMemo(() => {
		function t(t) {
			e.setOpen(!0, vi(rt, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			f === "auto" && ro(e.nativeEvent) && (P.current = !d);
		}
		function r(e) {
			P.current = f, f === "auto" && io(e.nativeEvent) && (P.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				L.current = !1;
				let i = n.key.startsWith("Arrow"), a = function(e, t, n) {
					return vm(t, n ? e === pr : e === mr, e === gr);
				}(n.key, ce(), u), o = ym(n.key, r ? g : _), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || xr(n.currentTarget))) return ue(n);
				if (r || m || !i) {
					if (s) {
						let e = ym(n.key, ce());
						I.current = l && e ? null : n.key;
					}
					l ? a && (no(n), r ? (F.current = le(), R(n), d && M.current?.focus()) : t(n)) : o && (ie.current != null && (F.current = ie.current), no(n), !r && m ? t(n) : ue(n), r && R(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !d && (F.current = -1, R(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		ue,
		f,
		le,
		l,
		R,
		e,
		m,
		g,
		_,
		ce,
		u,
		ie,
		d,
		M
	]), me = v.useMemo(() => ({
		...G,
		...pe
	}), [G, pe]);
	return v.useMemo(() => a ? {
		reference: me,
		floating: fe,
		item: de,
		trigger: pe
	} : {}, [
		a,
		me,
		fe,
		pe,
		de
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useTypeahead.mjs
function Sm(e) {
	let { getLabel: t, getCount: n, elementsRef: r, getActiveIndex: i, onMatch: a, disabledIndices: o, onTyping: s, resetMs: c = 750, selectedIndex: l = null, stopTypingKeys: u = !1 } = e, d = K(s), f = Ca(), p = v.useRef(""), m = v.useRef(-1), h = v.useRef(null), g = K(() => p.current !== "");
	return {
		onKeyDown: K((e) => {
			function s(e) {
				let t = function(e) {
					return r?.current[e];
				}(e);
				return t && !os(t) || t?.matches(":disabled") ? !1 : o == null || !as(P, e, o);
			}
			function g(e, r = 0) {
				let i = n();
				if (i === 0) return -1;
				let a = (r % i + i) % i, o = e.toLowerCase();
				for (let e = 0; e < i; e += 1) {
					let n = (a + e) % i;
					if (t(n)?.toLowerCase().startsWith(o) && s(n)) return n;
				}
				return -1;
			}
			if (p.current.length > 0 && e.key === " " && (no(e), d?.(!0)), p.current.length > 0 && p.current[0] !== " " && g(p.current) === -1 && e.key !== " " && d?.(!1), e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
			u && e.key !== " " && (no(e), d?.(!0));
			let _ = p.current === "";
			_ && (m.current = l ?? i() ?? -1), p.current === e.key && g(e.key + e.key) === -1 && (p.current = "", m.current = h.current), p.current += e.key, f.start(c, () => {
				p.current = "", m.current = h.current, d?.(!1);
			});
			let v = ((_ ? l ?? i() ?? -1 : m.current) ?? 0) + 1, y = g(p.current, v);
			y === -1 ? e.key !== " " && (p.current = "", d?.(!1)) : (a?.(y, e), h.current = y);
		}),
		isTyping: g,
		endSession: K(() => {
			f.clear(), p.current = "", m.current = h.current, d?.(!1);
		}),
		reset: K(() => {
			f.clear(), h.current = null, p.current !== "" && (p.current = "", d?.(!1));
		})
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/usePopupTypeahead.mjs
function Cm(e, t) {
	let { listRef: n, activeIndex: r, enabled: i = !0, selectedIndex: a = null, ...o } = t, s = e.useState("open"), { onKeyDown: c, endSession: l, reset: u } = Sm({
		...o,
		selectedIndex: a,
		getActiveIndex: () => r,
		getLabel: (e) => n.current[e],
		getCount: () => n.current.length,
		stopTypingKeys: s
	}), d = K((t) => {
		let n = t.relatedTarget, r = e.select("anchorElement"), i = e.select("positionerElement");
		Y(r, n) || Y(i, n) || l();
	});
	q(() => {
		(s || a === null) && u();
	}, [
		s,
		a,
		u
	]);
	let f = v.useMemo(() => ({
		onKeyDown: c,
		onBlur: d
	}), [c, d]);
	return v.useMemo(() => i ? {
		reference: f,
		floating: f
	} : {}, [i, f]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menubar/MenubarContext.mjs
var wm = /*#__PURE__*/ v.createContext(null);
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Tm(e) {
	let t = v.useRef(""), n = v.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: v.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useValueChanged.mjs
function Em(e, t) {
	let n = v.useRef(e), r = K(t);
	q(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
function eh(e) {
	let [t, n] = v.useState(null), r = function(e, t) {
		let { onClick: n, onPointerDown: r } = Tm(K((n, r) => {
			(typeof e == "function" ? e() : e) || t(r || (tr ? "touch" : ""));
		}));
		return v.useMemo(() => ({
			onClick: n,
			onPointerDown: r
		}), [n, r]);
	}(e, n);
	return Em(e, (t) => {
		t && !e && n(null);
	}), v.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getHighlightReason.mjs
function th(e) {
	return e == null ? Se : e.type.startsWith("key") ? it : e.type.startsWith("mouse") || e.type.startsWith("pointer") ? at : Se;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/store.mjs
function nh(e) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		defaultPopupId: e,
		triggerCount: 0,
		popupTree: null,
		popupNodeId: void 0,
		popupParentNodeId: null,
		preventUnmountingOnClose: !1,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		anchorElement: null,
		openedWithoutTrigger: !1,
		openChangeReason: null,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		anchorOverride: null,
		activeTriggerProps: F,
		inactiveTriggerProps: F,
		popupProps: F
	};
}
function rh() {
	return {
		popupRef: /*#__PURE__*/ v.createRef(),
		triggerElements: new np(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		events: ni()
	};
}
var ih = (e) => e.triggerIdProp ?? e.activeTriggerId, ah = (e) => e.openProp ?? e.open, oh = (e) => e.mounted ? e.activeTriggerElement : null, sh = (e) => (e.popupElement?.id ?? e.defaultPopupId) || void 0;
function ch(e, t) {
	return t !== void 0 && ah(e) && ih(e) === t;
}
var lh = {
	open: ah,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => ah(e) && !e.mounted ? "starting" : e.transitionStatus,
	triggerCount: (e) => e.triggerCount,
	popupTree: (e) => e.popupTree,
	popupNodeId: (e) => e.popupNodeId,
	popupParentNodeId: (e) => e.popupParentNodeId,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: ih,
	activeTriggerElement: oh,
	popupId: sh,
	isTriggerActive: (e, t) => t !== void 0 && ih(e) === t,
	isOpenedByTrigger: ch,
	isMountedByTrigger: (e, t) => t !== void 0 && ih(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => function(e, t) {
		return ch(e, t) ? !0 : t !== void 0 && ah(e) && ih(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1;
	}(e, t) ? sh(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => ah(e) && !e.mounted ? null : e.positionerElement,
	defaultPopupId: (e) => e.defaultPopupId,
	anchorElement: (e) => e.anchorElement,
	anchor: (e) => e.anchorOverride ?? oh(e)
};
function uh(e, t) {
	let n = oh(e), r = oh(t);
	if (n === r) return t;
	let i = t.anchorOverride === e.anchorOverride && e.anchorOverride === n;
	return {
		...t,
		anchorElement: r ?? t.anchorElement,
		anchorOverride: i ? r : t.anchorOverride
	};
}
function dh(e, t, n, r) {
	let i = !t && (e.preventUnmountingOnClose || r), a = n?.id ?? null, o = ih(e), s = e.activeTriggerElement;
	return (t || a && n !== e.activeTriggerElement) && (o = a, s = n ?? null), {
		open: t,
		preventUnmountingOnClose: i,
		activeTriggerId: o,
		activeTriggerElement: s,
		openedWithoutTrigger: t ? n == null : e.openedWithoutTrigger
	};
}
var fh = class extends gp {
	openSession = {};
	appliedOpenProp = this.state.openProp;
	setState(e) {
		!ah(this.state) && ah(e) && (this.openSession = {}), super.setState(this.anchorsToActiveTrigger() ? uh(this.state, e) : e);
	}
	anchorsToActiveTrigger() {
		return !0;
	}
	clearPositioning() {
		this.update({
			anchorElement: null,
			anchorOverride: null
		});
	}
	setOpen = (e, t) => {
		let n = t;
		if (!e && !this.state.open && !this.state.openProp) {
			this.context.events.emit("droppedClose", void 0);
			return;
		}
		if (this.isOpenChangeIgnored(e, n)) return;
		if (!e && n.trigger == null) {
			let e = this.getCloseTrigger();
			n.trigger = e?.isConnected ? e : void 0;
		}
		let r = !1, i;
		if (n.preventUnmountOnClose = () => {
			r = !0, i === this.openSession && this.set("preventUnmountingOnClose", !0);
		}, this.context.onOpenChange?.(e, n), n.isCanceled) return;
		_p(this.context, lh.open(this.state), e, n, n.trigger != null && n.trigger !== this.state.activeTriggerElement);
		let a = this.prepareOpenChange(e, n), o = () => {
			this.update({
				...a,
				...dh(this.state, e, n.trigger, r),
				openChangeReason: n.reason
			});
		};
		e || (i = this.openSession), this.isCommittedSynchronously(n) ? ra.flushSync(o) : o();
	};
	isOpenChangeIgnored(e, t) {
		return !1;
	}
	getCloseTrigger() {
		let e = ih(this.state);
		if (e != null) return this.context.triggerElements.getById(e) ?? oh(this.state);
	}
	prepareOpenChange(e, t) {
		return {};
	}
	applyOpenProp(e) {
		let t = e !== this.appliedOpenProp;
		this.appliedOpenProp = e, e !== void 0 && e !== this.state.open && this.update({
			...t ? this.prepareOpenPropChange() : void 0,
			...e ? void 0 : { open: !1 }
		});
	}
	prepareOpenPropChange() {
		return {};
	}
	isCommittedSynchronously(e) {
		return e.reason === we;
	}
	resetOnUnmount() {
		let e = {
			mounted: !1,
			preventUnmountingOnClose: !1
		};
		this.state.open || (e.activeTriggerId = null, e.activeTriggerElement = null), this.update({
			...this.prepareUnmount(),
			...e
		});
	}
	prepareUnmount() {
		return {};
	}
};
function ph(e, t) {
	return (e === "trigger-press" || e === "item-press") && t?.detail === 0;
}
function mh(e, t, n) {
	if (ph(t, n) || e && t === "list-navigation") return "click";
	if (!e && (t === "escape-key" || t === "list-navigation" || t == null)) return "dismiss";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/isKeyboardOpen.mjs
function hh(e, t) {
	return e === "list-navigation" || ph(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/store/MenuStore.mjs
var gh = {
	...lh,
	disabled: (e) => e.parent.type === "menubar" && e.parent.context.disabled || e.disabled,
	modal: (e) => (e.parent.type === void 0 || e.parent.type === "context-menu") && (e.modal ?? !0),
	openMethod: (e) => e.openMethod,
	keyboardOpen: (e) => e.keyboardOpen,
	allowMouseEnter: (e) => e.allowMouseEnter,
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	parent: (e) => e.parent,
	rootId: (e) => e.parent.type === "menu" ? e.parent.store.select("rootId") : e.parent.type === void 0 ? e.rootId : e.parent.context.rootId,
	activeIndex: (e) => e.activeIndex,
	listElement: (e) => e.listElement,
	triggerControlsId: (e, t) => {
		let n = lh.triggerPopupId(e, t);
		return n ? e.listElement?.id || n : void 0;
	},
	filterTriggerProps: (e) => e.filterTriggerProps,
	inputProps: (e) => e.inputProps,
	webkitAriaSelected: (e, t) => or && e.inputFocused && t ? !0 : void 0,
	highlightedItemId: (e) => e.highlightedItem?.id || void 0,
	isActive: (e, t) => e.activeIndex === t,
	highlightedWhileOpen: (e, t) => t && lh.open(e),
	hoverEnabled: (e) => e.hoverEnabled,
	instantType: (e) => e.instantType === "trigger-change" && !lh.open(e) ? void 0 : e.instantType,
	lastOpenChangeReason: (e) => e.openChangeReason,
	popupTree: (e) => e.parent.type === "menu" ? e.parent.store.select("popupTree") : e.activeTriggerElement && e.triggerTree || e.ownTree,
	popupParentNodeId: (e) => e.activeTriggerElement && e.triggerParentNodeId !== void 0 ? e.triggerParentNodeId : e.popupParentNodeId,
	itemProps: (e) => e.itemProps,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin,
	keyboardEventRelay: (e) => {
		if (e.keyboardEventRelay) return e.keyboardEventRelay;
		if (e.parent.type === "menu") return e.parent.store.select("keyboardEventRelay");
	}
}, _h = class extends fh {
	constructor(e, t) {
		let n = yh(t, e);
		super(n, vh(), gh), this.observe("parent", (e) => {
			e.type === "menu" ? this.context.allowMouseUpTriggerRef = e.store.context.allowMouseUpTriggerRef : e.type !== void 0 && (this.context.allowMouseUpTriggerRef = e.context.allowMouseUpTriggerRef);
		});
	}
	registerTreeNode(e) {
		let t = {
			id: e,
			parentId: null
		}, n = null, r = () => {
			t.parentId = this.select("popupParentNodeId");
			let e = this.select("popupTree");
			e !== n && (n?.removeNode(t), e.addNode(t), n = e);
		};
		r();
		let i = this.subscribe(r);
		return () => {
			i(), n?.removeNode(t);
		};
	}
	subscribeToParentMenu() {
		let e = this.state.parent;
		if (e.type !== "menu") return;
		let t = e.store.select("rootId"), n = e.store.select("popupTree"), r = e.store.select("keyboardEventRelay");
		return e.store.subscribe(() => {
			let i = e.store.select("rootId"), a = e.store.select("popupTree"), o = e.store.select("keyboardEventRelay");
			(t !== i || n !== a || r !== o) && (t = i, n = a, r = o, this.notifyAll());
		});
	}
	isOpenChangeIgnored(e, t) {
		let n = this.context.getCommittedOpenState;
		if (!n) return !0;
		let r = t.event;
		if (!e && t.reason !== "item-press" && r?.type === "click" && r.pointerType === "touch" && !this.context.allowTouchToClose) return !0;
		let i = n();
		return i.open === e && t.trigger === i.activeTriggerElement && i.openChangeReason === t.reason;
	}
	getCloseTrigger() {
		return this.context.getCommittedOpenState().activeTriggerElement;
	}
	isCommittedSynchronously() {
		return !1;
	}
	prepareOpenChange(e, t) {
		let n = t.reason, r = t.event, i;
		return e && n === "trigger-focus" ? (this.context.allowTouchToClose = !1, this.context.allowTouchToCloseTimeout.start(300, () => {
			this.context.allowTouchToClose = !0;
		})) : (this.context.allowTouchToClose = !0, this.context.allowTouchToCloseTimeout.clear()), this.context.lastOpenChangeEvent = t.event, i = this.state.parent.type === "menubar" && (n === "trigger-focus" || n === "focus-out" || n === "trigger-hover" || n === "list-navigation" || n === "sibling-open") ? "group" : mh(e, n, r), {
			keyboardOpen: e && hh(n, r),
			instantType: i
		};
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		return { allowMouseEnter: !1 };
	}
	setActiveIndex(e, t, n) {
		if (this.state.activeIndex !== e) {
			let r = (e === null ? void 0 : this.context.itemDomElements.current[e]) === this.context.reportedItem;
			this.context.highlightReason = r ? "none" : t, this.context.highlightEvent = r ? void 0 : n;
		}
		this.set("activeIndex", e);
	}
	highlightItem(e, t, n) {
		let r = this.context.itemDomElements.current.indexOf(e);
		r > -1 && this.setActiveIndex(r, t, n);
	}
};
function vh() {
	return {
		...rh(),
		positionerRef: /*#__PURE__*/ v.createRef(),
		typingRef: { current: !1 },
		itemDomElements: { current: [] },
		itemLabels: { current: [] },
		highlightReason: "none",
		highlightEvent: void 0,
		reportedItem: void 0,
		allowMouseUpTriggerRef: { current: !1 },
		virtualFocusRef: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ v.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ v.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ v.createRef(),
		lastOpenChangeEvent: void 0,
		allowTouchToClose: !0,
		allowTouchToCloseTimeout: new Sa(),
		getCommittedOpenState: void 0
	};
}
function yh(e, t) {
	return {
		...nh(e),
		disabled: !1,
		modal: !0,
		openMethod: null,
		keyboardOpen: !1,
		allowMouseEnter: !1,
		highlightItemOnHover: !0,
		parent: { type: void 0 },
		rootId: void 0,
		activeIndex: null,
		listElement: null,
		filterTriggerProps: F,
		inputProps: F,
		inputFocused: !1,
		highlightedItem: void 0,
		hoverEnabled: !0,
		instantType: void 0,
		openChangeReason: null,
		ownTree: new tu(),
		triggerTree: void 0,
		triggerParentNodeId: void 0,
		itemProps: F,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function bh(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o, subscribeToAttach: s } = e, c = K(i), { mounted: l, setMounted: u, transitionStatus: d } = ea(t, !1, !1, o), f = !t && r;
	q(() => {
		t && c(!1);
	}, [t, c]);
	let p = v.useRef(l), [m, h] = v.useState(0), g = v.useRef(0), _ = v.useRef(null), y = !1, b = () => {
		y = !0, p.current = !1, u(!1), a();
	};
	q(() => {
		y || (p.current = l), _.current !== null && _.current <= m && (_.current = null, !t && p.current && b());
	});
	let x = K(() => {
		p.current && (t ? (g.current += 1, _.current = g.current, h(g.current)) : b());
	}), S = l && !t && !f, [C, w] = v.useState(0);
	return v.useEffect(() => {
		if (!S || n.current != null || !s) return;
		let e = s(() => {
			n.current != null && (e(), w((e) => e + 1));
		});
		return e;
	}, [
		S,
		n,
		s
	]), ca({
		enabled: S,
		open: t,
		ref: n,
		restartKey: C,
		onComplete() {
			t || x();
		}
	}), {
		mounted: l,
		transitionStatus: d,
		preventUnmountingOnClose: f,
		forceUnmount: x
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupRoot.mjs
function xh(e, t, n = {}) {
	return Sh(e, t, fi(), n);
}
function Sh(e, t, n, r) {
	let { open: i, defaultOpen: a = !1, triggerId: o, defaultTriggerId: s = null } = e, { closeOnActiveTriggerUnmount: c = !1, animateInitialOpen: l = !1, disabled: u = !1, ownsTreeNode: d } = r, f = Eh((e) => t({
		open: a,
		openProp: i,
		activeTriggerId: s,
		triggerIdProp: o
	}, e), n, d), p = Ch(f, e, u);
	f.useControlledProp("triggerIdProp", o);
	let m = f.useState("open"), h = !u && m, g = f.useState("mounted"), _ = f.useState("payload");
	return tg(f, { closeOnActiveTriggerUnmount: c }), {
		store: f,
		open: h,
		mounted: g,
		payload: _,
		transitionStatus: wh(f, p, e, l)
	};
}
function Ch(e, t, n) {
	let { open: r, onOpenChange: i, onOpenChangeComplete: a } = t;
	e.useControlledProp("openProp", r), e.useContextCallback("onOpenChange", i), e.useContextCallback("onOpenChangeComplete", a);
	let o = e.useState("open");
	return !n && (r ?? o);
}
function wh(e, t, n, r, i) {
	let { forceUnmount: a, transitionStatus: o } = ng(t, e, n.open, r, i);
	return v.useImperativeHandle(n.actionsRef, () => ({
		unmount: a,
		close: () => e.setOpen(!1, vi(ct))
	}), [a, e]), o;
}
function Th(e) {
	let { store: t, handle: n, interactions: r, children: i, payload: a } = e;
	return /*#__PURE__*/ X.jsxs(v.Fragment, { children: [
		n && /*#__PURE__*/ X.jsx(eg, {
			handle: n,
			store: t
		}),
		r,
		typeof i == "function" ? i({ payload: a }) : i
	] });
}
function Eh(e, t, n) {
	let r = au(), i = iu(), a = fi(), o = n ? a : void 0, s = T(() => {
		let n = e(t);
		return n.update({
			popupTree: r,
			popupNodeId: o,
			popupParentNodeId: i
		}), n;
	}).current;
	return s.useSyncedValue("defaultPopupId", t), s.useSyncedValues({
		popupTree: r,
		popupNodeId: o,
		popupParentNodeId: i
	}), s;
}
function eg({ handle: e, store: t }) {
	return q(() => e.attachStore(t), [e, t]), null;
}
function tg(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = v.useRef(null), i = e.useState("open");
	q(() => {
		if (!i) {
			r.current = null, e.set("triggerCount", 0), e.set("openedWithoutTrigger", !1);
			return;
		}
		let t = e.context.triggerElements.size, a = { triggerCount: t }, o = e.select("activeTriggerId"), s = null;
		if (o) {
			let t = e.context.triggerElements.getById(o);
			if (t) r.current = o, t !== e.state.activeTriggerElement && (a.activeTriggerElement = t);
			else {
				for (let [t, n] of e.context.triggerElements.entries()) if (n === e.state.activeTriggerElement) {
					a.activeTriggerId = t, a.activeTriggerElement = n, r.current = t;
					break;
				}
				a.activeTriggerId === void 0 && (r.current === o ? s = o : r.current = null);
			}
		} else r.current = null;
		if (!s && !o && !e.state.openedWithoutTrigger && t === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [e, n] = t.value;
				a.activeTriggerId = e, a.activeTriggerElement = n, r.current = e;
			}
		}
		e.update(a), s && n && queueMicrotask(() => {
			if (e.select("open") && e.select("activeTriggerId") === s && !e.context.triggerElements.getById(s)) {
				let t = vi(Se);
				e.setOpen(!1, t), t.isCanceled || e.update({
					activeTriggerId: null,
					activeTriggerElement: null
				});
			}
		});
	}, [
		i,
		e,
		e.useState("triggerCount"),
		e.useState("activeTriggerId"),
		e.useState("activeTriggerElement"),
		n
	]);
}
function ng(e, t, n, r, i = t.context.popupRef) {
	q(() => {
		t.applyOpenProp(n);
	}, [n, t]);
	let { mounted: a, transitionStatus: o, forceUnmount: s } = bh({
		open: e,
		ref: i,
		subscribeToAttach: t.subscribe,
		preventUnmountOnClose: t.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (e) => t.set("preventUnmountingOnClose", e),
		animateInitialOpen: r,
		onUnmount() {
			t.resetOnUnmount(), t.context.onOpenChangeComplete?.(!1);
		}
	});
	return T(() => (t.set("mounted", a), null)), t.useSyncedValues({
		mounted: a,
		transitionStatus: o
	}), {
		forceUnmount: s,
		transitionStatus: o
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var rg = {
	tabIndex: -1,
	"data-base-ui-focusable": ""
};
function ig(e) {
	e.select("open") && e.set("triggerCount", e.context.triggerElements.size);
}
function ag(e, t) {
	let n = v.useRef(null);
	return K((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), ig(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), ig(t));
	});
}
function og(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = ag(e, n), o = K((t) => {
		let i = n.select("open"), a = n.select("activeTriggerId");
		if (a === e) {
			let e = {
				activeTriggerElement: t,
				...i ? r : null
			};
			n.update(e);
		} else if (a == null && i && !n.state.openedWithoutTrigger) {
			let i = {
				activeTriggerId: e ?? null,
				activeTriggerElement: t,
				...r
			};
			n.update(i);
		}
	}), s = K((e) => {
		a(e), e && o(e);
	});
	return q(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), q(() => {
		if (i) {
			let e = {
				activeTriggerElement: t.current,
				...r
			};
			n.update(e);
		}
	}, [
		i,
		n,
		t,
		...Object.values(r)
	]), {
		registerTrigger: s,
		isMountedByThisTrigger: i
	};
}
function sg(e, t) {
	e.useSyncedValues(t), q(() => () => {
		e.update({
			activeTriggerProps: F,
			inactiveTriggerProps: F,
			popupProps: F
		});
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/filter-provider/MenuFilterProviderContext.mjs
var cg = /*#__PURE__*/ v.createContext(null), lg = lp(function(e) {
	let { children: t, open: n, onItemHighlighted: r, defaultOpen: i = !1, disabled: a = !1, modal: o, loopFocus: s = !0, orientation: c = "vertical", closeParentOnEsc: l = !1, handle: u, highlightItemOnHover: d = !0, isSubmenu: f = !1, virtualFocus: p = !1, virtualFocusRef: m, allowEscape: h = !0, resetOnPointerLeave: g = !0 } = e, _ = xe(!0), y = C(!0), b = v.useContext(wm), w = y?.store, E = y?.virtualFocus ?? !1, D = v.useMemo(() => f && w ? {
		type: "menu",
		store: w
	} : b ? b.parent : _ && !w ? {
		type: "context-menu",
		context: _
	} : { type: void 0 }, [
		_,
		w,
		b,
		f
	]), O = pi(), k = pi(), [A, j] = v.useState(void 0), M = (A ?? k) || void 0, N = D.type === "menu" ? D.store : void 0, I = (n ?? i) && N?.state.transitionStatus === "starting", L = T(() => I ? N?.state.instantType : void 0).current, { store: z, open: B, payload: ee, transitionStatus: te } = Sh(e, (e, t) => {
		let n = new _h({
			...e,
			parent: D,
			disabled: a,
			highlightItemOnHover: d,
			modal: D.type === void 0 ? o : void 0,
			rootId: O,
			instantType: L
		}, t);
		return n.context.virtualFocusRef = m, n;
	}, M, {
		animateInitialOpen: I,
		ownsTreeNode: !0
	}), ne = z.useState("popupTree"), V = z.useState("activeTriggerElement"), re = z.useState("positionerElement"), ie = z.useState("hoverEnabled"), ae = z.useState("disabled"), H = z.useState("parent"), oe = z.useState("activeIndex"), U = z.useState("keyboardOpen"), W = v.useRef(H.type !== "context-menu"), se = Ca(), { openMethod: ce, triggerProps: le } = eh(B);
	z.useSyncedValues({
		disabled: a,
		highlightItemOnHover: d,
		modal: H.type === void 0 ? o : void 0,
		openMethod: ce,
		rootId: O
	});
	let ue = z.useState("popupNodeId");
	q(() => {
		if (ue) return z.registerTreeNode(ue);
	}, [z, ue]);
	let de = sa(z.context.popupRef);
	v.useEffect(() => {
		if (L === void 0) return;
		let e = () => {
			z.state.instantType === L && z.set("instantType", void 0);
		};
		if (!B) {
			e();
			return;
		}
		if (te !== void 0) return;
		if (z.context.popupRef.current == null) {
			e();
			return;
		}
		let t = new AbortController();
		return de(e, t.signal), () => {
			t.abort();
		};
	}, [
		L,
		B,
		te,
		de,
		z
	]), q(() => {
		_ && !y && z.set("parent", {
			type: "context-menu",
			context: _
		});
	}, [
		_,
		y,
		z
	]), v.useEffect(() => {
		B || (z.context.lastOpenChangeEvent = void 0), H.type === "context-menu" && (B ? se.start(500, () => {
			W.current = !0;
		}) : (se.clear(), W.current = !1));
	}, [
		se,
		B,
		H.type,
		z
	]), v.useEffect(() => z.context.allowTouchToCloseTimeout.disposeEffect(), [z]), q(() => {
		!B && !ie && z.set("hoverEnabled", !0);
	}, [
		B,
		ie,
		z
	]), q(() => z.subscribeToParentMenu(), [z]);
	let G = z.useState("lastOpenChangeReason"), fe = K(() => ({
		open: B,
		activeTriggerElement: V,
		openChangeReason: G
	}));
	q(() => (z.context.getCommittedOpenState = fe, () => {
		z.context.getCommittedOpenState = void 0;
	}), [z, fe]);
	let pe = H.type === "context-menu" ? H.context : void 0;
	v.useImperativeHandle(pe?.positionerRef, () => re, [re]), v.useImperativeHandle(pe?.actionsRef, () => ({ setOpen: z.setOpen }), [z]);
	let me = _m(z, {
		enabled: !ae,
		bubbles: { escapeKey: l && H.type === "menu" },
		outsidePress() {
			return H.type !== "context-menu" || z.context.lastOpenChangeEvent?.type === "contextmenu" || W.current;
		}
	}), he = wf(), ge = H.type === "menubar" || !p && H.type === "menu", _e = xm(z, {
		enabled: !ae,
		listRef: z.context.itemDomElements,
		activeIndex: oe,
		virtual: p,
		nested: ge,
		parentOrientation: H.type === "menubar" ? H.context.orientation : void 0,
		loopFocus: s,
		focusItemOnOpen: p ? U : void 0,
		allowEscape: p && s && h,
		orientation: c,
		triggerOrientation: p ? "vertical" : c,
		rtl: he === "rtl",
		disabledIndices: P,
		onNavigate(e, t) {
			z.setActiveIndex(e, th(t), t?.nativeEvent);
		},
		openOnArrowKeyDown: H.type !== "context-menu" && !(p && f),
		closeOnTab: H.type === "context-menu",
		nestedReturnFocusRef: N?.context.virtualFocusRef,
		focusItemOnHover: d,
		resetOnPointerLeave: g
	}), ve = v.useCallback((e) => {
		z.context.typingRef.current = e;
	}, [z]), ye = Cm(z, {
		enabled: !ae && !p,
		listRef: z.context.itemLabels,
		elementsRef: z.context.itemDomElements,
		activeIndex: oe,
		resetMs: 500,
		onMatch: (e, t) => {
			B && e !== oe && z.setActiveIndex(e, it, t.nativeEvent);
		},
		onTyping: ve
	}), be = K(r), Ce = v.useRef(-1), we = K(() => {
		let e = z.state.activeIndex, t = e === null ? void 0 : z.context.itemDomElements.current[e] ?? void 0;
		if (t?.isConnected === !1) return;
		let n = t === void 0 ? -1 : e;
		if (Ce.current === n && z.context.reportedItem === t) return;
		Ce.current = n, z.context.reportedItem = t, p && z.set("highlightedItem", t);
		let { highlightReason: i, highlightEvent: a } = z.context;
		z.context.highlightReason = Se, z.context.highlightEvent = void 0, r && be(t, yi(i, a, { label: t === void 0 ? void 0 : z.context.itemLabels.current[n] ?? void 0 }));
	});
	q(() => {
		we();
	}, [oe, we]);
	let Te = v.useMemo(() => {
		if (!p) return _e.reference;
		if (!_e.trigger) return F;
		let { onFocus: e, ...t } = _e.trigger;
		return t;
	}, [
		p,
		_e.reference,
		_e.trigger
	]);
	z.useSyncedValue("inputProps", p ? _e.reference ?? F : F);
	let Ee = v.useMemo(() => {
		let e = R(ye.reference, Te, me.reference, { onMouseMove() {
			z.set("allowMouseEnter", !0);
		} }, le);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = B, e;
	}, [
		z,
		ye.reference,
		Te,
		me.reference,
		le,
		B
	]), et = v.useMemo(() => {
		let e = R(_e.trigger, me.trigger, le);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = !1, e;
	}, [
		_e.trigger,
		me.trigger,
		le
	]);
	T(() => (z.update({ inactiveTriggerProps: et }), null)), sg(z, {
		activeTriggerProps: Ee,
		inactiveTriggerProps: et,
		popupProps: v.useMemo(() => R(rg, {
			onMouseMove() {
				z.set("allowMouseEnter", !0), H.type === "menu" && z.set("hoverEnabled", !1);
			},
			onClick() {
				z.select("hoverEnabled") && z.set("hoverEnabled", !1);
			},
			onKeyDown(e) {
				let t = z.select("keyboardEventRelay");
				t && !e.isPropagationStopped() && t(e);
			}
		}, ye.floating, _e.floating, me.floating), [
			H.type,
			z,
			ye.floating,
			_e.floating,
			me.floating
		]),
		itemProps: _e.item ?? F
	});
	let tt = v.useMemo(() => ({
		store: z,
		parent: D,
		orientation: c,
		loopFocus: s,
		allowEscape: h,
		generatedPopupId: k,
		setRenderedPopupId: j,
		virtualFocus: p,
		parentVirtualFocus: E,
		syncHighlightedItem: we
	}), [
		z,
		D,
		c,
		s,
		h,
		k,
		p,
		E,
		we
	]), nt = /*#__PURE__*/ X.jsx(x.Provider, {
		value: tt,
		children: /*#__PURE__*/ X.jsx(S.Provider, {
			value: a,
			children: Th({
				store: z,
				handle: u,
				children: t,
				payload: ee
			})
		})
	});
	return (H.type === void 0 || H.type === "context-menu") && (nt = /*#__PURE__*/ X.jsx(ru.Provider, {
		value: ne,
		children: nt
	})), nt;
});
function ug(e) {
	let t = v.useContext(cg);
	if (t === null) return /*#__PURE__*/ X.jsx(lg, { ...e });
	let n = t.Root;
	return /*#__PURE__*/ X.jsx(cg.Provider, {
		value: null,
		children: /*#__PURE__*/ X.jsx(n, {
			...t.options,
			...e
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRoot.mjs
var dg = {};
function fg(e) {
	C();
	let t = v.useContext(cg);
	if (t !== null) {
		let n = t.SubmenuRoot;
		return /*#__PURE__*/ X.jsx(cg.Provider, {
			value: null,
			children: /*#__PURE__*/ X.jsx(n, {
				...t.options,
				...e
			})
		});
	}
	return /*#__PURE__*/ X.jsx(vl.Provider, {
		value: dg,
		children: /*#__PURE__*/ X.jsx(lg, {
			...e,
			isSubmenu: !0
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/safePolygon.mjs
var pg = .1, mg = pg * pg, hg = .5;
function gg(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function _g(e, t, n, r, i, a, o, s, c, l) {
	return gg(e, t, n, r, i, a) !== gg(e, t, i, a, o, s) !== gg(e, t, o, s, c, l) !== gg(e, t, c, l, n, r);
}
function vg(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function yg(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new Sa(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * mg;
			return u = e, d = t, f = n, o < s;
		}
		return function(r) {
			n.clear();
			let u = i.domReference, d = i.floating;
			if (!u || !d || c == null || e == null || t == null) return;
			let { clientX: f, clientY: m } = r, h = dr(r), g = r.type === "mouseleave", _ = Y(d, h), v = Y(u, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && xt(r.relatedTarget) && Y(d, r.relatedTarget)) return;
			function y() {
				return !!s?.descendants(o).length;
			}
			function b() {
				y() || (n.clear(), a());
			}
			if (y()) return;
			let x = u.getBoundingClientRect(), S = d.getBoundingClientRect(), C = e > S.right - S.width / 2, w = t > S.bottom - S.height / 2, T = S.width > x.width, E = S.height > x.height, D = (T ? x : S).left, O = (T ? x : S).right, k = (E ? x : S).top, A = (E ? x : S).bottom;
			if (c === "top" && t >= x.bottom - 1 || c === "bottom" && t <= x.top + 1 || c === "left" && e >= x.right - 1 || c === "right" && e <= x.left + 1) {
				b();
				return;
			}
			let j = !1;
			switch (c) {
				case "top":
					j = vg(f, m, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = vg(f, m, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = vg(f, m, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = vg(f, m, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !function(e, t, n) {
				return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
			}(f, m, x) || !g && p(f, m)) {
				b();
				return;
			}
			let M = c === "top" || c === "bottom", N = c === "top" || c === "left", P = M ? T : E, F = M ? C : w, I = M ? e : t, L = M ? t : e, R = P ? hg / 2 : hg * 4, z = P || F ? I + R : I - R, B = !P && F ? I + R : I - R, ee = N ? L + hg + 1 : L - hg, te = M ? S.top : S.left, ne = M ? S.bottom : S.right, V = N ? ne - hg : te + hg, re = N ? te : ne, ie = F || P ? V : re, ae = F && !P ? re : V;
			(M ? _g(f, m, z, ee, B, ee, S.left, ie, S.right, ae) : _g(f, m, ee, z, ee, B, ie, S.top, ae, S.bottom)) ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useClick.mjs
function bg(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = Ce } = t, l = e.context, u = v.useRef(void 0), d = Ei(), f = Ca(), p = v.useMemo(() => {
		function t(t, n, r, i) {
			let a = vi(c, n, r);
			t && i === "touch" && s > 0 ? f.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.openEvent, s = e.select("anchorElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				u.current = ao(e.pointerType, !0) && io(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || ao(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = dr(s), p = xr(f);
				if (p || o === "virtual") {
					let e = p ? f : i.currentTarget;
					c || p || i.defaultPrevented || e.focus({ preventScroll: !0 }), t(l, s, e, o);
					return;
				}
				let m = i.currentTarget;
				d.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : ao(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				u.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		d,
		f,
		s
	]);
	return v.useMemo(() => n ? { reference: p } : F, [n, p]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useHoverTriggerInteraction.mjs
var xg = { current: null };
function Sg(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: o = 0, move: s = !0, triggerElementRef: c = xg, isActiveTrigger: l = !0, getHandleCloseContext: u, shouldOpen: d, guardStaleOpen: f = !1 } = t, { events: p } = e.context, m = pl(e), h = v.useRef(!1), g = ya(i), _ = ya(r), y = ya(o), b = ya(n), x = ya(d), S = K(() => x.current?.() !== !1);
	return l && (m.handleCloseOptions = i?.__options), v.useEffect(() => () => {
		m.cancelPendingOpen(), m.stopSafePolygon();
	}, [m]), v.useEffect(() => {
		if (!n) return;
		function e(e) {
			e.open ? h.current = !1 : (h.current = e.reason === we, m.cancel());
		}
		return p.on("openChange", e), () => {
			p.off("openChange", e);
		};
	}, [
		n,
		p,
		m
	]), v.useEffect(() => {
		if (!n) return;
		let t = c.current ?? (l ? e.select("anchorElement") : null);
		if (!xt(t)) return;
		let r = {
			delay: _,
			restMs: y,
			handleClose: g,
			enabled: b,
			isHoverCloseActive: h,
			triggerElementRef: c,
			mouseOnly: a,
			shouldOpen: S,
			getHandleCloseContext: u
		};
		function i(e) {
			m.onTriggerMouseEnter(e, r);
		}
		return va(s && Z(t, "mousemove", i, { once: !0 }), Z(t, "mouseenter", i), Z(t, "mouseleave", function(e) {
			m.onTriggerMouseLeave(e, r);
		}), f && Z(t, "mouseout", function(e) {
			Y(t, e.relatedTarget) || m.cancelPendingOpen();
		}));
	}, [
		_,
		e,
		n,
		g,
		m,
		l,
		a,
		s,
		y,
		c,
		b,
		u,
		S,
		f
	]), v.useMemo(() => {
		if (!n) return;
		function e(e) {
			m.pointerType = e.pointerType;
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove(e) {
				m.onTriggerMouseMove(e, {
					restMs: y,
					mouseOnly: a,
					shouldOpen: S
				});
			}
		};
	}, [
		n,
		m,
		a,
		y,
		S
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var Cg = 5;
function wg(e, t) {
	let n = Tg(t);
	return e.clientX >= n.left - Cg && e.clientX <= n.right + Cg && e.clientY >= n.top - Cg && e.clientY <= n.bottom + Cg;
}
function Tg(e) {
	let t = e.getBoundingClientRect(), n = vt(e);
	if (cr) return t;
	let r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (r.content === "none" && i.content === "none") return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/utils/findRootOwnerId.mjs
function Eg(e) {
	if (St(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
	if (!ln(e)) return Eg(fn(e));
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function e_(e, t) {
	function n(n, r, i) {
		let a = n.currentTarget;
		ra.flushSync(() => {
			e.setOpen(!1, vi(tt, n.nativeEvent, a));
		}), ws(a.isConnected ? a : t.current, r, i)?.focus();
	}
	return {
		handlePreFocusGuardFocus: function(t) {
			n(t, -1, e.select("positionerElement"));
		},
		handleFocusTargetFocus: function(t) {
			let r = e.select("positionerElement");
			r && Ts(t, r) ? e.context.beforeContentFocusGuardRef.current?.focus() : n(t, 1, r);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var t_ = { type: void 0 }, n_ = function(e) {
	return /*#__PURE__*/ v.forwardRef(lp(e));
}(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, id: s, openOnHover: c, delay: l = 100, closeDelay: u = 0, handle: d, payload: f, ...p } = e, m = C(!0), h = function(e) {
		let t = v.useCallback((t) => e === void 0 ? N : e.subscribeStore(t), [e]), n = v.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
		return (0, dp.useSyncExternalStore)(t, n, () => e?.serverStore);
	}(d) ?? m?.store;
	if (!h) throw Error(_(85));
	let g = pi(s), y = h.useState("isTriggerActive", g), b = h.useState("isOpenedByTrigger", g), x = h.useState("triggerControlsId", g), w = v.useRef(null), T = v.useContext(wm), E = T?.parent ?? t_, D = E.type === "menubar", O = Sn(!0), { registerTrigger: k, isMountedByThisTrigger: A } = og(g, w, h, {
		payload: f,
		closeDelay: u,
		parent: E,
		triggerTree: au(),
		triggerParentNodeId: iu(),
		keyboardEventRelay: D ? O?.relayKeyboardEvent : void 0
	}), j = h.useState("disabled"), M = v.useContext(S), P = m?.store === h ? M : j, I = a || P || D && E.context.disabled, { getButtonProps: L, buttonRef: R } = ei({
		disabled: I,
		native: o
	});
	v.useEffect(() => {
		!b && E.type === void 0 && (h.context.allowMouseUpTriggerRef.current = !1);
	}, [
		h,
		b,
		E.type
	]);
	let z = Ca(), B = K((e) => {
		if (!w.current) return;
		z.clear(), h.context.allowMouseUpTriggerRef.current = !1;
		let t = dr(e);
		Y(w.current, t) || Y(h.select("positionerElement"), t) || t === w.current || t != null && Eg(t) === h.select("rootId") || wg(e, w.current) || ii(h.select("popupTree")).emit("treeClose", {
			domEvent: e,
			reason: ot
		});
	});
	v.useEffect(() => {
		let e = J(w.current);
		if (b && h.select("lastOpenChangeReason") === "trigger-hover") return e.addEventListener("mouseup", B, { once: !0 }), () => {
			e.removeEventListener("mouseup", B);
		};
	}, [
		b,
		B,
		h
	]);
	let ee = D && E.context.hasSubmenuOpen, te = Sg(h, {
		enabled: (c ?? ee) && !I && (!D || ee && !A),
		handleClose: yg({ blockPointerEvents: !D }),
		mouseOnly: !0,
		move: !1,
		restMs: E.type === void 0 ? l : void 0,
		delay: { close: u },
		triggerElementRef: w,
		isActiveTrigger: y
	}), ne = r_(b, h.select("lastOpenChangeReason")), V = bg(h, {
		enabled: !I,
		event: b && D ? "click" : "mousedown",
		toggle: !0,
		ignoreMouse: !1,
		stickIfOpen: E.type === void 0 && ne
	}), re = h.useState("triggerProps", A), ie = h.useState("filterTriggerProps"), { handlePreFocusGuardFocus: ae, handleFocusTargetFocus: oe } = e_(h, w), U = {
		disabled: I,
		open: b
	}, W = [
		t,
		R,
		k,
		w
	], se = (e) => [
		V.reference,
		te ?? F,
		re,
		{
			"aria-haspopup": "menu",
			"aria-controls": x,
			id: g,
			onMouseDown: (e) => {
				h.select("open") || (z.start(200, () => {
					h.context.allowMouseUpTriggerRef.current = !0;
				}), J(e.currentTarget).addEventListener("mouseup", B, { once: !0 }));
			}
		},
		ie,
		e,
		p,
		L
	], ce = H("button", e, {
		enabled: !D,
		stateAttributesMapping: _e,
		state: U,
		ref: W,
		props: D ? void 0 : se()
	});
	return T ? /*#__PURE__*/ X.jsx(T.Trigger, {
		store: h,
		focusEnabled: !I && ee,
		render: n,
		className: r,
		style: i,
		state: U,
		refs: W,
		getProps: se
	}) : /*#__PURE__*/ X.jsxs(v.Fragment, { children: [
		b && /*#__PURE__*/ X.jsx(to, {
			ref: h.context.beforeTriggerFocusGuardRef,
			onFocus: ae
		}),
		ce,
		b && /*#__PURE__*/ X.jsx(to, {
			ref: h.context.triggerFocusTargetRef,
			onFocus: oe
		})
	] });
});
function r_(e, t) {
	let n = Ca(), [r, i] = v.useState(!1);
	return q(() => {
		e && t === "trigger-hover" ? (i(!0), n.start(500, () => {
			i(!1);
		})) : e || (n.clear(), i(!1));
	}, [
		e,
		t,
		n
	]), r;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/separator/Separator.mjs
var i_ = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { className: n, render: r, orientation: i = "horizontal", style: a, ...o } = e;
	return H("div", e, {
		state: { orientation: i },
		ref: t,
		props: [{
			role: "separator",
			"aria-orientation": i
		}, o]
	});
}), a_ = { "aria-expanded": void 0 }, o_ = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, label: a, id: o, nativeButton: s = !1, openOnHover: c = !0, delay: l = 100, closeDelay: u = 0, disabled: d = !1, ...f } = e, p = C(!0);
	if (p?.parent.type !== "menu") throw Error(_(37));
	b();
	let m = yl(), { store: h, parentVirtualFocus: g } = p, y = p.parent.store, x = hi({
		guess: !0,
		label: a
	}), S = pi(o), w = h.useState("open"), T = v.useRef(!1), E = h.useState("positionerElement"), D = h.useState("triggerPopupId", S), O = ag(S, h), k = K((e) => {
		O(e);
		let t = h.select("activeTriggerElement");
		e !== null && h.select("open") && (t === e || h.select("activeTriggerId") == null) && h.update({
			activeTriggerId: S ?? null,
			activeTriggerElement: e,
			closeDelay: u
		});
	}), A = v.useRef(null), j = v.useCallback((e) => {
		A.current = e, h.set("activeTriggerElement", e);
	}, [h]);
	q(() => (k(A.current), () => k(null)), [
		k,
		S,
		h
	]), q(() => {
		if (!w || !E) return;
		function e(e) {
			dr(e) === h.context.beforeContentFocusGuardRef.current && (T.current = e.relatedTarget === A.current);
		}
		return E.addEventListener("focusout", e, !0), () => {
			T.current = !1, E.removeEventListener("focusout", e, !0);
		};
	}, [
		w,
		E,
		h
	]), h.useSyncedValue("closeDelay", u);
	let M = h.useState("disabled"), N = y.useState("disabled"), P = d || M || N, I = y.useState("itemProps"), L = y.useState("isActive", x.index), { getItemProps: R, itemRef: z } = gi({
		closeOnClick: !1,
		disabled: P,
		highlighted: L,
		id: S,
		nativeButton: s,
		isSubmenuTrigger: !0
	}), B = Sg(h, {
		enabled: h.useState("hoverEnabled") && c && !P,
		handleClose: yg({ blockPointerEvents: !0 }),
		mouseOnly: !0,
		move: !0,
		restMs: l,
		delay: {
			open: l,
			close: u
		},
		shouldOpen: l > 0 ? () => y.select("allowMouseEnter") : void 0,
		triggerElementRef: A,
		guardStaleOpen: !0
	}), ee = bg(h, {
		enabled: !P,
		event: "mousedown",
		toggle: !0,
		ignoreMouse: c,
		stickIfOpen: c
	}).reference ?? F, te = h.useState("triggerProps", !0);
	delete te.id;
	let ne = {
		disabled: P,
		highlighted: L,
		open: w
	}, V = h.useState("openMethod"), re = h.useState("lastOpenChangeReason") === "list-navigation" || V === "keyboard", ie = w && re && sr;
	return H("div", e, {
		state: ne,
		stateAttributesMapping: ge,
		props: [
			{ onMouseEnter(e) {
				y.select("highlightItemOnHover") && y.setActiveIndex(x.index, at, e.nativeEvent);
			} },
			ee,
			B,
			te,
			m?.onTriggerKeyDown ? { onKeyDown: m.onTriggerKeyDown } : void 0,
			I,
			ie ? a_ : void 0,
			{
				"aria-controls": D,
				tabIndex: g || !(w || L) ? -1 : 0,
				onFocus(e) {
					h.select("open") && T.current && (T.current = !1, h.setOpen(!1, vi(tt, e.nativeEvent)));
				},
				onBlur() {
					L && y.setActiveIndex(null, Se);
				}
			},
			f,
			R
		],
		ref: [
			t,
			x.ref,
			z,
			k,
			j
		]
	});
}), s_ = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = ht(e, t, "submenu-trigger");
	if (!n.visible) return null;
	let r = n.props ? R(n.props, e) : e;
	return /*#__PURE__*/ X.jsx(o_, {
		...r,
		ref: n.ref
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/serializeValue.mjs
function c_(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
function l_(e, t) {
	return function(e) {
		var t = e?.[0];
		return typeof t == "object" && !!t && Array.isArray(t.items);
	}(e) ? e.some((e) => e.items.some(t)) : e.some(t);
}
function u_(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return c_(e);
}
function d_(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? c_(e.value) : c_(e);
}
function f_(e, t, n) {
	if (n && e != null) return n(e);
	let r = typeof e == "object" && !!e;
	if (r && "label" in e && e.label != null) return e.label;
	let i;
	if (Array.isArray(t)) {
		if (!r || "value" in e) {
			let n = r ? e.value : e;
			l_(t, (e) => e != null && e.value === n && (i = e.label, !0));
		}
	} else t && Object.hasOwn(t, e) && (i = t[e]);
	return i ?? u_(e);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/root/SelectRootContext.mjs
var p_ = /*#__PURE__*/ v.createContext(void 0), m_ = /*#__PURE__*/ v.createContext(null), h_ = /*#__PURE__*/ v.createContext(!1);
function g_() {
	let e = v.useContext(p_);
	if (e === void 0) throw Error(_(60));
	return e;
}
function __() {
	let e = v.useContext(m_);
	if (e === null) throw Error(_(60));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var v_ = "data-valid", y_ = "data-invalid", b_ = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, x_ = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, S_ = { valid(e) {
	return e === null ? null : e ? { [v_]: "" } : { [y_]: "" };
} }, C_ = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: b_,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: N,
	disabled: void 0,
	setTouched: N,
	setDirty: N,
	setFilled: N,
	setFocused: N,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: x_,
	registerFieldControl: N,
	validation: {
		getValidationProps: (e, t = F) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: N,
		getInputControl: () => null,
		commit: async () => {},
		change: N
	}
}, w_ = /*#__PURE__*/ v.createContext(C_);
function T_(e = !0) {
	let t = v.useContext(w_);
	if (t.setValidityData === N && !e) throw Error(_(28));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function E_(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = T_(), s = T(() => Symbol());
	q(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), q(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var e1 = /*#__PURE__*/ v.createContext({
	controlId: void 0,
	registerControlId: N,
	resetControlId: N,
	labelId: void 0,
	setLabelId: N,
	messageIds: [],
	setMessageIds: N,
	getDescriptionProps: (e) => e
});
function t1() {
	return v.useContext(e1);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function n1(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = t1(), o = pi(), s = T(() => Symbol()), c = v.useRef(!1), l = v.useRef(!1), u = K(() => {
		c.current && i !== N && (c.current = !1, i(s.current, void 0));
	});
	return q(() => {
		if (!n || i === N) {
			u();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? u() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		u
	]), q(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/areArraysEqual.mjs
function r1(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/itemEquality.mjs
var i1 = (e, t) => Object.is(e, t);
function a1(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function o1(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && a1(e, t, n)) : -1;
}
function s1(e, t) {
	if (t !== i1) return (n) => function(e, t, n) {
		return e ? e.some((e) => e !== void 0 && a1(t, e, n)) : !1;
	}(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function c1(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(s1(t, n)) : o1(e, t, n);
	return i === -1 ? null : i;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/value-popup/ValuePopupStore.mjs
var l1 = {
	...lh,
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	selectedValue: (e) => e.selectedValue,
	selectionMode: (e) => e.selectionMode,
	forceMounted: (e) => e.forceMounted,
	openMethod: (e) => e.openMethod,
	instantType: (e) => e.instantType,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	triggerElement: (e) => e.triggerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	anchor: (e) => e.anchorOverride ?? e.anchorElement,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	modal: (e) => e.modal
}, u1 = class extends fh {
	setState(e) {
		let t = this.state, n = this.getAnchorElement(e);
		n !== this.getAnchorElement(t) || lh.open(e) !== lh.open(t) || e.positionerElement !== t.positionerElement ? super.setState({
			...e,
			anchorElement: n
		}) : super.setState(e);
	}
	anchorsToActiveTrigger() {
		return !1;
	}
	prepareOpenChange(e, t) {
		return { instantType: mh(e, t.reason, t.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
}, d1 = {
	...l1,
	items: (e) => e.items,
	hasNullItemLabel: (e, t) => {
		var n;
		return t && (n = e.items, Array.isArray(n) ? l_(n, (e) => e != null && e.value == null && e.label != null) : n != null && "null" in n);
	},
	multiple: (e) => e.selectionMode === "multiple",
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	hasSelectedValue: (e) => {
		let { selectedValue: t, itemToStringValue: n } = e;
		return t == null ? !1 : e.selectionMode === "multiple" && Array.isArray(t) ? t.length > 0 : d_(t, n) !== "";
	},
	isActiveWhileOpen: (e, t) => lh.open(e) && e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return e.selectionMode === "multiple" ? Array.isArray(r) && r.some((e) => a1(t, e, n)) : a1(t, r, n);
	},
	keyboardOpen: (e) => e.keyboardOpen,
	navigateFromSelected: (e) => e.navigateFromSelected,
	inputProps: (e) => e.inputProps,
	highlightedItemId: (e) => e.highlightedItem?.id || void 0,
	itemRoot: (e) => e.itemRoot,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
}, f1 = class extends u1 {
	getAnchorElement(e) {
		return e.triggerElement;
	}
	setState(e) {
		let t = this.state, n = lh.open(e) && lh.transitionStatus(e) === void 0 ? e.selectionAnchor : e.selectedValue;
		if (n === t.selectionAnchor && e.itemValues === t.itemValues && e.isItemEqualToValue === t.isItemEqualToValue && e.selectionMode === t.selectionMode) {
			super.setState(e);
			return;
		}
		let r = c1(e.itemValues, n, e.isItemEqualToValue, e.selectionMode === "multiple");
		super.setState({
			...e,
			selectionAnchor: n,
			selectedIndex: r
		});
	}
	prepareOpenChange(e, t) {
		return {
			...super.prepareOpenChange(e, t),
			keyboardOpen: e && hh(t.reason, t.event)
		};
	}
	prepareUnmount() {
		return {
			activeIndex: null,
			openMethod: null,
			scrollUpArrowVisible: !1,
			scrollDownArrowVisible: !1
		};
	}
}, p1 = /*#__PURE__*/ v.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: N,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/clamp.mjs
function m1(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function h1(e, t) {
	if (t <= 0) return 0;
	let n = m1(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/popup/utils.mjs
function g1(e, t) {
	e && Object.assign(e.style, t);
}
function _1(e) {
	return function(e, t) {
		return Math.max(0, e - t);
	}(e.scrollHeight, e.clientHeight);
}
var v1 = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/handleHiddenInputInvalid.mjs
function y1(e) {
	let { style: t } = e.currentTarget;
	t.width = "1px", t.height = "1px";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/filter-provider/SelectFilterProviderContext.mjs
var b1 = /*#__PURE__*/ v.createContext(null);
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/root/SelectRoot.mjs
function x1(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: d = !1, readOnly: f = !1, required: p = !1, modal: m = !0, actionsRef: h, inputRef: g, onOpenChangeComplete: _, items: y, multiple: b = !1, itemToStringLabel: x, itemToStringValue: S, isItemEqualToValue: C = i1, highlightItemOnHover: w = !0, onItemHighlighted: T, children: D, filterable: O = !1, allowEscape: k, resetOnPointerLeave: A } = e, { clearErrors: j } = v.useContext(p1), { setDirty: M, setTouched: I, setFocused: L, validityData: z, setFilled: B, name: ee, disabled: te, validation: ne, validationMode: V, setValidityData: re } = T_(), ie = n1({ id: t }), ae = te || d, H = ee ?? c, [oe, U] = ut({
		controlled: n,
		default: b ? r ?? P : r,
		name: "Select",
		state: "value"
	}), W = v.useRef([]), se = v.useRef([]), ce = v.useRef(null), le = v.useRef(null), ue = v.useRef(0), de = v.useRef(null), G = v.useRef([]), fe = v.useRef(!1), pe = v.useRef(null), me = v.useRef(P), he = v.useRef({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), ge = v.useRef(!1), _e = v.useRef(oe), { store: ve, open: ye } = function(e, t, n) {
		let { open: r, defaultOpen: i = !1 } = e, a = Eh((e) => t({
			open: i,
			openProp: r,
			activeTriggerId: null,
			triggerIdProp: void 0
		}, e), fi()), o = Ch(a, e, !1);
		return {
			store: a,
			open: o,
			transitionStatus: wh(a, o, e, !1, n)
		};
	}({
		open: a,
		defaultOpen: o,
		onOpenChange: K((e, t) => {
			s?.(e, t), t.isCanceled || e || t.reason !== "focus-out" && t.reason !== "outside-press" || (I(!0), L(!1), V === "onBlur" && ne.commit(oe));
		}),
		onOpenChangeComplete: _,
		actionsRef: h
	}, (e, t) => new f1({
		...nh(t),
		...e,
		id: ie,
		labelId: void 0,
		modal: m,
		selectionMode: b ? "multiple" : "single",
		disabled: ae,
		readOnly: f,
		required: p,
		highlightItemOnHover: w,
		itemToStringLabel: x,
		itemToStringValue: S,
		isItemEqualToValue: C,
		selectedValue: oe,
		items: y,
		forceMounted: !1,
		openMethod: null,
		instantType: void 0,
		activeIndex: null,
		selectedIndex: null,
		itemRoot: {
			props: F,
			multiple: b,
			disabled: ae,
			readOnly: f,
			isItemEqualToValue: C
		},
		triggerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1,
		keyboardOpen: !1,
		navigateFromSelected: !1,
		inputProps: F,
		highlightedItem: void 0,
		itemValues: P,
		selectionAnchor: oe
	}, {
		...rh(),
		isItemEqualToValue: C,
		setValue: N,
		onItemToggle: N,
		handleScrollArrowVisibility: N,
		syncHighlight: N,
		listRef: W,
		popupRef: ce,
		scrollHandlerRef: le,
		scrollArrowsMountedCountRef: ue,
		valueRef: de,
		valuesRef: G,
		labelsRef: se,
		typingRef: fe,
		selectionRef: he,
		firstItemTextRef: pe,
		itemTextRefsRef: me,
		alignItemWithTriggerActiveRef: ge,
		initialValueRef: _e,
		filterable: O
	}, d1)), { openMethod: be, triggerProps: xe } = eh(ye), Ce = ve.useState("activeIndex"), we = ve.useState("selectedIndex"), Te = ve.useState("keyboardOpen"), Ee = ve.useState("navigateFromSelected"), et = ve.useState("triggerElement"), tt = function(e) {
		let [t, n] = v.useState({
			current: e,
			previous: null
		});
		return Object.is(e, t.current) || n({
			current: e,
			previous: t.current
		}), t.previous;
	}(be), nt = be ?? tt, rt = v.useMemo(() => b && Array.isArray(oe) ? oe.map((e) => d_(e, S)) : d_(oe, S), [
		b,
		oe,
		S
	]), it = b ? "" : rt;
	E_(ya(et), ie, oe, K(() => rt), !ae, c);
	let at = b ? Array.isArray(oe) && oe.length > 0 : oe != null && it !== "";
	q(() => {
		B(at);
	}, [at, B]), Em(oe, () => {
		j(H), M(function(e, t, n) {
			return Array.isArray(e) && Array.isArray(t) ? !r1(e, t, (e, t) => a1(e, t, n)) : e !== t;
		}(oe, z.initialValue, C)), ne.change(oe);
	});
	let ot = K((e, t, n) => {
		i?.(e, t), t.isCanceled || (U(e), n && ve.context.onItemToggle(n.value, t));
	}), st = K((e) => {
		let t = _1(e), n = h1(e.scrollTop, t), r = n > 0, i = n < t;
		ve.set("scrollUpArrowVisible", r), ve.set("scrollDownArrowVisible", i);
	}), ct = bg(ve, {
		enabled: !ae,
		event: "mousedown"
	}), lt = _m(ve), dt = v.useRef(void 0), ft = v.useRef({
		index: null,
		value: void 0
	});
	q(() => ve.context.syncHighlight(), [Ce, ve]);
	let pt = O && !Ee ? null : we, mt = xm(ve, {
		enabled: !ae,
		listRef: W,
		activeIndex: Ce,
		selectedIndex: pt,
		disabledIndices: P,
		virtual: O,
		focusItemOnOpen: O ? Te || pt !== null : void 0,
		loopFocus: O,
		allowEscape: k,
		resetOnPointerLeave: A,
		onNavigate(e, t) {
			(e !== null || ye) && (e !== ve.state.activeIndex && (dt.current = t?.nativeEvent), ve.set("activeIndex", e));
		},
		focusItemOnHover: w
	}), ht = Cm(ve, {
		enabled: !ae && (ye ? !O : !f && !b),
		listRef: se,
		activeIndex: Ce,
		selectedIndex: we,
		disabledIndices: (e) => Eo(W.current[e]),
		onMatch(e, t) {
			ye ? (e !== ve.state.activeIndex && (dt.current = t.nativeEvent), ve.set("activeIndex", e)) : ot(G.current[e], vi(Se));
		},
		onTyping(e) {
			fe.current = e;
		}
	}), gt = v.useMemo(() => {
		if (!O) return mt.reference;
		if (!mt.trigger) return F;
		let { onFocus: e, ...t } = mt.trigger;
		return t;
	}, [
		O,
		mt.reference,
		mt.trigger
	]);
	ve.useSyncedValue("inputProps", O ? mt.reference ?? F : F);
	let _t = v.useMemo(() => R(ht.reference, gt, lt.reference, ct.reference, xe), [
		ct.reference,
		ht.reference,
		gt,
		lt.reference,
		xe
	]), vt = v.useMemo(() => R(rg, O ? F : ht.floating, mt.floating, lt.floating), [
		O,
		ht.floating,
		mt.floating,
		lt.floating
	]), yt = mt.item ?? F, bt = v.useMemo(() => ({
		props: yt,
		multiple: b,
		disabled: ae,
		readOnly: f,
		isItemEqualToValue: C
	}), [
		yt,
		b,
		ae,
		f,
		C
	]);
	ve.useContextCallback("isItemEqualToValue", C), ve.useContextCallback("setValue", ot), ve.useContextCallback("handleScrollArrowVisibility", st), ve.useContextCallback("syncHighlight", function() {
		let e = ve.state.activeIndex, t = e === null ? void 0 : W.current[e];
		if (t?.isConnected === !1) return;
		O && ve.set("highlightedItem", t ?? void 0);
		let n = e === null ? void 0 : G.current[e], r = ft.current;
		if (e !== null && n === void 0 || e === r.index && a1(n, r.value, C)) return;
		let i = dt.current;
		dt.current = void 0, ft.current = {
			index: e,
			value: n
		}, T?.(n, yi(th(i), i, { index: e ?? -1 }));
	}), function(e) {
		let t = v.useRef(!0);
		t.current && (t.current = !1, e());
	}(() => {
		ve.update({
			popupProps: vt,
			activeTriggerProps: _t,
			itemRoot: bt
		});
	}), ve.useSyncedValues({
		id: ie,
		modal: m,
		selectionMode: b ? "multiple" : "single",
		disabled: ae,
		readOnly: f,
		required: p,
		highlightItemOnHover: w,
		selectedValue: oe,
		popupProps: vt,
		activeTriggerProps: _t,
		itemRoot: bt,
		items: y,
		itemToStringLabel: x,
		itemToStringValue: S,
		isItemEqualToValue: C,
		openMethod: nt
	});
	let xt = E(g, ne.inputRef), St = b ? void 0 : H, Ct = v.useMemo(() => !b || !Array.isArray(rt) || !H ? null : rt.map((e) => /*#__PURE__*/ X.jsx("input", {
		type: "hidden",
		form: l,
		name: H,
		value: e,
		disabled: ae
	}, e)), [
		b,
		rt,
		l,
		H,
		ae
	]), wt = v.useMemo(() => ({
		value: oe,
		multiple: b
	}), [oe, b]);
	return /*#__PURE__*/ X.jsxs(p_.Provider, {
		value: ve,
		children: [
			/*#__PURE__*/ X.jsx(m_.Provider, {
				value: wt,
				children: /*#__PURE__*/ X.jsx(h_.Provider, {
					value: ae,
					children: D
				})
			}),
			/*#__PURE__*/ X.jsx("input", {
				...ne.getValidationProps(ae, {
					onFocus() {
						ve.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || ae || f) return;
						let t = e.currentTarget.value, n = vi(Se, e.nativeEvent);
						ve.set("forceMounted", !0), queueMicrotask(function() {
							if (b) return;
							let e = t.toLowerCase(), r = G.current.findIndex((t) => d_(t, S).toLowerCase() === e || u_(t, x).toLowerCase() === e);
							r === -1 && (r = G.current.findIndex((t, n) => se.current[n]?.toLowerCase() === e));
							let i = G.current[r];
							i != null && ot(i, n);
						});
					}
				}),
				id: ie && St == null ? `${ie}-hidden-input` : void 0,
				form: l,
				name: St,
				type: function(e, t, n, r, i) {
					return e || t || n || r || i ? void 0 : "hidden";
				}(re !== N, H, u, p, g),
				autoComplete: u,
				value: it,
				disabled: ae,
				required: p && !(b && at),
				readOnly: f,
				ref: xt,
				style: H ? Ea : eo,
				onInvalid: y1,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			Ct
		]
	});
}
function S1(e) {
	let t = v.useContext(b1);
	return t === null ? /*#__PURE__*/ X.jsx(x1, { ...e }) : /*#__PURE__*/ X.jsx(t.Root, {
		...e,
		filterOptions: t.options
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useStoreIdSetter.mjs
function C1(e, t) {
	return K((n) => {
		let r = typeof n == "function" ? n(e.state[t]) : n;
		e.set(t, r);
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function w1(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = T_(), a = K((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return q(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
var T1 = "data-popup-side", E1 = /*#__PURE__*/ v.createContext(null);
function e0() {
	let e = v.useContext(E1);
	return v.useContext(p_)?.context.filterable ? e : null;
}
function t0() {
	return F;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/trigger/SelectTrigger.mjs
var n0 = 400, r0 = {
	..._e,
	...S_,
	popupSide: (e) => e ? { [T1]: e } : null,
	value: () => null
}, i0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: u, validation: d, state: f, disabled: p } = T_(), { labelId: m } = t1(), h = g_(), g = h.useState("readOnly"), _ = h.useState("required"), y = v.useContext(h_), b = p || y || a, x = h.useState("open"), S = h.useState("mounted"), C = h.useState("selectedValue"), w = h.useState("triggerProps", !0), T = h.useState("positionerElement"), E = h.useState("listElement"), D = h.useState("popupSide"), O = h.useState("id"), k = h.useState("labelId"), A = h.useState("hasSelectedValue"), j = S && T ? D : null, M = i ?? O, P = function(e, t) {
		return e ?? t;
	}(m, k);
	n1({ id: i });
	let F = ya(T), I = v.useRef(null), L = w1(b, I), { getButtonProps: z, buttonRef: B } = ei({
		disabled: b,
		native: o
	}), ee = h.useStateSetter("triggerElement"), te = Ca(), ne = Ca(), V = v.useRef(N);
	v.useEffect(() => {
		if (x) return ne.start(n0, () => {
			h.context.selectionRef.current.allowUnselectedMouseUp = !0, h.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ne.clear(), V.current();
		};
		h.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		};
	}, [
		x,
		h,
		ne
	]);
	let re = (e0()?.useTriggerProps ?? t0)(), ie = R(w, {
		id: M,
		role: "combobox",
		"aria-expanded": x,
		"aria-haspopup": "listbox",
		"aria-controls": x ? E?.id ?? wr(T)?.id : void 0,
		"aria-labelledby": P,
		"aria-readonly": g || void 0,
		"aria-required": _ || void 0,
		tabIndex: b ? -1 : 0,
		onFocus(e) {
			L(!0), x && h.context.alignItemWithTriggerActiveRef.current && h.setOpen(!1, vi(Se, e.nativeEvent)), te.start(0, () => {
				h.set("forceMounted", !0);
			});
		},
		onBlur(e) {
			Y(T, e.relatedTarget) || (l(!0), L(!1), u === "onBlur" && d.commit(C));
		},
		onMouseDown(e) {
			if (x) return;
			let t = J(e.currentTarget);
			V.current(), V.current = Z(t, "mouseup", function(e) {
				if (!I.current) return;
				let t = dr(e);
				Y(I.current, t) || Y(F.current, t) || wg(e, I.current) || h.setOpen(!1, vi(ot, e));
			}, { once: !0 });
		}
	}, re, c, z), ae = d.getValidationProps(b, ie);
	ae.role = "combobox";
	let oe = {
		...f,
		open: x,
		disabled: b,
		value: C,
		readOnly: g,
		popupSide: j,
		placeholder: !A
	};
	return H("button", e, {
		ref: [
			t,
			I,
			B,
			ee
		],
		state: oe,
		stateAttributesMapping: r0,
		props: ae
	});
}), a0 = { value: () => null }, o0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = g_(), l = c.useState("selectedValue"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? function(e, t, n) {
		let r = [];
		return e.forEach((e, i) => {
			i > 0 && r.push(", "), r.push(/*#__PURE__*/ X.jsx(v.Fragment, { children: f_(e, t, n) }, i));
		}), r;
	}(l, u, d) : f_(l, u, d)), H("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: a0
	});
}), s0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return H("span", e, {
		state: { open: g_().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: ge
	});
}), c0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = g_(), r = n.useState("mounted"), i = n.useState("forceMounted");
	return r || i ? /*#__PURE__*/ X.jsx(Cc, {
		ref: t,
		...e
	}) : null;
}), l0 = /*#__PURE__*/ v.createContext(void 0);
function u0() {
	let e = v.useContext(l0);
	if (!e) throw Error(_(59));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
var d0 = { position: "fixed" }, f0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u, collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m, alignItemWithTrigger: h = !0, collisionAvoidance: g = mc, style: _, ...y } = e, b = g_(), x = __(), { filterable: S } = b.context, C = !S && h, w = b.useState("open"), T = b.useState("mounted"), E = b.useState("modal"), D = b.useState("openMethod"), O = b.useState("instantType"), k = b.useState("positionerElement"), A = b.useState("triggerElement"), j = b.useState("transitionStatus"), [M, N] = v.useState(C), F = T && M && D !== "touch";
	!T && M !== C && N(C), v.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => F), dm((F || E) && w, D === "touch", k, A);
	let I = Sp({
		anchor: n,
		interactionStore: b,
		positionMethod: a,
		mounted: T,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m ?? F,
		collisionAvoidance: g,
		keepMounted: !0
	}), L = F ? "none" : I.side, R = F ? d0 : I.positionerStyles, z = {
		open: w,
		side: L,
		align: I.align,
		anchorHidden: I.anchorHidden,
		instant: O
	};
	q(() => {
		b.set("popupSide", I.side);
	}, [b, I.side]);
	let B = wp(e, z, {
		styles: R,
		transitionStatus: j,
		props: y,
		refs: [t, b.useStateSetter("positionerElement")],
		hidden: !T,
		inert: !w
	}), { valuesRef: ee, itemTextRefsRef: te } = b.context, ne = b.useStateSetter("itemValues"), V = v.useRef(P), re = K((e) => {
		let t = b.state.itemValues, n = V.current, r = [...e.keys()];
		V.current = r;
		let i = n.length !== r.length || r.some((e, t) => e !== n[t]), a = [...e.values()], o = a.map((e) => e.value), s = a.map((e) => e.textRef), { value: c, multiple: l } = x, { isItemEqualToValue: u } = b.context, d = (e, n) => n >= t.length || !a1(e, t[n], u), f = t.length !== o.length || o.some(d), p = o.some((e, t) => d(e, t) && c1([e], c, u, l) !== null);
		if (ee.current = o, te.current = s, p ? b.update({
			itemValues: o,
			selectionAnchor: c
		}) : f && ne(o), b.context.syncHighlight(), !S) {
			if (i && n.length !== 0) {
				let e = vi(Se), t = (e) => o1(o, e, u) !== -1;
				if (!l && c != null && !t(c)) {
					let n = b.context.initialValueRef.current, r = n != null && t(n) ? n : null;
					b.context.setValue(r, e);
				}
				if (l && Array.isArray(c)) {
					let n = c.filter(t);
					n.length !== c.length && b.context.setValue(n, e);
				}
			}
			if (i && w && F) {
				b.update({
					scrollUpArrowVisible: !1,
					scrollDownArrowVisible: !1
				});
				let e = { height: "" };
				g1(k, e), g1(b.context.popupRef.current, e);
			}
		}
	});
	q(() => () => {
		ee.current = P, te.current = P, V.current = P, ne(P);
	}, [
		ee,
		te,
		ne
	]);
	let ie = v.useMemo(() => ({
		...I,
		side: L,
		alignItemWithTriggerActive: F,
		setControlledAlignItemWithTrigger: N
	}), [
		I,
		L,
		F,
		N
	]);
	return /*#__PURE__*/ X.jsx(bu, {
		elementsRef: b.context.listRef,
		labelsRef: b.context.labelsRef,
		onMapChange: re,
		children: /*#__PURE__*/ X.jsxs(l0.Provider, {
			value: ie,
			children: [T && E && /*#__PURE__*/ X.jsx(xu, {
				inert: eu(!w),
				cutout: A
			}), B]
		})
	});
}), p0 = "base-ui-disable-scrollbar", m0 = `.${p0}{scrollbar-width:none}@supports not (scrollbar-width:none){.${p0}::-webkit-scrollbar{display:none}}`, h0 = "@supports (-webkit-backdrop-filter:none){@layer{.base-ui-scroll-area-content{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}", g0 = {
	className: p0,
	getElement(e) {
		return /*#__PURE__*/ X.jsx("style", {
			nonce: e,
			href: p0,
			precedence: "base-ui:low",
			children: m0 + h0
		});
	}
}, _0 = /*#__PURE__*/ v.createContext(void 0), v0 = { disableStyleElements: !1 }, y0 = "--transform-origin", b0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = g_(), l = c.useState("multiple"), u = c.useState("readOnly"), d = c.useState("highlightItemOnHover"), { side: f, align: p, alignItemWithTriggerActive: m, isPositioned: h, setControlledAlignItemWithTrigger: g } = u0(), _ = gl(!0) != null, y = wf(), { nonce: b, disableStyleElements: x } = v.useContext(_0) ?? v0, S = c.useState("id"), C = c.useState("open"), w = c.useState("openMethod"), T = c.useState("instantType"), E = c.useState("mounted"), D = c.useState("popupProps"), O = c.useState("transitionStatus"), k = c.useState("triggerElement"), A = c.useState("positionerElement"), j = c.useState("listElement"), M = v.useRef(!1), N = v.useRef(!1), P = v.useRef({}), F = Ei(), I = K((e) => {
		if (!A || !c.context.popupRef.current || !N.current) return;
		let t = A.style.top === "0px", n = A.style.bottom === "0px";
		if (M.current || !m || !t && !n) {
			c.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = C0(A), i = A.getBoundingClientRect().height / r.y, a = J(A), o = vt(A), s = o.getComputedStyle(A), l = parseFloat(s.marginTop), u = parseFloat(s.marginBottom), d = S0(o.getComputedStyle(c.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, h = _1(e), g = null, _ = (e) => {
			A.style.height = `${e}px`;
		}, v = t ? h - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = m1(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? h : 0, f - (i + n) <= 1 && (M.current = !0), c.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? 1e400 : 0 : n && p < h && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = m1(g, 0, _1(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (M.current = !0), c.context.handleScrollArrowVisibility(e);
	});
	v.useImperativeHandle(c.context.scrollHandlerRef, () => I, [I]), ca({
		open: C,
		ref: c.context.popupRef,
		onComplete() {
			C && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let L = {
		open: C,
		transitionStatus: O,
		side: f,
		align: p,
		instant: T
	};
	q(() => {
		A && c.context.popupRef.current && !Object.keys(P.current).length && (P.current = {
			top: A.style.top || "0",
			left: A.style.left || "0",
			right: A.style.right,
			height: A.style.height,
			bottom: A.style.bottom,
			minHeight: A.style.minHeight,
			maxHeight: A.style.maxHeight,
			marginTop: A.style.marginTop,
			marginBottom: A.style.marginBottom
		});
	}, [c, A]), q(() => {
		C || m || (N.current = !1, M.current = !1, g1(A, P.current));
	}, [
		C,
		m,
		A
	]), q(() => {
		let e = c.context.popupRef.current;
		if (!C || !k || !A || !e || m && !h || c.state.transitionStatus === "ending") return;
		if (N.current = !0, e.style.removeProperty(y0), !m) {
			F.request(() => c.context.handleScrollArrowVisibility(j || e));
			return;
		}
		let t = E0(e);
		try {
			let { selectedIndex: t } = c.state, n = t === null ? null : c.context.itemTextRefsRef.current[t]?.current ?? null;
			n?.isConnected || (n = !c.select("hasSelectedValue") && c.context.firstItemTextRef.current?.isConnected ? c.context.firstItemTextRef.current : null);
			let r = c.context.valueRef.current, i = vt(A), a = i.getComputedStyle(A), o = i.getComputedStyle(e), s = J(k), l = C0(k), u = w0(k.getBoundingClientRect(), l), f = w0(A.getBoundingClientRect(), l), p = u.height, m = j || e, h = m.scrollHeight, _ = parseFloat(o.borderBottomWidth), v = parseFloat(a.marginTop) || 10, b = parseFloat(a.marginBottom) || 10, x = parseFloat(a.minHeight) || 100, S = S0(o), C = s.documentElement.clientHeight - v - b, w = s.documentElement.clientWidth, T = C - u.bottom + p, E, D = y === "rtl" ? u.right - f.width : u.left, O = 0;
			if (n && r) {
				let e = w0(r.getBoundingClientRect(), l);
				E = w0(n.getBoundingClientRect(), l), D = f.left + (y === "rtl" ? e.right - E.right : e.left - E.left);
				let t = e.top - u.top + e.height / 2;
				O = E.top - f.top + E.height / 2 - t;
			}
			let N = T + O + b + _, F = Math.min(C, N), I = C - v - b, L = N - F, R = w - 5;
			A.style.left = `${m1(D, 5, R - f.width)}px`, A.style.height = `${F}px`, A.style.maxHeight = "none", A.style.marginTop = `${v}px`, A.style.marginBottom = `${b}px`, e.style.height = "100%";
			let z = _1(m), B = L >= z - 1;
			B && (F = Math.min(C, f.height) - (L - z));
			let ee = u.top < 20 || u.bottom > C - 20 || Math.ceil(F) + 1 < Math.min(h, x), te = (i.visualViewport?.scale ?? 1) !== 1 && or;
			if (ee || te) {
				g1(A, P.current), g(!1);
				return;
			}
			let ne = Math.max(x, F);
			if (B) {
				let e = Math.max(0, C - N);
				A.style.top = f.height >= I ? "0" : `${e}px`, A.style.height = `${F}px`, m.scrollTop = _1(m);
			} else A.style.bottom = "0", m.scrollTop = L;
			if (E) {
				let t = f.top, n = f.height, r = E.top + E.height / 2, i = m1(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(y0, `50% ${i}%`);
			}
			(ne === C || F >= S) && (M.current = !0), c.context.handleScrollArrowVisibility(m), d && c.state.selectedIndex === null && c.state.activeIndex === null && c.context.listRef.current[0] != null && c.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		c,
		C,
		A,
		k,
		m,
		g,
		F,
		j,
		d,
		y,
		h
	]), v.useEffect(() => !m || !A || !C ? void 0 : Z(vt(A), "resize", function(e) {
		c.setOpen(!1, vi(lt, e));
	}), [
		c,
		m,
		A,
		C
	]);
	let R = {
		...j ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": l || void 0,
			"aria-readonly": u || void 0,
			id: `${S}-list`
		},
		onKeyDown(e) {
			_ && _l.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			j || I(e.currentTarget);
		},
		...m && { style: j ? { height: "100%" } : v1 },
		className: !j && m ? g0.className : void 0
	}, z = H("div", e, {
		ref: [
			t,
			c.context.popupRef,
			c.useStateSetter("popupElement")
		],
		state: L,
		stateAttributesMapping: ye,
		props: [
			D,
			R,
			Q(O),
			s
		]
	});
	return /*#__PURE__*/ X.jsxs(v.Fragment, { children: [!x && g0.getElement(b), /*#__PURE__*/ X.jsx(al, {
		store: c,
		modal: !1,
		disabled: !E,
		openInteractionType: w,
		initialFocus: o,
		returnFocus: a,
		restoreFocus: !0,
		previousFocusableElement: k,
		children: z
	})] });
}), x0 = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = e0()?.Popup ?? b0;
	return /*#__PURE__*/ X.jsx(n, {
		...e,
		ref: t
	});
});
function S0(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || 1e400;
}
function C0(e) {
	return Td.getScale(e);
}
function w0(e, t) {
	return To({
		x: e.x / t.x,
		y: e.y / t.y,
		width: e.width / t.x,
		height: e.height / t.y
	});
}
var T0 = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function E0(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of T0) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of T0) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/list/SelectList.mjs
var ev = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = g_(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = u0(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: v1 },
		className: u && d !== "touch" ? g0.className : void 0
	};
	return H("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
}), tv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = e0()?.List ?? ev;
	return /*#__PURE__*/ X.jsx(n, {
		...e,
		ref: t
	});
}), nv = /*#__PURE__*/ v.createContext(void 0);
function rv() {
	let e = v.useContext(nv);
	if (!e) throw Error(_(57));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/select/item/SelectItem.mjs
var iv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = v.useRef(null), d = hi({
		guess: !0,
		label: o,
		textRef: u,
		metadata: v.useMemo(() => ({
			value: a,
			textRef: u
		}), [a])
	}), f = g_(), { props: p, multiple: m, disabled: h, readOnly: g, isItemEqualToValue: _ } = f.useState("itemRoot"), y = h || s, b = f.useState("isActive", d.index), x = f.useState("isActiveWhileOpen", d.index), S = f.useState("isSelected", a), C = d.index, w = v.useRef(null), T = v.useRef("mouse"), E = v.useRef(!1), { getButtonProps: D, buttonRef: O } = ei({
		disabled: y,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), k = {
		disabled: y,
		selected: S,
		highlighted: b
	};
	function A(e) {
		if (h || g) return;
		let t = f.state.selectedValue;
		if (m) {
			let n = Array.isArray(t) ? t : [], r = S ? function(e, t, n) {
				return e.filter((e) => !a1(t, e, n));
			}(n, a, _) : [...n, a];
			f.context.setValue(r, vi(Ee, e), { value: a });
		} else f.context.setValue(a, vi(Ee, e)), f.setOpen(!1, vi(Ee, e));
	}
	function j() {
		f.context.selectionRef.current.dragY = 0;
	}
	let M = {
		role: "option",
		"aria-selected": S,
		tabIndex: x ? 0 : -1,
		onKeyDown(e) {
			f.set("activeIndex", C), e.key === " " && f.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = T.current !== "touch", n = e.nativeEvent.pointerType, r = t && ro(e.nativeEvent) && (n !== void 0 || b), i = !f.context.filterable && t && !r && !E.current;
			E.current = !1, y || i || A(e.nativeEvent);
		},
		onPointerEnter(e) {
			T.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = f.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			T.current = e.pointerType, E.current = !0, j();
		},
		onMouseUp(e) {
			if (j(), y || T.current === "touch" || E.current) return;
			let t = f.context.selectionRef.current;
			(S ? t.allowSelectedMouseUp : t.allowUnselectedMouseUp) && (E.current = !0, f.context.filterable || w.current?.focus({ preventScroll: !0 }), w.current && Er(w.current, e, {
				detail: 1,
				pointerType: "mouse"
			}), E.current = !1);
		}
	}, N = H("div", e, {
		ref: [
			O,
			t,
			d.ref,
			w
		],
		state: k,
		props: [
			p,
			M,
			l,
			D
		]
	}), P = v.useMemo(() => ({
		selected: S,
		index: C,
		textRef: u
	}), [
		S,
		C,
		u
	]);
	return /*#__PURE__*/ X.jsx(nv.Provider, {
		value: P,
		children: N
	});
}), av = /*#__PURE__*/ v.memo(/*#__PURE__*/ v.forwardRef(function(e, t) {
	let n = e0()?.Item ?? iv;
	return /*#__PURE__*/ X.jsx(n, {
		...e,
		ref: t
	});
})), ov = /*#__PURE__*/ v.memo(/*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, keepMounted: a, selected: o, ...s } = e, c = v.useRef(null), { transitionStatus: l, setMounted: u } = ea(o), d = H("span", e, {
		ref: [t, c],
		state: {
			selected: o,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, s],
		stateAttributesMapping: ue
	});
	return ca({
		batch: !0,
		enabled: !o,
		open: o,
		ref: c,
		onComplete() {
			o || u(!1);
		}
	}), d;
})), sv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { selected: n } = rv();
	return e.keepMounted || n ? /*#__PURE__*/ X.jsx(ov, {
		...e,
		selected: n,
		ref: t
	}) : null;
}), cv = /*#__PURE__*/ v.memo(/*#__PURE__*/ v.forwardRef(function(e, t) {
	let { index: n, textRef: r } = rv(), i = g_(), { render: a, className: o, style: s, ...c } = e;
	return H("div", e, {
		ref: [
			v.useCallback((e) => {
				e && n === 0 && (i.context.firstItemTextRef.current = e);
			}, [i, n]),
			t,
			r
		],
		props: c
	});
})), lv = /*#__PURE__*/ v.createContext(void 0);
function uv(e) {
	let t = v.useContext(lv);
	if (!e && t === void 0) throw Error(_(27));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
var dv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = uv(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return H("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: ye,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, o],
		enabled: a || !l
	});
}), fv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, c = uv(), l = c.useState("open"), { getButtonProps: u, buttonRef: d } = ei({
		disabled: a,
		native: o
	});
	return H("button", e, {
		state: { disabled: a },
		ref: [t, d],
		props: [
			{ onClick: function(e) {
				l && c.setOpen(!1, vi(et, e.nativeEvent));
			} },
			s,
			u
		]
	});
}), pv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return H("p", e, {
		ref: t,
		props: [{ id: ma(e, C1(uv(), "descriptionElementId")) }, o]
	});
}), mv = /*#__PURE__*/ v.createContext(void 0);
function hv() {
	let e = v.useContext(mv);
	if (e === void 0) throw Error(_(26));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var gv = "--nested-dialogs", _v = "data-nested-dialog-open", vv = {
	...ye,
	nestedDialogOpen(e) {
		return e ? { [_v]: "" } : null;
	}
}, yv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, id: s, ...c } = e, l = uv(), u = function() {
		let e = v.useContext(y) != null;
		return function(t) {
			_l.has(t.key) && (e || ur(t.currentTarget, "[data-base-ui-composite-root]")) && t.stopPropagation();
		};
	}(), d = l.useState("descriptionElementId"), f = l.useState("disablePointerDismissal"), p = l.useState("popupProps"), m = l.useState("modal"), h = l.useState("mounted"), g = l.useState("nested"), _ = l.useState("nestedOpenDialogCount"), b = l.useState("open"), x = l.useState("openMethod"), S = l.useState("titleElementId"), C = l.useState("transitionStatus"), w = l.useState("role"), T = l.useState("defaultPopupId");
	hv(), ca({
		open: b,
		ref: l.context.popupRef,
		onComplete() {
			b && l.context.onOpenChangeComplete?.(!0);
		}
	});
	let E = o === void 0 ? function(e) {
		return (t) => t !== "touch" || e.current;
	}(l.context.popupRef) : o, D = _ > 0, O = l.useStateSetter("popupElement"), k = H("div", e, {
		state: {
			open: b,
			nested: g,
			transitionStatus: C,
			nestedDialogOpen: D
		},
		props: [
			p,
			{
				id: s ?? T,
				"aria-labelledby": S,
				"aria-describedby": d,
				role: w,
				...rg,
				hidden: !h,
				onKeyDown: u,
				style: { [gv]: _ }
			},
			c
		],
		ref: [
			t,
			l.context.popupRef,
			O
		],
		stateAttributesMapping: vv
	});
	return /*#__PURE__*/ X.jsx(al, {
		store: l,
		openInteractionType: x,
		disabled: !h,
		closeOnFocusOut: !f,
		initialFocus: E,
		returnFocus: a,
		modal: m !== !1,
		restoreFocus: "popup",
		children: k
	});
}), bv = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = uv(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return !a && !n ? null : /*#__PURE__*/ X.jsx(mv.Provider, {
		value: n,
		children: /*#__PURE__*/ X.jsxs(Cc, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ X.jsx(xu, {
				ref: i.context.internalBackdropRef,
				inert: eu(!s)
			}), e.children]
		})
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function xv({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("mounted"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), [c, l] = v.useState(0), [u, d] = v.useState(0), f = c === 0, p = _m(e, {
		outsidePressEvent() {
			return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
				mouse: o === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(t) {
			if (!e.context.outsidePressEnabledRef.current || "button" in t && t.button !== 0) return !1;
			if ("touches" in t) {
				if (t.type === "touchend") {
					if (t.changedTouches.length !== 1 || t.touches.length !== 0) return !1;
				} else if (t.touches.length !== 1) return !1;
			}
			let n = dr(t);
			if (f && !a) {
				if (o) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || Y(n, s) && !(xt(n) && n.hasAttribute("data-base-ui-portal")) : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: f
	});
	return lm(r && o === !0, s), e.useContextCallback("onNestedDialogOpen", (t, n) => {
		(e.select("open") || e.select("mounted")) && (l(t), d(n));
	}), q(() => {
		!r && !i && (l(0), d(0));
	}, [r, i]), q(() => {
		if (r) return t?.onNestedDialogOpen?.(c + 1, u + +!!n), () => t?.onNestedDialogOpen?.(0, 0);
	}, [
		n,
		r,
		c,
		u,
		t
	]), sg(e, {
		activeTriggerProps: p.reference,
		inactiveTriggerProps: p.trigger,
		popupProps: p.floating,
		nestedOpenDialogCount: c,
		nestedOpenDrawerCount: u
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var Sv = {
	...lh,
	modal: (e) => e.modal,
	nested: (e) => e.nested,
	nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
	nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
	disablePointerDismissal: (e) => e.disablePointerDismissal,
	openMethod: (e) => e.openMethod,
	descriptionElementId: (e) => e.descriptionElementId,
	titleElementId: (e) => e.titleElementId,
	viewportElement: (e) => e.viewportElement,
	role: (e) => e.role,
	positionerElement: (e) => e.popupElement
}, Cv = class extends fh {
	constructor(e, t) {
		super(wv(e, t), Tv(), Sv);
	}
};
function wv(e, t) {
	return {
		...nh(t),
		modal: !0,
		disablePointerDismissal: !1,
		viewportElement: null,
		descriptionElementId: void 0,
		titleElementId: void 0,
		openMethod: null,
		nested: !1,
		nestedOpenDialogCount: 0,
		nestedOpenDrawerCount: 0,
		role: "dialog",
		...e
	};
}
function Tv() {
	return {
		...rh(),
		backdropRef: /*#__PURE__*/ v.createRef(),
		internalBackdropRef: /*#__PURE__*/ v.createRef(),
		outsidePressEnabledRef: { current: !0 }
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
function Ev(e, t) {
	let { children: n, disablePointerDismissal: r = !1, modal: i = !0, handle: a } = t, o = e === "drawer", s = e === "alert-dialog", c = s ? !0 : i, l = s || r, u = s ? "alertdialog" : "dialog", d = uv(!0), f = {
		modal: c,
		disablePointerDismissal: l,
		nested: d != null,
		role: u
	}, { store: p, open: m, mounted: h, payload: g } = xh(t, (e, t) => new Cv({
		...e,
		...f
	}, t));
	p.useSyncedValues(f), function(e, t) {
		q(() => {
			t || e.set("openMethod", null);
		}, [t, e]), q(() => () => {
			e.set("openMethod", null);
		}, [e]);
	}(p, m);
	let _ = m || h || a != null;
	return /*#__PURE__*/ X.jsx(lv.Provider, {
		value: p,
		children: Th({
			store: p,
			handle: a,
			interactions: _ && /*#__PURE__*/ X.jsx(xv, {
				store: p,
				parentContext: d?.context,
				isDrawer: o
			}),
			children: n,
			payload: g
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/root/DialogRoot.mjs
var ey = lp(function(e) {
	return Ev("dialog", e);
}), ty = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = hv(), c = uv(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return H("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: vv,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
}), ny = /*#__PURE__*/ v.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return H("h2", e, {
		ref: t,
		props: [{ id: ma(e, C1(uv(), "titleElementId")) }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function ry(e) {
	return Ev("alert-dialog", e);
}
// design/air/collection-model.ts
var iy = g();
function ay(e = 5) {
	let t = [
		"A little more room.",
		"Morning light",
		"Quiet blue",
		"Notes for a slower Sunday — the complete, unabridged title",
		"Paper"
	], n = [
		"Text",
		"Image",
		"Shape",
		"Text",
		"Shape"
	];
	return {
		history: [{
			label: "Original layers",
			rows: Array.from({ length: e }, (e, r) => ({
				id: `layer-${r + 1}`,
				name: t[r] ?? `Study layer ${r + 1}`,
				kind: n[r % 5],
				visible: !0
			}))
		}],
		cursor: 0,
		selected: []
	};
}
function oy(e, t) {
	if (t.type === "reset") return ay(t.count);
	let n = e.history[e.cursor].rows;
	if (t.type === "select") {
		let r = new Set(n.map((e) => e.id)), i = new Set(e.selected);
		for (let e of t.ids) t.checked && r.has(e) ? i.add(e) : i.delete(e);
		return {
			...e,
			selected: [...i]
		};
	}
	if (t.type === "jump") {
		if (t.cursor < 0 || t.cursor >= e.history.length) return e;
		let n = new Set(e.history[t.cursor].rows.map((e) => e.id));
		return {
			...e,
			cursor: t.cursor,
			selected: e.selected.filter((e) => n.has(e))
		};
	}
	let r = n, i = "";
	if (t.type === "remove") {
		let a = new Set(t.ids);
		if ((r = n.filter((e) => !a.has(e.id))).length === n.length) return e;
		i = `Removed ${n.length - r.length} ${n.length - r.length === 1 ? "layer" : "layers"}`;
	} else {
		let a = n.findIndex((e) => e.id === t.id);
		if (a < 0) return e;
		let o = n[a];
		if (t.type === "rename") {
			let a = t.name.trim();
			if (!a || a.length > 160 || a === o.name) return e;
			r = n.map((e) => e.id === o.id ? {
				...e,
				name: a
			} : e), i = `Renamed ${a}`;
		} else if (t.type === "visibility") r = n.map((e) => e.id === o.id ? {
			...e,
			visible: !e.visible
		} : e), i = `${o.visible ? "Hid" : "Showed"} ${o.name}`;
		else if (t.type === "move") {
			let s = t.edge === "top" ? 0 : t.edge === "bottom" ? n.length - 1 : Math.max(0, Math.min(n.length - 1, a + (t.edge === "up" ? -1 : 1)));
			if (s === a) return e;
			(r = [...n]).splice(a, 1), r.splice(s, 0, o), i = `Moved ${o.name} to position ${s + 1}`;
		}
	}
	let a = [...e.history.slice(0, e.cursor + 1), {
		label: i,
		rows: r
	}];
	return {
		history: a,
		cursor: a.length - 1,
		selected: e.selected.filter((e) => r.some((t) => t.id === e))
	};
}
// design/air/collections.tsx
var sy = {
	sideOffset: 8,
	collisionPadding: 16,
	positionMethod: "fixed"
}, cy = [
	"All layers",
	"Text",
	"Image",
	"Shape"
], ly = cy.map((e) => ({
	value: e,
	label: e
}));
function uy({ type: e }) {
	return /* @__PURE__ */ X.jsx("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: e === "more" ? /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
			/* @__PURE__ */ X.jsx("circle", {
				cx: "5",
				cy: "12",
				r: "1"
			}),
			/* @__PURE__ */ X.jsx("circle", {
				cx: "12",
				cy: "12",
				r: "1"
			}),
			/* @__PURE__ */ X.jsx("circle", {
				cx: "19",
				cy: "12",
				r: "1"
			})
		] }) : e === "eye" ? /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z" }), /* @__PURE__ */ X.jsx("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		})] }) : /* @__PURE__ */ X.jsx("path", { d: e === "down" ? "m6 9 6 6 6-6" : e === "right" ? "m9 6 6 6-6 6" : "m5 12 4 4L19 6" })
	});
}
function dy({ focusOnMount: e }) {
	let [t, n] = v.useReducer(oy, void 0, () => ay()), [r, i] = v.useState(""), [a, o] = v.useState("All layers"), [s, c] = v.useState("Local layer study. No files are changed."), [l, u] = v.useState(null), [d, f] = v.useState(""), [p, m] = v.useState(!1), [h, g] = v.useState(!1), [_, y] = v.useState(!1), b = v.useRef(null), x = v.useRef(null), S = v.useRef(null), C = v.useRef(null), w = v.useRef(null), T = v.useRef(null), E = v.useRef(null), D = v.useRef(!1), O = v.useRef(!1), k = v.useRef(!1), A = t.history[t.cursor].rows, j = A.filter((e) => (a === "All layers" || e.kind === a) && e.name.toLocaleLowerCase().includes(r.trim().toLocaleLowerCase())), M = j.filter((e) => t.selected.includes(e.id)).length, N = !!r.trim() || a !== "All layers";
	v.useLayoutEffect(() => {
		b.current && (b.current.indeterminate = M > 0 && M < j.length);
	}, [M, j.length]), v.useLayoutEffect(() => {
		k.current &&= (w.current?.focus(), !1);
	}, [t.cursor]);
	function P(e) {
		let r = oy(t, e);
		e.type === "remove" && r !== t && (k.current = !0), n(e), r !== t && c(e.type === "jump" ? `Viewing: ${r.history[r.cursor].label}.` : `${r.history[r.cursor].label}. Undo is available.`);
	}
	function F(e) {
		n({
			type: "reset",
			count: e
		}), i(""), o("All layers"), c(`${e} sample layers loaded. The local study history was reset.`);
	}
	return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
		/* @__PURE__ */ X.jsxs("div", {
			className: "air-collection-layout",
			children: [/* @__PURE__ */ X.jsxs("section", {
				"aria-labelledby": "air-layers-title",
				children: [
					/* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-heading",
						children: [/* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx("h2", {
							id: "air-layers-title",
							children: "Layers"
						}), /* @__PURE__ */ X.jsx("p", {
							className: "air-help",
							children: "Topmost first. Every move can be undone."
						})] }), /* @__PURE__ */ X.jsxs("span", {
							className: "air-collection-count",
							children: [A.length, " total"]
						})]
					}),
					/* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-filters",
						children: [/* @__PURE__ */ X.jsxs("label", {
							className: "air-label",
							children: ["Find a layer", /* @__PURE__ */ X.jsx("input", {
								className: "air-field",
								type: "search",
								name: "layer-search",
								ref: T,
								autoFocus: e,
								placeholder: "Search by name…",
								value: r,
								onChange: (e) => i(e.target.value)
							})]
						}), /* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx("label", {
							className: "air-label",
							id: "air-kind-label",
							children: "Show"
						}), /* @__PURE__ */ X.jsxs(S1, {
							value: a,
							onValueChange: (e) => {
								e && o(e);
							},
							items: ly,
							children: [/* @__PURE__ */ X.jsxs(i0, {
								className: "air-field air-select-trigger",
								"aria-labelledby": "air-kind-label",
								id: "air-kind",
								children: [/* @__PURE__ */ X.jsx(o0, {}), /* @__PURE__ */ X.jsx(s0, {
									className: "air-select-icon",
									children: /* @__PURE__ */ X.jsx(uy, { type: "down" })
								})]
							}), /* @__PURE__ */ X.jsx(c0, { children: /* @__PURE__ */ X.jsx(f0, {
								...sy,
								className: "air-floating-positioner",
								align: "start",
								alignItemWithTrigger: !1,
								children: /* @__PURE__ */ X.jsx(x0, {
									className: "air-menu air-select-popup",
									children: /* @__PURE__ */ X.jsx(tv, { children: cy.map((e) => /* @__PURE__ */ X.jsxs(av, {
										className: "air-menu-item",
										value: e,
										children: [/* @__PURE__ */ X.jsx(cv, { children: e }), /* @__PURE__ */ X.jsx(sv, {
											className: "air-menu-check",
											children: /* @__PURE__ */ X.jsx(uy, { type: "check" })
										})]
									}, e)) })
								})
							}) })]
						})] })]
					}),
					/* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-selection",
						children: [/* @__PURE__ */ X.jsxs("label", {
							className: "air-check-label",
							children: [/* @__PURE__ */ X.jsx("input", {
								ref: b,
								className: "air-check",
								type: "checkbox",
								checked: j.length > 0 && M === j.length,
								disabled: !j.length,
								onChange: (e) => n({
									type: "select",
									ids: j.map((e) => e.id),
									checked: e.target.checked
								})
							}), "Select visible"]
						}), /* @__PURE__ */ X.jsxs("p", {
							className: "air-help",
							role: "status",
							children: [
								t.selected.length,
								" selected",
								t.selected.length > M ? ` · ${t.selected.length - M} outside this view` : ""
							]
						})]
					}),
					/* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-actions",
						children: [
							/* @__PURE__ */ X.jsx("button", {
								className: "air-button",
								disabled: !t.selected.length,
								onClick: () => {
									n({
										type: "select",
										ids: t.selected,
										checked: !1
									}), j.length ? b.current?.focus() : T.current?.focus();
								},
								children: "Clear selection"
							}),
							/* @__PURE__ */ X.jsxs("button", {
								className: "air-button",
								disabled: !t.selected.length,
								onClick: () => {
									P({
										type: "remove",
										ids: t.selected
									});
								},
								children: [
									"Remove selected (",
									t.selected.length,
									")"
								]
							}),
							N && /* @__PURE__ */ X.jsx("button", {
								className: "air-button air-button--quiet",
								onClick: () => {
									i(""), o("All layers"), T.current?.focus();
								},
								children: "Clear filters"
							})
						]
					}),
					N && /* @__PURE__ */ X.jsxs("p", {
						className: "air-help",
						children: [j.length, " matching layers. Clear filters to change the stacking order."]
					}),
					/* @__PURE__ */ X.jsx("ul", {
						className: "air-collection-list",
						"aria-label": "Layer stack",
						"data-long": A.length > 50,
						children: j.map((e) => {
							let r = A.findIndex((t) => t.id === e.id);
							return /* @__PURE__ */ X.jsxs("li", {
								className: "air-collection-row",
								"data-selected": t.selected.includes(e.id),
								children: [/* @__PURE__ */ X.jsxs("label", {
									className: "air-collection-choice",
									children: [
										/* @__PURE__ */ X.jsx("input", {
											className: "air-check",
											type: "checkbox",
											checked: t.selected.includes(e.id),
											onChange: (t) => n({
												type: "select",
												ids: [e.id],
												checked: t.target.checked
											})
										}),
										/* @__PURE__ */ X.jsx("span", {
											className: "air-layer-mark",
											"data-kind": e.kind,
											"aria-hidden": "true",
											children: e.kind === "Text" ? "Aa" : e.kind === "Image" ? /* @__PURE__ */ X.jsx(uy, { type: "eye" }) : "◯"
										}),
										/* @__PURE__ */ X.jsxs("span", {
											className: "air-collection-name",
											children: [/* @__PURE__ */ X.jsx("span", { children: e.name }), /* @__PURE__ */ X.jsxs("span", {
												className: "air-help",
												children: [
													e.kind,
													" · ",
													e.visible ? "Visible" : "Hidden"
												]
											})]
										})
									]
								}), /* @__PURE__ */ X.jsxs("div", {
									className: "air-collection-row-actions",
									children: [/* @__PURE__ */ X.jsx("button", {
										className: "air-icon-button air-button--quiet",
										"aria-label": `${e.visible ? "Hide" : "Show"} ${e.name}`,
										onClick: () => P({
											type: "visibility",
											id: e.id
										}),
										children: /* @__PURE__ */ X.jsx(uy, { type: "eye" })
									}), /* @__PURE__ */ X.jsxs(ug, { children: [/* @__PURE__ */ X.jsx(n_, {
										className: "air-icon-button air-button--quiet",
										"aria-label": `Actions for ${e.name}`,
										id: `actions-${e.id}`,
										children: /* @__PURE__ */ X.jsx(uy, { type: "more" })
									}), /* @__PURE__ */ X.jsx(El, { children: /* @__PURE__ */ X.jsx(fm, {
										...sy,
										className: "air-floating-positioner",
										align: "end",
										children: /* @__PURE__ */ X.jsx(Cl, {
											className: "air-menu",
											finalFocus: () => D.current ? !1 : document.getElementById(`actions-${e.id}`) ?? w.current,
											children: /* @__PURE__ */ X.jsxs(fa, { children: [
												/* @__PURE__ */ X.jsx(ha, {
													className: "air-menu-label",
													children: "Layer actions"
												}),
												/* @__PURE__ */ X.jsx(_a, {
													className: "air-menu-item",
													onClick: (t) => {
														E.current = document.getElementById(`actions-${e.id}`), D.current = !0, O.current = !1, f(e.name), m(!1), y(t.detail > 0), u(e);
													},
													children: "Rename…"
												}),
												/* @__PURE__ */ X.jsxs(fg, { children: [/* @__PURE__ */ X.jsxs(s_, {
													className: "air-menu-item",
													disabled: N,
													openOnHover: !1,
													children: ["Arrange", /* @__PURE__ */ X.jsx(uy, { type: "right" })]
												}), /* @__PURE__ */ X.jsx(El, { children: /* @__PURE__ */ X.jsx(fm, {
													...sy,
													className: "air-floating-positioner",
													children: /* @__PURE__ */ X.jsx(Cl, {
														className: "air-menu",
														children: [
															["up", "Move up"],
															["down", "Move down"],
															["top", "Move to top"],
															["bottom", "Move to bottom"]
														].map(([t, n]) => /* @__PURE__ */ X.jsx(_a, {
															className: "air-menu-item",
															disabled: t === "up" || t === "top" ? r === 0 : r === A.length - 1,
															onClick: () => P({
																type: "move",
																id: e.id,
																edge: t
															}),
															children: n
														}, t))
													})
												}) })] }),
												/* @__PURE__ */ X.jsx(i_, { className: "air-menu-separator" }),
												/* @__PURE__ */ X.jsx(_a, {
													className: "air-menu-item",
													onClick: () => P({
														type: "remove",
														ids: [e.id]
													}),
													children: "Remove layer"
												})
											] })
										})
									}) })] })]
								})]
							}, e.id);
						})
					}),
					!j.length && /* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-empty",
						children: [
							/* @__PURE__ */ X.jsx("h3", { children: A.length ? "Nothing matches yet." : "A little room to begin again." }),
							/* @__PURE__ */ X.jsx("p", {
								className: "air-help",
								children: A.length ? "Try another name or clear the filters. Your layers are still here." : "Undo brings your layers back, including their names and stacking order."
							}),
							!A.length && /* @__PURE__ */ X.jsx("button", {
								className: "air-button",
								onClick: () => P({
									type: "jump",
									cursor: t.cursor - 1
								}),
								disabled: !t.cursor,
								children: "Undo removal"
							})
						]
					})
				]
			}), /* @__PURE__ */ X.jsxs("aside", {
				className: "air-collection-history",
				"aria-labelledby": "air-history-title",
				children: [
					/* @__PURE__ */ X.jsx("h2", {
						id: "air-history-title",
						children: "Your way back."
					}),
					/* @__PURE__ */ X.jsx("p", {
						className: "air-help",
						children: "Return to any step. A new edit replaces the steps ahead of it."
					}),
					/* @__PURE__ */ X.jsxs("div", {
						className: "air-collection-actions",
						children: [/* @__PURE__ */ X.jsx("button", {
							className: "air-button",
							ref: w,
							"aria-disabled": !t.cursor,
							onClick: () => P({
								type: "jump",
								cursor: t.cursor - 1
							}),
							children: "Undo"
						}), /* @__PURE__ */ X.jsx("button", {
							className: "air-button",
							"aria-disabled": t.cursor === t.history.length - 1,
							onClick: () => P({
								type: "jump",
								cursor: t.cursor + 1
							}),
							children: "Redo"
						})]
					}),
					/* @__PURE__ */ X.jsx("ol", {
						className: "air-history-list",
						"aria-label": "Edit history",
						children: t.history.map((e, n) => /* @__PURE__ */ X.jsx("li", { children: /* @__PURE__ */ X.jsxs("button", {
							className: "air-history-step",
							"aria-current": t.cursor === n ? "step" : void 0,
							onClick: () => P({
								type: "jump",
								cursor: n
							}),
							children: [/* @__PURE__ */ X.jsx("span", {
								className: "air-history-dot",
								"aria-hidden": "true"
							}), /* @__PURE__ */ X.jsxs("span", { children: [e.label, /* @__PURE__ */ X.jsx("span", {
								className: "air-help",
								children: n === t.cursor ? "Current step" : n > t.cursor ? "Ahead of current step" : `Step ${n + 1}`
							})] })]
						}) }, n))
					})
				]
			})]
		}),
		/* @__PURE__ */ X.jsx("p", {
			className: "air-collection-status air-help",
			role: "status",
			children: s
		}),
		/* @__PURE__ */ X.jsxs("details", {
			className: "air-contents air-collection-scenarios",
			children: [
				/* @__PURE__ */ X.jsx("summary", { children: "Try a longer list" }),
				/* @__PURE__ */ X.jsx("p", {
					className: "air-help",
					children: "Replace this local sample and reset its history."
				}),
				/* @__PURE__ */ X.jsxs("div", {
					className: "air-collection-actions",
					children: [/* @__PURE__ */ X.jsx("button", {
						className: "air-button",
						onClick: () => F(100),
						children: "Load 100 layers"
					}), /* @__PURE__ */ X.jsx("button", {
						className: "air-button",
						onClick: () => F(5),
						children: "Reset sample"
					})]
				})
			]
		}),
		/* @__PURE__ */ X.jsx(ey, {
			open: !!l,
			onOpenChange: (e, t) => {
				y("detail" in t.event && Number(t.event.detail) > 0), e || (l && d !== l.name ? (t.cancel(), g(!0)) : u(null));
			},
			onOpenChangeComplete: (e) => {
				e || (D.current = !1);
			},
			children: /* @__PURE__ */ X.jsxs(bv, { children: [/* @__PURE__ */ X.jsx(dv, { className: "air-modal-backdrop" }), /* @__PURE__ */ X.jsx(ty, {
				className: "air-modal-viewport",
				children: /* @__PURE__ */ X.jsxs(yv, {
					className: "air-modal",
					id: "air-layer-rename",
					ref: S,
					"data-air-motion": _ ? "pointer" : "immediate",
					initialFocus: (e) => e === "touch" || matchMedia("(pointer: coarse)").matches ? S.current : x.current,
					finalFocus: () => E.current?.isConnected ? E.current : w.current,
					children: [
						/* @__PURE__ */ X.jsx(ny, {
							className: "air-floating-title",
							children: "A name that feels right."
						}),
						/* @__PURE__ */ X.jsx(pv, {
							className: "air-help",
							children: "Rename this layer. The rest of your work stays in place."
						}),
						/* @__PURE__ */ X.jsxs("form", {
							className: "air-modal-form",
							noValidate: !0,
							onSubmit: (e) => {
								e.preventDefault(), d.trim() ? (l && P({
									type: "rename",
									id: l.id,
									name: d
								}), u(null)) : (m(!0), x.current?.focus());
							},
							children: [
								/* @__PURE__ */ X.jsx("label", {
									className: "air-label",
									htmlFor: "air-layer-name",
									children: "Layer name · required"
								}),
								/* @__PURE__ */ X.jsx("input", {
									className: "air-field",
									id: "air-layer-name",
									name: "layer-name",
									autoComplete: "off",
									value: d,
									ref: x,
									maxLength: 160,
									required: !0,
									"aria-invalid": p,
									"aria-describedby": "air-layer-error",
									onChange: (e) => {
										f(e.target.value), m(!1);
									}
								}),
								/* @__PURE__ */ X.jsx("p", {
									className: "air-help air-help--error",
									id: "air-layer-error",
									role: "status",
									children: p ? "Enter a name before saving." : ""
								}),
								/* @__PURE__ */ X.jsxs("div", {
									className: "air-floating-actions",
									children: [/* @__PURE__ */ X.jsx(fv, {
										className: "air-button",
										type: "button",
										children: "Cancel"
									}), /* @__PURE__ */ X.jsx("button", {
										className: "air-button air-button--primary",
										type: "submit",
										onClick: (e) => y(e.detail > 0),
										children: "Save name"
									})]
								})
							]
						}),
						/* @__PURE__ */ X.jsx(ry, {
							open: h,
							onOpenChange: g,
							children: /* @__PURE__ */ X.jsxs(bv, { children: [/* @__PURE__ */ X.jsx(dv, {
								className: "air-modal-backdrop",
								"data-air-layer": "nested",
								forceRender: !0
							}), /* @__PURE__ */ X.jsx(ty, {
								className: "air-modal-viewport",
								"data-air-layer": "nested",
								children: /* @__PURE__ */ X.jsxs(yv, {
									className: "air-modal",
									id: "air-layer-discard",
									initialFocus: C,
									finalFocus: () => !O.current && x.current,
									children: [
										/* @__PURE__ */ X.jsx(ny, {
											className: "air-floating-title",
											children: "Leave this name behind?"
										}),
										/* @__PURE__ */ X.jsx(pv, {
											className: "air-help",
											children: "Your draft will be discarded. The layer keeps its current name."
										}),
										/* @__PURE__ */ X.jsxs("div", {
											className: "air-floating-actions",
											children: [/* @__PURE__ */ X.jsx(fv, {
												className: "air-button",
												ref: C,
												children: "Keep editing"
											}), /* @__PURE__ */ X.jsx("button", {
												className: "air-button air-button--danger",
												onClick: () => {
													O.current = !0, g(!1), u(null);
												},
												children: "Discard name"
											})]
										})
									]
								})
							})] })
						})
					]
				})
			})] })
		})
	] });
}
function fy(e, t = !1) {
	let n = iy.createRoot(e);
	return n.render(/* @__PURE__ */ X.jsx(dy, { focusOnMount: t })), () => n.unmount();
}
export { fy as mountCollectionStudy };
