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
	var E = Object.assign, D = Symbol.for("react.element"), O = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), P = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), L = Symbol.for("react.suspense_list"), R = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), B = Symbol.for("react.activity"), ee = Symbol.for("react.legacy_hidden"), V = Symbol.for("react.memo_cache_sentinel"), te = Symbol.for("react.view_transition"), ne = Symbol.for("react.recoverable"), re = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : typeof (e = re && e[re] || e["@@iterator"]) == "function" ? e : null;
	}
	var H = Symbol.for("react.client.reference");
	function ae(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === H ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case A: return "Fragment";
			case M: return "Profiler";
			case j: return "StrictMode";
			case I: return "Suspense";
			case L: return "SuspenseList";
			case B: return "Activity";
			case te: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case k: return "Portal";
			case P: return e.displayName || "Context";
			case N: return (e._context.displayName || "Context") + ".Consumer";
			case F:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case R: return (t = e.displayName || null) === null ? ae(e.type) || "Memo" : t;
			case z:
				t = e._payload, e = e._init;
				try {
					return ae(e(t));
				} catch {}
		}
		return null;
	}
	var oe = Array.isArray, U = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, G = [], ce = -1;
	function le(e) {
		return { current: e };
	}
	function ue(e) {
		0 > ce || (e.current = G[ce], G[ce] = null, ce--);
	}
	function K(e, t) {
		ce++, G[ce] = e.current, e.current = t;
	}
	var de = le(null), fe = le(null), pe = le(null), me = le(null);
	function he(e, t) {
		switch (K(pe, t), K(fe, e), K(de, null), t.nodeType) {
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
		ue(de), K(de, e);
	}
	function ge() {
		ue(de), ue(fe), ue(pe);
	}
	function _e(e) {
		var t = e.memoizedState;
		t !== null && (_5._currentValue = t.memoizedState, K(me, e)), t = de.current;
		var n = ab(t, e.type);
		t !== n && (K(fe, e), K(de, n));
	}
	function ve(e) {
		fe.current === e && (ue(de), ue(fe)), me.current === e && (ue(me), _5._currentValue = se);
	}
	var ye, be;
	function xe(e) {
		if (ye === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ye = t && t[1] || "", be = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ye + e + be;
	}
	var Se = !1;
	function Ce(e, t) {
		if (!e || Se) return "";
		Se = !0;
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
			Se = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? xe(n) : "";
	}
	function we(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return xe(e.type);
			case 16: return xe("Lazy");
			case 13: return e.child !== t && t !== null ? xe("Suspense Fallback") : xe("Suspense");
			case 19: return xe("SuspenseList");
			case 0:
			case 15: return Ce(e.type, !1);
			case 11: return Ce(e.type.render, !1);
			case 1: return Ce(e.type, !0);
			case 31: return xe("Activity");
			case 30: return xe("ViewTransition");
			default: return "";
		}
	}
	function Te(e) {
		try {
			var t = "", n = null;
			do
				t += we(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ee = Object.prototype.hasOwnProperty, et = t.unstable_scheduleCallback, tt = t.unstable_cancelCallback, nt = t.unstable_shouldYield, rt = t.unstable_requestPaint, it = t.unstable_now, at = t.unstable_getCurrentPriorityLevel, ot = t.unstable_ImmediatePriority, q = t.unstable_UserBlockingPriority, st = t.unstable_NormalPriority, ct = t.unstable_LowPriority, lt = t.unstable_IdlePriority, ut = t.log, dt = t.unstable_setDisableYieldValue, ft = null, pt = null;
	function mt(e) {
		if (typeof ut == "function" && dt(e), pt && typeof pt.setStrictMode == "function") try {
			pt.setStrictMode(ft, e);
		} catch {}
	}
	var ht = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (gt(e) / _t | 0) | 0;
	}, gt = Math.log, _t = Math.LN2, vt = 256, yt = 262144, bt = 4194304;
	function xt(e) {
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
	function St(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = xt(n)) : i = xt(o) : i = xt(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = xt(n)) : i = xt(o) : i = xt(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Ct(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function wt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ht(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function Tt(e, t) {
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
	function Et() {
		var e = bt;
		return !((bt <<= 1) & 62914560) && (bt = 4194304), e;
	}
	function en(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function tn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function nn(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ht(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && rn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function rn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ht(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function an(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ht(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function on(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : sn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function sn(e) {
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
	function cn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function ln() {
		var e = W.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : a7(e.type) : e;
	}
	function un(e, t) {
		var n = W.p;
		try {
			return W.p = e, t();
		} finally {
			W.p = n;
		}
	}
	var dn = Math.random().toString(36).slice(2), fn = "__reactFiber$" + dn, pn = "__reactProps$" + dn, mn = "__reactContainer$" + dn, hn = "__reactEvents$" + dn, gn = "__reactListeners$" + dn, _n = "__reactHandles$" + dn, vn = "__reactResources$" + dn, yn = "__reactMarker$" + dn, bn = "__reactLoad$" + dn;
	function xn(e) {
		delete e[fn], delete e[pn], delete e[gn], delete e[_n];
	}
	function Sn(e) {
		var t;
		if (t = e[fn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[mn] || n[fn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ax(e); e !== null;) {
					if (n = e[fn]) return n;
					e = ax(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Cn(e) {
		if (e = e[fn] || e[mn]) {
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
		var t = e[vn];
		return t ||= e[vn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function En(e) {
		e[yn] = !0;
	}
	function er(e) {
		e[bn] = void 0;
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
		return Ee.call(sr, e) ? !0 : Ee.call(or, e) ? !1 : ar.test(e) ? sr[e] = !0 : (or[e] = !0, !1);
	}
	var lr = !1;
	function ur() {
		var e = lr;
		return lr = !1, e;
	}
	function dr(e, t, n) {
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
	function fr(e, t, n) {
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
	function pr(e, t, n, r) {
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
	function mr(e) {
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
	function hr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function gr(e, t, n) {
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
	function _r(e) {
		if (!e._valueTracker) {
			var t = hr(e) ? "checked" : "value";
			e._valueTracker = gr(e, t, "" + e[t]);
		}
	}
	function J(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = hr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var vr = /[\n"\\]/g;
	function yr(e) {
		return e.replace(vr, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function br(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + mr(t)) : e.value !== "" + mr(t) && (e.value = "" + mr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : xr(e, mr(n)) : o === "number" && e.value == t ? xr(e, mr(e.value)) : xr(e, mr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + mr(s) : e.removeAttribute("name");
	}
	function Y(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				_r(e);
				return;
			}
			n = n == null ? "" : "" + mr(n), t = t == null ? n : "" + mr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), _r(e);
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
			for (n = "" + mr(n), t = null, i = 0; i < e.length; i++) {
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
		t != null && ((t = "" + mr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + mr(n);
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
		n = mr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), _r(e);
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
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", lr = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (ei(e, a, r), lr = !0);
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
			var n = e[pn] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (br(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + yr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[pn] || null;
								if (!a) throw Error(i(90));
								br(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && J(r);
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
			if (fi = !1, (li !== null || ui !== null) && (s4(), li && (t = li, e = ui, ui = li = null, di(t), e))) for (t = 0; t < e.length; t++) di(e[t]);
		}
	}
	function mi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[pn] || null;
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
		getModifierState: _a,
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
	})), da = Ti(E({}, Ei, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), fa = Ti(E({}, Ei, { data: 0 })), pa = {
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
	}, ma = {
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
	}, ha = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ga(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ha[e]) ? !!t[e] : !1;
	}
	function _a() {
		return ga;
	}
	var va = Ti(E({}, ta, {
		key: function(e) {
			if (e.key) {
				var t = pa[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Si(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? ma[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: _a,
		charCode: function(e) {
			return e.type === "keypress" ? Si(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Si(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ya = Ti(E({}, oa, {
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
	})), ba = Ti(E({}, Ei, { submitter: 0 })), xa = Ti(E({}, ta, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: _a
	})), Sa = Ti(E({}, Ei, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Ca = Ti(E({}, oa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), wa = Ti(E({}, Ei, {
		newState: 0,
		oldState: 0,
		source: 0
	})), Ta = [
		9,
		13,
		27,
		32
	], Ea = hi && "CompositionEvent" in window, eo = null;
	hi && "documentMode" in document && (eo = document.documentMode);
	var to = hi && "TextEvent" in window && !eo, no = hi && (!Ea || eo && 8 < eo && 11 >= eo), ro = " ", io = !1;
	function ao(e, t) {
		switch (e) {
			case "keyup": return Ta.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function oo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var so = !1;
	function co(e, t) {
		switch (e) {
			case "compositionend": return oo(t);
			case "keypress": return t.which === 32 ? (io = !0, ro) : null;
			case "textInput": return (e = t.data) === ro && io ? null : e;
			default: return null;
		}
	}
	function lo(e, t) {
		if (so) return e === "compositionend" || !Ea && ao(e, t) ? (e = xi(), bi = yi = vi = null, so = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return no && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var uo = {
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
	function fo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!uo[e.type] : t === "textarea";
	}
	function po(e, t, n, r) {
		li ? ui ? ui.push(r) : ui = [r] : li = r, t = m6(t, "onChange"), 0 < t.length && (n = new ea("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var mo = null, ho = null;
	function go(e) {
		s6(e, 0);
	}
	function _o(e) {
		if (J(wn(e))) return e;
	}
	function vo(e, t) {
		if (e === "change") return t;
	}
	var yo = !1;
	if (hi) {
		var bo;
		if (hi) {
			var xo = "oninput" in document;
			if (!xo) {
				var So = document.createElement("div");
				So.setAttribute("oninput", "return;"), xo = typeof So.oninput == "function";
			}
			bo = xo;
		} else bo = !1;
		yo = bo && (!document.documentMode || 9 < document.documentMode);
	}
	function Co() {
		mo && (mo.detachEvent("onpropertychange", wo), ho = mo = null);
	}
	function wo(e) {
		if (e.propertyName === "value" && _o(ho)) {
			var t = [];
			po(t, ho, e, ci(e)), pi(go, t);
		}
	}
	function To(e, t, n) {
		e === "focusin" ? (Co(), mo = t, ho = n, mo.attachEvent("onpropertychange", wo)) : e === "focusout" && Co();
	}
	function Eo(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return _o(ho);
	}
	function es(e, t) {
		if (e === "click") return _o(t);
	}
	function ts(e, t) {
		if (e === "input" || e === "change") return _o(t);
	}
	var ns = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function rs(e, t) {
		if (ns(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ee.call(t, i) || !ns(e[i], t[i])) return !1;
		}
		return !0;
	}
	function is(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function as(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function os(e, t) {
		var n = as(e);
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
			n = as(n);
		}
	}
	function ss(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ss(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function cs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = is(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = is(e.document);
		}
		return t;
	}
	function ls(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var us = hi && "documentMode" in document && 11 >= document.documentMode, ds = null, fs = null, ps = null, ms = !1;
	function hs(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ms || ds == null || ds !== is(r) || (r = ds, "selectionStart" in r && ls(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ps && rs(ps, r) || (ps = r, r = m6(fs, "onSelect"), 0 < r.length && (t = new ea("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ds)));
	}
	function gs(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var _s = {
		animationend: gs("Animation", "AnimationEnd"),
		animationiteration: gs("Animation", "AnimationIteration"),
		animationstart: gs("Animation", "AnimationStart"),
		transitionrun: gs("Transition", "TransitionRun"),
		transitionstart: gs("Transition", "TransitionStart"),
		transitioncancel: gs("Transition", "TransitionCancel"),
		transitionend: gs("Transition", "TransitionEnd")
	}, vs = {}, ys = {};
	hi && (ys = document.createElement("div").style, "AnimationEvent" in window || (delete _s.animationend.animation, delete _s.animationiteration.animation, delete _s.animationstart.animation), "TransitionEvent" in window || delete _s.transitionend.transition);
	function bs(e) {
		if (vs[e]) return vs[e];
		if (!_s[e]) return e;
		var t = _s[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ys) return vs[e] = t[n];
		return e;
	}
	var xs = bs("animationend"), Ss = bs("animationiteration"), Cs = bs("animationstart"), ws = bs("transitionrun"), Ts = bs("transitionstart"), Es = bs("transitioncancel"), ec = bs("transitionend"), tc = /* @__PURE__ */ new Map(), nc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	nc.push("scrollEnd");
	function rc(e, t) {
		tc.set(e, t), rr(t, [e]);
	}
	var ic = 0;
	function ac(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = h2.identifierPrefix;
		var n = ic++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function oc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = C2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function sc(e, t) {
		return e = oc(e), (t = oc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var cc = typeof reportError == "function" ? reportError : function(e) {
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
	}, lc = [], uc = 0, dc = 0;
	function fc() {
		for (var e = uc, t = dc = uc = 0; t < e;) {
			var n = lc[t];
			lc[t++] = null;
			var r = lc[t];
			lc[t++] = null;
			var i = lc[t];
			lc[t++] = null;
			var a = lc[t];
			if (lc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && gc(n, i, a);
		}
	}
	function pc(e, t, n, r) {
		lc[uc++] = e, lc[uc++] = t, lc[uc++] = n, lc[uc++] = r, dc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function mc(e, t, n, r) {
		return pc(e, t, n, r), _c(e);
	}
	function hc(e, t) {
		return pc(e, null, null, t), _c(e);
	}
	function gc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ht(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function _c(e) {
		if (50 < w2) throw w2 = 0, T2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var vc = {};
	function yc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function bc(e, t, n, r) {
		return new yc(e, t, n, r);
	}
	function xc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function Sc(e, t) {
		var n = e.alternate;
		return n === null ? (n = bc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Cc(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function wc(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") xc(r) && (s = 1);
		else if (typeof r == "string") s = r5(e, n, de.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case B: return e = bc(31, n, t, a), e.elementType = B, e.lanes = o, e;
			case A: return Tc(n.children, a, o, t);
			case j:
				s = 8, a |= 24;
				break;
			case M: return e = bc(12, n, t, a | 2), e.elementType = M, e.lanes = o, e;
			case I: return e = bc(13, n, t, a), e.elementType = I, e.lanes = o, e;
			case L: return e = bc(19, n, t, a), e.elementType = L, e.lanes = o, e;
			case ee:
			case te: return e = a | 32, e = bc(30, n, t, e), e.elementType = te, e.lanes = o, e.stateNode = {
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
		return t = bc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Tc(e, t, n, r) {
		return e = bc(7, e, r, t), e.lanes = n, e;
	}
	function Ec(e, t, n) {
		return e = bc(6, e, null, t), e.lanes = n, e;
	}
	function el(e) {
		var t = bc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function tl(e, t, n) {
		return t = bc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var nl = /* @__PURE__ */ new WeakMap();
	function rl(e, t) {
		if (typeof e == "object" && e) {
			var n = nl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Te(t)
			}, nl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Te(t)
		};
	}
	var il = [], al = 0, ol = null, sl = 0, cl = [], ll = 0, ul = null, dl = 1, fl = "";
	function pl(e, t) {
		il[al++] = sl, il[al++] = ol, ol = e, sl = t;
	}
	function ml(e, t, n) {
		cl[ll++] = dl, cl[ll++] = fl, cl[ll++] = ul, ul = e;
		var r = dl;
		e = fl;
		var i = 32 - ht(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ht(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, dl = 1 << 32 - ht(t) + i | n << i | r, fl = a + e;
		} else dl = 1 << a | n << i | r, fl = e;
	}
	function hl(e) {
		e.return !== null && (pl(e, 1), ml(e, 1, 0));
	}
	function gl(e) {
		for (; e === ol;) ol = il[--al], il[al] = null, sl = il[--al], il[al] = null;
		for (; e === ul;) ul = cl[--ll], cl[ll] = null, fl = cl[--ll], cl[ll] = null, dl = cl[--ll], cl[ll] = null;
	}
	function _l(e, t) {
		cl[ll++] = dl, cl[ll++] = fl, cl[ll++] = ul, dl = t.id, fl = t.overflow, ul = e;
	}
	var vl = null, yl = null, X = !1, bl = null, xl = !1, Sl = Error(i(519));
	function Cl(e) {
		throw nu(rl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Sl;
	}
	function wl(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[fn] = e, t[pn] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < a6.length; n++) $(a6[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), Y(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), wr(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || b6(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = oi), t = !0) : t = !1, t || Cl(e, !0);
	}
	function Tl(e) {
		for (vl = e.return; vl;) switch (vl.tag) {
			case 5:
			case 31:
			case 13:
				xl = !1;
				return;
			case 27:
			case 3:
				xl = !0;
				return;
			default: vl = vl.return;
		}
	}
	function El(e) {
		if (e !== vl) return !1;
		if (!X) return Tl(e), X = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || sb(e.type, e.memoizedProps)), n = !n), n && yl && Cl(e), Tl(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			yl = ix(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			yl = ix(e);
		} else t === 27 ? (t = yl, hb(e.type) ? (e = rx, rx = null, yl = e) : yl = t) : yl = vl ? nx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function eu() {
		yl = vl = null, X = !1;
	}
	function tu() {
		var e = bl;
		return e !== null && (s2 === null ? s2 = e : s2.push.apply(s2, e), bl = null), e;
	}
	function nu(e) {
		bl === null ? bl = [e] : bl.push(e);
	}
	var ru = le(null), iu = null, au = null;
	function ou(e, t, n) {
		K(ru, t._currentValue), t._currentValue = n;
	}
	function su(e) {
		e._currentValue = ru.current, ue(ru);
	}
	function cu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function lu(e, t, n, r) {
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
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), cu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), cu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), cu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function uu(e, t, n, r) {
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
					ns(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === me.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [_5] : e.push(_5));
			}
			a = a.return;
		}
		return e !== null && lu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function du(e) {
		for (e = e.firstContext; e !== null;) {
			if (!ns(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function fu(e) {
		iu = e, au = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function pu(e) {
		return hu(iu, e);
	}
	function mu(e, t) {
		return iu === null && fu(e), hu(e, t);
	}
	function hu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, au === null) {
			if (e === null) throw Error(i(308));
			au = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else au = au.next = t;
		return n;
	}
	var gu = typeof AbortController < "u" ? AbortController : function() {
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
	}, _u = t.unstable_scheduleCallback, vu = t.unstable_NormalPriority, yu = {
		$$typeof: P,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function bu() {
		return {
			controller: new gu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function xu(e) {
		e.refCount--, e.refCount === 0 && _u(vu, function() {
			e.controller.abort();
		});
	}
	function Su(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Cu = null, wu = null, Tu = 0, Eu = 0, ed = null;
	function td(e, t) {
		if (wu === null) {
			var n = wu = [];
			Tu = 0, Eu = e6(), ed = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Tu++, t.then(nd, nd), t;
	}
	function nd() {
		if (--Tu === 0 && (Cu = null, wu !== null)) {
			ed !== null && (ed.status = "fulfilled");
			var e = wu;
			wu = null, Eu = 0, ed = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function rd(e, t) {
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
	var id = U.S;
	U.S = function(e, t) {
		if (u2 = it(), typeof t == "object" && t && typeof t.then == "function" && td(e, t), Cu !== null) for (var n = m3; n !== null;) Su(n, Cu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = m3; r !== null;) Su(r, n), r = r.next;
			if (Eu !== 0) {
				(r = Cu) === null && (r = Cu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		id !== null && id(e, t);
	};
	var ad = le(null);
	function od() {
		var e = ad.current;
		return e === null ? yy.pooledCache : e;
	}
	function sd(e, t) {
		t === null ? K(ad, ad.current) : K(ad, t.pool);
	}
	function cd() {
		var e = od();
		return e === null ? null : {
			parent: yu._currentValue,
			pool: e
		};
	}
	var ld = Error(i(460)), ud = Error(i(474)), dd = Error(i(542)), fd = { then: function() {} };
	function pd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function md(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(oi, oi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, vd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(oi, oi);
				else {
					if ((e = yy) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, vd(e), e;
				}
				throw gd = t, ld;
		}
	}
	function hd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (gd = e, ld) : e;
		}
	}
	var gd = null;
	function _d() {
		if (gd === null) throw Error(i(459));
		var e = gd;
		return gd = null, e;
	}
	function vd(e) {
		if (e === ld || e === dd) throw Error(i(483));
	}
	var yd = null, bd = 0;
	function xd(e) {
		var t = bd;
		return bd += 1, yd === null && (yd = []), md(yd, e, t);
	}
	function Sd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Cd(e, t) {
		throw t.$$typeof === D ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function wd(e) {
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
			return e = Sc(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ec(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === A ? (e = d(e, t, n.props.children, r, n.key), Sd(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === z && hd(i) === t.type) ? (t = a(t, n.props), Sd(t, n), t.return = e, t) : (t = wc(n.type, n.key, n.props, null, e.mode, r), Sd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = tl(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Tc(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ec("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case O: return n = wc(t.type, t.key, t.props, null, e.mode, n), Sd(n, t), n.return = e, n;
					case k: return t = tl(t, e.mode, n), t.return = e, t;
					case z: return t = hd(t), f(e, t, n);
				}
				if (oe(t) || ie(t)) return t = Tc(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, xd(t), n);
				if (t.$$typeof === P) return f(e, mu(e, t), n);
				Cd(e, t);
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
					case z: return n = hd(n), p(e, t, n, r);
				}
				if (oe(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, xd(n), r);
				if (n.$$typeof === P) return p(e, t, mu(e, n), r);
				Cd(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case O: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case k: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case z: return r = hd(r), m(e, t, n, r, i);
				}
				if (oe(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, xd(r), i);
				if (r.$$typeof === P) return m(e, t, n, mu(t, r), i);
				Cd(t, r);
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
			if (h === s.length) return n(i, d), X && pl(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return X && pl(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), X && pl(i, h), l;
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
			if (v.done) return n(a, h), X && pl(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return X && pl(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), X && pl(a, g), u;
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
											n(e, r.sibling), c = a(r, o.props.children), Sd(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === z && hd(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Sd(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === A ? (c = Tc(o.props.children, e.mode, c, o.key), Sd(c, o), c.return = e, e = c) : (c = wc(o.type, o.key, o.props, null, e.mode, c), Sd(c, o), c.return = e, e = c);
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
							c = tl(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case z: return o = hd(o), _(e, r, o, c);
				}
				if (oe(o)) return h(e, r, o, c);
				if (ie(o)) {
					if (typeof (l = ie(o)) != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, xd(o), c);
				if (o.$$typeof === P) return _(e, r, mu(e, o), c);
				Cd(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ec(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				bd = 0;
				var i = _(e, t, n, r);
				return yd = null, i;
			} catch (t) {
				if (t === ld || t === dd) throw t;
				var a = bc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Td = wd(!0), Ed = wd(!1), ef = !1;
	function tf(e) {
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
	function nf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function rf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function af(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, vy & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = _c(e), gc(e, null, n), t;
		}
		return pc(e, r, t, n), _c(e);
	}
	function of(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, an(e, n);
		}
	}
	function sf(e, t) {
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
	var cf = !1;
	function lf() {
		if (cf) {
			var e = ed;
			if (e !== null) throw e;
		}
	}
	function uf(e, t, n, r) {
		cf = !1;
		var i = e.updateQueue;
		ef = !1;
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
				if (p ? (by & f) === f : (r & f) === f) {
					f !== 0 && f === Eu && (cf = !0), u !== null && (u = u.next = {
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
							case 2: ef = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), t2 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function df(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function ff(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) df(n[e], t);
	}
	var pf = le(null), mf = le(0);
	function hf(e, t) {
		e = Ey, K(mf, e), K(pf, t), Ey = e | t.baseLanes;
	}
	function gf() {
		K(mf, Ey), K(pf, pf.current);
	}
	function _f() {
		Ey = mf.current, ue(pf), ue(mf);
	}
	var vf = le(null), yf = null;
	function bf(e) {
		var t = e.alternate;
		K(Tf, Tf.current & 1), K(vf, e), yf === null && (t === null || pf.current !== null || t.memoizedState !== null) && (yf = e);
	}
	function xf(e) {
		K(Tf, Tf.current), K(vf, e), yf === null && (yf = e);
	}
	function Sf(e) {
		e.tag === 22 ? (K(Tf, Tf.current), K(vf, e), yf === null && (yf = e)) : Cf();
	}
	function Cf() {
		K(Tf, Tf.current), K(vf, vf.current);
	}
	function wf(e) {
		ue(vf), yf === e && (yf = null), ue(Tf);
	}
	var Tf = le(0);
	function Ef(e, t) {
		K(vf, vf.current), K(Tf, t);
	}
	function ep(e) {
		ue(Tf), ue(vf), yf === e && (yf = null);
	}
	function tp(e) {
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
	var np = 0, Z = null, rp = null, ip = null, ap = !1, op = !1, sp = !1, cp = 0, lp = 0, up = null, dp = 0;
	function fp() {
		throw Error(i(321));
	}
	function pp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ns(e[n], t[n])) return !1;
		return !0;
	}
	function mp(e, t, n, r, i, a) {
		return np = a, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = e === null || e.memoizedState === null ? ig : ag, sp = !1, a = n(r, i), sp = !1, op && (a = gp(t, n, r, i)), hp(e), a;
	}
	function hp(e) {
		U.H = rg;
		var t = rp !== null && rp.next !== null;
		if (np = 0, ip = rp = Z = null, ap = !1, lp = 0, up = null, t) throw Error(i(300));
		e === null || Sg || (e = e.dependencies) !== null && du(e) && (Sg = !0);
	}
	function gp(e, t, n, r) {
		Z = e;
		var a = 0;
		do {
			if (op && (up = null), lp = 0, op = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ip = rp = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			U.H = og, o = t(n, r);
		} while (op);
		return o;
	}
	function _p() {
		var e = U.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? wp(t) : t, e = e.useState()[0], (rp === null ? null : rp.memoizedState) !== e && (Z.flags |= 1024), t;
	}
	function vp() {
		var e = cp !== 0;
		return cp = 0, e;
	}
	function yp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function bp(e) {
		if (ap) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ap = !1;
		}
		np = 0, ip = rp = Z = null, op = !1, lp = cp = 0, up = null;
	}
	function xp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ip === null ? Z.memoizedState = ip = e : ip = ip.next = e, ip;
	}
	function Sp() {
		if (rp === null) {
			var e = Z.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = rp.next;
		var t = ip === null ? Z.memoizedState : ip.next;
		if (t !== null) ip = t, rp = e;
		else {
			if (e === null) throw Z.alternate === null ? Error(i(467)) : Error(i(310));
			rp = e, e = {
				memoizedState: rp.memoizedState,
				baseState: rp.baseState,
				baseQueue: rp.baseQueue,
				queue: rp.queue,
				next: null
			}, ip === null ? Z.memoizedState = ip = e : ip = ip.next = e;
		}
		return ip;
	}
	function Cp() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function wp(e) {
		var t = lp;
		return lp += 1, up === null && (up = []), e = md(up, e, t), t = Z, (ip === null ? t.memoizedState : ip.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? ig : ag), e;
	}
	function Tp(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return wp(e);
			if (e.$$typeof === ne) return;
			if (e.$$typeof === P) return pu(e);
		}
		throw Error(i(438, String(e)));
	}
	function Ep(e) {
		var t = null, n = Z.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = Z.alternate;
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
		}, n === null && (n = Cp(), Z.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = V;
		return t.index++, n;
	}
	function em(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function tm(e) {
		return nm(Sp(), rp, e);
	}
	function nm(e, t, n) {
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
				if (f === u.lane ? (np & f) === f : (by & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Eu && (d = !0);
					else if ((np & p) === p) {
						u = u.next, p === Eu && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, Z.lanes |= p, t2 |= p;
					f = u.action, sp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, Z.lanes |= f, t2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !ns(o, e.memoizedState) && (Sg = !0, d && (n = ed) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function rm(e) {
		var t = Sp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			ns(o, t.memoizedState) || (Sg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function im(e, t, n) {
		var r = Z, a = Sp(), o = X;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !ns((rp || a).memoizedState, n);
		if (s && (a.memoizedState = n, Sg = !0), a = a.queue, nh(sm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || ip !== null && !!(ip.memoizedState.tag & 1), wm(e ? 9 : 8, { destroy: void 0 }, om.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, yy === null) throw Error(i(349));
			o || np & 127 || am(r, t, n);
		}
		return n;
	}
	function am(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = Z.updateQueue) === null ? (t = Cp(), Z.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function om(e, t, n, r) {
		t.value = n, t.getSnapshot = r, cm(t) && lm(e);
	}
	function sm(e, t, n) {
		return n(function() {
			cm(t) && lm(e);
		});
	}
	function cm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ns(e, n);
		} catch {
			return !0;
		}
	}
	function lm(e) {
		var t = hc(e, 2);
		t !== null && n4(t, e, 2);
	}
	function um(e) {
		var t = xp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), sp) {
				mt(!0);
				try {
					n();
				} finally {
					mt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: em,
			lastRenderedState: e
		}, t;
	}
	function dm(e, t, n, r) {
		return e.baseState = n, nm(e, rp, typeof r == "function" ? r : em);
	}
	function fm(e, t, n, r, a) {
		if (eg(e)) throw Error(i(485));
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
			U.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, pm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function pm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = U.T, o = {};
			o.types = a === null ? null : a.types, U.T = o;
			try {
				var s = n(i, r), c = U.S;
				c !== null && c(o, s), mm(e, t, s);
			} catch (n) {
				gm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), U.T = a;
			}
		} else try {
			a = n(i, r), mm(e, t, a);
		} catch (n) {
			gm(e, t, n);
		}
	}
	function mm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			hm(e, t, n);
		}, function(n) {
			return gm(e, t, n);
		}) : hm(e, t, n);
	}
	function hm(e, t, n) {
		t.status = "fulfilled", t.value = n, _m(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, pm(e, n)));
	}
	function gm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, _m(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function _m(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function vm(e, t) {
		return t;
	}
	function ym(e, t) {
		if (X) {
			var n = yy.formState;
			if (n !== null) {
				e: {
					var r = Z;
					if (X) {
						if (yl) {
							t: {
								for (var i = yl, a = xl; i.nodeType !== 8;) if (!a || (i = nx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								yl = nx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						Cl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = xp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: vm,
			lastRenderedState: t
		}, n.queue = r, n = wh.bind(null, Z, r), r.dispatch = n, r = um(!1), a = Eh.bind(null, Z, !1, r.queue), r = xp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = fm.bind(null, Z, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function bm(e) {
		return xm(Sp(), rp, e);
	}
	function xm(e, t, n) {
		if (t = nm(e, t, vm)[0], e = tm(em)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = wp(t);
		} catch (e) {
			throw e === ld ? dd : e;
		}
		else r = t;
		t = Sp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (Z.flags |= 2048, wm(9, { destroy: void 0 }, Sm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Sm(e, t) {
		e.action = t;
	}
	function Cm(e) {
		var t = Sp(), n = rp;
		if (n !== null) return xm(t, n, e);
		Sp(), t = t.memoizedState, n = Sp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function wm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = Z.updateQueue) === null && (t = Cp(), Z.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Tm() {
		return Sp().memoizedState;
	}
	function Em(e, t, n, r) {
		var i = xp();
		Z.flags |= e, i.memoizedState = wm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function eh(e, t, n, r) {
		var i = Sp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		rp !== null && r !== null && pp(r, rp.memoizedState.deps) ? i.memoizedState = wm(t, a, n, r) : (Z.flags |= e, i.memoizedState = wm(1 | t, a, n, r));
	}
	function th(e, t) {
		Em(8390656, 8, e, t);
	}
	function nh(e, t) {
		eh(2048, 8, e, t);
	}
	function rh(e) {
		Z.flags |= 4;
		var t = Z.updateQueue;
		if (t === null) t = Cp(), Z.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ih(e) {
		var t = Sp().memoizedState;
		return rh({
			ref: t,
			nextImpl: e
		}), function() {
			if (vy & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ah(e, t) {
		return eh(4, 2, e, t);
	}
	function oh(e, t) {
		return eh(4, 4, e, t);
	}
	function sh(e, t) {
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
	function ch(e, t, n) {
		n = n == null ? null : n.concat([e]), eh(4, 4, sh.bind(null, t, e), n);
	}
	function lh() {}
	function uh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && pp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function dh(e, t) {
		var n = Sp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && pp(t, r[1])) return r[0];
		if (r = e(), sp) {
			mt(!0);
			try {
				e();
			} finally {
				mt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function fh(e, t, n) {
		return n === void 0 || np & 0x40000000 && !(by & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = e4(), Z.lanes |= e, t2 |= e, n);
	}
	function ph(e, t, n, r) {
		return ns(n, t) ? n : pf.current === null ? !(np & 106) || np & 0x40000000 && !(by & 261930) ? (Sg = !0, e.memoizedState = n) : (e = e4(), Z.lanes |= e, t2 |= e, t) : (e = fh(e, n, r), ns(e, t) || (Sg = !0), e);
	}
	function mh(e, t, n, r, i) {
		var a = W.p;
		W.p = a !== 0 && 8 > a ? a : 8;
		var o = U.T, s = {};
		s.types = o === null ? null : o.types, U.T = s, Eh(e, !1, t, n);
		try {
			var c = i(), l = U.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Th(e, t, rd(c, r), E2(e)) : Th(e, t, r, E2(e));
		} catch (n) {
			Th(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, E2());
		} finally {
			W.p = a, o !== null && s.types !== null && (o.types = s.types), U.T = o;
		}
	}
	function hh() {}
	function gh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		mh(e, _h(e).queue, t, se, n === null ? hh : function() {
			return vh(e), n(r);
		});
	}
	function _h(e) {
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
				lastRenderedReducer: em,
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
				lastRenderedReducer: em,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function vh(e) {
		var t = _h(e);
		t.next === null && (t = e.alternate.memoizedState), Th(e, t.next.queue, {}, E2());
	}
	function yh() {
		return pu(_5);
	}
	function bh() {
		return Sp().memoizedState;
	}
	function xh() {
		return Sp().memoizedState;
	}
	function Sh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = E2();
					e = rf(n);
					var r = af(t, e, n);
					r !== null && (n4(r, t, n), of(r, t, n)), t = { cache: bu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ch(e, t, n) {
		var r = E2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, eg(e) ? tg(t, n) : (n = mc(e, t, n, r)) !== null && (n4(n, e, r), ng(n, t, r));
	}
	function wh(e, t, n) {
		Th(e, t, n, E2());
	}
	function Th(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (eg(e)) tg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ns(s, o)) return pc(e, t, i, 0), yy === null && fc(), !1;
			} catch {}
			if ((n = mc(e, t, i, r)) !== null) return n4(n, e, r), ng(n, t, r), !0;
		}
		return !1;
	}
	function Eh(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: e6(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, eg(e)) {
			if (t) throw Error(i(479));
		} else (t = mc(e, n, r, 2)) !== null && n4(t, e, 2);
	}
	function eg(e) {
		var t = e.alternate;
		return e === Z || t !== null && t === Z;
	}
	function tg(e, t) {
		op = ap = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ng(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, an(e, n);
		}
	}
	var rg = {
		readContext: pu,
		use: Tp,
		useCallback: fp,
		useContext: fp,
		useEffect: fp,
		useImperativeHandle: fp,
		useLayoutEffect: fp,
		useInsertionEffect: fp,
		useMemo: fp,
		useReducer: fp,
		useRef: fp,
		useState: fp,
		useDebugValue: fp,
		useDeferredValue: fp,
		useTransition: fp,
		useSyncExternalStore: fp,
		useId: fp,
		useHostTransitionStatus: fp,
		useFormState: fp,
		useActionState: fp,
		useOptimistic: fp,
		useMemoCache: fp,
		useCacheRefresh: fp,
		useEffectEvent: fp
	}, ig = {
		readContext: pu,
		use: Tp,
		useCallback: function(e, t) {
			return xp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: pu,
		useEffect: th,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Em(4194308, 4, sh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Em(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Em(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = xp();
			t = t === void 0 ? null : t;
			var r = e();
			if (sp) {
				mt(!0);
				try {
					e();
				} finally {
					mt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = xp();
			if (n !== void 0) {
				var i = n(t);
				if (sp) {
					mt(!0);
					try {
						n(t);
					} finally {
						mt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ch.bind(null, Z, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = xp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = um(e);
			var t = e.queue, n = wh.bind(null, Z, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			return fh(xp(), e, t);
		},
		useTransition: function() {
			var e = um(!1);
			return e = mh.bind(null, Z, e.queue, !0, !1), xp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = Z, a = xp();
			if (X) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), yy === null) throw Error(i(349));
				by & 127 || am(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, th(sm.bind(null, r, o, e), [e]), r.flags |= 2048, wm(9, { destroy: void 0 }, om.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = xp(), t = yy.identifierPrefix;
			if (X) {
				var n = fl, r = dl;
				n = (r & ~(1 << 32 - ht(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = cp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = dp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: yh,
		useFormState: ym,
		useActionState: ym,
		useOptimistic: function(e) {
			var t = xp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Eh.bind(null, Z, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Ep,
		useCacheRefresh: function() {
			return xp().memoizedState = Sh.bind(null, Z);
		},
		useEffectEvent: function(e) {
			var t = xp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (vy & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, ag = {
		readContext: pu,
		use: Tp,
		useCallback: uh,
		useContext: pu,
		useEffect: nh,
		useImperativeHandle: ch,
		useInsertionEffect: ah,
		useLayoutEffect: oh,
		useMemo: dh,
		useReducer: tm,
		useRef: Tm,
		useState: function() {
			return tm(em);
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			return ph(Sp(), rp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = tm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: bh,
		useHostTransitionStatus: yh,
		useFormState: bm,
		useActionState: bm,
		useOptimistic: function(e, t) {
			return dm(Sp(), rp, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: xh,
		useEffectEvent: ih
	}, og = {
		readContext: pu,
		use: Tp,
		useCallback: uh,
		useContext: pu,
		useEffect: nh,
		useImperativeHandle: ch,
		useInsertionEffect: ah,
		useLayoutEffect: oh,
		useMemo: dh,
		useReducer: rm,
		useRef: Tm,
		useState: function() {
			return rm(em);
		},
		useDebugValue: lh,
		useDeferredValue: function(e, t) {
			var n = Sp();
			return rp === null ? fh(n, e, t) : ph(n, rp.memoizedState, e, t);
		},
		useTransition: function() {
			var e = rm(em)[0], t = Sp().memoizedState;
			return [typeof e == "boolean" ? e : wp(e), t];
		},
		useSyncExternalStore: im,
		useId: bh,
		useHostTransitionStatus: yh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e, t) {
			var n = Sp();
			return rp === null ? (n.baseState = e, [e, n.queue.dispatch]) : dm(n, rp, e, t);
		},
		useMemoCache: Ep,
		useCacheRefresh: xh,
		useEffectEvent: ih
	};
	function sg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var cg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = E2(), i = rf(r);
			i.payload = t, n != null && (i.callback = n), (t = af(e, i, r)) !== null && (n4(t, e, r), of(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = E2(), i = rf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = af(e, i, r)) !== null && (n4(t, e, r), of(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = E2(), r = rf(n);
			r.tag = 2, t != null && (r.callback = t), (t = af(e, r, n)) !== null && (n4(t, e, n), of(t, e, n));
		}
	};
	function lg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !rs(n, r) || !rs(i, a) : !0;
	}
	function ug(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cg.enqueueReplaceState(t, t.state, null);
	}
	function dg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = E({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function fg(e) {
		cc(e);
	}
	function pg(e) {
		console.error(e);
	}
	function mg(e) {
		cc(e);
	}
	function hg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function gg(e, t, n) {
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
	function _g(e, t, n) {
		return n = rf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			hg(e, t);
		}, n;
	}
	function vg(e) {
		return e = rf(e), e.tag = 3, e;
	}
	function yg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				gg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			gg(t, n, r), typeof i != "function" && (p2 === null ? p2 = /* @__PURE__ */ new Set([this]) : p2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function bg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && uu(t, n, a, !0), (n = vf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return yf === null ? m4() : n.alternate === null && e2 === 0 && (e2 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === fd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), l3(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === fd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), l3(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return l3(e, r, a), m4(), !1;
		}
		if (X) return (t = vf.current) === null ? (r !== Sl && (t = Error(i(423), { cause: r }), nu(rl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = rl(r, n), a = _g(e.stateNode, r, a), sf(e, a), e2 !== 4 && (e2 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Sl && (e = Error(i(422), { cause: r }), nu(rl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = rl(o, n), o2 === null ? o2 = [o] : o2.push(o), e2 !== 4 && (e2 = 2), t === null) return !0;
		r = rl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = _g(n.stateNode, r, e), sf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (p2 === null || !p2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = vg(a), yg(a, e, n, r), sf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var xg = Error(i(461)), Sg = !1;
	function Cg(e, t, n, r) {
		t.child = e === null ? Ed(t, null, n, r) : Td(t, e.child, n, r);
	}
	function wg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return fu(t), r = mp(e, t, n, o, a, i), s = vp(), e !== null && !Sg ? (yp(e, t, i), T_(e, t, i)) : (X && s && hl(t), t.flags |= 1, Cg(e, t, r, i), t.child);
	}
	function Tg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !xc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Eg(e, t, a, r, i)) : (e = wc(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !E_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? rs : n, n(o, r) && e.ref === t.ref) return T_(e, t, i);
		}
		return t.flags |= 1, e = Sc(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Eg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (rs(a, r) && e.ref === t.ref) {
				if (Sg = !1, t.pendingProps = r = a, E_(e, i)) e.flags & 131072 && (Sg = !0);
				else return t.lanes = e.lanes, T_(e, t, i);
			}
		}
		return s_(e, t, n, r, i);
	}
	function e_(e, t, n, r) {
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
				return n_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && sd(t, a === null ? null : a.cachePool), a === null ? gf() : hf(t, a), Sf(t);
			else return r = t.lanes = 536870912, n_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && sd(t, null), gf(), Cf()) : (sd(t, a.cachePool), hf(t, a), Cf(), t.memoizedState = null);
		return Cg(e, t, i, n), t.child;
	}
	function t_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function n_(e, t, n, r, i) {
		var a = od();
		return a = a === null ? null : {
			parent: yu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && sd(t, null), gf(), Sf(t), e !== null && uu(e, t, r, !0), t.childLanes = i, null;
	}
	function r_(e, t) {
		return t = g_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function i_(e, t, n) {
		return Td(t, e.child, null, n), e = r_(t, t.pendingProps), e.flags |= 2, wf(t), t.memoizedState = null, e;
	}
	function a_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (X) {
				if (r.mode === "hidden") return e = r_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, t_(null, e);
				if (xf(t), (e = yl) ? (e = T8(e, xl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ul === null ? null : {
						id: dl,
						overflow: fl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = el(e), n.return = t, t.child = n, vl = t, yl = null)) : e = null, e === null) throw Cl(t);
				return t.lanes = 536870912, null;
			}
			return r_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (xf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = i_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Sg || uu(e, t, n, !1), a = (n & e.childLanes) !== 0, Sg || a) {
				if (pf.current === null) {
					if ((r = yy) !== null && (s = on(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, hc(e, s), n4(r, e, s), xg;
					m4();
				}
				t = i_(e, t, n);
			} else e = o.treeContext, yl = nx(s.nextSibling), vl = t, X = !0, bl = null, xl = !1, e !== null && _l(t, e), t = r_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Sc(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function o_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function s_(e, t, n, r, i) {
		return fu(t), n = mp(e, t, n, r, void 0, i), r = vp(), e !== null && !Sg ? (yp(e, t, i), T_(e, t, i)) : (X && r && hl(t), t.flags |= 1, Cg(e, t, n, i), t.child);
	}
	function c_(e, t, n, r, i, a) {
		return fu(t), t.updateQueue = null, n = gp(t, r, n, i), hp(e), r = vp(), e !== null && !Sg ? (yp(e, t, a), T_(e, t, a)) : (X && r && hl(t), t.flags |= 1, Cg(e, t, n, a), t.child);
	}
	function l_(e, t, n, r, i) {
		if (fu(t), t.stateNode === null) {
			var a = vc, o = n.contextType;
			typeof o == "object" && o && (a = pu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = cg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, tf(t), o = n.contextType, a.context = typeof o == "object" && o ? pu(o) : vc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (sg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && cg.enqueueReplaceState(a, a.state, null), uf(t, r, a, i), lf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = dg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = vc, typeof u == "object" && u && (o = pu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && ug(t, a, r, o), ef = !1;
			var f = t.memoizedState;
			a.state = f, uf(t, r, a, i), lf(), l = t.memoizedState, s || f !== l || ef ? (typeof d == "function" && (sg(t, n, d, r), l = t.memoizedState), (c = ef || lg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, nf(e, t), o = t.memoizedProps, u = dg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = vc, typeof l == "object" && l && (c = pu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && ug(t, a, r, c), ef = !1, f = t.memoizedState, a.state = f, uf(t, r, a, i), lf();
			var p = t.memoizedState;
			o !== d || f !== p || ef || e !== null && e.dependencies !== null && du(e.dependencies) ? (typeof s == "function" && (sg(t, n, s, r), p = t.memoizedState), (u = ef || lg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && du(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, o_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Td(t, e.child, null, i), t.child = Td(t, null, n, i)) : Cg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = T_(e, t, i), e;
	}
	function u_(e, t, n, r) {
		return eu(), t.flags |= 256, Cg(e, t, n, r), t.child;
	}
	var d_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function f_(e) {
		return {
			baseLanes: e,
			cachePool: cd()
		};
	}
	function p_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= i2), e;
	}
	function m_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Tf.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (X) {
				if (i ? bf(t) : Cf(), (e = yl) ? (e = T8(e, xl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ul === null ? null : {
						id: dl,
						overflow: fl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = el(e), n.return = t, t.child = n, vl = t, yl = null)) : e = null, e === null) throw Cl(t);
				return t.lanes = ex(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Cf(), i = t.mode, a = g_({
				mode: "hidden",
				children: a
			}, i), r = Tc(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = f_(n), r.childLanes = p_(e, o, n), t.memoizedState = d_, t_(null, r)) : (bf(t), h_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return v_(e, t, a, o, r, c, s, n);
		}
		return i ? (Cf(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Sc(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Tc(i, a, n, null), i.flags |= 2) : i = Sc(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, t_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = f_(n) : ((a = i.cachePool) === null ? a = cd() : (s = yu._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = p_(e, o, n), t.memoizedState = d_, t_(e.child, r)) : (bf(t), n = e.child, e = n.sibling, n = Sc(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function h_(e, t) {
		return t = g_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function g_(e, t) {
		return e = bc(22, e, null, t), e.lanes = 0, e;
	}
	function __(e, t, n) {
		return Td(t, e.child, null, n), e = h_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function v_(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (bf(t), t.flags &= -257, __(e, t, c)) : t.memoizedState === null ? (Cf(), o = a.fallback, s = t.mode, a = g_({
			mode: "visible",
			children: a.children
		}, s), o = Tc(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Td(t, e.child, null, c), a = t.child, a.memoizedState = f_(c), a.childLanes = p_(e, r, c), t.memoizedState = d_, t_(null, a)) : (Cf(), t.child = e.child, t.flags |= 128, null);
		if (bf(t), ex(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
			return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, nu({
				value: a,
				source: null,
				stack: null
			})), __(e, t, c);
		}
		if (Sg || uu(e, t, c, !1), r = (c & e.childLanes) !== 0, Sg || r) {
			if (pf.current !== null) return __(e, t, c);
			if ((r = yy) !== null && (a = on(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, hc(e, a), n4(r, e, a), xg;
			return E8(o) || m4(), __(e, t, c);
		}
		return E8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, yl = nx(o.nextSibling), vl = t, X = !0, bl = null, xl = !1, e !== null && _l(t, e), t = h_(t, a.children), t.flags |= 0x8001000, t);
	}
	function y_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), cu(e.return, t, n);
	}
	function b_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && tp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function x_(e, t, n, r, i, a) {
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
	function S_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function C_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Tf.current;
		if (t.flags & 128) return Ef(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ef(t, o), i === "backwards" && e !== null ? (S_(e), Cg(e, t, r, n), S_(e)) : Cg(e, t, r, n), r = X ? sl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && y_(e, n, t);
			else if (e.tag === 19) y_(e, n, t);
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
				(n = b_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, S_(t)), x_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && tp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				x_(t, !0, n, null, a, r);
				break;
			case "together":
				x_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = b_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), x_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function w_(e, t, n) {
		var r = t.pendingProps;
		return ou(t, t.type, r.value), Cg(e, t, r.children, n), t.child;
	}
	function T_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), t2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (uu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Sc(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Sc(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function E_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && du(e));
	}
	function e1(e, t, n) {
		switch (t.tag) {
			case 3:
				he(t, t.stateNode.containerInfo), ou(t, yu, e.memoizedState.cache), eu();
				break;
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he(t, t.stateNode.containerInfo);
				break;
			case 10:
				ou(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, xf(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return bf(t), t.flags |= 128, null;
					r = uu(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? m_(e, t, n) : (bf(t), (e = T_(e, t, n)) === null ? null : e.sibling);
				}
				bf(t);
				break;
			case 19:
				if (t.flags & 128) return C_(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (uu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return C_(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ef(t, Tf.current), r) break;
				return null;
			case 22: return t.lanes = 0, e_(e, t, n, t.pendingProps);
			case 24: ou(t, yu, e.memoizedState.cache);
		}
		return T_(e, t, n);
	}
	function t1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Sg = !0;
			else {
				if (!E_(e, n) && !(t.flags & 128)) return Sg = !1, e1(e, t, n);
				Sg = !!(e.flags & 131072);
			}
		} else Sg = !1, X && t.flags & 1048576 && ml(t, sl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = hd(t.elementType), t.type = e, typeof e == "function") xc(e) ? (r = dg(e, r), t.tag = 1, t = l_(null, t, e, r, n)) : (t.tag = 0, t = s_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === F) {
								t.tag = 11, t = wg(null, t, e, r, n);
								break e;
							}
							if (a === R) {
								t.tag = 14, t = Tg(null, t, e, r, n);
								break e;
							}
							if (a === P) {
								t.tag = 10, t.type = e, t = w_(null, t, n);
								break e;
							}
						}
						throw t = ae(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return s_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = dg(r, t.pendingProps), l_(e, t, r, a, n);
			case 3:
				e: {
					if (he(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, nf(e, t), uf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ou(t, yu, r), r !== o.cache && lu(t, [yu], n, !0), lf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = u_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = rl(Error(i(424)), t), nu(a), t = u_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, yl = nx(e.firstChild), vl = t, X = !0, bl = null, xl = !0, n = Ed(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (eu(), r === a) {
							t = T_(e, t, n);
							break e;
						}
						Cg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return o_(e, t), e === null ? (n = gx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : X || (t.stateNode = ob(t.type, t.pendingProps, pe.current, t)) : t.memoizedState = gx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return _e(t), e === null && X && (r = t.stateNode = sx(t.type, t.pendingProps, pe.current), vl = t, xl = !0, a = yl, hb(t.type) ? (rx = a, yl = nx(r.firstChild)) : yl = a), Cg(e, t, t.pendingProps.children, n), o_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && X && ((a = r = yl) && ((r = C8(r, t.type, t.pendingProps, xl)) === null ? a = !1 : (t.stateNode = r, vl = t, yl = nx(r.firstChild), xl = !1, a = !0)), a || Cl(t)), _e(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, sb(a, o) ? r = null : s !== null && sb(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = mp(e, t, _p, null, null, n), _5._currentValue = a), o_(e, t), Cg(e, t, r, n), t.child;
			case 6: return e === null && X && ((e = n = yl) && ((n = w8(n, t.pendingProps, xl)) === null ? e = !1 : (t.stateNode = n, vl = t, yl = null, e = !0)), e || Cl(t)), null;
			case 13: return m_(e, t, n);
			case 4: return he(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Td(t, null, r, n) : Cg(e, t, r, n), t.child;
			case 11: return wg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, o_(e, t), Cg(e, t, r, n), t.child;
			case 8:
			case 12: return Cg(e, t, t.pendingProps.children, n), t.child;
			case 10: return w_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, fu(t), a = pu(a), r = r(a), t.flags |= 1, Cg(e, t, r, n), t.child;
			case 14: return Tg(e, t, t.type, t.pendingProps, n);
			case 15: return Eg(e, t, t.type, t.pendingProps, n);
			case 19: return C_(e, t, n);
			case 31: return a_(e, t, n);
			case 22: return e_(e, t, n, t.pendingProps);
			case 24: return fu(t), r = pu(yu), e === null ? ((a = od()) === null && (a = yy, o = bu(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, tf(t), ou(t, yu, a)) : ((e.lanes & n) !== 0 && (nf(e, t), uf(t, null, null, n), lf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ou(t, yu, r), r !== a.cache && lu(t, [yu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ou(t, yu, r))), Cg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : X && hl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : o_(e, t), Cg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function n1(e) {
		e.flags |= 4;
	}
	function r1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? i5(t, r) : i5(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (d4()) e.flags |= 8192;
				else throw gd = fd, ud;
			}
		} else e.flags &= -16777217;
	}
	function i1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !a5(t)) {
			if (d4()) e.flags |= 8192;
			else throw gd = fd, ud;
		}
	}
	function a1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Et(), e.lanes |= t, a2 |= t);
	}
	function o1(e, t) {
		if (!X) switch (e.tailMode) {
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
	function s1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function c1(e, t, n) {
		var r = t.pendingProps;
		switch (gl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return s1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), su(yu), ge(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (El(t) ? n1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, tu())), s1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (n1(t), o === null ? (s1(t), r1(t, a, null, r, n)) : (s1(t), i1(t, o))) : o ? o === e.memoizedState ? (s1(t), t.flags &= -16777217) : (n1(t), s1(t), i1(t, o)) : ((e = e.memoizedProps) !== r && n1(t), s1(t), r1(t, a, e, r, n)), null;
			case 27:
				if (ve(t), n = pe.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return s1(t), t.subtreeFlags &= -33554433, null;
					}
					e = de.current, El(t) ? wl(t, e) : (e = sx(a, r, n), t.stateNode = e, n1(t));
				}
				return s1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ve(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return s1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = de.current, El(t)) wl(t, o);
					else {
						var s = rb(pe.current);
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
						o[fn] = t, o[pn] = r;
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
						r && n1(t);
					}
				}
				return s1(t), t.subtreeFlags &= -33554433, r1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = pe.current, El(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = vl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[fn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || b6(e.nodeValue, n))) || Cl(t, !0);
					} else e = rb(e).createTextNode(r), e[fn] = t, t.stateNode = e;
				}
				return s1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = El(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[fn] = t;
						} else eu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						s1(t), e = !1;
					} else n = tu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (wf(t), t) : (wf(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return s1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = El(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[fn] = t;
						} else eu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						s1(t), a = !1;
					} else a = tu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (wf(t), t) : (wf(t), null);
				}
				return wf(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), a1(t, t.updateQueue), s1(t), null);
			case 4: return ge(), e === null && u6(t.stateNode.containerInfo), t.flags |= 67108864, s1(t), null;
			case 10: return su(t.type), s1(t), null;
			case 19:
				if (ep(t), (r = t.memoizedState) === null) return s1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) o1(r, !1);
					else {
						if (e2 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = tp(e)) !== null) {
								for (t.flags |= 128, o1(r, !1), e = o.updateQueue, t.updateQueue = e, a1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Cc(n, e), n = n.sibling;
								return Ef(t, Tf.current & 1 | 2), X && pl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && it() > d2 && (t.flags |= 128, a = !0, o1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = tp(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, a1(t, e), o1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !X) return s1(t), null;
						} else 2 * it() - r.renderingStartTime > d2 && n !== 536870912 && (t.flags |= 128, a = !0, o1(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = it(), e.sibling = null, o = Tf.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || X ? Ef(t, o) : (n = o, K(vf, t), K(Tf, n), yf === null && (yf = t)), X && pl(t, r.treeForkCount), e;
				}
				return s1(t), null;
			case 22:
			case 23: return wf(t), _f(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (s1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : s1(t), (n = t.updateQueue) !== null && a1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ue(ad), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), su(yu), s1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, s1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function l1(e, t) {
		switch (gl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return su(yu), ge(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ve(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (wf(t), t.alternate === null) throw Error(i(340));
					eu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (wf(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					eu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return ep(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ge(), null;
			case 10: return su(t.type), null;
			case 22:
			case 23: return wf(t), _f(), e !== null && ue(ad), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return su(yu), null;
			default: return null;
		}
	}
	function u1(e, t) {
		switch (gl(t), t.tag) {
			case 3:
				su(yu), ge();
				break;
			case 26:
			case 27:
			case 5:
				ve(t);
				break;
			case 4:
				ge();
				break;
			case 31:
				t.memoizedState !== null && wf(t);
				break;
			case 13:
				wf(t);
				break;
			case 19:
				ep(t);
				break;
			case 10:
				su(t.type);
				break;
			case 22:
			case 23:
				wf(t), _f(), e !== null && ue(ad);
				break;
			case 24: su(yu);
		}
	}
	function d1(e, t) {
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
			c3(t, t.return, e);
		}
	}
	function f1(e, t, n) {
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
								c3(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			c3(t, t.return, e);
		}
	}
	function p1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				ff(t, n);
			} catch (t) {
				c3(e, e.return, t);
			}
		}
	}
	function m1(e, t, n) {
		n.props = dg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			c3(e, t, n);
		}
	}
	function h1(e, t) {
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
						var i = e.stateNode, a = ac(e.memoizedProps, i);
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
			c3(e, t, n);
		}
	}
	function g1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				c3(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				c3(e, t, n);
			}
			else n.current = null;
		}
	}
	function _1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) b8(e.stateNode, t[n]);
	}
	function v1(e) {
		for (var t = e.return; t !== null && (x1(t) && b8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function y1(e) {
		for (var t = e.return; t !== null && (x1(t) && x8(e.stateNode, t.stateNode), !b1(t));) t = t.return;
	}
	function b1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function x1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function S1(e) {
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
			c3(e, e.return, t);
		}
	}
	function C1(e, t, n) {
		try {
			var r = e.stateNode;
			T6(r, e.type, n, t), r[pn] = t;
		} catch (t) {
			c3(e, e.return, t);
		}
	}
	function w1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hb(e.type) || e.tag === 4;
	}
	function T1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || w1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && hb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function E1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = oi)), _1(e, r), lr = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, hb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (E1(e, t, n, r), e = e.sibling; e !== null;) E1(e, t, n, r), e = e.sibling;
	}
	function e0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), _1(e, r), lr = !0;
		else if (i !== 4 && (i === 27 && (_1(e, r), r = null, hb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (e0(e, t, n, r), e = e.sibling; e !== null;) e0(e, t, n, r), e = e.sibling;
	}
	function t0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			C6(t, r, n), t[fn] = e, t[pn] = n;
		} catch (t) {
			c3(e, e.return, t);
		}
	}
	var n0 = !1, r0 = null;
	function i0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (n0 = !0);
	}
	var a0 = null;
	function o0() {
		var e = a0;
		return a0 = null, e;
	}
	var s0 = 0;
	function c0(e, t, n, r, i) {
		return s0 = 0, l0(e.child, t, n, r, i);
	}
	function l0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = xb(o);
					r.push(s), s.view && (a = !0);
				} else a || xb(o).view && (a = !0);
				n0 = !0, vb(o, s0 === 0 ? t : t + "_" + s0, n), s0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || l0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function u0(e, t) {
		for (; e !== null;) e.tag === 5 ? yb(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || u0(e.child, t), e = e.sibling;
	}
	function d0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (d0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = sc(t.default, t.share)) !== "none" && (c0(e, n, t, null, !1) || u0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function f0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = ac(r, n), a = sc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? d0(e) : c0(e, i, a, null, !1) ? (d0(e), n.paired || t || t4(e, r.onEnter)) : u0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) f0(e, t), e = e.sibling;
		else d0(e);
	}
	function p0(e) {
		if (r0 !== null && r0.size !== 0) {
			var t = r0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = sc(n.default, n.share);
								if (a !== "none" && (c0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, t4(e, n.onShare)) : u0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					p0(e);
				}
				e = e.sibling;
			}
		}
	}
	function m0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = ac(t, e.stateNode), r = r0 === null ? void 0 : r0.get(n), i = sc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (c0(e, n, i, null, !1) ? r === void 0 ? t4(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, r0.delete(n), t4(e, t.onShare)) : u0(e.child, !1)), r0 !== null && p0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) m0(e), e = e.sibling;
		else r0 !== null && p0(e);
	}
	function h0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = ac(t, e.stateNode);
				t = sc(t.default, t.update), e.flags &= -5, t !== "none" && c0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && h0(e);
			e = e.sibling;
		}
	}
	function g0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, u0(e.child, !1));
				}
				g0(e);
			}
			e = e.sibling;
		}
	}
	function _0(e) {
		if (e.tag === 30) e.stateNode.paired = null, u0(e.child, !1), g0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) _0(e), e = e.sibling;
		else g0(e);
	}
	function v0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? u0(e.child, !1) : e.subtreeFlags & 33554432 && v0(e), e = e.sibling;
	}
	function y0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && s0 < a.length) {
					var l = a[s0], u = xb(c);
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
				e.flags & 4 && vb(c, s0 === 0 ? n : n + "_" + s0, i), s && e.flags & 4 || (a0 === null && (a0 = []), a0.push(c, s0 === 0 ? r : r + "_" + s0, t.memoizedProps)), s0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : y0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function b0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = ac(n, r), a = sc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				s0 = 0, i = y0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || t4(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && b0(e, t);
			e = e.sibling;
		}
	}
	var x0 = !1, S0 = !1, C0 = !1, w0 = !1, T0 = typeof WeakSet == "function" ? WeakSet : Set, E0 = null, ev = !1, tv = !1, nv = !1, rv = !1;
	function iv(e, t, n) {
		if (e = e.containerInfo, tb = T5, e = cs(e), ls(e)) {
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
		}, T5 = !1, n = (n & 335544064) === n, E0 = t, t = n ? 9270 : 1024; E0 !== null;) {
			if (e = E0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && m0(r[a]);
			if (e.alternate === null && e.flags & 2) n && i0(e), av(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && m0(r), av(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && i0(e), av(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, E0 = r) : (n && h0(e), av(n));
			}
		}
		r0 = null;
	}
	function av(e) {
		for (; E0 !== null;) {
			var t = E0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = dg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							c3(t, t.return, e);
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
					n && r !== null && (n = ac(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = sc(a.default, a.update)) !== "none" && c0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, E0 = r;
				break;
			}
			E0 = t.return;
		}
	}
	function ov(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ev(e, n), r & 4 && d1(5, n);
				break;
			case 1:
				if (Ev(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						c3(n, n.return, e);
					}
					else {
						var i = dg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							c3(n, n.return, e);
						}
					}
				}
				r & 64 && p1(n), r & 512 && h1(n, n.return);
				break;
			case 3:
				if (Ev(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						ff(e, t);
					} catch (e) {
						c3(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && t0(n);
			case 26:
			case 5:
				Ev(e, n), t === null && r & 4 && S1(n), r & 512 && h1(n, n.return);
				break;
			case 12:
				Ev(e, n);
				break;
			case 31:
				Ev(e, n), r & 4 && hv(e, n);
				break;
			case 13:
				Ev(e, n), r & 4 && gv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = f3.bind(null, n), tx(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || x0)) {
					var a = t !== null && t.memoizedState !== null || S0;
					t = x0, i = S0, x0 = r, (S0 = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), ty(e, n, r)) : Ev(e, n), x0 = t, S0 = i;
				}
				break;
			case 30:
				Ev(e, n), r & 512 && h1(n, n.return);
				break;
			case 7: r & 512 && h1(n, n.return);
			default: Ev(e, n);
		}
	}
	function sv(e, t) {
		for (e = e.child; e !== null;) cv(e, t), e = e.sibling;
	}
	function cv(e, t) {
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
					c3(e, e.return, t);
				}
				lv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, lr = !0;
				} catch (t) {
					c3(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? _b(s, !0) : _b(e.stateNode, !1);
				} catch (t) {
					c3(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && sv(e, t);
				break;
			default: sv(e, t);
		}
	}
	function lv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						cv(n, r);
						break e;
					case 22:
						n.memoizedState === null && lv(n, r);
						break e;
					default: lv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function uv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, uv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && xn(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var dv = null, fv = !1;
	function pv(e, t, n) {
		for (n = n.child; n !== null;) mv(e, t, n), n = n.sibling;
	}
	function mv(e, t, n) {
		if (pt && typeof pt.onCommitFiberUnmount == "function") try {
			pt.onCommitFiberUnmount(ft, n);
		} catch {}
		switch (n.tag) {
			case 26:
				S0 || g1(n, t), pv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !S0 && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				S0 || g1(n, t), y1(n);
				var r = dv, i = fv;
				hb(n.type) && (dv = n.stateNode, fv = !1), pv(e, t, n), cx(n.stateNode, n.type, n.memoizedProps), dv = r, fv = i;
				break;
			case 5: S0 || g1(n, t), y1(n);
			case 6:
				if (n.tag === 6 && y1(n), r = dv, i = fv, dv = null, pv(e, t, n), dv = r, fv = i, dv !== null) {
					if (fv) try {
						(dv.nodeType === 9 ? dv.body : dv.nodeName === "HTML" ? dv.ownerDocument.body : dv).removeChild(n.stateNode), lr = !0;
					} catch (e) {
						c3(n, t, e);
					}
					else try {
						dv.removeChild(n.stateNode), lr = !0;
					} catch (e) {
						c3(n, t, e);
					}
				}
				break;
			case 18:
				dv !== null && (fv ? (e = dv, gb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), w7(e)) : gb(dv, n.stateNode));
				break;
			case 4:
				r = dv, i = fv, dv = n.stateNode.containerInfo, fv = !0, pv(e, t, n), dv = r, fv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				f1(2, n, t), S0 || f1(4, n, t), pv(e, t, n);
				break;
			case 1:
				S0 || (g1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && m1(n, t, r)), pv(e, t, n);
				break;
			case 21:
				pv(e, t, n);
				break;
			case 22:
				S0 = (r = S0) || n.memoizedState !== null, pv(e, t, n), S0 = r;
				break;
			case 30:
				g1(n, t), pv(e, t, n);
				break;
			case 7:
				S0 || g1(n, t), pv(e, t, n);
				break;
			default: pv(e, t, n);
		}
	}
	function hv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				w7(e);
			} catch (e) {
				c3(t, t.return, e);
			}
		}
	}
	function gv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			w7(e);
		} catch (e) {
			c3(t, t.return, e);
		}
	}
	function _v(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new T0()), t;
			case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new T0()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function vv(e, t) {
		var n = _v(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = p3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function yv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (hb(l.type)) {
							dv = l.stateNode, fv = !1;
							break e;
						}
						break;
					case 5:
						dv = l.stateNode, fv = !1;
						break e;
					case 3:
					case 4:
						dv = l.stateNode.containerInfo, fv = !0;
						break e;
				}
				l = l.return;
			}
			if (dv === null) throw Error(i(160));
			mv(s, c, o), dv = null, fv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) xv(t, e, n), t = t.sibling;
	}
	var bv = null;
	function xv(e, t, n) {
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
				yv(t, e, n), Sv(e), a & 4 && (f1(3, e, e.return), d1(3, e), f1(5, e, e.return));
				break;
			case 1:
				yv(t, e, n), Sv(e), a & 512 && (S0 || r === null || g1(r, r.return)), a & 64 && x0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = bv, yv(t, e, n), Sv(e), a & 512 && (S0 || r === null || g1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (x0) e.stateNode = ob(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[yn] || r[fn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), C6(r, t, n), r[fn] = e, En(r), t = r;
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
										r[fn] = e, En(r), t = r;
									}
									e.stateNode = t;
								}
							} else x0 || n5(o, e.type, e.stateNode);
						} else e.stateNode = Cx(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && C1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || S0 || t.parentNode.removeChild(t) : a.count--, n === null ? x0 || n5(o, e.type, e.stateNode) : Cx(o, n, e.memoizedProps));
				}
				break;
			case 27:
				yv(t, e, n), Sv(e), a & 512 && (S0 || r === null || g1(r, r.return)), r !== null && a & 4 && C1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = C0, C0 = !1, yv(t, e, n), C0 = o, Sv(e), a & 512 && (S0 || r === null || g1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						Tr(t, ""), lr = !0;
					} catch (t) {
						c3(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, C1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (w0 = !0);
				break;
			case 6:
				if (yv(t, e, n), Sv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, lr = !0;
					} catch (t) {
						c3(e, e.return, t);
					}
				}
				break;
			case 3:
				if (lr = !1, e5 = null, o = bv, bv = fx(t.containerInfo), yv(t, e, n), bv = o, Sv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					w7(t.containerInfo);
				} catch (t) {
					c3(e, e.return, t);
				}
				w0 && (w0 = !1, Cv(e)), lr = !1;
				break;
			case 4:
				a = C0, C0 = x0, r = ur(), o = bv, bv = fx(e.stateNode.containerInfo), yv(t, e, n), Sv(e), bv = o, lr && tv && (nv = !0), lr = r, C0 = a;
				break;
			case 12:
				yv(t, e, n), Sv(e);
				break;
			case 31:
				yv(t, e, n), Sv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, vv(e, t));
				break;
			case 13:
				yv(t, e, n), Sv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (l2 = it()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, vv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = x0, l = S0, u = C0;
				x0 = c || o, C0 = u || o, S0 = l || s, yv(t, e, n), S0 = l, C0 = u, x0 = c, Sv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || x0 || S0 || (t = s || S0, n = x0, r = S0, x0 = o || x0, S0 = t, ey(e, 2), x0 = n, S0 = r), !o && C0 || sv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, vv(e, n));
				break;
			case 19:
				yv(t, e, n), Sv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, vv(e, t));
				break;
			case 30:
				a & 512 && (S0 || r === null || g1(r, r.return)), a = ur(), o = tv, s = (n & 335544064) === n, c = e.memoizedProps, tv = s && sc(c.default, c.update) !== "none", yv(t, e, n), Sv(e), s && r !== null && lr && (e.flags |= 4), tv = o, lr = a;
				break;
			case 21: break;
			case 7: a & 512 && (S0 || r === null || g1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: yv(t, e, n), Sv(e);
		}
	}
	function Sv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (w1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (x1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (b1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						e0(e, T1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (Tr(l, ""), n.flags &= -33), e0(e, T1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						E1(e, T1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				c3(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Cv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Cv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, T5 = !0, t.reset(), T5 = !1), e = e.sibling;
		}
	}
	function wv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Tv(t, e), t = t.sibling;
		else b0(t, !1);
	}
	function Tv(e, t) {
		var n = e.alternate;
		if (n === null) f0(e, !1);
		else switch (e.tag) {
			case 3:
				if (rv = ev = !1, o0(), wv(t, e), !ev && !nv) {
					if ((e = a0) !== null) for (var r = 0; r < e.length; r += 3) {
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
					})), rv = !0;
				}
				a0 = null;
				break;
			case 5:
				wv(t, e);
				break;
			case 4:
				r = ev, ev = !1, wv(t, e), ev && (nv = !0), ev = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? wv(t, e) : f0(e, !1));
				break;
			case 30:
				r = ev, i = o0(), ev = !1, wv(t, e), ev && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = ac(a, o), o = ac(n.memoizedProps, o);
				var s = sc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, s0 = 0, t = y0(e, n, t, o, s, a, !0), s0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (t4(e, e.memoizedProps.onUpdate), a0 = i) : i !== null && (i.push.apply(i, a0), a0 = i), ev = e.flags & 32 ? !0 : r;
				break;
			default: wv(t, e);
		}
	}
	function Ev(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) ov(e, t.alternate, t), t = t.sibling;
	}
	function ey(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					f1(4, n, n.return), ey(n, r);
					break;
				case 1:
					g1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && m1(n, n.return, i), ey(n, r);
					break;
				case 27: r & 2 && cx(n.stateNode, n.type, n.memoizedProps);
				case 5:
					g1(n, n.return), n.tag !== 5 && n.tag !== 27 || y1(n), ey(n, r);
					break;
				case 6:
					y1(n);
					break;
				case 26:
					g1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || S0 || i.parentNode.removeChild(i), ey(n, r);
					break;
				case 22:
					n.memoizedState === null && ey(n, r);
					break;
				case 30:
					g1(n, n.return), ey(n, r);
					break;
				case 7: g1(n, n.return);
				default: ey(n, r);
			}
			e = e.sibling;
		}
	}
	function ty(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					ty(i, a, n), d1(4, a);
					break;
				case 1:
					if (ty(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						c3(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) df(l[i], c);
						} catch (e) {
							c3(r, r.return, e);
						}
					}
					s && o & 64 && p1(a), h1(a, a.return);
					break;
				case 27: n & 2 && t0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || v1(a), ty(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 6:
					v1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || x0 || n5(fx(c.ownerDocument), a.type, c), ty(i, a, n), s && r === null && o & 4 && S1(a), h1(a, a.return);
					break;
				case 12:
					ty(i, a, n);
					break;
				case 31:
					ty(i, a, n), s && o & 4 && hv(i, a);
					break;
				case 13:
					ty(i, a, n), s && o & 4 && gv(i, a);
					break;
				case 22:
					a.memoizedState === null && ty(i, a, n), h1(a, a.return);
					break;
				case 30:
					ty(i, a, n), h1(a, a.return);
					break;
				case 7: h1(a, a.return);
				default: ty(i, a, n);
			}
			t = t.sibling;
		}
	}
	function ny(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && xu(n));
	}
	function ry(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && xu(e));
	}
	function iy(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ay(e, t, n, r), t = t.sibling;
		else i && v0(t);
	}
	function ay(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && _0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				iy(e, t, n, r), a & 2048 && d1(9, t);
				break;
			case 1:
				iy(e, t, n, r);
				break;
			case 3:
				iy(e, t, n, r), i && rv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && xu(a)));
				break;
			case 12:
				if (a & 2048) {
					iy(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						c3(t, t.return, e);
					}
				} else iy(e, t, n, r);
				break;
			case 31:
			case 13:
				iy(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && _0(t), o._visibility & 2 ? iy(e, t, n, r) : (o._visibility |= 2, oy(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && _0(s), o._visibility & 2 ? iy(e, t, n, r) : sy(e, t)), a & 2048 && ny(s, t);
				break;
			case 24:
				iy(e, t, n, r), a & 2048 && ry(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (u0(a.child, !0), u0(t.child, !0)), iy(e, t, n, r);
				break;
			default: iy(e, t, n, r);
		}
	}
	function oy(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					oy(a, o, s, c, i), d1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, oy(a, o, s, c, i)) : u._visibility & 2 ? oy(a, o, s, c, i) : sy(a, o), i && l & 2048 && ny(o.alternate, o);
					break;
				case 24:
					oy(a, o, s, c, i), i && l & 2048 && ry(o.alternate, o);
					break;
				default: oy(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function sy(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					sy(n, r), i & 2048 && ny(r.alternate, r);
					break;
				case 24:
					sy(n, r), i & 2048 && ry(r.alternate, r);
					break;
				default: sy(n, r);
			}
			t = t.sibling;
		}
	}
	var cy = 8192;
	function ly(e, t, n) {
		if (e.subtreeFlags & cy) for (e = e.child; e !== null;) uy(e, t, n), e = e.sibling;
	}
	function uy(e, t, n) {
		switch (e.tag) {
			case 26:
				ly(e, t, n), e.flags & cy && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && s5(n, e)) : c5(n, bv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				ly(e, t, n), e.flags & cy && (e = e.stateNode, (t & 335544128) === t && s5(n, e));
				break;
			case 3:
			case 4:
				var r = bv;
				bv = fx(e.stateNode.containerInfo), ly(e, t, n), bv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = cy, cy = 16777216, ly(e, t, n), cy = r) : ly(e, t, n));
				break;
			case 30:
				if ((e.flags & cy) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, r0 === null && (r0 = /* @__PURE__ */ new Map()), r0.set(r, i);
				}
				ly(e, t, n);
				break;
			default: ly(e, t, n);
		}
	}
	function dy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function fy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				E0 = r, hy(r, e);
			}
			dy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) py(e), e = e.sibling;
	}
	function py(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				fy(e), e.flags & 2048 && f1(9, e, e.return);
				break;
			case 3:
			case 12:
				fy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, my(e)) : fy(e);
				break;
			default: fy(e);
		}
	}
	function my(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				E0 = r, hy(r, e);
			}
			dy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					f1(8, t, t.return), my(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, my(t));
					break;
				default: my(t);
			}
			e = e.sibling;
		}
	}
	function hy(e, t) {
		for (; E0 !== null;) {
			var n = E0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					f1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: xu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, E0 = r;
			else for (n = e; E0 !== null;) {
				r = E0;
				var i = r.sibling, a = r.return;
				if (uv(r), r === n) {
					E0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, E0 = i;
					break;
				}
				E0 = a;
			}
		}
	}
	var gy = {
		getCacheForType: function(e) {
			var t = pu(yu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return pu(yu).controller.signal;
		}
	}, _y = typeof WeakMap == "function" ? WeakMap : Map, vy = 0, yy = null, Q = null, by = 0, xy = 0, Sy = null, Cy = !1, wy = !1, Ty = !1, Ey = 0, e2 = 0, t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = 0, o2 = null, s2 = null, c2 = !1, l2 = 0, u2 = 0, d2 = 1e400, f2 = null, p2 = null, m2 = 0, h2 = null, g2 = null, _2 = 0, v2 = 0, y2 = null, b2 = null, x2 = null, S2 = null, C2 = null, w2 = 0, T2 = null;
	function E2() {
		return vy & 2 && by !== 0 ? by & -by : U.T === null ? ln() : e6();
	}
	function e4() {
		if (i2 === 0) {
			if (!(by & 536870912) || X) {
				var e = yt;
				!((yt <<= 1) & 3932160) && (yt = 262144), i2 = e;
			} else i2 = 536870912;
		}
		return (e = vf.current) !== null && (e.flags |= 32), i2;
	}
	function t4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = e8(ac(e.memoizedProps, n))), S2 === null && (S2 = []), S2.push(t.bind(null, r));
		}
	}
	function n4(e, t, n) {
		(e === yy && (xy === 2 || xy === 9) || e.cancelPendingCommit !== null) && (l4(e, 0), o4(e, by, i2, !1)), tn(e, n), vy & 2 && e === yy || (e === yy && (!(vy & 2) && (n2 |= n), e2 === 4 && o4(e, by, i2, !1)), b3(e));
	}
	function r4(e, t, n) {
		if (vy & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Ct(e, t), a = r ? _4(e, t) : h4(e, t, !0), o = r;
		do {
			if (a === 0) {
				wy && !r && o4(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !a4(n)) a = h4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = o2;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (l4(c, s).flags |= 256), (s = h4(c, s, !1)) !== 2 && s !== 6) {
								if (Ty && !l) {
									c.errorRecoveryDisabledLanes |= o, n2 |= o, a = 4;
									break e;
								}
								o = s2, s2 = a, o !== null && (s2 === null ? s2 = o : s2.push.apply(s2, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					l4(e, 0), o4(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							o4(r, t, i2, !Cy);
							break e;
						case 2:
							s2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = l2 + 300 - it(), 10 < a)) {
						if (o4(r, t, i2, !Cy), St(r, 0, !0) !== 0) break e;
						_2 = t, r.timeoutHandle = lb(i4.bind(null, r, n, s2, f2, c2, t, i2, n2, a2, Cy, o, "Throttled", -0, 0), a);
						break e;
					}
					i4(r, n, s2, f2, c2, t, i2, n2, a2, Cy, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		b3(e);
	}
	function i4(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
		}, r0 = null, uy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = f5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? l2 - it() : (a & 4194048) === a ? u2 - it() : 0, (m = u5(d, m)) !== null) ? (_2 = a, e.cancelPendingCommit = m(w4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), o4(e, a, o, !l)) : w4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function a4(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!ns(a(), i)) return !1;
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
	function o4(e, t, n, r) {
		t = wt(e, t), t &= ~r2, t &= ~n2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ht(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && rn(e, n, t);
	}
	function s4() {
		return vy & 6 ? !0 : (x3(0, !1), !1);
	}
	function c4() {
		if (Q !== null) {
			if (xy === 0) var e = Q.return;
			else e = Q, au = iu = null, bp(e), yd = null, bd = 0, e = Q;
			for (; e !== null;) u1(e.alternate, e), e = e.return;
			Q = null;
		}
	}
	function l4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, ub(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), _2 = 0, c4(), yy = e, Q = n = Sc(e.current, null), by = t, xy = 0, Sy = null, Cy = !1, wy = Ct(e, t), Ty = !1, a2 = i2 = r2 = n2 = t2 = e2 = 0, s2 = o2 = null, c2 = !1, Ey = wt(e, t), fc(), n;
	}
	function u4(e, t) {
		Z = null, U.H = rg, t === ld || t === dd ? (t = _d(), xy = 3) : t === ud ? (t = _d(), xy = 4) : xy = t === xg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Sy = t, Q === null && (e2 = 1, hg(e, rl(t, e.current)));
	}
	function d4() {
		var e = vf.current;
		return e === null ? !0 : (by & 4194048) === by ? yf === null : (by & 62914560) === by || by & 536870912 ? e === yf : !1;
	}
	function f4() {
		var e = U.H;
		return U.H = rg, e === null ? rg : e;
	}
	function p4() {
		var e = U.A;
		return U.A = gy, e;
	}
	function m4() {
		e2 = 4, Cy || (by & 4194048) !== by && vf.current !== null || (wy = !0), !(t2 & 0x7ffffff) && !(n2 & 0x7ffffff) || yy === null || o4(yy, by, i2, !1);
	}
	function h4(e, t, n) {
		var r = vy;
		vy |= 2;
		var i = f4(), a = p4();
		(yy !== e || by !== t) && (f2 = null, l4(e, t)), t = !1;
		var o = e2;
		e: do
			try {
				if (xy !== 0 && Q !== null) {
					var s = Q, c = Sy;
					switch (xy) {
						case 8:
							c4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							vf.current === null && (t = !0);
							var l = xy;
							if (xy = 0, Sy = null, x4(e, s, c, l), n && wy) {
								o = 0;
								break e;
							}
							break;
						default: l = xy, xy = 0, Sy = null, x4(e, s, c, l);
					}
				}
				g4(), o = e2;
				break;
			} catch (t) {
				u4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, au = iu = null, vy = r, U.H = i, U.A = a, Q === null && (yy = null, by = 0, fc()), o;
	}
	function g4() {
		for (; Q !== null;) y4(Q);
	}
	function _4(e, t) {
		var n = vy;
		vy |= 2;
		var r = f4(), a = p4();
		yy !== e || by !== t ? (f2 = null, d2 = it() + 500, l4(e, t)) : wy = Ct(e, t);
		e: do
			try {
				if (xy !== 0 && Q !== null) {
					t = Q;
					var o = Sy;
					t: switch (xy) {
						case 1:
							xy = 0, Sy = null, x4(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (pd(o)) {
								xy = 0, Sy = null, b4(t);
								break;
							}
							t = function() {
								xy !== 2 && xy !== 9 || yy !== e || (xy = 7), b3(e);
							}, o.then(t, t);
							break e;
						case 3:
							xy = 7;
							break e;
						case 4:
							xy = 5;
							break e;
						case 7:
							pd(o) ? (xy = 0, Sy = null, b4(t)) : (xy = 0, Sy = null, x4(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Q.tag) {
								case 26: s = Q.memoizedState;
								case 5:
								case 27:
									var c = Q;
									if (s ? a5(s) : c.stateNode.complete) {
										xy = 0, Sy = null;
										var l = c.sibling;
										if (l !== null) Q = l;
										else {
											var u = c.return;
											u === null ? Q = null : (Q = u, S4(u));
										}
										break t;
									}
							}
							xy = 0, Sy = null, x4(e, t, o, 5);
							break;
						case 6:
							xy = 0, Sy = null, x4(e, t, o, 6);
							break;
						case 8:
							c4(), e2 = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				v4();
				break;
			} catch (t) {
				u4(e, t);
			}
		while (1);
		return au = iu = null, U.H = r, U.A = a, vy = n, Q === null ? (yy = null, by = 0, fc(), e2) : 0;
	}
	function v4() {
		for (; Q !== null && !nt();) y4(Q);
	}
	function y4(e) {
		var t = t1(e.alternate, e, Ey);
		e.memoizedProps = e.pendingProps, t === null ? S4(e) : Q = t;
	}
	function b4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = c_(n, t, t.pendingProps, t.type, void 0, by);
				break;
			case 11:
				t = c_(n, t, t.pendingProps, t.type.render, t.ref, by);
				break;
			case 5:
				bp(t);
				var r = t;
				r === vl && (X ? (Tl(r), r.tag === 5 && r.stateNode != null && (yl = r.stateNode)) : (Tl(r), X = !0));
			default: u1(n, t), t = Q = Cc(t, Ey), t = t1(n, t, Ey);
		}
		e.memoizedProps = e.pendingProps, t === null ? S4(e) : Q = t;
	}
	function x4(e, t, n, r) {
		au = iu = null, bp(t), yd = null, bd = 0;
		var i = t.return;
		try {
			if (bg(e, i, t, n, by)) {
				e2 = 1, hg(e, rl(n, e.current)), Q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Q = i, t;
			e2 = 1, hg(e, rl(n, e.current)), Q = null;
			return;
		}
		t.flags & 32768 ? (X || r === 1 ? e = !0 : wy || by & 536870912 ? e = !1 : (Cy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = vf.current) !== null && r.tag === 13 && (r.flags |= 16384)), C4(t, e)) : S4(t);
	}
	function S4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				C4(t, Cy);
				return;
			}
			e = t.return;
			var n = c1(t.alternate, t, Ey);
			if (n !== null) {
				Q = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				Q = t;
				return;
			}
			Q = t = e;
		} while (t !== null);
		e2 === 0 && (e2 = 5);
	}
	function C4(e, t) {
		do {
			var n = l1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Q = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				Q = e;
				return;
			}
			Q = e = n;
		} while (e !== null);
		e2 = 6, Q = null;
	}
	function w4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			a3();
		while (m2 !== 0);
		if (vy & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === yy && (Q = yy = null, by = 0), g2 = t, h2 = e, _2 = n, y2 = a, b2 = r, T4(e, t, n, s, c, l, f);
		}
	}
	function T4(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (v2 = s, s |= dc, nn(e, n, s, r, i, a), S2 = null, (n & 335544064) === n ? (C2 = function(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}(e), r = 10262) : (C2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
			return et(e, t);
		}(st, function() {
			return o3(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), n0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = U.T, U.T = null, i = W.p, W.p = 2, a = vy, vy |= 4;
			try {
				iv(e, t, n);
			} finally {
				vy = a, W.p = i, U.T = r;
			}
		}
		m2 = 1, n0 ? x2 = Tb(o, e.containerInfo, C2, t3, n3, e3, r3, o3, E4, null, null) : (t3(), n3(), r3());
	}
	function E4(e) {
		m2 !== 0 && (0, h2.onRecoverableError)(e, { componentStack: null });
	}
	function e3() {
		m2 === 3 && (m2 = 0, Tv(g2, h2), m2 = 4);
	}
	function t3() {
		if (m2 === 1) {
			m2 = 0;
			var e = h2, t = g2, n = _2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = U.T, U.T = null;
				var i = W.p;
				W.p = 2;
				var a = vy;
				vy |= 4;
				try {
					tv = nv = !1, xv(t, e, n), n = nb;
					var o = cs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ss(s.ownerDocument.documentElement, s)) {
						if (c !== null && ls(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = os(s, h), v = os(s, g);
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
					vy = a, W.p = i, U.T = r;
				}
			}
			e.current = t, m2 = 2;
		}
	}
	function n3() {
		if (m2 === 2) {
			m2 = 0;
			var e = h2, t = g2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = U.T, U.T = null;
				var r = W.p;
				W.p = 2;
				var i = vy;
				vy |= 4;
				try {
					ov(e, t.alternate, t);
				} finally {
					vy = i, W.p = r, U.T = n;
				}
			}
			m2 = 3;
		}
	}
	function r3() {
		if (m2 === 4 || m2 === 3) {
			m2 = 0;
			var e = x2;
			x2 = null, rt();
			var t = h2, n = g2, r = _2, i = b2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? m2 = 5 : (m2 = 0, g2 = h2 = null, i3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (p2 = null), cn(r), n = n.stateNode, pt && typeof pt.onCommitFiberRoot == "function") try {
				pt.onCommitFiberRoot(ft, n, void 0, (n.current.flags & 128) == 128);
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
			if (i = S2, o = C2, C2 = null, i !== null && (S2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			_2 & 3 && a3(), b3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === T2 ? w2++ : (w2 = 0, T2 = t) : (w2 = 0, T2 = null), x3(0, !1);
		}
	}
	function i3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, xu(t));
	}
	function a3() {
		return x2 !== null && (x2.skipTransition(), x2 = null), t3(), n3(), r3(), o3();
	}
	function o3() {
		if (m2 !== 5) return !1;
		var e = h2, t = v2;
		v2 = 0;
		var n = cn(_2), r = U.T, a = W.p;
		try {
			W.p = 32 > n ? 32 : n, U.T = null, n = y2, y2 = null;
			var o = h2, s = _2;
			if (m2 = 0, g2 = h2 = null, _2 = 0, vy & 6) throw Error(i(331));
			var c = vy;
			if (vy |= 4, py(o.current), ay(o, o.current, s, n), vy = c, x3(0, !1), pt && typeof pt.onPostCommitFiberRoot == "function") try {
				pt.onPostCommitFiberRoot(ft, o);
			} catch {}
			return !0;
		} finally {
			W.p = a, U.T = r, i3(e, t);
		}
	}
	function s3(e, t, n) {
		t = rl(n, t), t = _g(e.stateNode, t, 2), (e = af(e, t, 2)) !== null && (tn(e, 2), b3(e));
	}
	function c3(e, t, n) {
		if (e.tag === 3) s3(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				s3(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (p2 === null || !p2.has(r))) {
					e = rl(n, e), n = vg(2), (r = af(t, n, 2)) !== null && (yg(n, r, t, e), tn(r, 2), b3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function l3(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new _y();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Ty = !0, i.add(n), e = u3.bind(null, e, t, n), t.then(e, e));
	}
	function u3(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, yy === e && (by & n) === n && (e2 === 4 || e2 === 3 && (by & 62914560) === by && 300 > it() - l2 ? vy & 2 ? r2 |= n : l4(e, 0) : r2 |= n, a2 === by && (a2 = 0)), b3(e);
	}
	function d3(e, t) {
		t === 0 && (t = Et()), (e = hc(e, t)) !== null && (tn(e, t), b3(e));
	}
	function f3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), d3(e, n);
	}
	function p3(e, t) {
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
		r !== null && r.delete(t), d3(e, n);
	}
	var m3 = null, h3 = null, g3 = !1, _3 = !1, v3 = !1, y3 = 0;
	function b3(e) {
		e !== h3 && e.next === null && (h3 === null ? m3 = h3 = e : h3 = h3.next = e), _3 = !0, g3 || (g3 = !0, pb(function() {
			vy & 6 ? et(ot, S3) : C3();
		}));
	}
	function x3(e, t) {
		if (!v3 && _3) {
			v3 = !0;
			do
				for (var n = !1, r = m3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ht(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, E3(r, a));
						} else a = by, !((a = St(r, r === yy ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || Ct(r, a) || (n = !0, E3(r, a));
					}
					r = r.next;
				}
			while (n);
			v3 = !1;
		}
	}
	function S3() {
		C3();
	}
	function C3() {
		_3 = g3 = !1;
		var e = 0;
		y3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== cb && (cb = e, !0) : (cb = null, !1);
		}() && (e = y3);
		for (var t = it(), n = null, r = m3; r !== null;) {
			var i = r.next, a = w3(r, t);
			a === 0 ? (r.next = null, n === null ? m3 = i : n.next = i, i === null && (h3 = n)) : (n = r, (e !== 0 || a & 3) && (_3 = !0)), r = i;
		}
		m2 !== 0 && m2 !== 5 || x3(e, !1), y3 !== 0 && (y3 = 0);
	}
	function w3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ht(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Tt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = yy, n = by, n = St(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (xy === 2 || xy === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && tt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Ct(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && tt(r), cn(n)) {
				case 2:
				case 8:
					n = q;
					break;
				case 32:
					n = st;
					break;
				case 268435456:
					n = lt;
					break;
				default: n = st;
			}
			return r = T3.bind(null, e), n = et(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && tt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function T3(e, t) {
		if (m2 !== 0 && m2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (a3() && e.callbackNode !== n) return null;
		var r = by;
		return (r = St(e, e === yy ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (r4(e, r, t), w3(e, it()), e.callbackNode != null && e.callbackNode === n ? T3.bind(null, e) : null);
	}
	function E3(e, t) {
		if (a3()) return null;
		r4(e, t, !0);
	}
	function e6() {
		if (y3 === 0) {
			var e = Eu;
			e === 0 && (e = vt, !((vt <<= 1) & 261888) && (vt = 256)), y3 = e;
		}
		return y3;
	}
	function t6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ai(e);
	}
	function n6(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = t6((i[pn] || null).action), o = r.submitter;
			o && (t = (t = o[pn] || null) ? t6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new ea("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (y3 !== 0) {
								var e = new FormData(i, o);
								gh(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), gh(n, {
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
	for (var r6 = 0; r6 < nc.length; r6++) {
		var i6 = nc[r6];
		rc(i6.toLowerCase(), "on" + (i6[0].toUpperCase() + i6.slice(1)));
	}
	rc(xs, "onAnimationEnd"), rc(Ss, "onAnimationIteration"), rc(Cs, "onAnimationStart"), rc("dblclick", "onDoubleClick"), rc("focusin", "onFocus"), rc("focusout", "onBlur"), rc(ws, "onTransitionRun"), rc(Ts, "onTransitionStart"), rc(Es, "onTransitionCancel"), rc(ec, "onTransitionEnd"), ir("onMouseEnter", ["mouseout", "mouseover"]), ir("onMouseLeave", ["mouseout", "mouseover"]), ir("onPointerEnter", ["pointerout", "pointerover"]), ir("onPointerLeave", ["pointerout", "pointerover"]), rr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), rr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), rr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), rr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), rr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), rr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var a6 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), o6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(a6));
	function s6(e, t) {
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
						cc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						cc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[hn];
		n === void 0 && (n = t[hn] = /* @__PURE__ */ new Set());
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
				t !== "selectionchange" && (o6.has(t) || c6(t, !1, e), c6(t, !0, e));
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
				var c = tc.get(e);
				if (c !== void 0) {
					var l = ea, u = e;
					switch (e) {
						case "keypress": if (Si(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = va;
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
							l = xa;
							break;
						case xs:
						case Ss:
						case Cs:
							l = ua;
							break;
						case ec:
							l = Sa;
							break;
						case "scroll":
						case "scrollend":
							l = na;
							break;
						case "wheel":
							l = Ca;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = da;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ya;
							break;
						case "submit":
							l = ba;
							break;
						case "toggle":
						case "beforetoggle": l = wa;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== si && (u = n.relatedTarget || n.fromElement) && (Sn(u) || u[mn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? Sn(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = sa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ya, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : wn(c), h = l == null ? u : wn(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Sn(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? T(c, l, h6) : null, c !== null && g6(s, u, c, d, !1), l !== null && f !== null && g6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? wn(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = vo;
					else if (fo(c)) {
						if (yo) _ = ts;
						else {
							_ = Eo;
							var v = To;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ni(r.elementType) && (_ = vo) : _ = es;
					if (_ &&= _(e, r)) {
						po(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? wn(r) : window, e) {
					case "focusin":
						(fo(v) || v.contentEditable === "true") && (ds = v, fs = r, ps = null);
						break;
					case "focusout":
						ps = fs = ds = null;
						break;
					case "mousedown":
						ms = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ms = !1, hs(s, n, i);
						break;
					case "selectionchange": if (us) break;
					case "keydown":
					case "keyup": hs(s, n, i);
				}
				var y;
				if (Ea) e: {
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
				else so ? ao(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (no && n.locale !== "ko" && (so || b !== "onCompositionStart" ? b === "onCompositionEnd" && so && (y = xi()) : (vi = i, yi = "value" in vi ? vi.value : vi.textContent, so = !0)), v = m6(r, b), 0 < v.length && (b = new fa(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = oo(n)) !== null) && (b.data = y))), (y = to ? co(e, n) : lo(e, n)) && (b = m6(r, "onBeforeInput"), 0 < b.length && (v = new fa("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), n6(s, e, r, n, i);
			}
			s6(s, t);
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
				fr(e, "class", r);
				break;
			case "tabIndex":
				fr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				fr(e, n, r);
				break;
			case "style":
				ti(e, r, o);
				return;
			case "data": if (t !== "object") {
				fr(e, "data", r);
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
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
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
				$("beforetoggle", e), $("toggle", e), dr(e, "popover", r);
				break;
			case "xlinkActuate":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				pr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				pr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				pr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				pr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				dr(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ri.get(n) || n, dr(e, n, r);
			else return;
		}
		lr = !0;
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
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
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
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[pn] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					lr = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : dr(e, n, r);
				}
				return;
		}
		lr = !0;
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
				$("error", e), $("load", e);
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
				$("invalid", e);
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
				Y(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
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
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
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
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < a6.length; r++) $(a6[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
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
							m !== f && (lr = !0), o = m;
							break;
						case "name":
							m !== f && (lr = !0), a = m;
							break;
						case "checked":
							m !== f && (lr = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (lr = !0), d = m;
							break;
						case "value":
							m !== f && (lr = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (lr = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && x6(e, t, p, m, r, f);
					}
				}
				br(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || x6(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (lr = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (lr = !0), c = o;
						break;
					case "multiple": o !== l && (lr = !0), s = o;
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
						a !== o && (lr = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (lr = !0), m = a;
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
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (lr = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : x6(e, t, l, p, r, m));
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
		return n = rb(n).createElement(e), n[fn] = r, n[pn] = t, C6(n, e, t), En(n), n;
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
						a[yn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
			} else if (!e[yn]) switch (t) {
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
			var e = px.f(), t = s4();
			return e || t;
		},
		r: function(e) {
			var t = Cn(e);
			t !== null && t.tag === 5 && t.type === "form" ? vh(t) : px.r(e);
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
				var i = "link[rel=\"preload\"][as=\"" + yr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + yr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + yr(n.imageSizes) + "\"]")) : i += "[href=\"" + yr(e) + "\"]";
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
					C6(o, "link", e), t === "style" && (o[bn] = !0, o.onload = o.onerror = function() {
						er(o);
					}), En(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			px.m(e, t);
			var n = mx;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + yr(r) + "\"][href=\"" + yr(e) + "\"]", a = i;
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
			var i = yr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), dx.has(i) || (dx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), C6(t, "link", e), En(t), r.head.appendChild(t)));
		}
	}
	function gx(e, t, n, r) {
		var a = (a = pe.current) ? fx(a) : null;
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
		return "href=\"" + yr(e) + "\"";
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
			if (!0 !== t[bn]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[bn] = !0, t.onload = t.onerror = er.bind(null, t), C6(t, "link", n), En(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function xx(e) {
		return "[src=\"" + yr(e) + "\"]";
	}
	function Sx(e) {
		return "script[async]" + e;
	}
	function Cx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + yr(n.href) + "\"]");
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
			if (!(a[yn] || a[fn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = en(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = en(0), this.hiddenUpdates = en(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function y5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new v5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = bc(3, null, null, t), e.current = a, a.stateNode = e, t = bu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, tf(a), e;
	}
	function b5(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = vc : vc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = rf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = af(e, r, t)) !== null && (n4(n, e, t), of(n, e, t));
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
			var t = hc(e, 67108864);
			t !== null && n4(t, e, 67108864), S5(e, 67108864);
		}
	}
	function w5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = E2();
			t = sn(t);
			var n = hc(e, t);
			n !== null && n4(n, e, t), S5(e, t);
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
								var o = xt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ht(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									b3(a), !(vy & 6) && (d2 = it() + 500, x3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = hc(a, 2)) !== null && n4(s, a, 2), s4(), S5(a, 2);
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
			case "message": switch (at()) {
				case ot: return 2;
				case q: return 8;
				case st:
				case ct: return 32;
				case lt: return 268435456;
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
						e.blockedOn = t, un(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, un(e.priority, function() {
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
				a !== null && (e.splice(t, 3), t -= 3, gh(a, {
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
			var i = n[r], a = n[r + 1], o = i[pn] || null;
			if (typeof a == "function") o || C7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[pn] || null) s = o.formAction;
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
		b5(t.current, E2(), e, t, null, null);
	}, e9.prototype.unmount = E7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			b5(e.current, 2, null, e, null, null), s4(), t[mn] = null;
		}
	};
	function e9(e) {
		this._internalRoot = e;
	}
	e9.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ln();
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
			ft = r9.inject(n9), pt = r9;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = fg, o = pg, s = mg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = y5(e, 1, !1, null, null, n, r, null, a, o, s, T7), e[mn] = t.current, u6(e), new E7(t);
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
})), _ = /* @__PURE__ */ c(u(), 1), v = {};
function y(e, t) {
	let n = _.useRef(v);
	return n.current === v && (n.current = e(t)), n;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/fastHooks.mjs
var b = [], x = void 0;
function S(e) {
	let t = (t, n) => {
		let r = y(w).current, i;
		try {
			x = r;
			for (let e of b) e.before(r);
			i = e(t, n);
			for (let e of b) e.after(r);
			r.didInitialize = !0;
		} finally {
			x = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function C(e) {
	return /*#__PURE__*/ _.forwardRef(S(e));
}
function w() {
	return { didInitialize: !1 };
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/addEventListener.mjs
function T(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeCleanups.mjs
function E(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function D() {
	return typeof window < "u";
}
function O(e) {
	return j(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function k(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function A(e) {
	return ((j(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function j(e) {
	return D() ? e instanceof Node || e instanceof k(e).Node : !1;
}
function M(e) {
	return D() ? e instanceof Element || e instanceof k(e).Element : !1;
}
function N(e) {
	return D() ? e instanceof HTMLElement || e instanceof k(e).HTMLElement : !1;
}
function P(e) {
	return !D() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof k(e).ShadowRoot;
}
function F(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = H(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function I(e) {
	return /^(table|td|th)$/.test(O(e));
}
var L = [":popover-open", ":modal"];
function R(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < L.length;) try {
		if (e.matches(L[t])) return !0;
		t++;
	} catch {
		L.splice(t, 1);
	}
	return !1;
}
var z = /transform|translate|scale|rotate|perspective|filter/, B = /paint|layout|strict|content/, ee = (e) => !!e && e !== "none", V;
function te(e) {
	let t = M(e) ? H(e) : e;
	return ee(t.transform) || ee(t.translate) || ee(t.scale) || ee(t.rotate) || ee(t.perspective) || !re() && (ee(t.backdropFilter) || ee(t.filter)) || z.test(t.willChange || "") || B.test(t.contain || "");
}
function ne(e) {
	let t = oe(e);
	for (; N(t) && !ie(t);) {
		if (te(t)) return t;
		if (R(t)) return null;
		t = oe(t);
	}
	return null;
}
function re() {
	return V ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function ie(e) {
	return /^(html|body|#document)$/.test(O(e));
}
function H(e) {
	return k(e).getComputedStyle(e);
}
function ae(e) {
	return M(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function oe(e) {
	if (O(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || P(e) && e.host || A(e);
	return P(t) ? t.host : t;
}
function U(e) {
	let t = oe(e);
	return ie(t) ? (e.ownerDocument || e).body || A(e) : N(t) && F(t) ? t : U(t);
}
function W(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = U(e), i = r === e.ownerDocument?.body || r === A(e), a = k(r);
	if (i) {
		let e = se(a);
		return t.concat(a, a.visualViewport || [], r && F(r) ? r : [], e && n ? W(e) : []);
	}
	return t.concat(r, W(r, [], n));
}
function se(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/owner.mjs
function G(e) {
	return e?.ownerDocument || document;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/safeReact.mjs
var ce = { ..._ }, le = ce.useInsertionEffect, ue = le && le !== ce.useLayoutEffect ? le : (e) => e();
function K(e) {
	let t = y(de).current;
	return t.next = e, ue(t.effect), t.trampoline;
}
function de() {
	let e = {
		next: void 0,
		callback: fe,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function fe() {}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/empty.mjs
function pe() {}
var me = Object.freeze([]), he = Object.freeze({});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useOnMount.mjs
function ge(e) {
	_.useEffect(e, me);
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useTimeout.mjs
var _e = 0, ve = class e {
	static create() {
		return new e();
	}
	currentId = _e;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = _e, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== _e;
	}
	clear = () => {
		this.currentId !== _e && (clearTimeout(this.currentId), this.currentId = _e);
	};
	disposeEffect = () => this.clear;
};
function ye() {
	let e = y(ve.create).current;
	return ge(e.disposeEffect), e;
}
var { userAgent: be, platform: xe, maxTouchPoints: Se } = typeof navigator > "u" ? {
	userAgent: "",
	platform: "",
	maxTouchPoints: 0
} : {
	userAgent: navigator.userAgent,
	platform: navigator.platform ?? "",
	maxTouchPoints: navigator.maxTouchPoints ?? 0
}, Ce = be.toLowerCase(), we = xe.toLowerCase(), Te = /^i(os$|p)/.test(we) || we === "macintel" && Se > 1, Ee = "android", et = we === Ee || Ce.includes(Ee), tt = !Te && we.startsWith("mac");
we.startsWith("win"), !et && /^(linux|chrome os)/.test(we);
var nt = tt || Te, rt = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!rt && Ce.includes("firefox"), !rt && Ce.includes("chrom");
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/platform/screen-reader.mjs
var it = nt, at = /jsdom|happydom/.test(Ce);
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/shadowDom.mjs
function ot(e) {
	let t;
	if (M(e)) {
		let n = e.getRootNode();
		t = P(n) ? n : G(e);
	} else t = e;
	let n = t.activeElement;
	for (; n?.shadowRoot?.activeElement != null;) n = n.shadowRoot.activeElement;
	return n;
}
function q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && P(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function st(e, t) {
	let n = e;
	for (; n;) {
		if (M(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (P(n) ? n.host : null);
	}
	return null;
}
function ct(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function lt(e, t, n, r) {
	let i = !1, a = !1, o = r ?? he;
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/reason-parts.mjs
var ut = "none", dt = "trigger-press", ft = "trigger-hover", pt = "trigger-focus", mt = "outside-press", ht = "item-press", gt = "close-press", _t = "focus-out", vt = "escape-key", yt = "list-navigation", bt = "keyboard", xt = "pointer", St = "cancel-open", Ct = "sibling-open", wt = "disabled", Tt = "imperative-action";
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/createAttribute.mjs
function Et(e) {
	return `data-base-ui-${e}`;
}
var en = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", tn = "ArrowLeft", nn = "ArrowRight", rn = "ArrowUp", an = "ArrowDown", on = "data-starting-style", sn = { [on]: "" }, cn = { "data-ending-style": "" }, ln = { transitionStatus(e) {
	return e === "starting" ? sn : e === "ending" ? cn : null;
} }, un = "data-popup-open", dn = { [un]: "" }, fn = {
	[un]: "",
	"data-pressed": ""
}, pn = { "data-open": "" }, mn = { "data-closed": "" }, hn = { "data-anchor-hidden": "" }, gn = { open(e) {
	return e ? dn : null;
} }, _n = { open(e) {
	return e ? fn : null;
} }, vn = {
	open(e) {
		return e ? pn : mn;
	},
	anchorHidden(e) {
		return e ? hn : null;
	}
}, yn = {
	...vn,
	...ln
}, bn = "data-trigger-disabled";
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/element.mjs
function xn(e, t) {
	if (!M(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(bn);
	for (let [, e] of t.entries()) if (q(e, n)) return !e.hasAttribute(bn);
	return !1;
}
function Sn(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && q(t, n.target);
}
function Cn(e) {
	return e.target === e.currentTarget || Sn(e.nativeEvent, e.currentTarget);
}
function wn(e) {
	return N(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Tn(e, t) {
	let n = st(e, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${en}`);
	return n ? !t || n !== t && q(t, n) : !1;
}
function En(e) {
	return e ? e.getAttribute("role") === "combobox" && wn(e) : !1;
}
function er(e) {
	if (!e || at) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function tr(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/event.mjs
function nr(e) {
	e.preventDefault(), e.stopPropagation();
}
function rr(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : et && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function ir(e) {
	return at ? !1 : !et && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (et || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ar(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function or(e) {
	return rt && e.movementX === 0 && e.movementY === 0;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useDismiss.mjs
var sr = 0, cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), ur = () => !0;
function dr(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = ur, outsidePressEvent: a = "sloppy", referencePress: o, bubbles: s } = t, c = e.useState("open"), l = e.useState("positionerElement"), u = e.context, { events: d } = u, f = e.useState("popupTree"), p = K(i), m = K(() => a), h = typeof s == "boolean" ? s : s?.escapeKey ?? !1, g = s !== !1, v = _.useRef(!1), y = _.useRef(!1), b = _.useRef(!1), x = _.useRef(!1), S = _.useRef(!1), C = _.useRef(""), w = _.useRef(null), D = ye(), O = ye(), k = ye(), A = K(() => {
		O.clear(), u.insideReactTree = !1;
	}), j = K((t) => Sn(t, e.select("positionerElement")) || Sn(t, e.select("anchorElement"))), F = K((t) => {
		o?.() && e.setOpen(!1, lt(dt, t.nativeEvent));
	}), I = K((t) => {
		if (!c || !n || !r || t.key !== "Escape") return;
		let i = function(e) {
			return "nativeEvent" in e;
		}(t) ? t.nativeEvent : t, a = i.keyCode === 229;
		if (S.current || i.isComposing || a || !h && f?.hasBlockingChild(e.select("popupNodeId"), "escapeKeyBubbles")) return;
		let o = lt(vt, i);
		e.setOpen(!1, o), o.isCanceled || t.preventDefault(), !h && !o.isPropagationAllowed && t.stopPropagation();
	}), L = _.useMemo(() => c ? sr += 1 : 0, [c]), R = K(() => {
		u.insideReactTree = !0, O.start(0, A);
	}), z = K((t) => {
		if (!c || !n || t.button !== 0) return;
		let r = ct(t.nativeEvent);
		q(e.select("positionerElement"), r) && (v.current || (v.current = !0, y.current = !1));
	}), B = K((e) => {
		c && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && v.current && (y.current = !0);
	});
	_.useEffect(() => {
		function e(e) {
			e.open || (x.current = !1);
		}
		return d.on("openChange", e), () => {
			d.off("openChange", e);
		};
	}, [d]), _.useEffect(() => A, [A]), _.useEffect(() => {
		if (!c || !n) return c || (x.current = !1, S.current = !1, C.current = "", w.current = null), A;
		u.escapeKeyBubbles = h, u.outsidePressBubbles = g;
		let t = new ve(), i = G(l);
		function a() {
			b.current = !0, t.start(0, () => {
				b.current = !1;
			});
		}
		function o() {
			v.current = !1, y.current = !1;
		}
		function s() {
			let e = C.current, t = e === "pen" || !e ? "mouse" : e, n = m(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function d(t) {
			return j(t) || f?.descendants(e.select("popupNodeId")).some((e) => Sn(t, e.context?.elements.floating));
		}
		function _(n) {
			if (function(e) {
				let t = s();
				return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
			}(n)) {
				n.type !== "click" && !j(n) && (t.clear(), b.current = !1), A();
				return;
			}
			if (u.insideReactTree) {
				A();
				return;
			}
			if ((lr.get(n) ?? 0) > L) return;
			let r = ct(n), i = `[${Et("inert")}]`, a = M(r) ? r.getRootNode() : null, o = Array.from((P(a) ? a : G(e.select("positionerElement"))).querySelectorAll(i));
			if (e.context.triggerElements.hasMatchingElement((e) => q(e, r))) return;
			let c = M(r) ? r : null;
			for (; c && !ie(c);) {
				let e = oe(c);
				if (ie(e) || !M(e)) break;
				c = e;
			}
			if (!(o.length && M(r) && !r.matches("html,body") && !q(r, e.select("positionerElement")) && o.every((e) => !q(c, e)))) {
				if (N(r) && !("touches" in n)) {
					let e = ie(r), t = H(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!d(n)) {
					if (s() === "intentional") {
						if (n.detail !== 0 && !rr(n) && !x.current) return;
						if (b.current) {
							t.clear(), b.current = !1;
							return;
						}
					}
					p(n) && (f?.hasBlockingChild(e.select("popupNodeId"), "outsidePressBubbles") || (e.setOpen(!1, lt(mt, n)), A()));
				}
			}
		}
		function O(t) {
			if (s() !== "sloppy" || !e.select("open") || j(t)) return;
			let n = t.touches[0];
			n && (w.current = {
				startTime: Date.now(),
				startX: n.clientX,
				startY: n.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, D.start(1e3, () => {
				w.current && (w.current.dismissOnTouchEnd = !1, w.current.dismissOnMouseDown = !1);
			}));
		}
		function F(e, t) {
			let n = ct(e);
			if (!n) return;
			let r = T(n, e.type, (n) => {
				r(), n === e && t(e);
			});
		}
		function R(t) {
			D.clear(), t.type === "pointerdown" && (t.button === 0 && (x.current = !0), C.current = t.pointerType), (t.type !== "mousedown" || !w.current || w.current.dismissOnMouseDown) && F(t, (t) => {
				t.type === "pointerdown" ? function(t) {
					s() === "sloppy" && t.pointerType !== "touch" && e.select("open") && !j(t) && _(t);
				}(t) : _(t);
			});
		}
		function z(e) {
			if (e.type === "pointercancel" && (x.current = !1), !v.current) return;
			let n = y.current;
			o(), s() === "intentional" && (e.type === "pointercancel" ? n && a() : d(e) || (n ? a() : p(e) && (t.clear(), b.current = !0, A())));
		}
		function B(e) {
			if (s() !== "sloppy" || !w.current || j(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - w.current.startX), r = Math.abs(t.clientY - w.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (w.current.dismissOnTouchEnd = !0), i > 10 && (_(e), D.clear(), w.current = null);
		}
		function ee(e) {
			s() === "sloppy" && w.current && !j(e) && (w.current.dismissOnTouchEnd && _(e), D.clear(), w.current = null);
		}
		function V(t) {
			Sn(t, e.select("positionerElement")) && lr.set(t, Math.max(lr.get(t) ?? 0, L));
		}
		let te = E(T(i, "pointerdown", V, !0), T(i, "mousedown", V, !0), T(i, "click", V, !0), T(i, "touchmove", V, {
			capture: !0,
			passive: !0
		}), T(i, "touchend", V, {
			capture: !0,
			passive: !0
		}), r && E(T(i, "keydown", (e) => {
			h || cr.set(e, Math.max(cr.get(e) ?? 0, L));
		}, !0), T(i, "keydown", (e) => {
			L >= (cr.get(e) ?? 0) && I(e);
		}), T(i, "compositionend", function() {
			S.current = !0, k.start(rt ? 5 : 0, () => {
				S.current = !1;
			});
		})), T(i, "click", R, !0), T(i, "pointerdown", R, !0), T(i, "pointerup", z, !0), T(i, "pointercancel", z, !0), T(i, "mousedown", R, !0), T(i, "mouseup", z, !0), T(i, "touchstart", function(e) {
			C.current = "touch", F(e, O);
		}, {
			capture: !0,
			passive: !0
		}), T(i, "touchmove", function(e) {
			F(e, B);
		}, {
			capture: !0,
			passive: !0
		}), T(i, "touchend", function(e) {
			F(e, ee);
		}, {
			capture: !0,
			passive: !0
		}));
		return () => {
			te(), t.clear(), o(), b.current = !1;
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
		I,
		L,
		A,
		m,
		j,
		f,
		e,
		D,
		k
	]);
	let ee = _.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: F,
		onClick: F
	}), [I, F]), V = _.useMemo(() => ({
		onKeyDown: I,
		onPointerDown: B,
		onMouseDown: B,
		onClickCapture: R,
		onMouseDownCapture(e) {
			R(), z(e);
		},
		onPointerDownCapture(e) {
			R(), z(e);
		},
		onMouseUpCapture: R,
		onTouchEndCapture: R,
		onTouchMoveCapture: R
	}), [
		I,
		R,
		z,
		B
	]);
	return _.useMemo(() => n ? {
		reference: ee,
		floating: V,
		trigger: ee
	} : {}, [
		n,
		ee,
		V
	]);
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useForcedRerendering.mjs
function fr() {
	return _.useReducer(pr, 0)[1];
}
function pr(e) {
	return e + 1;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useId.mjs
var mr = 0;
function hr(e, t = "base-ui") {
	let n = _.useRef(void 0), r = fr(), i = e ?? n.current;
	return _.useEffect(() => {
		n.current ?? (mr += 1, n.current = `${t}-${mr}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var gr = ce.useId;
function _r(e, t) {
	if (gr !== void 0) {
		let n = gr();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return hr(e, t);
}
var J = typeof document < "u" ? _.useLayoutEffect : () => {};
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/createEventEmitter.mjs
function vr() {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/tree/PopupTreeRegistry.mjs
var yr = class {
	nodes = [];
	events = vr();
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
		return this.descendants(e, !n).some((e) => q(e.context?.elements.floating, t) || r && q(e.context?.elements.domReference, t));
	}
}, br = /* @__PURE__ */ o(((e) => {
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
})), Y = (/* @__PURE__ */ o(((e, t) => {
	t.exports = br();
})))(), xr = /*#__PURE__*/ _.createContext(void 0), Sr = /*#__PURE__*/ _.createContext(null), Cr = () => _.useContext(xr) || null, wr = () => _.useContext(Sr);
function Tr(e) {
	let t = wr(), n = Cr();
	J(() => {
		if (!e) return;
		let r = {
			id: e,
			parentId: n
		};
		return t?.addNode(r), () => {
			t?.removeNode(r);
		};
	}, [
		t,
		e,
		n
	]);
}
function Er(e) {
	let { children: t, id: n } = e;
	return /*#__PURE__*/ Y.jsx(xr.Provider, {
		value: n,
		children: t
	});
}
function ei(e) {
	let { children: t } = e, n = y(() => new yr()).current;
	return /*#__PURE__*/ Y.jsx(Sr.Provider, {
		value: n,
		children: t
	});
}
var ti = function(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}("https://base-ui.com/production-error", "Base UI"), ni = /*#__PURE__*/ _.createContext(void 0);
function ri(e) {
	let t = _.useContext(ni);
	if (t === void 0 && !e) throw Error(ti(47));
	return t;
}
// node_modules/.pnpm/use-sync-external-store@1.7.0_react@19.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var ii = /* @__PURE__ */ o(((e) => {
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
})), ai = /* @__PURE__ */ o(((e, t) => {
	t.exports = ii();
})), oi = /* @__PURE__ */ o(((e) => {
	var t = u(), n = ai(), r = typeof Object.is == "function" ? Object.is : function(e, t) {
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
})), si = /* @__PURE__ */ o(((e, t) => {
	t.exports = oi();
})), ci = 19;
function li(e) {
	return ci >= e;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/store/useStore.mjs
var ui = ai(), di = si(), fi = li(19) ? function(e, t, n, r, i) {
	let a = x;
	if (!a) return function(e, t, n, r, i) {
		let a = _.useCallback(() => t(e.getSnapshot(), n, r, i), [
			e,
			t,
			n,
			r,
			i
		]);
		return (0, ui.useSyncExternalStore)(e.subscribe, a, a);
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
	return di.useSyncExternalStoreWithSelector(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
};
function pi(e, t, n, r, i) {
	return fi(e, t, n, r, i);
}
b.push({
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
		}), (0, ui.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/store/Store.mjs
var mi = class {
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
		return pi(this, e, t, n, r);
	}
}, hi = class extends mi {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		_.useDebugValue(e);
		let n = this;
		J(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		J(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		J(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		_.useDebugValue(e);
		let n = this, r = t !== void 0;
		J(() => {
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
		return _.useDebugValue(e), pi(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		_.useDebugValue(e);
		let n = K(t ?? pe);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = _.useRef(void 0);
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
}, gi = null;
globalThis.requestAnimationFrame;
var _i = new class {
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
}(), vi = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return _i.request(e);
	}
	static cancel(e) {
		return _i.cancel(e);
	}
	currentId = gi;
	request(e) {
		this.cancel(), this.currentId = _i.request(() => {
			this.currentId = gi, e();
		});
	}
	cancel = () => {
		this.currentId !== gi && (_i.cancel(this.currentId), this.currentId = gi);
	};
	disposeEffect = () => this.cancel;
};
function yi() {
	let e = y(vi.create).current;
	return ge(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/floating-root/dispatchOpenChange.mjs
function bi(e, t, n, r, i = !1) {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var xi = class {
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
}, Si = /* @__PURE__ */ c(m(), 1);
function Ci(e) {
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
		activeTriggerProps: he,
		inactiveTriggerProps: he,
		popupProps: he
	};
}
function wi() {
	return {
		popupRef: /*#__PURE__*/ _.createRef(),
		triggerElements: new xi(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		events: vr()
	};
}
var Ti = (e) => e.triggerIdProp ?? e.activeTriggerId, Ei = (e) => e.openProp ?? e.open, ea = (e) => e.mounted ? e.activeTriggerElement : null, ta = (e) => (e.popupElement?.id ?? e.defaultPopupId) || void 0;
function na(e, t) {
	return t !== void 0 && Ei(e) && Ti(e) === t;
}
var ra = {
	open: Ei,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => Ei(e) && !e.mounted ? "starting" : e.transitionStatus,
	triggerCount: (e) => e.triggerCount,
	popupTree: (e) => e.popupTree,
	popupNodeId: (e) => e.popupNodeId,
	popupParentNodeId: (e) => e.popupParentNodeId,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: Ti,
	activeTriggerElement: ea,
	popupId: ta,
	isTriggerActive: (e, t) => t !== void 0 && Ti(e) === t,
	isOpenedByTrigger: na,
	isMountedByTrigger: (e, t) => t !== void 0 && Ti(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => function(e, t) {
		return na(e, t) ? !0 : t !== void 0 && Ei(e) && Ti(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1;
	}(e, t) ? ta(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => Ei(e) && !e.mounted ? null : e.positionerElement,
	defaultPopupId: (e) => e.defaultPopupId,
	anchorElement: (e) => e.anchorElement,
	anchor: (e) => e.anchorOverride ?? ea(e)
};
function ia(e, t) {
	let n = ea(e), r = ea(t);
	if (n === r) return t;
	let i = t.anchorOverride === e.anchorOverride && e.anchorOverride === n;
	return {
		...t,
		anchorElement: r ?? t.anchorElement,
		anchorOverride: i ? r : t.anchorOverride
	};
}
function aa(e, t, n, r) {
	let i = !t && (e.preventUnmountingOnClose || r), a = n?.id ?? null, o = Ti(e), s = e.activeTriggerElement;
	return (t || a && n !== e.activeTriggerElement) && (o = a, s = n ?? null), {
		open: t,
		preventUnmountingOnClose: i,
		activeTriggerId: o,
		activeTriggerElement: s,
		openedWithoutTrigger: t ? n == null : e.openedWithoutTrigger
	};
}
var oa = class extends hi {
	openSession = {};
	appliedOpenProp = this.state.openProp;
	setState(e) {
		!Ei(this.state) && Ei(e) && (this.openSession = {}), super.setState(this.anchorsToActiveTrigger() ? ia(this.state, e) : e);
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
		bi(this.context, ra.open(this.state), e, n, n.trigger != null && n.trigger !== this.state.activeTriggerElement);
		let a = this.prepareOpenChange(e, n), o = () => {
			this.update({
				...a,
				...aa(this.state, e, n.trigger, r),
				openChangeReason: n.reason
			});
		};
		e || (i = this.openSession), this.isCommittedSynchronously(n) ? Si.flushSync(o) : o();
	};
	isOpenChangeIgnored(e, t) {
		return !1;
	}
	getCloseTrigger() {
		let e = Ti(this.state);
		if (e != null) return this.context.triggerElements.getById(e) ?? ea(this.state);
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
		return e.reason === ft;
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
function sa(e, t) {
	return e && t === "trigger-focus" ? { instantType: "focus" } : !e && (t === "trigger-press" || t === "escape-key") ? { instantType: "dismiss" } : t === "trigger-hover" ? { instantType: void 0 } : {};
}
function ca(e, t) {
	return (e === "trigger-press" || e === "item-press") && t?.detail === 0;
}
function la(e, t, n) {
	if (ca(t, n) || e && t === "list-navigation") return "click";
	if (!e && (t === "escape-key" || t === "list-navigation" || t == null)) return "dismiss";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/constants.mjs
var ua = { style: { transition: "none" } }, da = "data-base-ui-click-trigger", fa = { fallbackAxisSide: "none" }, pa = { fallbackAxisSide: "end" }, ma = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, ha = {
	...ra,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType === "trigger-change" && !ra.open(e) ? void 0 : e.instantType,
	openMethod: (e) => e.openMethod,
	openChangeReason: (e) => e.openChangeReason,
	isPressOpenedByTrigger: (e, t) => e.openChangeReason === "trigger-press" && ra.isOpenedByTrigger(e, t),
	isTouchPressOpen: (e, t) => t && e.openMethod === "touch" && e.openChangeReason === "trigger-press",
	hasTriggerFocusGuards: (e, t) => ra.isOpenedByTrigger(e, t) && !e.focusManagerModal && e.openChangeReason !== "trigger-hover",
	modal: (e) => e.modal,
	titleElementId: (e) => e.titleElementId,
	descriptionElementId: (e) => e.descriptionElementId,
	openOnHover: (e) => e.openOnHover,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, ga = class extends oa {
	constructor(e, t) {
		super(_a(e, t), va(), ha);
	}
	prepareOpenChange(e, t) {
		let n = t.reason;
		return n === "trigger-hover" && (this.context.stickIfOpen = !0, this.context.stickIfOpenTimeout.start(500, () => {
			this.context.stickIfOpen = !1;
		})), { instantType: n === "focus-out" ? "focus" : la(e, n, t.event) };
	}
	prepareOpenPropChange() {
		return { instantType: void 0 };
	}
	prepareUnmount() {
		return this.context.stickIfOpen = !0, { openChangeReason: null };
	}
};
function _a(e, t) {
	let n = {
		...Ci(t),
		disabled: !1,
		modal: !1,
		focusManagerModal: !1,
		instantType: void 0,
		openMethod: null,
		openChangeReason: null,
		titleElementId: void 0,
		descriptionElementId: void 0,
		openOnHover: !1,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
	return n.open && e?.mounted === void 0 && (n.mounted = !0), n;
}
function va() {
	return {
		...wi(),
		triggerFocusTargetRef: /*#__PURE__*/ _.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ _.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ _.createRef(),
		stickIfOpenTimeout: new ve(),
		stickIfOpen: !0
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function ya(e, t = !1, n = !1, r) {
	let [i, a] = _.useState(e && t ? "idle" : void 0), [o, s] = _.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), J(() => {
		if (!e && o && i !== "ending" && n) {
			let e = vi.request(() => {
				a("ending");
			});
			return () => {
				vi.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), J(() => {
		if (!e || t || i === void 0) return;
		let n = vi.request(() => {
			a(void 0);
		});
		return () => {
			vi.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), J(() => {
		if (!e || !t) return;
		o && i !== "idle" && a("starting");
		let n = vi.request(() => {
			a("idle");
		});
		return () => {
			vi.cancel(n);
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
function ba(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function xa(e) {
	let t = e.effect?.getTiming();
	return t?.duration !== 1e400 && t?.iterations !== 1e400;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/createFlushBeforePaint.mjs
function Sa() {
	let e = null;
	return function(t) {
		if (!e) {
			let t = [];
			e = t, queueMicrotask(() => {
				e = null, Si.flushSync(() => {
					for (let e of t) e();
				});
			});
		}
		e.push(t);
	};
}
var Ca = function(e) {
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
}), wa = Sa();
function Ta(e, t, n) {
	let r = yi();
	return K((i, a) => {
		r.cancel();
		let o = ba(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? wa(() => {
				a?.aborted || i();
			}) : Si.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Ca([s, u]);
		}
		function u(e) {
			Promise.all(e.filter(xa).map((e) => e.finished.then(pe))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || l();
			});
		}
		if (t) {
			let e = on;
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
function Ea(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i, restartKey: a, onComplete: o } = e, s = K(o), c = Ta(r, n, i);
	_.useEffect(() => {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function eo(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o, subscribeToAttach: s } = e, c = K(i), { mounted: l, setMounted: u, transitionStatus: d } = ya(t, !1, !1, o), f = !t && r;
	J(() => {
		t && c(!1);
	}, [t, c]);
	let p = _.useRef(l), [m, h] = _.useState(0), g = _.useRef(0), v = _.useRef(null), y = !1, b = () => {
		y = !0, p.current = !1, u(!1), a();
	};
	J(() => {
		y || (p.current = l), v.current !== null && v.current <= m && (v.current = null, !t && p.current && b());
	});
	let x = K(() => {
		p.current && (t ? (g.current += 1, v.current = g.current, h(g.current)) : b());
	}), S = l && !t && !f, [C, w] = _.useState(0);
	return _.useEffect(() => {
		if (!S || n.current != null || !s) return;
		let e = s(() => {
			n.current != null && (e(), w((e) => e + 1));
		});
		return e;
	}, [
		S,
		n,
		s
	]), Ea({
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
function to(e, t, n = {}) {
	return no(e, t, _r(), n);
}
function no(e, t, n, r) {
	let { open: i, defaultOpen: a = !1, triggerId: o, defaultTriggerId: s = null } = e, { closeOnActiveTriggerUnmount: c = !1, animateInitialOpen: l = !1, disabled: u = !1, ownsTreeNode: d } = r, f = ao((e) => t({
		open: a,
		openProp: i,
		activeTriggerId: s,
		triggerIdProp: o
	}, e), n, d), p = ro(f, e, u);
	f.useControlledProp("triggerIdProp", o);
	let m = f.useState("open"), h = !u && m, g = f.useState("mounted"), v = f.useState("payload");
	return so(f, { closeOnActiveTriggerUnmount: c }), {
		store: f,
		open: h,
		mounted: g,
		payload: v,
		transitionStatus: function(e, t, n, r, i) {
			let { forceUnmount: a, transitionStatus: o } = co(t, e, n.open, r, i);
			return _.useImperativeHandle(n.actionsRef, () => ({
				unmount: a,
				close: () => e.setOpen(!1, lt(Tt))
			}), [a, e]), o;
		}(f, p, e, l)
	};
}
function ro(e, t, n) {
	let { open: r, onOpenChange: i, onOpenChangeComplete: a } = t;
	e.useControlledProp("openProp", r), e.useContextCallback("onOpenChange", i), e.useContextCallback("onOpenChangeComplete", a);
	let o = e.useState("open");
	return !n && (r ?? o);
}
function io(e) {
	let { store: t, handle: n, interactions: r, children: i, payload: a } = e;
	return /*#__PURE__*/ Y.jsxs(_.Fragment, { children: [
		n && /*#__PURE__*/ Y.jsx(oo, {
			handle: n,
			store: t
		}),
		r,
		typeof i == "function" ? i({ payload: a }) : i
	] });
}
function ao(e, t, n) {
	let r = wr(), i = Cr(), a = _r(), o = n ? a : void 0, s = y(() => {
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
function oo({ handle: e, store: t }) {
	return J(() => e.attachStore(t), [e, t]), null;
}
function so(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = _.useRef(null), i = e.useState("open");
	J(() => {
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
				let t = lt(ut);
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
function co(e, t, n, r, i = t.context.popupRef) {
	J(() => {
		t.applyOpenProp(n);
	}, [n, t]);
	let { mounted: a, transitionStatus: o, forceUnmount: s } = eo({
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
	return y(() => (t.set("mounted", a), null)), t.useSyncedValues({
		mounted: a,
		transitionStatus: o
	}), {
		forceUnmount: s,
		transitionStatus: o
	};
}
function lo(e, t) {
	J(() => {
		t || e.set("openMethod", null);
	}, [t, e]), J(() => () => {
		e.set("openMethod", null);
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var uo = {
	tabIndex: -1,
	"data-base-ui-focusable": ""
};
function fo(e) {
	return (t) => t !== "touch" || e.current;
}
function po(e) {
	e.select("open") && e.set("triggerCount", e.context.triggerElements.size);
}
function mo(e, t) {
	let n = _.useRef(null);
	return K((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), po(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), po(t));
	});
}
function ho(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = mo(e, n), o = K((t) => {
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
	return J(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), J(() => {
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
function go(e, t) {
	e.useSyncedValues(t), J(() => () => {
		e.update({
			activeTriggerProps: he,
			inactiveTriggerProps: he,
			popupProps: he
		});
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/root/PopoverRoot.mjs
var _o = S(function({ props: e }) {
	let { children: t, modal: n = !1, handle: r } = e, { store: i, open: a, mounted: o, payload: s } = to(e, (e, t) => new ga({
		...e,
		modal: n
	}, t), { ownsTreeNode: !0 });
	_.useEffect(() => i.context.stickIfOpenTimeout.disposeEffect(), [i]), lo(i, a), i.useSyncedValues({ modal: n }), _.useEffect(() => {
		a || i.context.stickIfOpenTimeout.clear();
	}, [i, a]);
	let c = a || o || r != null;
	return /*#__PURE__*/ Y.jsx(ni.Provider, {
		value: i,
		children: io({
			store: i,
			handle: r,
			interactions: c && /*#__PURE__*/ Y.jsx(yo, {
				store: i,
				modal: n
			}),
			children: t,
			payload: s
		})
	});
});
function vo(e) {
	return ri(!0) ? /*#__PURE__*/ Y.jsx(_o, { props: e }) : /*#__PURE__*/ Y.jsx(ei, { children: /*#__PURE__*/ Y.jsx(_o, { props: e }) });
}
function yo({ store: e, modal: t }) {
	let n = dr(e, { outsidePressEvent: {
		mouse: t === "trap-focus" ? "sloppy" : "intentional",
		touch: "sloppy"
	} }), r = n.reference;
	return go(e, {
		activeTriggerProps: r,
		inactiveTriggerProps: r,
		popupProps: n.floating
	}), null;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/mergeObjects.mjs
function bo(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var xo = {};
function So(e, t, n, r, i) {
	if (!n && !r && !i && !e) return wo(t);
	let a = wo(e);
	return t && (a = To(a, t)), n && (a = To(a, n)), r && (a = To(a, r)), i && (a = To(a, i)), a;
}
function Co(e) {
	if (e.length === 0) return xo;
	if (e.length === 1) return wo(e[0]);
	let t = wo(e[0]);
	for (let n = 1; n < e.length; n += 1) t = To(t, e[n]);
	return t;
}
function wo(e) {
	if (ts(e)) return { ...e(xo) };
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		es(e, n) && (t[e] = ns(n));
	}
	return t;
}
function To(e, t) {
	return ts(t) ? t(e) : Eo(e, t);
}
function Eo(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = bo(e.style, r);
				break;
			case "className":
				e[n] = is(e.className, r);
				break;
			default: e[n] = es(n, r) ? ns(r, e[n]) : r;
		}
	}
	return e;
}
function es(e, t) {
	if (!e.startsWith("on")) return !1;
	let n = e.charCodeAt(2);
	return n >= 65 && n <= 90 && (typeof t == "function" || t === void 0);
}
function ts(e) {
	return typeof e == "function";
}
function ns(e, t) {
	return e ? (...n) => {
		let r = n[0], i = typeof r == "object" && r && "nativeEvent" in r ? rs(r) : null, a = e(...n);
		return t && !i?.baseUIHandlerPrevented && t(...n), a;
	} : t;
}
function rs(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function is(e, t) {
	return t ? e ? t + " " + e : t : e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var as = /*#__PURE__*/ _.createContext(void 0);
function os(e) {
	let t = _.useContext(as);
	if (t === void 0 && !e) throw Error(ti(16));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function ss(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, disabledKeys: i = "all", tabIndex: a = 0, isNativeButton: o } = e, s = r && t !== !1, c = r && t === !1;
	return { props: _.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && (i === "all" || e.key === " " || e.key === "Enter") && Cn(e) && e.preventDefault();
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
function cs(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (k(e)).PointerEvent("click", {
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
function ls(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = _.useRef(null), s = os(!0), c = a ?? s !== void 0, { props: l } = ss({
		focusableWhenDisabled: n,
		disabledKeys: e.disabledKeys,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = _.useCallback(() => {
		let e = o.current;
		us(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return J(u, [u]), {
		getButtonProps: _.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return So({
				onClick(e) {
					t ? Cn(e) && e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (rs(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = us(r), s = !i && N(r) && r.tagName === "A" && !!r.href, l = e.key === "Enter", u = e.key === " ", d = r.getAttribute("role"), f = d?.startsWith("menuitem") || d === "option" || d === "gridcell";
					if (n && c && u) {
						if (e.defaultPrevented && f) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), cs(r, e));
					} else i || !n || s || !u && !l ? n && s && u && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), l && (e.preventBaseUIHandler(), cs(r, e)));
				},
				onKeyUp(e) {
					t || (rs(e), a?.(e), e.target === e.currentTarget && i && c && us(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), cs(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? Cn(e) && e.preventDefault() : s?.(e);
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
function us(e) {
	return N(e) && e.tagName === "BUTTON";
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useMergedRefs.mjs
function ds(e, t, n, r) {
	let i = y(fs).current;
	return function(e, t, n, r, i) {
		return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
	}(i, e, t, n, r) && ps(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function fs() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function ps(e, t) {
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
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/getReactElementRef.mjs
function ms(e) {
	if (!/*#__PURE__*/ _.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (li(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function hs(e, t) {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useRenderElement.mjs
function gs(e, t, n = {}) {
	var r;
	let { ref: i, props: a } = n, o = n.state ?? he, s = typeof document < "u";
	if (n.enabled === !1) return s && ds(null, null), null;
	let c = vs(t.render), l = function(e, t) {
		return typeof e == "function" ? e(t) : e;
	}(t.className, o), u = function(e, t) {
		return typeof e == "function" ? e(t) : e;
	}(t.style, o), d = hs(o, n.stateAttributesMapping), f = a ? {
		...d,
		...(r = a, Array.isArray(r) ? Co(r) : So(void 0, r))
	} : d;
	return s && (f.ref = Array.isArray(i) ? function(e) {
		let t = y(fs).current;
		return function(e, t) {
			return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
		}(t, e) && ps(t, e), t.callback;
	}([
		f.ref,
		ms(c),
		...i
	]) : ds(f.ref, ms(c), i)), l !== void 0 && (f.className = is(f.className, l)), u !== void 0 && (f.style = bo(f.style, u)), ys(e, c, f, o);
}
var _s = Symbol.for("react.lazy");
function vs(e) {
	if (e?.$$typeof !== _s) return e;
	let t;
	return _.Children.forEach(e, (e) => {
		t ??= e;
	}), /*#__PURE__*/ _.isValidElement(t) ? t : e;
}
function ys(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = So(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ _.cloneElement(t, e);
	}
	return function(e, t) {
		return e === "button" ? /*#__PURE__*/ _.createElement("button", {
			type: "button",
			...t,
			key: t.key
		}) : e === "img" ? /*#__PURE__*/ _.createElement("img", {
			alt: "",
			...t,
			key: t.key
		}) : /*#__PURE__*/ _.createElement(e, t);
	}(e, n);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/safePolygon.mjs
var bs = .1, xs = bs * bs, Ss = .5;
function Cs(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function ws(e, t, n, r, i, a, o, s, c, l) {
	return Cs(e, t, n, r, i, a) !== Cs(e, t, i, a, o, s) !== Cs(e, t, o, s, c, l) !== Cs(e, t, c, l, n, r);
}
function Ts(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function Es(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new ve(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * xs;
			return u = e, d = t, f = n, o < s;
		}
		return function(r) {
			n.clear();
			let u = i.domReference, d = i.floating;
			if (!u || !d || c == null || e == null || t == null) return;
			let { clientX: f, clientY: m } = r, h = ct(r), g = r.type === "mouseleave", _ = q(d, h), v = q(u, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && M(r.relatedTarget) && q(d, r.relatedTarget)) return;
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
					j = Ts(f, m, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = Ts(f, m, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = Ts(f, m, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = Ts(f, m, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !function(e, t, n) {
				return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
			}(f, m, x) || !g && p(f, m)) {
				b();
				return;
			}
			let N = c === "top" || c === "bottom", P = c === "top" || c === "left", F = N ? T : E, I = N ? C : w, L = N ? e : t, R = N ? t : e, z = F ? Ss / 2 : Ss * 4, B = F || I ? L + z : L - z, ee = !F && I ? L + z : L - z, V = P ? R + Ss + 1 : R - Ss, te = N ? S.top : S.left, ne = N ? S.bottom : S.right, re = P ? ne - Ss : te + Ss, ie = P ? te : ne, H = I || F ? re : ie, ae = I && !F ? ie : re;
			(N ? ws(f, m, B, V, ee, V, S.left, H, S.right, ae) : ws(f, m, V, B, V, ee, H, S.top, ae, S.bottom)) ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useClick.mjs
function ec(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = dt } = t, l = e.context, u = _.useRef(void 0), d = yi(), f = ye(), p = _.useMemo(() => {
		function t(t, n, r, i) {
			let a = lt(c, n, r);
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
				u.current = ar(e.pointerType, !0) && ir(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || ar(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = ct(s), p = wn(f);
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
				r === "mousedown" && o ? u.current = void 0 : ar(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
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
	return _.useMemo(() => n ? { reference: p } : he, [n, p]);
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useValueAsRef.mjs
function tc(e) {
	let t = y(nc, e).current;
	return t.next = e, J(t.effect), t;
}
function nc(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
function rc(e, t, n) {
	let r = function(e, t) {
		return t != null && !ar(t) ? 0 : typeof e == "function" ? e() : e;
	}(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function ic(e) {
	return typeof e == "function" ? e() : e;
}
function ac(e, t) {
	return t || e === "click" || e === "mousedown";
}
function oc(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/hoverIntent.mjs
var sc = /* @__PURE__ */ new WeakMap(), cc = class {
	pointerType = void 0;
	interactedInside = !1;
	safePolygonHandler = void 0;
	blockMouseMove = !0;
	blockedPointerEvents = null;
	restTimeoutPending = !1;
	openChangeTimeout = new ve();
	restTimeout = new ve();
	handleCloseOptions = void 0;
	constructor(e) {
		this.store = e, e.context.events.on("droppedClose", () => this.cancel());
	}
	isClickLikeOpen() {
		return ac(this.store.context.openEvent?.type, this.interactedInside);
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
		this.safePolygonHandler &&= (G(this.store.select("anchorElement")).removeEventListener("mousemove", this.safePolygonHandler), void 0);
	};
	blockOutsidePointerEvents(e) {
		let { scopeElement: t, triggerElement: n, positionerElement: r } = e, i = sc.get(t);
		i && i !== this && i.restoreOutsidePointerEvents(), this.restoreOutsidePointerEvents(), this.blockedPointerEvents = e, sc.set(t, this), t.style.pointerEvents = "none", n.style.pointerEvents = "auto", r.style.pointerEvents = "auto";
	}
	restoreOutsidePointerEvents = () => {
		let e = this.blockedPointerEvents;
		if (!e) return;
		let { scopeElement: t, triggerElement: n, positionerElement: r } = e;
		sc.get(t) === this && (t.style.removeProperty("pointer-events"), n.style.removeProperty("pointer-events"), r.style.removeProperty("pointer-events"), sc.delete(t)), this.blockedPointerEvents = null;
	};
	onTriggerMouseEnter(e, t) {
		let { store: n } = this;
		if (this.openChangeTimeout.clear(), this.blockMouseMove = !1, t.mouseOnly && !ar(this.pointerType)) return;
		let r = ic(t.restMs.current), i = rc(t.delay.current, "open", this.pointerType), a = ct(e), o = e.currentTarget ?? null, s = n.select("anchorElement"), c = o;
		if (M(a) && !n.context.triggerElements.hasElement(a)) {
			for (let e of n.context.triggerElements.elements()) if (q(e, a)) {
				c = e;
				break;
			}
		}
		M(o) && M(s) && !n.context.triggerElements.hasElement(o) && q(o, s) && (c = s);
		let l = c != null && this.isOverInactiveTrigger(s, c, a), u = n.select("open"), d = n.select("transitionStatus") === "ending", f = !u && d && t.isHoverCloseActive.current, p = !l && M(c) && M(s) && q(s, c) && f, m = r > 0 && !i, h = l && (u || f) || p, g = !u || l, _ = () => {
			t.shouldOpen() && n.setOpen(!0, lt(ft, e, c));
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
		let r = G(n.select("anchorElement"));
		this.restTimeout.clear(), this.restTimeoutPending = !1;
		let i = this.store.context.positioning ?? t.getHandleCloseContext?.();
		if (xn(e.relatedTarget, n.context.triggerElements)) return;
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
		} else this.pointerType === "touch" && q(n.select("positionerElement"), e.relatedTarget) || this.closeWithDelay(e, t.delay.current);
	}
	onTriggerMouseMove(e, t) {
		let { store: n } = this, { nativeEvent: r } = e, i = e.currentTarget, a = n.select("anchorElement"), o = n.select("open"), s = this.isOverInactiveTrigger(a, i, e.target);
		if (t.mouseOnly && !ar(this.pointerType)) return;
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
		let c = ic(t.restMs.current);
		if (o && !s || c === 0 || !s && this.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) return;
		this.restTimeout.clear();
		let l = () => {
			if (this.restTimeoutPending = !1, this.isClickLikeOpen()) return;
			let e = n.select("open");
			!this.blockMouseMove && (!e || s) && t.shouldOpen() && n.setOpen(!0, lt(ft, r, i));
		};
		this.pointerType === "touch" ? Si.flushSync(l) : s && o ? l() : (this.restTimeoutPending = !0, this.restTimeout.start(c, l));
	}
	blockOutsidePointerEventsForPopup(e, t, n, r) {
		if (!this.handleCloseOptions?.blockPointerEvents || !oc(this.store.context.openEvent?.type)) return !1;
		let i = G(t), a = n?.getNode(r)?.context?.elements.floating;
		a && (a.style.pointerEvents = "");
		let o = this.blockedPointerEvents?.scopeElement ?? null, s = o === t ? null : o, c = a === t ? null : a, l = this.handleCloseOptions?.getScope?.() ?? s ?? c ?? st(e, "[data-rootownerid]") ?? i.body;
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
		xn(e.relatedTarget, n.context.triggerElements) || n.select("popupTree")?.descendantContains(n.select("popupNodeId"), e.relatedTarget, !0) || (this.safePolygonHandler ? this.safePolygonHandler(e) : (this.restoreOutsidePointerEvents(), oc(this.store.context.openEvent?.type) && !this.isClickLikeOpen() && this.closeWithDelay(e, t)));
	}
	onPopupPointerDown(e) {
		let t = ct(e), n = e.currentTarget;
		if (!Tn(t, n)) {
			this.interactedInside = !1;
			return;
		}
		let r = st(t, "[aria-haspopup]");
		this.interactedInside = r !== n && q(n, r);
	}
	closeWithDelay(e, t) {
		let n = () => {
			this.store.setOpen(!1, lt(ft, e)), this.store.select("popupTree")?.events.emit("nodeHoverClose", e);
		}, r = rc(t, "close", this.pointerType);
		r ? this.openChangeTimeout.start(r, n) : (this.openChangeTimeout.clear(), n());
	}
	isOverInactiveTrigger(e, t, n) {
		let r = this.store.context.triggerElements;
		if (r.hasElement(t)) return !e || !q(e, t);
		if (!M(n)) return !1;
		let i = n;
		return r.hasMatchingElement((e) => q(e, i)) && (!e || !q(e, i));
	}
}, lc = /* @__PURE__ */ new WeakMap();
function uc(e) {
	let t = lc.get(e.context);
	return t || (t = new cc(e), lc.set(e.context, t)), t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useHoverTriggerInteraction.mjs
var dc = { current: null };
function fc(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: o = 0, move: s = !0, triggerElementRef: c = dc, isActiveTrigger: l = !0, getHandleCloseContext: u, shouldOpen: d, guardStaleOpen: f = !1 } = t, { events: p } = e.context, m = uc(e), h = _.useRef(!1), g = tc(i), v = tc(r), y = tc(o), b = tc(n), x = tc(d), S = K(() => x.current?.() !== !1);
	return l && (m.handleCloseOptions = i?.__options), _.useEffect(() => () => {
		m.cancelPendingOpen(), m.stopSafePolygon();
	}, [m]), _.useEffect(() => {
		if (!n) return;
		function e(e) {
			e.open ? h.current = !1 : (h.current = e.reason === ft, m.cancel());
		}
		return p.on("openChange", e), () => {
			p.off("openChange", e);
		};
	}, [
		n,
		p,
		m
	]), _.useEffect(() => {
		if (!n) return;
		let t = c.current ?? (l ? e.select("anchorElement") : null);
		if (!M(t)) return;
		let r = {
			delay: v,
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
		return E(s && T(t, "mousemove", i, { once: !0 }), T(t, "mouseenter", i), T(t, "mouseleave", function(e) {
			m.onTriggerMouseLeave(e, r);
		}), f && T(t, "mouseout", function(e) {
			q(t, e.relatedTarget) || m.cancelPendingOpen();
		}));
	}, [
		v,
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
	]), _.useMemo(() => {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/useBaseUiId.mjs
function pc(e) {
	return _r(e, "base-ui");
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/visuallyHidden.mjs
var mc = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, hc = {
	...mc,
	position: "fixed",
	margin: 0,
	top: -1,
	left: 0
};
({ ...mc }), { ...hc };
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/FocusGuard.mjs
var gc = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let [n, r] = _.useState();
	J(() => {
		it && rt && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ Y.jsx("span", {
		...e,
		ref: t,
		style: hc,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
function _c(e) {
	let t = _.useCallback((t) => e === void 0 ? pe : e.subscribeStore(t), [e]), n = _.useCallback(() => e === void 0 ? void 0 : e.store, [e]);
	return (0, ui.useSyncExternalStore)(t, n, () => e?.serverStore);
}
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var vc = Math.min, yc = Math.max, bc = Math.round, xc = Math.floor, Sc = (e) => ({
	x: e,
	y: e
}), Cc = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function wc(e, t, n) {
	return yc(e, vc(t, n));
}
function Tc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Ec(e) {
	return e.split("-")[0];
}
function el(e) {
	return e.split("-")[1];
}
function tl(e) {
	return e === "x" ? "y" : "x";
}
function nl(e) {
	return e === "y" ? "height" : "width";
}
function rl(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function il(e) {
	return tl(rl(e));
}
function al(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function ol(e) {
	let t = Ec(e);
	return Cc[t] + e.slice(t.length);
}
function sl(e) {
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
function cl(e) {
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/listIndex.mjs
function ll(e, t) {
	return t < 0 || t >= e.length;
}
function ul(e, t) {
	return pl(e.current, { disabledIndices: t });
}
function dl(e, t) {
	return pl(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function fl(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => pl(e, {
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
		index: ll(e, u) ? -1 : u,
		wrapped: d
	};
}
function pl(e, { startingIndex: t = -1, decrement: n, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && ml(e, a, r));
	return a;
}
function ml(e, t, n, r = !1) {
	if (typeof n == "function" ? n(t) : n?.includes(t)) return !0;
	let i = e[t];
	return i ? i.matches(":disabled") || !n && (i == null || i.hasAttribute("disabled") || i.getAttribute("aria-disabled") === "true") ? !0 : r ? i.hidden : !hl(i) : !1;
}
function hl(e, t = e ? H(e) : null) {
	return !e || !e.isConnected || !t || t.visibility === "hidden" || t.visibility === "collapse" ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/tabbable.mjs
var gl = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function _l(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return P(n) ? n.host : null;
}
function vl(e) {
	return Array.from(e.children).find((e) => O(e) === "summary");
}
function yl(e) {
	let t = e ? O(e) : "";
	return e != null && e.matches(gl) && (t !== "summary" || e.parentElement != null && O(e.parentElement) === "details" && vl(e.parentElement) === e) && (t !== "details" || vl(e) == null) && (t !== "input" || e.type !== "hidden");
}
function X(e) {
	if (!yl(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = _l(t)) {
		let n = t !== e, r = O(t) === "slot";
		if (t.hasAttribute("inert") || n && O(t) === "details" && !t.open && !q(vl(t), e) || t.hasAttribute("hidden") || !r && !bl(t, n)) return !1;
	}
	return !0;
}
function bl(e, t) {
	let n = H(e);
	return t ? n.display !== "none" : hl(e, n);
}
function xl(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = O(e);
		if (t === "details" || t === "audio" || t === "video" || N(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Sl(e) {
	if (O(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Cl(e, t) {
	let n = Sl(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Sl(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Sl(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function wl(e) {
	if (N(e) && O(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return N(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Tl(e, t, n) {
	wl(e).forEach((e) => {
		t(e) && n.push(e), Tl(e, t, n);
	});
}
function El(e) {
	return X(e) && xl(e) >= 0;
}
function eu(e) {
	let t = [];
	return Tl(e, yl, t), t.filter(X);
}
function tu(e) {
	let t = eu(e);
	return t.filter((e) => xl(e) >= 0 && Cl(e, t));
}
function nu(e, t) {
	let n = tu(e), r = n.length;
	if (r === 0) return;
	let i = ot(G(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function ru(e) {
	return nu(G(e).body, 1) || e;
}
function iu(e) {
	return nu(G(e).body, -1) || e;
}
function au(e, t, n) {
	if (!e) return null;
	let r = [];
	Tl(G(e).body, yl, r);
	let i = r.indexOf(e);
	if (i === -1) return null;
	let a = r.filter(X);
	for (let e = 1; e < r.length; e += 1) {
		let o = r[(i + t * e + r.length) % r.length];
		if (!q(n, o) && El(o) && Cl(o, a)) return o;
	}
	return r[i];
}
function ou(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !q(n, r);
}
function su(e) {
	let t = [];
	Tl(e, (e) => N(e) && e.matches("[data-tabindex]"), t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
function cu(e, t) {
	function n(n, r, i) {
		let a = n.currentTarget;
		Si.flushSync(() => {
			e.setOpen(!1, lt(_t, n.nativeEvent, a));
		}), au(a.isConnected ? a : t.current, r, i)?.focus();
	}
	return {
		handlePreFocusGuardFocus: function(t) {
			n(t, -1, e.select("positionerElement"));
		},
		handleFocusTargetFocus: function(t) {
			let r = e.select("positionerElement");
			r && ou(t, r) ? e.context.beforeContentFocusGuardRef.current?.focus() : n(t, 1, r);
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function lu(e) {
	let t = _.useRef(""), n = _.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: _.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useOpenInteractionType.mjs
function uu(e, t) {
	let { onClick: n, onPointerDown: r } = lu(K((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (Te ? "touch" : ""));
	}));
	return _.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function du(e) {
	let [t, n] = _.useState(null), r = uu(e, n);
	return function(e, t) {
		let n = _.useRef(e), r = K(t);
		J(() => {
			n.current !== e && r(n.current), n.current = e;
		}, [e, r]);
	}(e, (t) => {
		t && !e && n(null);
	}), _.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/trigger/PopoverTrigger.mjs
var fu = C(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, handle: s, payload: c, openOnHover: l = !1, delay: u = 300, closeDelay: d = 0, id: f, ...p } = e, m = ri(!0), h = _c(s) ?? m;
	if (!h) throw Error(ti(74));
	let g = pc(f), v = h.useState("isTriggerActive", g), y = h.useState("isOpenedByTrigger", g), b = h.useState("triggerPopupId", g), x = _.useRef(null), { registerTrigger: S, isMountedByThisTrigger: C } = ho(g, x, h, {
		payload: c,
		disabled: a,
		openOnHover: l,
		closeDelay: d
	}), w = h.useState("isPressOpenedByTrigger", g), T = h.useState("isTouchPressOpen", l), E = h.useState("hasTriggerFocusGuards", g), D = fc(h, {
		enabled: !a && l && !T,
		mouseOnly: !0,
		move: !1,
		handleClose: Es(),
		restMs: u,
		delay: { close: d },
		triggerElementRef: x,
		isActiveTrigger: v
	}), O = ec(h, { stickIfOpen: K(() => h.context.stickIfOpen) }), k = uu(() => h.select("open"), (e) => {
		h.set("openMethod", e);
	}), A = h.useState("triggerProps", C), { getButtonProps: j, buttonRef: M } = ls({
		disabled: a,
		native: o
	}), { handlePreFocusGuardFocus: N, handleFocusTargetFocus: P } = cu(h, x), F = gs("button", e, {
		state: {
			disabled: a,
			open: y
		},
		ref: [
			M,
			t,
			S,
			x
		],
		props: [
			O.reference,
			D,
			A,
			k,
			{
				[da]: "",
				id: g,
				"aria-haspopup": "dialog",
				"aria-expanded": y,
				"aria-controls": b
			},
			p,
			j
		],
		stateAttributesMapping: w ? _n : gn
	});
	return /*#__PURE__*/ Y.jsxs(_.Fragment, { children: [
		E && /*#__PURE__*/ Y.jsx(gc, {
			ref: h.context.beforeTriggerFocusGuardRef,
			onFocus: N
		}),
		F,
		E && /*#__PURE__*/ Y.jsx(gc, {
			ref: h.context.triggerFocusTargetRef,
			onFocus: P
		})
	] });
}), pu = /*#__PURE__*/ _.createContext(null), mu = () => _.useContext(pu), hu = Et("portal"), gu = Sa();
function _u(e) {
	let { node: t } = e, [n] = _.useState(t);
	return t && t !== n ? /*#__PURE__*/ Si.createPortal(e.children, t) : null;
}
function vu(e) {
	let { ref: t, container: n, componentProps: r, elementProps: i, children: a } = e, o = _r(), s = mu()?.portalNode, [c, l] = _.useState(null), [u, d] = _.useState(null), f = K((e) => {
		e !== null && d(e);
	}), p = _.useRef(null), [m, h] = _.useState(0), g = _.useRef(null);
	J(() => {
		let e = g.current;
		e && (g.current = null, gu(e));
	}, [m]), J(() => {
		if (n === null) {
			p.current && (p.current = null, d(null), l(null));
			return;
		}
		let e = !1;
		function t() {
			if (e) return;
			let t = (n && (j(n) ? n : n.current)) ?? s ?? document.body;
			p.current !== t && (p.current = t, d(null), l(t));
		}
		return n && !j(n) && !n.current ? (g.current = t, h((e) => e + 1)) : t(), () => {
			e = !0, g.current === t && (g.current = null);
		};
	}, [n, s]);
	let v = gs("div", r, {
		ref: [t, f],
		props: [{
			id: o,
			[hu]: ""
		}, i]
	}), y = /*#__PURE__*/ _.isValidElement(v) ? v.props : null, b = /*#__PURE__*/ Y.jsx(_u, {
		node: u,
		children: a
	}), x = null;
	return c && v && (x = y && typeof v.type == "string" && hu in y ? /*#__PURE__*/ Si.createPortal(/*#__PURE__*/ _.cloneElement(v, void 0, y.children, b), c) : /*#__PURE__*/ Y.jsxs(_.Fragment, { children: [/*#__PURE__*/ Si.createPortal(v, c), b] })), {
		node: u,
		nodeId: y?.id,
		subtree: x
	};
}
var yu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = vu({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c,
		children: a
	}), f = _.useRef(null), p = _.useRef(null), m = _.useRef(null), h = _.useRef(null), [g, v] = _.useState(null), y = _.useRef(!1), b = g?.modal, x = g?.open, S = !!g && !g.modal && g.open && !!l;
	_.useEffect(() => {
		if (!l || b) return;
		function e(e) {
			l && ou(e) && (e.type === "focusin" ? y.current &&= (su(l), !1) : e.relatedTarget && (function(e) {
				tu(e).forEach((e) => {
					e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
				});
			}(l), y.current = !0));
		}
		return E(T(l, "focusin", e, !0), T(l, "focusout", e, !0));
	}, [l, b]), J(() => {
		l && x === !0 && y.current && (su(l), y.current = !1);
	}, [x, l]);
	let C = _.useMemo(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: v
	}), [l]);
	return /*#__PURE__*/ Y.jsxs(pu.Provider, {
		value: C,
		children: [
			d,
			S && /*#__PURE__*/ Y.jsx(gc, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					ou(e, l) ? m.current?.focus() : iu(g.domReference)?.focus();
				}
			}),
			S && /*#__PURE__*/ Y.jsx("span", {
				role: s,
				"aria-owns": u,
				style: ma
			}),
			S && /*#__PURE__*/ Y.jsx(gc, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					ou(e, l) ? h.current?.focus() : (ru(g.domReference)?.focus(), g.closeOnFocusOut && g.onOpenChange(!1, lt("focus-out", e.nativeEvent)));
				}
			})
		]
	});
}), bu = /*#__PURE__*/ _.createContext(void 0);
function xu() {
	let e = _.useContext(bu);
	if (e === void 0) throw Error(ti(45));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/portal/PopoverPortal.mjs
var Su = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return !ri().useState("mounted") && !n ? null : /*#__PURE__*/ Y.jsx(bu.Provider, {
		value: n,
		children: /*#__PURE__*/ Y.jsx(yu, {
			ref: t,
			...r
		})
	});
});
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/inertValue.mjs
function Cu(e) {
	return li(19) ? e : e ? "true" : void 0;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositionerContext.mjs
var wu = /*#__PURE__*/ _.createContext(void 0);
function Tu() {
	let e = _.useContext(wu);
	if (!e) throw Error(ti(46));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/InternalBackdrop.mjs
var Eu = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ Y.jsx("div", {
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
function ed(e) {
	let { store: t, domReference: n, positionerElement: r, open: i } = e, a = _.useRef(null), o = _.useRef(null), s = Ta(r);
	J(() => {
		i || (o.current?.abort(), o.current = null, t.state.instantType === "trigger-change" && t.set("instantType", void 0));
	}, [i, t]), J(() => {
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
function td(e, t, n) {
	let { reference: r, floating: i } = e, a = rl(t), o = il(t), s = nl(a), c = nl(o), l = Ec(t), u = el(t), d = r[c] / 2 - i[c] / 2;
	return {
		[a]: l === "top" || l === "left" ? r[a] - i[s] : r[a] + r[s],
		[o]: r[o] + r[c] / 2 - i[c] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
	};
}
async function nd(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Tc(t, e), p = sl(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = cl(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = cl(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var rd = 50, id = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: nd
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = td(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < rd && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = td(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ad = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = Tc(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = Ec(a), y = rl(c), b = Ec(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [ol(c)] : (n = c, r = ol(n), [
				al(n),
				r,
				al(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = el(e), a = function(e, t, n) {
					return rl(e) === "y" ? t === !!n ? ["right", "left"] : ["left", "right"] : t ? ["top", "bottom"] : ["bottom", "top"];
				}(e, n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(al)))), a;
			}(c, g, h, x));
			let w = [c, ...S], T = await l.detectOverflow(t, _), E = [], D = o.flip?.overflows || [];
			if (d && E.push(T[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = el(e), i = il(e), a = nl(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = ol(o)), [o, ol(o)];
				}(a, s, x);
				E.push(T[e[0]], T[e[1]]);
			}
			if (D = [...D, {
				placement: a,
				overflows: E
			}], !E.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === rl(t) || D.every((e) => rl(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: D
					},
					reset: { placement: t }
				};
				let n = D.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (n || (m === "bestFit" ? n = D.filter((e) => {
					let t = rl(e.placement);
					return !C || t === y || t === "y";
				}).map((e) => [e.placement, e.overflows.reduce((e, t) => e + (t > 0 ? t : 0), 0)]).sort((e, t) => e[1] - t[1])[0]?.[0] : m === "initialPlacement" && (n = c)), a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, od = /*#__PURE__*/ new Set(["left", "top"]);
async function sd(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Ec(n), s = el(n), c = rl(n) === "y", l = od.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Tc(t, e), f, p = 0, m;
	return typeof d == "number" ? f = d : (f = d.mainAxis || 0, p = d.crossAxis || 0, m = d.alignmentAxis), s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var cd = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await sd(t, e);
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
}, ld = function(e) {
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
			} }, ...l } = Tc(e, t), u = await a.detectOverflow(t, l), d = rl(i), f = tl(d), p = t[f], m = t[d], h = (e, t) => wc(t + u[e === "y" ? "top" : "left"], t, t - u[e === "y" ? "bottom" : "right"]);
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
}, ud = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, { offset: a = 0, mainAxis: o = !0, crossAxis: s = !0 } = Tc(e, t), c = rl(n), l = tl(c), u = t[l], d = t[c], f = Tc(a, t), { mainAxis: p = 0, crossAxis: m = 0 } = typeof f == "number" ? { mainAxis: f } : f;
			if (o) {
				let e = l === "y" ? "height" : "width", t = r.reference[l] - r.floating[e] + p, n = r.reference[l] + r.reference[e] - p;
				u < t ? u = t : u > n && (u = n);
			}
			if (s) {
				let e = l === "y" ? "width" : "height", t = od.has(Ec(n)), a = i.offset?.[c] || 0, o = r.reference[c] - r.floating[e] + (t ? a : m), s = r.reference[c] + r.reference[e] + (t ? -m : a);
				d < o ? d = o : d > s && (d = s);
			}
			return {
				[l]: u,
				[c]: d
			};
		}
	};
}, dd = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = Tc(e, t), c = await i.detectOverflow(t, s), l = Ec(n), u = el(n), d = rl(n) === "y", { width: f, height: p } = r.floating, m, h;
			d ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = vc(p - c[m], g), y = vc(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * yc(c.left, c.right) : S = p - 2 * yc(c.top, c.bottom)), await o({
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
function fd(e) {
	let t = H(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = N(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = bc(n) !== a || bc(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function pd(e) {
	return M(e) ? e : e.contextElement;
}
function md(e) {
	let t = pd(e);
	if (!N(t)) return Sc(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = fd(t), o = (a ? bc(n.width) : n.width) / r, s = (a ? bc(n.height) : n.height) / i;
	return {
		x: o && Number.isFinite(o) ? o : 1,
		y: s && Number.isFinite(s) ? s : 1
	};
}
var hd = /*#__PURE__*/ Sc(0);
function gd(e) {
	let t = k(e);
	return !re() || !t.visualViewport ? hd : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function _d(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = pd(e), o = t && (!r || M(r)) ? md(r || e) : Sc(1), s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === k(e);
	}(a, n, r) ? gd(a) : Sc(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = k(a), t = M(r) ? k(r) : r, n = e, i = se(n);
		for (; i && t !== n;) {
			let e = md(i), t = i.getBoundingClientRect(), r = H(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = k(i), i = se(n);
		}
	}
	return cl({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function vd(e) {
	return e.currentCSSZoom || 1;
}
function yd(e, t) {
	return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function bd(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - yd(e, n),
		y: n.top + t.scrollTop
	};
}
function xd(e) {
	let t = ae(e), n = e.ownerDocument.body || e, r = yc(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = yc(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + yd(e), o = -t.scrollTop;
	return H(n).direction === "rtl" && (a += yc(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Sd = 25;
function Cd(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = k(e), a = A(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !re() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	let d = yd(a, a.getBoundingClientRect()), f = i.document.compatMode === "BackCompat" ? s - a.clientWidth : a.clientWidth - a.offsetWidth * vd(a);
	if (d <= 0 && f > 0 && f / vd(a.ownerDocument.body || a) <= Sd) {
		let e = H(a).scrollbarGutter;
		e && e !== "auto" && (s -= f);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function wd(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Cd(e, n, t);
	else if (t === "document") r = xd(A(e));
	else if (M(t)) r = function(e, t) {
		let n = _d(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = md(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = gd(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return cl(r);
}
function Td(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = W(e, [], !1).filter((e) => M(e) && !ie(e)), i = null, a = H(e).position === "fixed", o = a ? oe(e) : e;
	for (; M(o) && !ie(o);) {
		let e = H(o), t = te(o), n = i ? i.position : a ? "fixed" : "";
		if (!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, R(o)) {
			let e = W(o, [], !1);
			r = r.filter((t) => !e.includes(t));
			break;
		}
		o = oe(o);
	}
	return t.set(e, r), r;
}
function Ed(e, t, n, r) {
	let i = N(t), a = A(t), o = n === "fixed", s = _d(e, !0, o, t), c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = 0, u = 0;
	if ((i || !o) && ((O(t) !== "body" || F(a)) && (c = ae(t)), i)) {
		let e = _d(t, !0, o, t);
		l = e.x + t.clientLeft, u = e.y + t.clientTop;
	}
	i || (l = yd(a));
	let d = !i && !o ? bd(a, c) : Sc(0), f = M(t) ? 1 : vd(r);
	return {
		x: (s.left + c.scrollLeft - l - d.x) / f,
		y: (s.top + c.scrollTop - u - d.y) / f,
		width: s.width / f,
		height: s.height / f
	};
}
function ef(e) {
	return H(e).position === "static";
}
function tf(e, t) {
	if (!N(e) || H(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return A(e) === n && (n = n.ownerDocument.body), n;
}
function nf(e, t) {
	let n = k(e);
	if (R(e)) return n;
	if (!N(e)) {
		let t = oe(e);
		for (; t && !ie(t);) {
			if (M(t) && !ef(t)) return t;
			t = oe(t);
		}
		return n;
	}
	let r = tf(e, t);
	for (; r && I(r) && ef(r);) r = tf(r, t);
	return r && ie(r) && ef(r) && !te(r) ? n : r || ne(e) || n;
}
var rf = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = A(r);
		if (r === o) return n;
		let s = {
			scrollLeft: 0,
			scrollTop: 0
		}, c = Sc(1), l = 0, u = 0, d = N(r);
		if ((d || !a) && ((O(r) !== "body" || F(o)) && (s = ae(r)), d)) {
			let e = _d(r);
			c = md(r), l = e.x + r.clientLeft * c.x, u = e.y + r.clientTop * c.y;
		}
		let f = !d && !a ? bd(o, s) : Sc(0);
		return !M(r) && t && (c = Sc(vd(t.floating))), {
			width: n.width * c.x,
			height: n.height * c.y,
			x: n.x * c.x - s.scrollLeft * (d ? c.x : 1) + l + f.x,
			y: n.y * c.y - s.scrollTop * (d ? c.y : 1) + u + f.y
		};
	},
	getDocumentElement: A,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? R(t) ? [] : Td(t, this._c) : [].concat(n), r], o = wd(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = wd(t, a[e], i);
			s = yc(n.top, s), c = vc(n.right, c), l = vc(n.bottom, l), u = yc(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: nf,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || nf, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: Ed(e.reference, await t(e.floating), e.strategy, e.floating),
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
		let { width: t, height: n } = fd(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: md,
	isElement: M,
	isRTL: function(e) {
		return H(e).direction === "rtl";
	}
};
function af(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function of(e, t, n) {
	let r = null, i, a = A(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = xc(d), h = xc(a.clientWidth - (u + f)), g = xc(a.clientHeight - (d + p)), _ = xc(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: wc(0, c, 1) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!af(l, e.getBoundingClientRect())) return s();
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
	let c = k(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function sf(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = pd(e), u = i || a ? [...l ? W(l) : [], ...t ? W(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? of(l, n, a) : null, f = -1, p = null, m = -1, h = -1, g = !1;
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
		let t = _d(e);
		v && !af(v, t) && n(), v = t, y || (_ = requestAnimationFrame(b));
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && (y = !0, cancelAnimationFrame(_));
	};
}
var cf = cd, lf = ld, uf = ad, df = dd, ff = ud, pf = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...rf,
		...i.platform,
		_c: r
	};
	return id(e, t, {
		...i,
		platform: a
	});
}, mf = typeof document < "u" ? _.useLayoutEffect : function() {};
function hf(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if ((n = e.length) !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!hf(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), (n = i.length) !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !hf(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function gf(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function _f(e, t) {
	let n = gf(e);
	return Math.round(t * n) / n;
}
var vf = { ..._ }.useInsertionEffect || ((e) => e());
function yf(e) {
	let t = _.useRef(e);
	return vf(() => {
		t.current = e;
	}), t;
}
function bf(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = _.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = _.useState(r);
	hf(f, r) || p(r);
	let [m, h] = _.useState(null), [g, v] = _.useState(null), y = _.useCallback((e) => {
		e !== C.current && (C.current = e, h(e));
	}, []), b = _.useCallback((e) => {
		e !== w.current && (w.current = e, v(e));
	}, []), x = a || m, S = o || g, C = _.useRef(null), w = _.useRef(null), T = _.useRef(u), E = c != null, D = yf(c), O = yf({
		placement: t,
		strategy: n,
		middleware: f,
		...i && { platform: i },
		open: l
	}), k = _.useCallback(() => {
		C.current && w.current && pf(C.current, w.current, O.current).then((e) => {
			let t = {
				...e,
				isPositioned: O.current.open !== !1
			};
			A.current && !hf(T.current, t) && (T.current = t, Si.flushSync(() => {
				d(t);
			}));
		});
	}, [O]);
	mf(() => {
		l === !1 && T.current.isPositioned && (T.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = _.useRef(!1);
	mf(() => (A.current = !0, () => {
		A.current = !1;
	}), []);
	let j = _.useRef(!1);
	mf(() => {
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
	]), mf(() => {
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
	let M = _.useMemo(() => ({
		reference: C,
		floating: w,
		setReference: y,
		setFloating: b
	}), [y, b]), N = _.useMemo(() => ({
		reference: x,
		floating: S
	}), [x, S]), P = _.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!N.floating) return e;
		let t = _f(N.floating, u.x), r = _f(N.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...gf(N.floating) >= 1.5 && { willChange: "transform" }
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
	return _.useMemo(() => ({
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
var xf = (e) => (t, n) => ({
	...e(t),
	options: [t, n]
}), Sf = /* #__PURE__ */ xf(cf), Cf = /* #__PURE__ */ xf(lf), wf = /* #__PURE__ */ xf(ff), Tf = /* #__PURE__ */ xf(uf), Ef = /* #__PURE__ */ xf(df);
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/useFloating.mjs
function ep(e) {
	let { rootStore: t } = e, n = t.useState("anchor"), r = t.useState("positionerElement"), i = t.useState("anchorElement"), a = t.useState("open"), [o, s] = _.useState(null), c = t.useState("popupTree"), l = _.useMemo(() => ({
		reference: n,
		floating: r
	}), [n, r]), u = bf({
		...e,
		elements: {
			...l,
			...o && { reference: o }
		}
	}), d = _.useCallback((e) => {
		let t = M(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		s(t), u.refs.setReference(t);
	}, [u.refs]), f = _.useMemo(() => ({
		...u.refs,
		setPositionReference: d
	}), [u.refs, d]), p = _.useMemo(() => ({
		...u.elements,
		domReference: i
	}), [u.elements, i]), m = _.useMemo(() => ({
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
	return J(() => {
		t.context.positioning = m;
		let e = c?.getNode(t.select("popupNodeId"));
		e && (e.context = m);
	}), _.useMemo(() => ({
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
var tp = /*#__PURE__*/ _.createContext(void 0);
function np() {
	return _.useContext(tp)?.direction ?? "ltr";
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/arrow.mjs
var Z = (e, t) => ({
	name: "arrow",
	options: t,
	async fn(n) {
		let { placement: r, rects: i, platform: a, elements: o, middlewareData: s } = n, c = e.current, l = il(r), u = nl(l), d = (await (c && a.getDimensions(c)))?.[u] ?? 0, f = i.reference[u] + i.reference[l] - n[l] - i.floating[u], p = n[l] - i.reference[l], m = o.floating[l === "y" ? "clientHeight" : "clientWidth"] || i.floating[u], h = f / 2 - p / 2, g = m / 2 - d / 2, _ = Math.min(c ? t : 0, g - 1), v = g + h, y = wc(_, v, m - d - _), b = !s.arrow && el(r) != null && v !== y && i.reference[u] / 2 - _ - d / 2 < 0, x = b ? v - y : 0;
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
}), rp = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, ip = "--anchor-width", ap = "--anchor-height", op = "--transform-origin", sp = "--available-width", cp = "--available-height";
function lp(e, t, n) {
	return (e === "inline-start" || e === "inline-end") && (t === "right" || t === "left") ? t === "right" === n ? "inline-start" : "inline-end" : t;
}
function up(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: lp(t, Ec(i), n),
		align: el(i) || "center",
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
function dp(e) {
	let { anchor: t, positionMethod: n = "absolute", side: r = "bottom", sideOffset: i = 0, align: a = "center", alignOffset: o = 0, collisionBoundary: s = "clipping-ancestors", collisionPadding: c = 5, sticky: l = !1, arrowPadding: u = 5, disableAnchorTracking: d = !1, inline: f, keepMounted: p, interactionStore: m, mounted: h, collisionAvoidance: g, shift: v, adaptiveOrigin: y, lazyFlip: b } = e, x = g.side || "flip", S = g.align || "flip", C = g.fallbackAxisSide || "end", w = v?.crossAxis, T = v?.rootBoundary, E = typeof t == "function" || t, D = tc({
		anchor: t,
		mounted: h,
		sideOffset: i,
		alignOffset: o
	}), O = np() === "rtl", [A, j] = _.useState(null);
	!h && A !== null && j(null);
	let M = b === "placement", N = A ? Ec(A) : null, P = A && M ? el(A) || "center" : null, F = N || function(e, t) {
		return e === "inline-start" ? t ? "right" : "left" : e === "inline-end" ? t ? "left" : "right" : e;
	}(r, O), I = P || a, L = I === "center" ? F : `${F}-${I}`, R = sl(0), z = sl(0);
	function B(e, t) {
		let n = typeof c == "number" ? c : c[e] || 0;
		R[e] = n, z[e] = n + 1 + +(r === t);
	}
	B("top", "bottom"), B("right", "left"), B("bottom", "top"), B("left", "right");
	let ee = {
		boundary: s === "clipping-ancestors" ? "clippingAncestors" : s,
		padding: R
	}, V = _.useRef(null), te = typeof i == "function" ? 0 : i, ne = typeof o == "function" ? 0 : o, re = [];
	f && re.push(f), re.push(Sf((e) => {
		let { sideOffset: t, alignOffset: n } = D.current;
		if (typeof t == "function" || typeof n == "function") {
			let i = up(e, r, O);
			t = Tc(t, i), n = Tc(n, i);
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
	let ie = S === "none" && x !== "shift", H = !ie && (l || w || x === "shift"), ae = {
		...ee,
		padding: z,
		mainAxis: !w && x === "flip",
		crossAxis: S === "flip" && "alignment",
		fallbackAxisSideDirection: C
	}, oe = x === "none" ? null : Tf(({ middlewareData: e }) => e.size ? {
		...ae,
		padding: R
	} : ae, [ae]), U = ie ? null : Cf({
		...ee,
		rootBoundary: T,
		mainAxis: S !== "none",
		crossAxis: H,
		limiter: l || w ? void 0 : wf((e) => {
			if (!V.current) return {};
			let { width: t, height: n } = V.current.getBoundingClientRect(), r = rl(e.placement), i = r === "y" ? t : n, a = r === "y" ? R.left + R.right : R.top + R.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		ee,
		l,
		w,
		T,
		R,
		S
	]);
	x === "shift" || S === "shift" || I === "center" ? re.push(U, oe) : re.push(oe, U), re.push(Ef({
		...ee,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!D.current.mounted) return;
			let i = e.style;
			i.setProperty(sp, `${t}px`), i.setProperty(cp, `${n}px`);
			let a = k(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(ip, `${u}px`), i.setProperty(ap, `${d}px`);
		}
	}), Z(V, u), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: a, platform: o, rects: s, y: c } = e, l = Ec(a), u = el(a), d = il(a), f = d === "x", p = V.current, m = typeof i == "function" ? i(up(e, r, O)) : i, h;
			h = !p && u && Math.abs(n.shift?.[d] || 0) <= 1 ? u === "start" === (f && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(n.arrow?.[d] || 0) + (p?.[f ? "clientWidth" : "clientHeight"] || 0) / 2}px`;
			let g = l === "top" || l === "left" ? `calc(100% + ${m}px)` : `${-m}px`;
			return H && f && Math.abs(n.shift?.y || 0) > m && (g = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(op, f ? `${h} ${g}` : `${g} ${h}`), {};
		}
	}, rp, y), J(() => {
		h || m.clearPositioning();
	}, [h, m]);
	let W = _.useMemo(() => ({
		ancestorScroll: !d,
		elementResize: !d && typeof ResizeObserver < "u",
		layoutShift: !d && typeof IntersectionObserver < "u"
	}), [d]), { refs: se, elements: G, x: ce, y: le, middlewareData: ue, update: de, placement: fe, context: pe, isPositioned: me, floatingStyles: he } = ep({
		rootStore: m,
		open: p ? h : void 0,
		placement: L,
		middleware: re,
		strategy: n,
		whileElementsMounted: p ? void 0 : (...e) => sf(...e, W)
	}), ge = K(de), _e = K((e) => {
		V.current = e, me && queueMicrotask(ge);
	}), ve = ue.adaptiveOrigin, ye = me ? n : "fixed", be = _.useMemo(() => {
		let e;
		return e = me ? y ? {
			position: ye,
			...ve ?? {
				left: ce,
				top: le
			}
		} : {
			...he,
			position: ye
		} : {
			position: ye,
			top: 0,
			left: 0
		}, e[sp] = "100vw", e[cp] = "100vh", me || (e.opacity = 0), e;
	}, [
		y,
		ye,
		ve,
		ce,
		le,
		he,
		me
	]), xe = _.useRef(null);
	J(() => {
		if (!h) return;
		let e = D.current.anchor, t = typeof e == "function" ? e() : e, n = (fp(t) ? t.current : t) || null;
		n !== xe.current && (se.setPositionReference(n), xe.current = n);
	}, [
		h,
		se,
		E,
		D
	]), _.useEffect(() => {
		if (!h) return;
		let e = D.current.anchor;
		typeof e != "function" && fp(e) && e.current !== xe.current && (se.setPositionReference(e.current), xe.current = e.current);
	}, [
		h,
		se,
		E,
		D
	]), _.useEffect(() => {
		if (p && h && G.reference && G.floating) return sf(G.reference, G.floating, de, W);
	}, [
		p,
		h,
		G,
		de,
		W
	]);
	let Se = Ec(fe), Ce = lp(r, Se, O), we = el(fe) || "center", Te = !!ue.hide?.referenceHidden;
	J(() => {
		b && h && me && (Se !== F || M && we !== I) && j(fe);
	}, [
		b,
		M,
		h,
		me,
		fe,
		Se,
		we,
		F,
		I
	]);
	let Ee = _.useMemo(() => ({
		position: "absolute",
		top: ue.arrow?.y,
		left: ue.arrow?.x
	}), [ue.arrow]), et = ue.arrow?.centerOffset !== 0;
	return _.useMemo(() => ({
		positionerStyles: be,
		arrowStyles: Ee,
		arrowRef: _e,
		arrowUncentered: et,
		side: Ce,
		align: we,
		physicalSide: Se,
		anchorHidden: Te,
		refs: se,
		context: pe,
		isPositioned: me,
		update: de
	}), [
		be,
		Ee,
		_e,
		et,
		Ce,
		we,
		Se,
		Te,
		se,
		pe,
		me,
		de
	]);
}
function fp(e) {
	return e != null && "current" in e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function pp(e) {
	return e === "starting" ? ua : he;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/positioning/usePositioner.mjs
function mp(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), gs("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			pp(r),
			i
		],
		stateAttributesMapping: vn
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupPositioner.mjs
function hp(e, t, n) {
	let { render: r, className: i, style: a, anchor: o, positionMethod: s, side: c, align: l, sideOffset: u, alignOffset: d, collisionBoundary: f, collisionPadding: p, arrowPadding: m, sticky: h, disableAnchorTracking: g, collisionAvoidance: v, ...y } = t, { forwardedRef: b, keepMounted: x, positioning: S } = n, C = e.useState("open"), w = e.useState("mounted"), T = e.useState("transitionStatus"), E = e.useState("instantType"), D = e.useState("adaptiveOrigin"), O = dp({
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
		collisionAvoidance: v ?? pa,
		adaptiveOrigin: D,
		...S
	}), k = n.state, A = k ? Object.values(k) : me;
	return {
		element: mp(t, _.useMemo(() => ({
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
var gp = {}, _p = {}, vp = "";
function yp(e, t) {
	return F(e) ? e : t;
}
function bp(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(yp(t, n)).overflowY);
}
function xp(e) {
	if (typeof document > "u") return !1;
	let t = G(e);
	return k(t).innerWidth - t.documentElement.clientWidth > 0;
}
function Sp(e, t) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable"))) return !1;
	let n = yp(e, t), r = n.style.overflowY, i = e.style.scrollbarGutter;
	e.style.scrollbarGutter = "stable", n.style.overflowY = "scroll";
	let a = n.offsetWidth;
	n.style.overflowY = "hidden";
	let o = n.offsetWidth;
	return n.style.overflowY = r, e.style.scrollbarGutter = i, a === o;
}
function Cp(e, t) {
	let n = yp(e, t), r = {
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
function wp(e, t, n) {
	let r = 0, i = 0, a = !1, o = vi.create();
	if (rt && (e.visualViewport?.scale ?? 1) !== 1) return () => {};
	function s() {
		let o = e.getComputedStyle(t), s = e.getComputedStyle(n), c = (o.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		r = t.scrollTop, i = t.scrollLeft, gp = {
			scrollbarGutter: t.style.scrollbarGutter,
			overflowY: t.style.overflowY,
			overflowX: t.style.overflowX
		}, vp = t.style.scrollBehavior, _p = {
			position: n.style.position,
			height: n.style.height,
			width: n.style.width,
			boxSizing: n.style.boxSizing,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX,
			scrollBehavior: n.style.scrollBehavior
		};
		let l = t.scrollHeight > t.clientHeight, u = t.scrollWidth > t.clientWidth, d = o.overflowY === "scroll" || s.overflowY === "scroll", f = o.overflowX === "scroll" || s.overflowX === "scroll", p = Math.max(0, e.innerWidth - n.clientWidth), m = Math.max(0, e.innerHeight - n.clientHeight), h = parseFloat(s.marginTop) + parseFloat(s.marginBottom), g = parseFloat(s.marginLeft) + parseFloat(s.marginRight), _ = yp(t, n);
		(a = Sp(t, n)) ? (t.style.scrollbarGutter = c, _.style.overflowY = "hidden", _.style.overflowX = "hidden") : (Object.assign(t.style, {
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
		Object.assign(t.style, gp), Object.assign(n.style, _p), a || (t.scrollTop = r, t.scrollLeft = i, t.removeAttribute("data-base-ui-scroll-locked"), t.style.scrollBehavior = vp);
	}
	s();
	let l = T(e, "resize", function() {
		c(), o.request(s);
	});
	return () => {
		o.cancel(), c(), typeof e.removeEventListener == "function" && l();
	};
}
var Tp = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = ve.create();
	timeoutUnlock = ve.create();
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
		let t = G(e), n = t.documentElement, r = t.body, i = k(n);
		if (bp(i, n, r)) {
			let t = new i.MutationObserver(() => {
				bp(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = Te || !xp(e);
		this.restore = a ? Cp(n, r) : wp(i, n, r);
	}
}();
function Ep(e = !0, t = null) {
	J(() => {
		if (e) return Tp.acquire(t);
	}, [e, t]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/useAnchoredPopupScrollLock.mjs
var em = 20;
function tm(e, t, n, r) {
	let [i, a] = _.useState(!1);
	J(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = G(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - em);
	}, [
		e,
		t,
		n
	]), Ep(e && (!t || i), r);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/positioner/PopoverPositioner.mjs
var nm = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let n = ri(), r = xu(), i = n.useState("popupNodeId");
	Tr(i);
	let { element: a, positioning: o, open: s, mounted: c } = hp(n, e, {
		forwardedRef: t,
		keepMounted: r
	}), l = n.useState("openChangeReason"), u = n.useState("activeTriggerElement"), d = n.useState("modal"), f = n.useState("openMethod"), p = n.useState("positionerElement");
	ed({
		store: n,
		domReference: n.useState("anchorElement"),
		positionerElement: p,
		open: s
	});
	let m = d === !0 && l !== "trigger-hover";
	return tm(s && m, f === "touch", p, u), /*#__PURE__*/ Y.jsxs(wu.Provider, {
		value: o,
		children: [c && m && /*#__PURE__*/ Y.jsx(Eu, {
			inert: Cu(!s),
			cutout: u
		}), /*#__PURE__*/ Y.jsx(Er, {
			id: i,
			children: a
		})]
	});
}), rm = 0;
function im(e, t) {
	let { preventScroll: n, sync: r, shouldFocus: i } = t;
	cancelAnimationFrame(rm);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), pe;
	let o = requestAnimationFrame(a);
	return rm = o, () => {
		rm === o && (cancelAnimationFrame(o), rm = 0);
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/markOthers.mjs
var am = "data-base-ui-inert", om = /* @__PURE__ */ new WeakMap(), sm = /* @__PURE__ */ new WeakSet(), cm = /* @__PURE__ */ new WeakMap(), lm = 0;
function um(e) {
	return e ? P(e) ? e.host : um(e.parentNode) : null;
}
var dm = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = um(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), fm = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, pm = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			O(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function mm(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t, i = G(e[0]).body, a = dm(i, e), o = r ? pm(i, fm(a), new Set(a)) : [], s = [], c = [];
	if (n) {
		let e = dm(i, Array.from(i.querySelectorAll("[aria-live]:not([aria-live=\"off\" i])"))), t = a.concat(e);
		pm(i, fm(t), new Set(t)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (om.get(e) || 0) + 1;
			om.set(e, r), s.push(e), r === 1 && n && sm.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return o.forEach((e) => {
		let t = (cm.get(e) || 0) + 1;
		cm.set(e, t), c.push(e), t === 1 && e.setAttribute(am, "");
	}), lm += 1, () => {
		s.forEach((e) => {
			let t = (om.get(e) || 0) - 1;
			om.set(e, t), t || (sm.has(e) || e.removeAttribute("aria-hidden"), sm.delete(e));
		}), c.forEach((e) => {
			let t = (cm.get(e) || 0) - 1;
			cm.set(e, t), t || e.removeAttribute(am);
		}), --lm || (om = /* @__PURE__ */ new WeakMap(), sm = /* @__PURE__ */ new WeakSet(), cm = /* @__PURE__ */ new WeakMap());
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/focus/FloatingFocusManager.mjs
function hm(e, t) {
	let n = k(ct(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (rr(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var gm = 20, _m = [];
function vm() {
	_m = _m.filter((e) => e.deref()?.isConnected);
}
function ym(e) {
	vm(), e && O(e) !== "body" && (_m.push(new WeakRef(e)), _m.length > gm && (_m = _m.slice(-20)));
}
function bm(e) {
	vm();
	for (let t = _m.length - 1; t >= 0; --t) {
		let n = _m[t].deref();
		if (!e || !st(n, "[hidden],[data-base-ui-inert]")) return n;
	}
}
function xm(e) {
	if (!e) return [];
	let t = k(e);
	return e instanceof t.HTMLInputElement || e instanceof t.HTMLTextAreaElement ? Array.from(e.labels ?? []) : [];
}
function Sm(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = eu(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return El(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Cm(e) {
	let { store: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, getInsideElements: m } = e, h = t.useState("open"), g = t.useState("anchorElement"), v = t.useState("positionerElement"), y = t.context, { events: b } = y, x = i === !1, S = En(g) && x, C = tc(i), w = tc(a), D = tc(o), k = tc(u), A = tc(h), j = t.useState("popupTree"), M = mu(), P = _.useRef(!1), F = _.useRef(!1), I = _.useRef(!1), L = _.useRef(null), R = _.useRef(""), z = _.useRef(""), B = _.useRef(null), ee = _.useRef(null), V = ds(B, p, M?.beforeInsideRef), te = ds(ee, M?.afterInsideRef), ne = ye(), re = ye(), ie = yi(), H = tr(v), ae = K((e = H) => e ? tu(e) : []), oe = K(() => m?.().filter((e) => e != null) ?? []);
	_.useEffect(() => r || !c ? void 0 : T(G(H), "keydown", function(e) {
		e.key === "Tab" && q(H, ot(G(H))) && ae().length === 0 && !S && nr(e);
	}), [
		r,
		H,
		c,
		S,
		ae
	]), _.useEffect(() => {
		if (r || !h) return;
		let e = G(H);
		function t() {
			I.current = !1;
		}
		return E(T(e, "pointerdown", function(e) {
			let t = ct(e), n = oe(), r = q(v, t) || q(g, t) || q(M?.portalNode, t) || n.some((e) => q(e, t));
			I.current = !r, z.current = e.pointerType || "keyboard", st(t, "[data-base-ui-click-trigger]") && (F.current = !0, re.start(0, () => {
				F.current = !1;
			}));
		}, !0), T(e, "pointerup", t, !0), T(e, "pointercancel", t, !0), T(e, "keydown", function() {
			z.current = "keyboard";
		}, !0), t);
	}, [
		r,
		v,
		g,
		H,
		h,
		M,
		re,
		oe
	]), _.useEffect(() => {
		if (r || !l) return;
		let e = G(H), n = /* @__PURE__ */ new WeakSet();
		function i(r) {
			let i = r.relatedTarget, a = r.currentTarget, o = ct(r);
			c && i == null && o != null && q(v, o) && ym(o), queueMicrotask(() => {
				let l = t.select("popupNodeId"), u = t.context.triggerElements, p = oe(), m = i?.hasAttribute(Et("focus-guard")) && [
					B.current,
					ee.current,
					M?.beforeInsideRef.current,
					M?.afterInsideRef.current,
					M?.beforeOutsideRef.current,
					M?.afterOutsideRef.current,
					ba(f),
					ba(d)
				].includes(i), h = !(q(g, i) || q(v, i) || q(i, v) || q(M?.portalNode, i) || p.some((e) => q(e, i)) || u.hasMatchingElement((e) => q(e, i)) || m || j?.descendantContains(l, i, !1, !0) || j?.ancestors(l).some((e) => [e.context?.elements.floating, tr(e.context?.elements.floating)].includes(i) || e.context?.elements.domReference === i));
				if (a === g && H && Sm(H), s && a !== g && !hl(o) && ot(e) === e.body) {
					if (N(H) && (H.focus(), s === "popup")) {
						ie.request(() => {
							let t = ot(e);
							(t == null || t === e.body) && H.focus();
						});
						return;
					}
					let t = ae(), n = L.current, r = (n && t.includes(n) ? n : null) || t[t.length - 1] || H;
					N(r) && r.focus();
				}
				n.has(r) || y.insideReactTree ? y.insideReactTree = !1 : (S || !c) && i && h && !F.current && (S || i !== bm()) && (P.current = !0, t.select("open") && t.setOpen(!1, lt(_t, r)));
			});
		}
		let a = N(g) ? g : null;
		if (v || a) return E(a && T(a, "focusout", i), a && T(a, "pointerdown", function() {
			F.current = !0, re.start(0, () => {
				F.current = !1;
			});
		}), v && T(v, "focusin", function(e) {
			let t = ct(e);
			El(t) && (L.current = t);
		}), v && T(v, "focusout", i), v && M && T(v, "focusout", function(e) {
			I.current || (n.add(e), y.insideReactTree = !0, ne.start(0, () => {
				y.insideReactTree = !1;
			}));
		}, !0));
	}, [
		r,
		g,
		v,
		H,
		c,
		j,
		M,
		t,
		l,
		s,
		ae,
		S,
		y,
		ne,
		re,
		ie,
		d,
		f,
		oe
	]), _.useEffect(() => {
		if (r || !v || !h) return;
		let e = Array.from(M?.portalNode?.querySelectorAll(`[${Et("portal")}]`) || []), n = j?.ancestors(t.select("popupNodeId")).find((e) => En(e.context?.elements.domReference || null))?.context?.elements.domReference, i = mm([
			v,
			...e,
			B.current,
			ee.current,
			M?.beforeOutsideRef.current,
			M?.afterOutsideRef.current,
			...oe(),
			n,
			ba(f),
			ba(d),
			S ? g : null,
			...S ? xm(g) : []
		].filter((e) => e != null), {
			ariaHidden: c || S,
			mark: !1
		}), a = mm([v, ...e].filter((e) => e != null));
		return () => {
			a(), i();
		};
	}, [
		h,
		r,
		g,
		v,
		c,
		M,
		S,
		j,
		t,
		d,
		f,
		oe
	]), J(() => {
		if (!h || r || !N(H)) return;
		R.current = "", z.current = "";
		let e = G(H), t = ot(e);
		queueMicrotask(() => {
			let n = C.current, r = typeof n == "function" ? n(k.current || "") : n;
			if (r === void 0 || r === !1 || q(H, t)) return;
			let i = null, a = () => (i ??= ae(H))[0] || H, o;
			o = r === !0 || r === null ? a() : ba(r), o ||= a();
			let s = q(H, ot(e)), c = y.openEvent, l = c?.type === "mousedown" && rr(c);
			im(o, {
				sync: l,
				preventScroll: o === H,
				shouldFocus() {
					if (!A.current) return !1;
					if (s) return !0;
					let t = ot(e);
					return !(t !== o && q(H, t));
				}
			});
		});
	}, [
		r,
		h,
		H,
		ae,
		C,
		k,
		A,
		y
	]);
	let U = _.useRef(null);
	J(() => {
		if (r || !H) {
			U.current = null;
			return;
		}
		U.current &&= (U.current.cancelled = !0, null);
		let e = G(H), n = ot(e), i = k.current == null;
		ym(n === e.body && !i ? g : n);
		function a(e) {
			if (e.open || (R.current = hm(e.nativeEvent, z.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(Et("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (P.current = !0), e.reason !== "outside-press") return;
			let n = t.select("popupParentNodeId") != null || rr(e.nativeEvent) || ir(e.nativeEvent);
			n || G(H).createElement("div").focus({ get preventScroll() {
				return n = !0, !1;
			} }), P.current = !n;
		}
		b.on("openChange", a);
		function o() {
			let e = g?.isConnected ? g : null, t = n?.isConnected && O(n) !== "body" ? n : null;
			return (i ? t || e : e || t) || bm() || null;
		}
		return () => {
			b.off("openChange", a);
			let n = ot(e), r = oe(), i = q(v, n) || r.some((e) => q(e, n)) || j?.descendantContains(t.select("popupNodeId"), n, !0), s = w.current, c = R.current, l = typeof s == "function" ? s(c) : s, u = typeof l == "object" && ba(l), d = o(), f = st(d, `[${Et("portal")}]`), p = st(v, `[${Et("portal")}]`), m = q(p, n), h = { cancelled: !1 };
			U.current = h, queueMicrotask(() => {
				var t;
				U.current === h && (U.current = null);
				let r = (t = l === void 0 || l === !1 ? null : u || (f?.isConnected === !1 ? o() : d)) ? El(t) ? t : tu(t)[0] || t : null;
				r?.isConnected && st(r, "[hidden]") && (r = [n, e.body].includes(ot(e)) && bm(!0) || null);
				let a = D.current ?? typeof s != "boolean";
				if (!h.cancelled && s && !P.current && N(r) && (a || r === n || n === e.body || m && !p?.isConnected || i)) {
					let e = { preventScroll: !0 };
					c === "keyboard" && (e.focusVisible = !0), r.focus(e);
				}
				P.current = !1;
			});
		};
	}, [
		r,
		v,
		H,
		w,
		D,
		k,
		b,
		j,
		g,
		oe,
		t
	]), J(() => {
		if (!rt || h || !v) return;
		let e = ot(G(v));
		N(e) && wn(e) && q(v, e) && e.blur();
	}, [h, v]), J(() => {
		if (!r && M) return M.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: h,
			onOpenChange: t.setOpen,
			domReference: g
		}), () => {
			M.setFocusManagerState(null);
		};
	}, [
		r,
		M,
		c,
		h,
		t,
		l,
		g
	]), J(() => {
		if (!r && H) return Sm(H), () => {
			queueMicrotask(vm);
		};
	}, [r, H]);
	let W = !r && (c ? !S : M != null);
	return /*#__PURE__*/ Y.jsxs(_.Fragment, { children: [
		W && /*#__PURE__*/ Y.jsx(gc, {
			"data-type": "inside",
			ref: V,
			onFocus: (e) => {
				if (c) {
					let e = ae();
					e[e.length - 1]?.focus();
				} else M?.portalNode && (P.current = !1, ou(e, M.portalNode) ? ru(g)?.focus() : (ba(f) ?? M.beforeOutsideRef.current)?.focus());
			}
		}),
		n,
		W && /*#__PURE__*/ Y.jsx(gc, {
			"data-type": "inside",
			ref: te,
			onFocus: (e) => {
				c ? ae()[0]?.focus() : M?.portalNode && (l && (P.current = !0), ou(e, M.portalNode) ? iu(g)?.focus() : (ba(d) ?? M.afterOutsideRef.current ?? au(g, 1, v))?.focus());
			}
		})
	] });
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useHoverPopupInteraction.mjs
function wm(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0 } = t, i = e.useState("open"), a = e.useState("positionerElement"), o = e.useState("anchorElement"), s = e.useState("popupTree"), c = e.useState("popupNodeId"), l = e.useState("popupParentNodeId"), u = c ?? l, d = uc(e), f = ye();
	J(() => {
		i || d.reset();
	}, [i, d]), _.useEffect(() => () => {
		d.cancelPendingOpen(), d.restoreOutsidePointerEvents();
	}, [d]), J(() => {
		if (n && i && M(o) && a && d.blockOutsidePointerEventsForPopup(o, a, s, u)) return d.restoreOutsidePointerEvents;
	}, [
		n,
		i,
		o,
		a,
		d,
		s,
		u
	]), _.useEffect(() => {
		if (!n) return;
		function t() {
			return !!(u && s?.descendants(u).length);
		}
		function i(n) {
			s && u && !t() && f.start(0, () => {
				s.events.off("nodeHoverClose", i), e.setOpen(!1, lt(ft, n)), s.events.emit("nodeHoverClose", n);
			});
		}
		let o = a;
		return E(o && T(o, "mouseenter", function() {
			d.onPopupMouseEnter(), f.clear(), s?.events.off("nodeHoverClose", i);
		}), o && T(o, "mouseleave", function(e) {
			t() && s ? s.events.on("nodeHoverClose", i) : d.onPopupMouseLeave(e, r);
		}), o && T(o, "pointerdown", function(e) {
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
var Tm = /* @__PURE__ */ new Set([
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End"
]), Em = /*#__PURE__*/ _.createContext(void 0);
function eh(e) {
	let t = _.useContext(Em);
	if (t === void 0 && !e) throw Error(ti(69));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/utils/closePart.mjs
var th = /*#__PURE__*/ _.createContext(void 0), nh = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, id: s, ...c } = e, l = ri(), u = Tu(), d = eh(!0) != null, { register: f, hasClosePart: p } = function() {
		let [e, t] = _.useState(0);
		return {
			register: K(() => (t((e) => e + 1), () => t((e) => e - 1))),
			hasClosePart: e > 0
		};
	}(), m = l.useState("open"), h = l.useState("openMethod"), g = l.useState("instantType"), v = l.useState("transitionStatus"), y = l.useState("popupProps"), b = l.useState("titleElementId"), x = l.useState("descriptionElementId"), S = l.useState("modal"), C = l.useState("mounted"), w = l.useState("openChangeReason"), T = l.useState("activeTriggerElement"), E = l.useState("defaultPopupId"), D = l.useState("disabled"), O = l.useState("openOnHover"), k = l.useState("closeDelay");
	Ea({
		open: m,
		ref: l.context.popupRef,
		onComplete() {
			m && l.context.onOpenChangeComplete?.(!0);
		}
	}), wm(l, {
		enabled: O && !D,
		closeDelay: k
	});
	let A = a === void 0 ? fo(l.context.popupRef) : a, j = S !== !1 && p;
	l.useSyncedValue("focusManagerModal", j);
	let M = l.useStateSetter("popupElement"), P = gs("div", e, {
		state: {
			open: m,
			side: u.side,
			align: u.align,
			instant: g,
			transitionStatus: v
		},
		ref: [
			t,
			l.context.popupRef,
			M
		],
		props: [
			y,
			{
				id: s ?? E,
				role: "dialog",
				...uo,
				"aria-labelledby": b,
				"aria-describedby": x,
				onKeyDown(e) {
					d && Tm.has(e.key) && e.stopPropagation();
				}
			},
			pp(v),
			c
		],
		stateAttributesMapping: yn
	});
	return /*#__PURE__*/ Y.jsx(Cm, {
		store: l,
		openInteractionType: h,
		modal: j,
		disabled: !C || w === "trigger-hover",
		initialFocus: A,
		returnFocus: o,
		restoreFocus: "popup",
		getInsideElements: () => [l.context.beforeTriggerFocusGuardRef.current],
		previousFocusableElement: N(T) ? T : void 0,
		nextFocusableElement: l.context.triggerFocusTargetRef,
		beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
		children: /*#__PURE__*/ Y.jsx(th.Provider, {
			value: f,
			children: P
		})
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/resolveRenderedId.mjs
function rh(e, t) {
	let n = vs(e.render);
	if (/*#__PURE__*/ _.isValidElement(n)) {
		let e = n.props;
		if (Object.hasOwn(e, "id")) return e.id ?? "";
	}
	return e.id ?? t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function ih(e, t) {
	let n = rh(e, pc(e.id)) || void 0;
	return J(() => {
		if (n !== void 0) return t(n), () => {
			t((e) => e === n ? void 0 : e);
		};
	}, [n, t]), n;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/useStoreIdSetter.mjs
function ah(e, t) {
	return K((n) => {
		let r = typeof n == "function" ? n(e.state[t]) : n;
		e.set(t, r);
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/popover/title/PopoverTitle.mjs
var oh = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return gs("h2", e, {
		ref: t,
		props: [{ id: ih(e, ah(ri(), "titleElementId")) }, o]
	});
}), sh = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return gs("p", e, {
		ref: t,
		props: [{ id: ih(e, ah(ri(), "descriptionElementId")) }, o]
	});
}), ch = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, { buttonRef: c, getButtonProps: l } = ls({
		disabled: a,
		focusableWhenDisabled: !1,
		native: o
	}), u = ri();
	return function() {
		let e = _.useContext(th);
		J(() => e?.(), [e]);
	}(), gs("button", e, {
		ref: [t, c],
		props: [
			{ onClick(e) {
				u.setOpen(!1, lt(gt, e.nativeEvent));
			} },
			s,
			l
		]
	});
}), lh = /*#__PURE__*/ _.createContext(void 0);
function uh(e) {
	let t = _.useContext(lh);
	if (t === void 0 && !e) throw Error(ti(72));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useClientPoint.mjs
function dh(e, t) {
	let n = null, r = null, i = !1;
	return {
		contextElement: e || void 0,
		getBoundingClientRect() {
			let a = e?.getBoundingClientRect() || {
				width: 0,
				height: 0,
				x: 0,
				y: 0
			}, o = t.axis === "x" || t.axis === "both", s = t.axis === "y" || t.axis === "both", c = ["mouseenter", "mousemove"].includes(t.storeContext.openEvent?.type || "") && t.pointerType !== "touch", l = t.axis === "y" ? a.width : 0, u = t.axis === "x" ? a.height : 0, d = a.x, f = a.y;
			return n == null && t.x && o && (n = a.x - t.x), r == null && t.y && s && (r = a.y - t.y), d -= n || 0, f -= r || 0, (!i || c) && (d = o && t.x != null ? t.x : d, f = s && t.y != null ? t.y : f), i = !0, {
				width: l,
				height: u,
				x: d,
				y: f,
				top: f,
				right: d + l,
				bottom: f + u,
				left: d
			};
		}
	};
}
function fh(e) {
	return e != null && e.clientX != null;
}
function ph(e, t = {}) {
	let { enabled: n = !0, axis: r = "both" } = t, i = e.useState("open"), a = e.useState("positionerElement"), o = e.useState("anchorElement"), s = e.context, c = _.useRef(!1), l = _.useRef(null), [u, d] = _.useState(), [f, p] = _.useState([]), m = K((t) => {
		e.set("anchorOverride", t);
	}), h = K((t, n, i) => {
		c.current || (!s.openEvent || fh(s.openEvent)) && e.set("anchorOverride", dh(i ?? o, {
			x: t,
			y: n,
			axis: r,
			storeContext: s,
			pointerType: u
		}));
	}), g = K((e) => {
		i ? l.current || (h(e.clientX, e.clientY, e.currentTarget), p([])) : h(e.clientX, e.clientY, e.currentTarget);
	}), v = ar(u) ? a : i;
	_.useEffect(() => {
		if (!n) {
			m(o);
			return;
		}
		if (!v) return;
		function e() {
			l.current?.(), l.current = null;
		}
		let t = k(a);
		return !s.openEvent || fh(s.openEvent) ? l.current = T(t, "mousemove", function(t) {
			let n = ct(t);
			q(a, n) ? e() : h(t.clientX, t.clientY);
		}) : m(o), e;
	}, [
		v,
		n,
		a,
		s,
		o,
		e,
		h,
		m,
		f
	]), _.useEffect(() => () => {
		e.set("anchorOverride", null);
	}, [e]), _.useEffect(() => {
		n && !a && (c.current = !1);
	}, [n, a]), _.useEffect(() => {
		!n && i && (c.current = !0);
	}, [n, i]);
	let y = _.useMemo(() => {
		function e(e) {
			d(e.pointerType);
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove: g,
			onMouseEnter: g
		};
	}, [g]);
	return _.useMemo(() => n ? { reference: y } : {}, [n, y]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tooltip/store/TooltipStore.mjs
var mh = {
	...ra,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType,
	isInstantPhase: (e) => e.isInstantPhase,
	trackCursorAxis: (e) => e.trackCursorAxis,
	disableHoverablePopup: (e) => e.disableHoverablePopup,
	lastOpenChangeReason: (e) => e.openChangeReason,
	closeOnClick: (e) => e.closeOnClick,
	appliedTriggerProps: (e, t) => t ? e.activeTriggerProps : void 0,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, hh = class extends oa {
	constructor(e, t) {
		super(gh(e, t), wi(), mh);
	}
	prepareOpenChange(e, t) {
		return sa(e, t.reason);
	}
	closeForSibling = () => {
		!this.select("open") && this.state.mounted && this.set("openChangeReason", ut), this.setOpen(!1, lt(ut));
	};
	cancelPendingOpen(e) {
		bi(this.context, this.select("open"), !1, lt(dt, e));
	}
};
function gh(e, t) {
	return {
		...Ci(t),
		disabled: !1,
		instantType: void 0,
		isInstantPhase: !1,
		trackCursorAxis: "none",
		disableHoverablePopup: !1,
		openChangeReason: null,
		closeOnClick: !0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
var _h = S(function(e) {
	let { disabled: t = !1, disableHoverablePopup: n = !1, trackCursorAxis: r = "none", handle: i, children: a } = e, { store: o, open: s, mounted: c, payload: l, transitionStatus: u } = to(e, (e, t) => new hh(e, t), {
		closeOnActiveTriggerUnmount: !0,
		disabled: t
	}), d = o.useState("open"), f = o.useState("activeTriggerId");
	o.useSyncedValues({
		trackCursorAxis: r,
		disableHoverablePopup: n,
		disabled: t
	});
	let p = o.useState("isInstantPhase"), m = o.useState("instantType"), h = o.useState("lastOpenChangeReason"), g = _.useRef(null);
	J(() => {
		d && t && o.setOpen(!1, lt(wt));
	}, [
		d,
		t,
		o
	]), J(() => {
		u === "ending" && h === "none" || u !== "ending" && p ? (m !== "delay" && (g.current = m), o.set("instantType", "delay")) : g.current !== null && (o.set("instantType", g.current), g.current = null);
	}, [
		u,
		p,
		h,
		m,
		o
	]), J(() => {
		s && (f ?? o.set("payload", void 0));
	}, [
		o,
		f,
		s
	]);
	let v = s || c || !t && r !== "none";
	return /*#__PURE__*/ Y.jsx(lh.Provider, {
		value: o,
		children: io({
			store: o,
			handle: i,
			interactions: v && /*#__PURE__*/ Y.jsx(vh, {
				store: o,
				disabled: t,
				trackCursorAxis: r
			}),
			children: a,
			payload: l
		})
	});
});
function vh({ store: e, disabled: t, trackCursorAxis: n }) {
	let r = dr(e, {
		enabled: !t,
		referencePress: () => e.select("closeOnClick")
	}), i = ph(e, {
		enabled: !t && n !== "none",
		axis: n === "none" ? void 0 : n
	}), a = _.useMemo(() => So(i.reference, r.reference), [i.reference, r.reference]);
	return go(e, {
		activeTriggerProps: a,
		inactiveTriggerProps: a,
		popupProps: r.floating ?? he
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
var yh = {
	delay: void 0,
	closeDelay: void 0,
	timeout: 0,
	timer: new ve(),
	current: null
}, bh = /*#__PURE__*/ _.createContext(yh);
function xh(e) {
	let t = () => {
		e.current = null;
	};
	e.timeout ? e.timer.start(e.timeout, t) : (e.timer.clear(), t());
}
function Sh(e, t) {
	let n = _.useContext(bh);
	return J(() => {
		if (!t) return;
		let r = { store: e }, i = n.current?.store, a = n.timer.isStarted() && i?.select("open");
		n.timer.clear(), n.current = r;
		let o = i != null && i !== e;
		return e.set("isInstantPhase", o), o && !a && (i.set("isInstantPhase", !0), i.closeForSibling()), () => {
			n.current === r && (e.select("open") ? n.current = null : (e.set("isInstantPhase", !1), xh(n)));
		};
	}, [
		n,
		e,
		t
	]), n;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useFocus.mjs
var Ch = tt && rt;
function wh(e, t = {}) {
	let { enabled: n = !0, delay: r } = t, i = e.context, { events: a } = i, o = _.useRef(!1), s = _.useRef(null), c = _.useRef(!0), l = ye();
	_.useEffect(() => {
		let t = e.select("anchorElement");
		if (!n) return;
		let r = k(t);
		return E(T(r, "blur", function() {
			let t = e.select("anchorElement");
			!e.select("open") && N(t) && t === ot(G(t)) && (o.current = !0, s.current = t);
		}), Ch && T(r, "keydown", function() {
			c.current = !0;
		}, !0), Ch && T(r, "pointerdown", function() {
			c.current = !1;
		}, !0));
	}, [e, n]), _.useEffect(() => {
		if (!n) return;
		function t(t) {
			if (t.reason === "trigger-press" || t.reason === "escape-key") {
				let t = e.select("anchorElement");
				M(t) && (s.current = t, o.current = !0);
			}
		}
		return a.on("openChange", t), () => {
			a.off("openChange", t);
		};
	}, [
		a,
		n,
		e
	]);
	let u = _.useMemo(() => {
		function t() {
			o.current = !1, s.current = null;
		}
		return {
			onMouseLeave() {
				t();
			},
			onFocus(n) {
				let i = n.currentTarget;
				if (o.current) {
					if (s.current === i) return;
					t();
				}
				let a = ct(n.nativeEvent);
				if (M(a)) {
					if (Ch && !n.relatedTarget) {
						if (!c.current && !wn(a)) return;
					} else if (!er(a)) return;
				}
				let u = xn(n.relatedTarget, e.context.triggerElements), { nativeEvent: d, currentTarget: f } = n;
				e.select("open") && u || !r ? e.setOpen(!0, lt(pt, d, f)) : l.start(r, () => {
					o.current || e.setOpen(!0, lt(pt, d, f));
				});
			},
			onBlur(n) {
				t();
				let r = n.relatedTarget, a = n.nativeEvent, o = M(r) && r.hasAttribute(Et("focus-guard")) && r.getAttribute("data-type") === "outside";
				l.start(0, () => {
					let t = e.select("anchorElement"), n = ot(G(t));
					!r && n === t || q(i.positioning?.refs.floating.current, n) || q(t, n) || o || xn(r ?? n, e.context.triggerElements) || e.setOpen(!1, lt(pt, a));
				});
			}
		};
	}, [
		i,
		r,
		e,
		l
	]);
	return _.useMemo(() => n ? { reference: u } : {}, [n, u]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
var Th = "data-base-ui-tooltip-trigger";
function Eh(e) {
	let t = ct(e);
	return M(t) ? t : null;
}
var eg = C(function(e, t) {
	let { render: n, className: r, style: i, handle: a, payload: o, disabled: s, delay: c, closeOnClick: l = !0, closeDelay: u, id: d, ...f } = e, p = uh(!0), m = _c(a) ?? p;
	if (!m) throw Error(ti(82));
	let h = pc(d), g = m.useState("isTriggerActive", h), v = m.useState("isOpenedByTrigger", h), y = _.useRef(null), { registerTrigger: b, isMountedByThisTrigger: x } = ho(h, y, m, {
		payload: o,
		closeOnClick: l,
		closeDelay: u ?? 0
	}), S = Sh(m, v), C = uc(m), w = m.useState("disabled"), T = s || w, E = tc(T), D = m.useState("trackCursorAxis"), O = m.useState("disableHoverablePopup"), k = _.useRef(!1), A = ye(), j = _.useRef(void 0);
	function M() {
		return S !== yh && S.current ? 0 : c ?? S.delay ?? 600;
	}
	function N(e) {
		let t = y.current, n = st(e, `[${Th}]`);
		return n !== t && q(t, n);
	}
	let P = fc(m, {
		enabled: !T,
		mouseOnly: !0,
		move: !1,
		handleClose: !O && D !== "both" ? Es() : null,
		restMs: M,
		delay: () => ({ close: u ?? S.closeDelay }),
		triggerElementRef: y,
		isActiveTrigger: g,
		shouldOpen() {
			return !k.current;
		}
	}), F = wh(m, { enabled: !T }).reference, I = (e) => {
		let t = k.current, n = Eh(e), r = N(n), i = y.current;
		if (k.current = r, r) C.cancelPendingOpen(), A.clear(), m.select("open") && m.select("lastOpenChangeReason") === "trigger-hover" && m.setOpen(!1, lt(ft, e));
		else if (t && i && q(i, n) && !E.current && !m.select("open") && ar(j.current)) {
			let t = () => {
				k.current || E.current || m.select("open") || m.setOpen(!0, lt(ft, e, i));
			}, n = M();
			n === 0 ? (A.clear(), t()) : A.start(n, t);
		}
	}, L = m.useState("appliedTriggerProps", x || D !== "none");
	return gs("button", e, {
		state: { open: v },
		ref: [
			t,
			b,
			y
		],
		props: [
			P,
			F,
			L,
			{
				onMouseOver(e) {
					I(e.nativeEvent);
				},
				onFocus(e) {
					N(Eh(e.nativeEvent)) && e.preventBaseUIHandler();
				},
				onMouseLeave() {
					k.current = !1, A.clear(), j.current = void 0;
				},
				onPointerEnter(e) {
					j.current = e.pointerType;
				},
				onPointerDown(e) {
					j.current = e.pointerType, m.set("closeOnClick", l), l && !m.select("open") && m.cancelPendingOpen(e.nativeEvent);
				},
				onClick(e) {
					l && !m.select("open") && m.cancelPendingOpen(e.nativeEvent);
				},
				id: h,
				[bn]: T ? "" : void 0,
				[Th]: T ? void 0 : ""
			},
			f
		],
		stateAttributesMapping: gn
	});
}), tg = /*#__PURE__*/ _.createContext(void 0);
function ng() {
	let e = _.useContext(tg);
	if (e === void 0) throw Error(ti(70));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/portal/FloatingPortalLite.mjs
var rg = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { subtree: c } = vu({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s,
		children: n
	});
	return c;
}), ig = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return uh().useState("mounted") || n ? /*#__PURE__*/ Y.jsx(tg.Provider, {
		value: n,
		children: /*#__PURE__*/ Y.jsx(rg, {
			ref: t,
			...r
		})
	}) : null;
}), ag = /*#__PURE__*/ _.createContext(void 0);
function og() {
	let e = _.useContext(ag);
	if (e === void 0) throw Error(ti(71));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
var sg = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let n = uh(), r = ng(), i = n.useState("open"), a = n.useState("trackCursorAxis"), o = n.useState("disableHoverablePopup"), s = n.useState("instantType"), { element: c, positioning: l } = hp(n, e, {
		forwardedRef: t,
		keepMounted: r,
		positioning: { side: e.side ?? "top" },
		state: { instant: a === "none" ? s : "tracking-cursor" },
		inert: !i || a === "both" || o
	});
	return /*#__PURE__*/ Y.jsx(ag.Provider, {
		value: l,
		children: c
	});
}), cg = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = uh(), { side: s, align: c } = og(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("disabled"), m = o.useState("closeDelay");
	Ea({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	}), wm(o, {
		enabled: !p,
		closeDelay: m
	});
	let h = o.useStateSetter("popupElement");
	return gs("div", e, {
		state: {
			open: l,
			side: s,
			align: c,
			instant: u,
			transitionStatus: d
		},
		ref: [
			t,
			o.context.popupRef,
			h
		],
		props: [
			uo,
			f,
			pp(d),
			a
		],
		stateAttributesMapping: yn
	});
}), lg = function(e) {
	let { delay: t, closeDelay: n, timeout: r = 400 } = e, i = y(() => ({
		delay: t,
		closeDelay: n,
		timeout: r,
		timer: new ve(),
		current: null
	})).current;
	return ge(() => () => {
		i.timer.clear(), i.current = null;
	}), J(() => {
		i.delay = t, i.closeDelay = n, i.timeout !== r && (i.timeout = r, i.timer.isStarted() && xh(i));
	}, [
		i,
		t,
		n,
		r
	]), /*#__PURE__*/ Y.jsx(bh.Provider, {
		value: i,
		children: e.children
	});
}, ug = /*#__PURE__*/ _.createContext(void 0);
function dg() {
	let e = _.useContext(ug);
	if (e === void 0) throw Error(ti(33));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
var fg = /*#__PURE__*/ _.createContext(void 0), pg = /*#__PURE__*/ _.createContext(!1);
function mg(e) {
	let t = _.useContext(fg);
	if (t === void 0 && !e) throw Error(ti(36));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
var hg = /*#__PURE__*/ _.createContext(void 0);
function gg(e = !0) {
	let t = _.useContext(hg);
	if (t === void 0 && !e) throw Error(ti(25));
	return t;
}
// node_modules/.pnpm/@base-ui+utils@0.6.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/utils/useControlled.mjs
function _g({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = _.useRef(e !== void 0), [a, o] = _.useState(() => t);
	return [i && e !== void 0 ? e : a, _.useCallback((e) => {
		i || o(e);
	}, [])];
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/filter-root/MenuFilterContext.mjs
var vg = /*#__PURE__*/ _.createContext(null);
function yg(e = "root") {
	let t = _.useContext(vg), n = _.useContext(fg);
	return t === null || n === void 0 ? null : (e === "submenu-trigger" ? n.virtualFocus || n.parentVirtualFocus : n.virtualFocus) ? t : null;
}
var bg = {
	visible: !0,
	ref: null
};
function xg() {
	return bg;
}
function Sg(e, t, n = "root") {
	let r = yg(n), i = ((n === "submenu-trigger" ? r?.useSubmenuTrigger : r?.useItem) ?? xg)({
		label: e.label,
		children: e.children,
		render: e.render
	}), a = ds(t, i.ref);
	return {
		visible: i.visible,
		ref: a,
		props: i.props
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
var Cg = /*#__PURE__*/ _.createContext(void 0);
function wg() {
	let e = _.useContext(Cg);
	if (e === void 0) throw Error(ti(30));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/utils/menuTreeEvents.mjs
var Tg = /* @__PURE__ */ new WeakMap();
function Eg(e) {
	let t = Tg.get(e);
	return t || (t = vr(), Tg.set(e, t)), t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
function e_(e) {
	e.preventDefault();
}
function t_(e) {
	let { closeOnClick: t, highlighted: n, id: r, itemRef: i, isSubmenuTrigger: a } = e, o = mg(), s = gg(!0), { store: c } = o, l = a ? o.parentVirtualFocus : o.virtualFocus, u = a && o.parent.type === "menu" ? o.parent.store : c, d = u.useState("webkitAriaSelected", n), f = u.useState("popupNodeId"), p = u.context.typingRef, m = Eg(c.useState("popupTree")), h = c.useState("highlightedWhileOpen", n);
	return {
		id: r,
		role: "menuitem",
		tabIndex: !l && h ? 0 : -1,
		"aria-selected": d,
		onMouseDown: l ? e_ : void 0,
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
				reason: ht
			});
		},
		onMouseUp(e) {
			if (s) {
				let t = s.initialCursorPointRef.current;
				if (s.initialCursorPointRef.current = null, t && Math.abs(e.clientX - t.x) <= 1 && Math.abs(e.clientY - t.y) <= 1 || !tt && e.button === 2) return;
			}
			i.current && !a && c.context.allowMouseUpTriggerRef.current && (!s || e.button === 2) && (l || i.current.focus({ preventScroll: !0 }), cs(i.current, e, {
				detail: 1,
				pointerType: "mouse"
			}));
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var n_ = /*#__PURE__*/ _.createContext({
	register: pe,
	unregister: pe,
	subscribeMapChange: () => pe,
	guessIndex: () => -1
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function r_(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a, list: o } = e, s = _.useContext(n_), { register: c, unregister: l, guessIndex: u } = o ?? s, d = -1, [f, p] = _.useState(a == null && t ? () => (d === -1 && (d = u()), d) : -1), m = a ?? f, h = y(() => function(e, t) {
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
		ref: _.useCallback((e) => {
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
function i_(e, t) {
	let { store: n } = mg(), r = r_({
		guess: !0,
		label: e.label
	}), i = pc(e.id), a = n.useState("disabled"), o = n.useState("isActive", r.index), s = n.useState("itemProps"), c = e.disabled || a, { getItemProps: l, itemRef: u } = function(e) {
		let { closeOnClick: t, disabled: n, highlighted: r, id: i, nativeButton: a, isSubmenuTrigger: o } = e, s = _.useRef(null), { getButtonProps: c, buttonRef: l } = ls({
			disabled: n,
			focusableWhenDisabled: !0,
			native: a,
			composite: !0
		}), u = t_({
			closeOnClick: t,
			highlighted: r,
			id: i,
			itemRef: s,
			isSubmenuTrigger: o
		});
		return {
			getItemProps: function(e) {
				return So(u, e, c);
			},
			itemRef: ds(s, l)
		};
	}({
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
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
var a_ = "data-checked", o_ = "data-unchecked", s_ = {
	checked(e) {
		return e ? { [a_]: "" } : { [o_]: "" };
	},
	...ln
}, c_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !1, checked: l = !1, onCheckedChange: u, style: d, ...f } = e, { disabled: p, highlighted: m, itemProps: h, getItemProps: g, ref: v } = i_({
		label: a,
		id: i,
		disabled: s,
		closeOnClick: c,
		nativeButton: o
	}, t), y = _.useMemo(() => ({
		disabled: p,
		highlighted: m,
		checked: l
	}), [
		p,
		m,
		l
	]), b = gs("div", e, {
		state: y,
		stateAttributesMapping: s_,
		props: [
			h,
			{
				role: "menuitemcheckbox",
				"aria-checked": l,
				onClick: function(e) {
					let t = lt(ht, e.nativeEvent, void 0, { preventUnmountOnClose: pe });
					u?.(!l, t);
				}
			},
			f,
			g
		],
		ref: v
	});
	return /*#__PURE__*/ Y.jsx(Cg.Provider, {
		value: y,
		children: b
	});
}), l_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { checked: n, defaultChecked: r, onCheckedChange: i, ...a } = e, [o, s] = _g({
		controlled: n,
		default: r ?? !1,
		name: "MenuCheckboxItem",
		state: "checked"
	}), c = Sg(e, t);
	return c.visible ? /*#__PURE__*/ Y.jsx(c_, {
		...a,
		checked: o,
		onCheckedChange: function(e, t) {
			i?.(e, t), t.isCanceled || s(e);
		},
		ref: c.ref
	}) : null;
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/utils/useMenuItemIndicator.mjs
function u_(e, t, n) {
	let { render: r, className: i, style: a, keepMounted: o = !1, ...s } = e, c = _.useRef(null), { transitionStatus: l, mounted: u, setMounted: d } = ya(n.checked);
	return Ea({
		batch: !0,
		enabled: !n.checked,
		open: n.checked,
		ref: c,
		onComplete() {
			n.checked || d(!1);
		}
	}), gs("span", e, {
		state: {
			checked: n.checked,
			disabled: n.disabled,
			highlighted: n.highlighted,
			transitionStatus: l
		},
		ref: [t, c],
		stateAttributesMapping: s_,
		props: {
			"aria-hidden": !0,
			...s
		},
		enabled: o || u
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
var d_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	return u_(e, t, wg());
}), f_ = /*#__PURE__*/ _.createContext(void 0);
function p_() {
	let e = _.useContext(f_);
	if (e === void 0) throw Error(ti(31));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/group/MenuGroup.mjs
var m_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, [o, s] = _.useState(void 0), c = gs("div", e, {
		ref: t,
		props: {
			role: "group",
			"aria-labelledby": o,
			...a
		}
	});
	return /*#__PURE__*/ Y.jsx(f_.Provider, {
		value: s,
		children: c
	});
}), h_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let n = yg()?.Group ?? m_;
	return /*#__PURE__*/ Y.jsx(n, {
		...e,
		ref: t
	});
}), g_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return gs("div", e, {
		ref: t,
		props: {
			id: ih(e, p_()),
			"aria-hidden": !0,
			...o
		}
	});
}), __ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, id: i, label: a, nativeButton: o = !1, disabled: s = !1, closeOnClick: c = !0, style: l, ...u } = e, { disabled: d, highlighted: f, itemProps: p, getItemProps: m, ref: h } = i_({
		label: a,
		id: i,
		disabled: s,
		closeOnClick: c,
		nativeButton: o
	}, t);
	return gs("div", e, {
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
}), v_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let n = Sg(e, t);
	return n.visible ? /*#__PURE__*/ Y.jsx(__, {
		...e,
		ref: n.ref
	}) : null;
}), y_ = /*#__PURE__*/ _.createContext(void 0), b_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, id: o, initialFocus: s, ...c } = e, { store: l, generatedPopupId: u, setRenderedPopupId: d, virtualFocus: f, orientation: p } = mg(), m = _.useContext(y_), { side: h, align: g } = dg(), v = eh(!0) != null, y = l.useState("open"), b = l.useState("transitionStatus"), x = l.useState("popupProps"), S = l.useState("mounted"), C = l.useState("instantType"), w = l.useState("activeTriggerElement"), T = l.useState("parent"), E = l.useState("lastOpenChangeReason"), D = l.useState("rootId"), O = l.useState("popupTree"), k = l.useState("closeDelay"), A = l.useState("hoverEnabled"), j = l.useState("disabled"), M = l.useState("openMethod"), N = l.useState("activeTriggerId"), P = l.useState("listElement"), [F, I] = function(e, t, n) {
		let r = rh(e, t), i = r === t ? void 0 : r;
		return [r, _.useCallback((e) => n?.(e ? i : void 0), [i, n])];
	}(e, u, d), L = function(e, t, n) {
		let r = vs(e.render), i = /*#__PURE__*/ _.isValidElement(r) ? r.props : void 0, a = e["aria-label"] ?? i?.["aria-label"], o = e["aria-labelledby"] ?? i?.["aria-labelledby"];
		return o == null && !a && (o = t ? t.id || void 0 : n || void 0), o;
	}(e, w, N), R = T.type === "menu" ? m : void 0, z = T.type === "context-menu", B = s ?? T.type !== "menu";
	s === void 0 && P && T.type !== "menu" && (B = () => l.state.activeIndex === null && P), Ea({
		open: y,
		ref: l.context.popupRef,
		onComplete() {
			y && l.context.onOpenChangeComplete?.(!0);
		}
	}), _.useEffect(() => {
		function e(e) {
			l.setOpen(!1, lt(e.reason, e.domEvent));
		}
		let t = Eg(O);
		return t.on("treeClose", e), () => {
			t.off("treeClose", e);
		};
	}, [O, l]), wm(l, {
		enabled: A && !j && !z && T.type !== "menubar",
		closeDelay: k
	});
	let ee = l.useStateSetter("popupElement"), { parentVirtualFocusRef: V, handleFocus: te } = (_.useContext(vg)?.useParentHandoff ?? S_)(l, T, y, f), ne = gs("div", e, {
		state: {
			transitionStatus: b,
			side: h,
			align: g,
			open: y,
			nested: T.type === "menu",
			instant: C
		},
		ref: [
			t,
			l.context.popupRef,
			ee,
			I
		],
		stateAttributesMapping: yn,
		props: [
			x,
			{
				id: F,
				...P ? { role: "presentation" } : {
					role: "menu",
					"aria-orientation": p === "horizontal" ? "horizontal" : void 0,
					"aria-labelledby": L
				},
				onKeyDown(e) {
					R?.onPopupKeyDown?.(e), v && Tm.has(e.key) && e.stopPropagation();
				},
				onFocus: te
			},
			pp(b),
			c,
			{ "data-rootownerid": D }
		]
	}), re = T.type === void 0 || z || w != null || T.type === "menubar" && E !== "outside-press", ie = R?.getReturnElement ?? V;
	return /*#__PURE__*/ Y.jsx(Cm, {
		store: l,
		openInteractionType: M,
		modal: z,
		disabled: !S,
		returnFocus: a ?? ie ?? re,
		explicitReturnFocus: a === void 0 && ie ? !1 : void 0,
		initialFocus: B,
		restoreFocus: !0,
		getInsideElements: T.type === void 0 ? () => [l.context.beforeTriggerFocusGuardRef.current] : void 0,
		previousFocusableElement: w,
		nextFocusableElement: T.type === void 0 ? l.context.triggerFocusTargetRef : void 0,
		beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
		children: ne
	});
}), x_ = {
	parentVirtualFocusRef: void 0,
	handleFocus: void 0
};
function S_() {
	return x_;
}
var C_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let n = yg()?.Popup ?? b_;
	return /*#__PURE__*/ Y.jsx(n, {
		...e,
		ref: t
	});
}), w_ = /*#__PURE__*/ _.createContext(void 0);
function T_() {
	let e = _.useContext(w_);
	if (e === void 0) throw Error(ti(32));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
var E_ = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i, parent: a } = mg();
	if (!(i.useState("mounted") || n)) return null;
	let o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
	return /*#__PURE__*/ Y.jsx(w_.Provider, {
		value: n,
		children: /*#__PURE__*/ Y.jsx(yu, {
			ref: t,
			...r,
			portalOwnerRole: o
		})
	});
}), e1 = class {
	dirty = !0;
	#e = null;
	#t = null;
	#n = null;
	#r = null;
	#i = 0;
	#a = null;
	#o = me;
	constructor(e) {
		this.elementsRef = e.elementsRef, this.labelsRef = e.labelsRef, this.onMapChange = e.onMapChange, this.requestFlush = e.requestFlush;
	}
	get context() {
		return this.#e ??= {
			register: (e, t) => {
				this.#t ??= /* @__PURE__ */ new Map();
				let n = this.#t.get(e);
				this.#t.set(e, n && n.setIndex !== t.setIndex ? n1(n, t) : t), this.#l();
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
		let e = this.#r, [t, n] = s1(this.#t);
		this.#r = t, this.#u(t), c1(this.#o, n) || this.#f(n), e && a1(e, t) || (t.forEach((e) => {
			r1(e.registration) && e.registration.setIndex(e.index);
		}), this.#c(t));
	}
	dispose() {
		this.#p(), this.#d(), this.#r = null, this.dirty = !0;
	}
	#s() {
		this.#i = 0, this.#r?.length !== 0 && (this.#r = me, this.#p(), this.elementsRef.current.length = 0, this.labelsRef && (this.labelsRef.current.length = 0), this.#c(me));
	}
	#c(e) {
		if (!this.#n?.size && !this.onMapChange) return;
		let t = o1(e);
		this.#n?.forEach((e) => e(t)), this.onMapChange?.(t);
	}
	#l() {
		this.dirty || (this.dirty = !0, this.requestFlush());
	}
	#u(e) {
		let t = this.elementsRef.current, n = this.labelsRef?.current;
		t.length = 0, n && (n.length = 0), e.forEach((e) => {
			t[e.index] = e.element, n && (n[e.index] = i1(e));
		}), this.#i = t.length;
	}
	#d() {
		this.elementsRef.current = [], this.labelsRef && (this.labelsRef.current = []);
	}
	#f(e) {
		if (this.#p(), this.#o = e, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((t) => {
			d1(t) && !l1(e) && (this.#p(), this.#l());
		});
		this.#a = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = u1(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	#p() {
		this.#a?.disconnect(), this.#a = null, this.#o = me;
	}
}, t1 = /* @__PURE__ */ new WeakSet();
function n1(e, t) {
	let n = {
		...t,
		setIndex(n) {
			r1(e) && e.setIndex(n), t.index === null && t.setIndex(n);
		}
	};
	return t1.add(n), n;
}
function r1(e) {
	return e.index === null || t1.has(e);
}
function i1(e) {
	let { label: t, textRef: n } = e.registration;
	return t === void 0 ? n?.current?.textContent ?? e.element.textContent : t;
}
function a1(e, t) {
	return e.length === t.length && t.every((t, n) => {
		let r = e[n];
		return t.index === r.index && t.element === r.element && t.registration.index === r.registration.index && t.registration.metadata === r.registration.metadata;
	});
}
function o1(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		t.set(e.element, {
			...e.registration.metadata,
			index: e.index
		});
	}), t;
}
function s1(e) {
	let t = [], n = [];
	e.forEach((e, r) => {
		if (!r.isConnected) return;
		let i = e.index, a = {
			index: i ?? -1,
			element: r,
			registration: e
		};
		i === null ? n.push(a) : i >= 0 && t.push(a);
	}), n.sort((e, t) => f1(e.element, t.element));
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
function c1(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function l1(e) {
	let t = null;
	for (let n of e) if (n.isConnected) {
		if (t && f1(t, n) > 0) return !1;
		t = n;
	}
	return !0;
}
function u1(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function d1(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function f1(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
function p1(e) {
	let t = function(e) {
		let { elementsRef: t, labelsRef: n, onMapChange: r } = e, i = fr(), a = y(() => new e1({
			elementsRef: t,
			labelsRef: n,
			requestFlush: i
		})).current;
		return J(() => {
			a.onMapChange = r, a.setRefs(t, n), a.dirty && a.flush();
		}), J(() => () => a.dispose(), [a]), a.context;
	}(e);
	return /*#__PURE__*/ Y.jsx(n_.Provider, {
		value: t,
		children: e.children
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
var m1 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { store: n, virtualFocus: r, syncHighlightedItem: i } = mg(), a = T_(), o = gg(!0), s = n.useState("parent"), c = Eg(n.useState("popupTree")), l = n.useState("modal"), u = n.useState("openMethod"), d = n.useState("activeTriggerElement"), f = n.useState("positionerElement"), p = n.useState("lastOpenChangeReason"), m = n.useState("popupNodeId"), h = n.useState("popupParentNodeId"), g = n.useState("anchorElement"), { anchor: v, side: y, sideOffset: b, align: x, alignOffset: S } = e;
	s.type !== void 0 && (x ??= "start"), s.type === "context-menu" ? (v ??= s.context?.anchor, !y && x !== "center" && (S ??= 2, b ??= -5)) : s.type === "menu" ? y ??= "inline-end" : s.type === "menubar" && (y ??= s.context.orientation === "vertical" ? "inline-end" : "bottom");
	let C = s.type === "menu" ? pa : fa, w = e.collisionAvoidance ?? C, T = s.type === "context-menu", { element: E, positioning: D, open: O, mounted: k } = hp(n, e, {
		forwardedRef: t,
		keepMounted: a,
		positioning: {
			anchor: v,
			collisionAvoidance: w,
			positionMethod: o ? "fixed" : e.positionMethod,
			side: y,
			sideOffset: b,
			align: x,
			alignOffset: S,
			arrowPadding: T ? 0 : e.arrowPadding,
			shift: T ? {
				crossAxis: !("side" in w && w.side === "flip"),
				rootBoundary: "layoutViewport"
			} : void 0,
			lazyFlip: r ? "placement" : !1
		},
		state: { nested: s.type === "menu" }
	});
	_.useEffect(() => {
		function e(e) {
			e.open && (e.parentNodeId === m && n.set("hoverEnabled", !1), e.nodeId !== m && e.parentNodeId === n.select("popupParentNodeId") && (n.state.open || n.state.openProp) && n.setOpen(!1, lt(Ct)));
		}
		return c.on("nodeOpenChange", e), () => {
			c.off("nodeOpenChange", e);
		};
	}, [
		n,
		c,
		m
	]), _.useEffect(() => {
		if (n.select("popupParentNodeId") == null) return;
		function e(e) {
			if (e.open || e.nodeId !== n.select("popupParentNodeId")) return;
			let t = e.reason ?? "sibling-open";
			n.setOpen(!1, lt(t));
		}
		return c.on("nodeOpenChange", e), () => {
			c.off("nodeOpenChange", e);
		};
	}, [c, n]);
	let A = ye();
	_.useEffect(() => {
		O || A.clear();
	}, [O, A]), _.useEffect(() => {
		function e(e) {
			if (O && e.nodeId === n.select("popupParentNodeId")) {
				if (e.target && d && d !== e.target) {
					let e = n.select("closeDelay");
					e > 0 ? A.isStarted() || A.start(e, () => {
						n.setOpen(!1, lt(Ct));
					}) : n.setOpen(!1, lt(Ct));
				} else A.clear();
			}
		}
		return c.on("nodeItemHover", e), () => {
			c.off("nodeItemHover", e);
		};
	}, [
		c,
		O,
		d,
		n,
		A
	]), _.useEffect(() => {
		let e = {
			open: O,
			nodeId: m,
			parentNodeId: h,
			reason: n.select("lastOpenChangeReason")
		};
		c.emit("nodeOpenChange", e);
	}, [
		c,
		O,
		n,
		m,
		h
	]), ed({
		store: n,
		domReference: g,
		positionerElement: f,
		open: O
	});
	let j = s.type === "menubar" && s.context.modal || l && p !== "trigger-hover";
	tm(O && j, u === "touch", f, d);
	let M = null;
	return s.type === "menubar" ? M = s.context.contentElement : s.type === void 0 && (M = d), /*#__PURE__*/ Y.jsxs(ug.Provider, {
		value: D,
		children: [k && j && /*#__PURE__*/ Y.jsx(Eu, {
			ref: s.type === "context-menu" ? s.context.internalBackdropRef : null,
			inert: Cu(!O),
			cutout: M
		}), /*#__PURE__*/ Y.jsx(Er, {
			id: m,
			children: /*#__PURE__*/ Y.jsx(p1, {
				elementsRef: n.context.itemDomElements,
				labelsRef: n.context.itemLabels,
				onMapChange: i,
				children: E
			})
		})]
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useListNavigation.mjs
function h1(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function g1(e, t) {
	return h1(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function _1(e, t, n) {
	return h1(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function v1(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", triggerOrientation: v = g, parentOrientation: y, id: b, resetOnPointerLeave: x = !0, nestedReturnFocusRef: S, grid: C, closeOnTab: w = !1 } = t, T = C != null, E = e.useState("open"), D = e.useState("positionerElement"), O = e.useState("anchorElement"), k = e.context, A = tr(D), j = En(O), P = tc(A), F = e.useState("popupTree"), I = _.useRef(f), L = _.useRef(o ?? -1), R = _.useRef(null), z = _.useRef(!0), B = K((e) => {
		i(L.current === -1 ? null : L.current, e);
	}), ee = _.useRef(!!D), V = _.useRef(E), te = _.useRef(!1), ne = _.useRef(!1), re = _.useRef(null), ie = tc(h), H = tc(E), ae = tc(o), oe = tc(x), U = yi(), W = yi(), se = K(() => {
		U.cancel();
		function e(e) {
			d || (re.current = im(e, {
				sync: te.current,
				preventScroll: !0
			}));
		}
		let t = n.current[L.current], r = ne.current;
		t && e(t);
		let i = () => {
			let i = n.current[L.current] || t;
			i && (t || e(i), r || !z.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			});
		};
		te.current ? i() : U.request(i);
	});
	J(() => {
		k.orientation = g;
	}, [k, g]), J(() => {
		E || (R.current = null);
	}, [E]), J(() => {
		E && f === "auto" || (I.current = f);
	}, [E, f]), J(() => {
		a && (E && D ? (L.current = o ?? -1, I.current && o != null && (ne.current = !0, B())) : ee.current && (L.current = -1, B()));
	}, [
		a,
		E,
		D,
		o,
		B
	]), J(() => {
		if (a) {
			if (!E) te.current = !1;
			else if (D) {
				if (r == null) {
					if (te.current = !1, ae.current != null) return;
					if (ee.current && (L.current = -1, se()), (!V.current || !ee.current) && I.current && (R.current != null || I.current === !0)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e === 0 ? queueMicrotask(t) : e === 1 && W.request(t), e += 1) : (L.current = R.current == null || _1(R.current, v, u) || l ? ul(n) : dl(n), R.current = null, B());
						};
						t();
					}
				} else ll(n.current, r) || (L.current = r, se(), ne.current = !1);
			}
		}
	}, [
		a,
		E,
		D,
		r,
		ae,
		l,
		n,
		v,
		u,
		B,
		se,
		W
	]), J(() => {
		if (!a || D || !F || d || !ee.current) return;
		let t = F.getNode(e.select("popupParentNodeId"))?.context?.elements.floating, n = ot(G(O ?? t ?? null)), r = F.nodes.some((e) => q(e.context?.elements.floating, n));
		t && !r && z.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		D,
		O,
		F,
		e,
		d
	]), J(() => {
		V.current = E, ee.current = !!D;
	});
	let ce = r != null, le = K((e) => {
		if (!H.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (L.current !== t || r !== t) && (L.current = t, B(e));
	}), ue = K(() => y ?? F?.getNode(e.select("popupParentNodeId"))?.context?.rootStore.context.orientation), de = K(() => ul(n, ie.current)), fe = K((t) => {
		if (z.current = !1, te.current = !0, t.which === 229 || !H.current && t.currentTarget === P.current) return;
		if (l && function(e, t, n, r) {
			return t === "both" || t === "horizontal" && r ? e === "Escape" : h1(t, n ? e === nn : e === tn, e === rn);
		}(t.key, g, u, T)) {
			g1(t.key, ue()) || nr(t), e.setOpen(!1, lt(yt, t.nativeEvent));
			let n = S?.current ?? O;
			N(n) && n.focus();
			return;
		}
		r != null && r !== L.current && !ll(n.current, r) && (L.current = r);
		let i = L.current, a = ul(n, h), o = dl(n, h);
		if (j || (t.key === "Home" && (nr(t), L.current = a, B(t)), t.key === "End" && (nr(t), L.current = o, B(t))), C != null) {
			let e = C(t, L.current, n, g, c, u, h, a, o);
			if (e != null && e !== L.current && (L.current = e, B(t)), g === "both") return;
		}
		if (g1(t.key, g)) {
			nr(t);
			let e = ot(t.currentTarget.ownerDocument);
			if (E && !d && q(t.currentTarget, e) && !n.current.some((t) => t != null && q(t, e))) {
				L.current = _1(t.key, g, u) ? a : o, B(t), r === L.current && se();
				return;
			}
			let { index: l, wrapped: f } = fl(n.current, i, {
				decrement: !_1(t.key, g, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: h,
				minIndex: a,
				maxIndex: o
			});
			f && (te.current = !1), L.current = l, B(t);
		}
	}), pe = _.useMemo(() => ({
		onFocus(e) {
			te.current = !0, le(e);
		},
		onMouseMove(e) {
			or(e) || (te.current = !0, ne.current = !1, p && le(e));
		},
		onPointerLeave(e) {
			if (!H.current || !z.current || e.pointerType === "touch" || (te.current = !0, !oe.current)) return;
			let t = M(e.relatedTarget) ? e.relatedTarget : null;
			if (p && !n.current.some((e) => q(e, t)) && (re.current?.(), re.current = null, L.current = -1, B(e), !d)) {
				let e = P.current, t = ot(G(e));
				e && q(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		le,
		H,
		P,
		p,
		n,
		B,
		oe,
		d
	]), me = _.useMemo(() => d && E && ce && { "aria-activedescendant": `${b}-${r}` }, [
		d,
		E,
		ce,
		b,
		r
	]), he = _.useMemo(() => ({
		...j ? {} : me,
		onKeyDown(t) {
			if (t.key === "Tab" && (t.shiftKey || w) && E && !d) {
				let n = ct(t.nativeEvent);
				if (n && !q(P.current, n)) return;
				nr(t);
				let r = lt(_t, t.nativeEvent);
				e.setOpen(!1, r);
				let i = S?.current ?? O;
				!r.isCanceled && N(i) && i.focus();
			} else fe(t);
		},
		onPointerMove(e) {
			or(e) || (z.current = !0);
		}
	}), [
		me,
		fe,
		P,
		j,
		e,
		E,
		d,
		O,
		S,
		w
	]), ge = _.useMemo(() => {
		function t(t) {
			e.setOpen(!0, lt(yt, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			f === "auto" && rr(e.nativeEvent) && (I.current = !d);
		}
		function r(e) {
			I.current = f, f === "auto" && ir(e.nativeEvent) && (I.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				z.current = !1;
				let i = n.key.startsWith("Arrow"), a = function(e, t, n) {
					return h1(t, n ? e === tn : e === nn, e === an);
				}(n.key, ue(), u), o = g1(n.key, r ? g : v), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || wn(n.currentTarget))) return fe(n);
				if (r || m || !i) {
					if (s) {
						let e = g1(n.key, ue());
						R.current = l && e ? null : n.key;
					}
					l ? a && (nr(n), r ? (L.current = de(), B(n), d && P.current?.focus()) : t(n)) : o && (ae.current != null && (L.current = ae.current), nr(n), !r && m ? t(n) : fe(n), r && B(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !d && (L.current = -1, B(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		fe,
		f,
		de,
		l,
		B,
		e,
		m,
		g,
		v,
		ue,
		u,
		ae,
		d,
		P
	]), _e = _.useMemo(() => ({
		...me,
		...ge
	}), [me, ge]);
	return _.useMemo(() => a ? {
		reference: _e,
		floating: he,
		item: pe,
		trigger: ge
	} : {}, [
		a,
		_e,
		he,
		ge,
		pe
	]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/interactions/useTypeahead.mjs
function y1(e) {
	let { getLabel: t, getCount: n, elementsRef: r, getActiveIndex: i, onMatch: a, disabledIndices: o, onTyping: s, resetMs: c = 750, selectedIndex: l = null, stopTypingKeys: u = !1 } = e, d = K(s), f = ye(), p = _.useRef(""), m = _.useRef(-1), h = _.useRef(null), g = K(() => p.current !== "");
	return {
		onKeyDown: K((e) => {
			function s(e) {
				let t = function(e) {
					return r?.current[e];
				}(e);
				return t && !hl(t) || t?.matches(":disabled") ? !1 : o == null || !ml(me, e, o);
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
			if (p.current.length > 0 && e.key === " " && (nr(e), d?.(!0)), p.current.length > 0 && p.current[0] !== " " && g(p.current) === -1 && e.key !== " " && d?.(!1), e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
			u && e.key !== " " && (nr(e), d?.(!0));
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
function b1(e, t) {
	let { listRef: n, activeIndex: r, enabled: i = !0, selectedIndex: a = null, ...o } = t, s = e.useState("open"), { onKeyDown: c, endSession: l, reset: u } = y1({
		...o,
		selectedIndex: a,
		getActiveIndex: () => r,
		getLabel: (e) => n.current[e],
		getCount: () => n.current.length,
		stopTypingKeys: s
	}), d = K((t) => {
		let n = t.relatedTarget, r = e.select("anchorElement"), i = e.select("positionerElement");
		q(r, n) || q(i, n) || l();
	});
	J(() => {
		(s || a === null) && u();
	}, [
		s,
		a,
		u
	]);
	let f = _.useMemo(() => ({
		onKeyDown: c,
		onBlur: d
	}), [c, d]);
	return _.useMemo(() => i ? {
		reference: f,
		floating: f
	} : {}, [i, f]);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menubar/MenubarContext.mjs
var x1 = /*#__PURE__*/ _.createContext(null);
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/isKeyboardOpen.mjs
function S1(e, t) {
	return e === "list-navigation" || ca(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/store/MenuStore.mjs
var C1 = {
	...ra,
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
		let n = ra.triggerPopupId(e, t);
		return n ? e.listElement?.id || n : void 0;
	},
	filterTriggerProps: (e) => e.filterTriggerProps,
	inputProps: (e) => e.inputProps,
	webkitAriaSelected: (e, t) => rt && e.inputFocused && t ? !0 : void 0,
	highlightedItemId: (e) => e.highlightedItem?.id || void 0,
	isActive: (e, t) => e.activeIndex === t,
	highlightedWhileOpen: (e, t) => t && ra.open(e),
	hoverEnabled: (e) => e.hoverEnabled,
	instantType: (e) => e.instantType === "trigger-change" && !ra.open(e) ? void 0 : e.instantType,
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
}, w1 = class extends oa {
	constructor(e, t) {
		let n = E1(t, e);
		super(n, T1(), C1), this.observe("parent", (e) => {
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
		})) : (this.context.allowTouchToClose = !0, this.context.allowTouchToCloseTimeout.clear()), this.context.lastOpenChangeEvent = t.event, i = this.state.parent.type === "menubar" && (n === "trigger-focus" || n === "focus-out" || n === "trigger-hover" || n === "list-navigation" || n === "sibling-open") ? "group" : la(e, n, r), {
			keyboardOpen: e && S1(n, r),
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
function T1() {
	return {
		...wi(),
		positionerRef: /*#__PURE__*/ _.createRef(),
		typingRef: { current: !1 },
		itemDomElements: { current: [] },
		itemLabels: { current: [] },
		highlightReason: "none",
		highlightEvent: void 0,
		reportedItem: void 0,
		allowMouseUpTriggerRef: { current: !1 },
		virtualFocusRef: void 0,
		triggerFocusTargetRef: /*#__PURE__*/ _.createRef(),
		beforeTriggerFocusGuardRef: /*#__PURE__*/ _.createRef(),
		beforeContentFocusGuardRef: /*#__PURE__*/ _.createRef(),
		lastOpenChangeEvent: void 0,
		allowTouchToClose: !0,
		allowTouchToCloseTimeout: new ve(),
		getCommittedOpenState: void 0
	};
}
function E1(e, t) {
	return {
		...Ci(e),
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
		filterTriggerProps: he,
		inputProps: he,
		inputFocused: !1,
		highlightedItem: void 0,
		hoverEnabled: !0,
		instantType: void 0,
		openChangeReason: null,
		ownTree: new yr(),
		triggerTree: void 0,
		triggerParentNodeId: void 0,
		itemProps: he,
		keyboardEventRelay: void 0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/filter-provider/MenuFilterProviderContext.mjs
var e0 = /*#__PURE__*/ _.createContext(null), t0 = S(function(e) {
	let { children: t, open: n, onItemHighlighted: r, defaultOpen: i = !1, disabled: a = !1, modal: o, loopFocus: s = !0, orientation: c = "vertical", closeParentOnEsc: l = !1, handle: u, highlightItemOnHover: d = !0, isSubmenu: f = !1, virtualFocus: p = !1, virtualFocusRef: m, allowEscape: h = !0, resetOnPointerLeave: g = !0 } = e, v = gg(!0), b = mg(!0), x = _.useContext(x1), S = b?.store, C = b?.virtualFocus ?? !1, w = _.useMemo(() => f && S ? {
		type: "menu",
		store: S
	} : x ? x.parent : v && !S ? {
		type: "context-menu",
		context: v
	} : { type: void 0 }, [
		v,
		S,
		x,
		f
	]), T = pc(), E = pc(), [D, O] = _.useState(void 0), k = (D ?? E) || void 0, A = w.type === "menu" ? w.store : void 0, j = (n ?? i) && A?.state.transitionStatus === "starting", M = y(() => j ? A?.state.instantType : void 0).current, { store: N, open: P, payload: F, transitionStatus: I } = no(e, (e, t) => {
		let n = new w1({
			...e,
			parent: w,
			disabled: a,
			highlightItemOnHover: d,
			modal: w.type === void 0 ? o : void 0,
			rootId: T,
			instantType: M
		}, t);
		return n.context.virtualFocusRef = m, n;
	}, k, {
		animateInitialOpen: j,
		ownsTreeNode: !0
	}), L = N.useState("popupTree"), R = N.useState("activeTriggerElement"), z = N.useState("positionerElement"), B = N.useState("hoverEnabled"), ee = N.useState("disabled"), V = N.useState("parent"), te = N.useState("activeIndex"), ne = N.useState("keyboardOpen"), re = _.useRef(V.type !== "context-menu"), ie = ye(), { openMethod: H, triggerProps: ae } = du(P);
	N.useSyncedValues({
		disabled: a,
		highlightItemOnHover: d,
		modal: V.type === void 0 ? o : void 0,
		openMethod: H,
		rootId: T
	});
	let oe = N.useState("popupNodeId");
	J(() => {
		if (oe) return N.registerTreeNode(oe);
	}, [N, oe]);
	let U = Ta(N.context.popupRef);
	_.useEffect(() => {
		if (M === void 0) return;
		let e = () => {
			N.state.instantType === M && N.set("instantType", void 0);
		};
		if (!P) {
			e();
			return;
		}
		if (I !== void 0) return;
		if (N.context.popupRef.current == null) {
			e();
			return;
		}
		let t = new AbortController();
		return U(e, t.signal), () => {
			t.abort();
		};
	}, [
		M,
		P,
		I,
		U,
		N
	]), J(() => {
		v && !b && N.set("parent", {
			type: "context-menu",
			context: v
		});
	}, [
		v,
		b,
		N
	]), _.useEffect(() => {
		P || (N.context.lastOpenChangeEvent = void 0), V.type === "context-menu" && (P ? ie.start(500, () => {
			re.current = !0;
		}) : (ie.clear(), re.current = !1));
	}, [
		ie,
		P,
		V.type,
		N
	]), _.useEffect(() => N.context.allowTouchToCloseTimeout.disposeEffect(), [N]), J(() => {
		!P && !B && N.set("hoverEnabled", !0);
	}, [
		P,
		B,
		N
	]), J(() => N.subscribeToParentMenu(), [N]);
	let W = N.useState("lastOpenChangeReason"), se = K(() => ({
		open: P,
		activeTriggerElement: R,
		openChangeReason: W
	}));
	J(() => (N.context.getCommittedOpenState = se, () => {
		N.context.getCommittedOpenState = void 0;
	}), [N, se]);
	let G = V.type === "context-menu" ? V.context : void 0;
	_.useImperativeHandle(G?.positionerRef, () => z, [z]), _.useImperativeHandle(G?.actionsRef, () => ({ setOpen: N.setOpen }), [N]);
	let ce = dr(N, {
		enabled: !ee,
		bubbles: { escapeKey: l && V.type === "menu" },
		outsidePress() {
			return V.type !== "context-menu" || N.context.lastOpenChangeEvent?.type === "contextmenu" || re.current;
		}
	}), le = np(), ue = V.type === "menubar" || !p && V.type === "menu", de = v1(N, {
		enabled: !ee,
		listRef: N.context.itemDomElements,
		activeIndex: te,
		virtual: p,
		nested: ue,
		parentOrientation: V.type === "menubar" ? V.context.orientation : void 0,
		loopFocus: s,
		focusItemOnOpen: p ? ne : void 0,
		allowEscape: p && s && h,
		orientation: c,
		triggerOrientation: p ? "vertical" : c,
		rtl: le === "rtl",
		disabledIndices: me,
		onNavigate(e, t) {
			N.setActiveIndex(e, t == null ? ut : t.type.startsWith("key") ? bt : t.type.startsWith("mouse") || t.type.startsWith("pointer") ? xt : ut, t?.nativeEvent);
		},
		openOnArrowKeyDown: V.type !== "context-menu" && !(p && f),
		closeOnTab: V.type === "context-menu",
		nestedReturnFocusRef: A?.context.virtualFocusRef,
		focusItemOnHover: d,
		resetOnPointerLeave: g
	}), fe = _.useCallback((e) => {
		N.context.typingRef.current = e;
	}, [N]), pe = b1(N, {
		enabled: !ee && !p,
		listRef: N.context.itemLabels,
		elementsRef: N.context.itemDomElements,
		activeIndex: te,
		resetMs: 500,
		onMatch: (e, t) => {
			P && e !== te && N.setActiveIndex(e, bt, t.nativeEvent);
		},
		onTyping: fe
	}), ge = K(r), _e = _.useRef(-1), ve = K(() => {
		let e = N.state.activeIndex, t = e === null ? void 0 : N.context.itemDomElements.current[e] ?? void 0;
		if (t?.isConnected === !1) return;
		let n = t === void 0 ? -1 : e;
		if (_e.current === n && N.context.reportedItem === t) return;
		_e.current = n, N.context.reportedItem = t, p && N.set("highlightedItem", t);
		let { highlightReason: i, highlightEvent: a } = N.context;
		N.context.highlightReason = ut, N.context.highlightEvent = void 0, r && ge(t, function(e, t, n) {
			let r = n ?? he;
			return {
				reason: e,
				event: t ?? new Event("base-ui"),
				...r
			};
		}(i, a, { label: t === void 0 ? void 0 : N.context.itemLabels.current[n] ?? void 0 }));
	});
	J(() => {
		ve();
	}, [te, ve]);
	let be = _.useMemo(() => {
		if (!p) return de.reference;
		if (!de.trigger) return he;
		let { onFocus: e, ...t } = de.trigger;
		return t;
	}, [
		p,
		de.reference,
		de.trigger
	]);
	N.useSyncedValue("inputProps", p ? de.reference ?? he : he);
	let xe = _.useMemo(() => {
		let e = So(pe.reference, be, ce.reference, { onMouseMove() {
			N.set("allowMouseEnter", !0);
		} }, ae);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = P, e;
	}, [
		N,
		pe.reference,
		be,
		ce.reference,
		ae,
		P
	]), Se = _.useMemo(() => {
		let e = So(de.trigger, ce.trigger, ae);
		return e["aria-haspopup"] = "menu", e["aria-expanded"] = !1, e;
	}, [
		de.trigger,
		ce.trigger,
		ae
	]);
	y(() => (N.update({ inactiveTriggerProps: Se }), null)), go(N, {
		activeTriggerProps: xe,
		inactiveTriggerProps: Se,
		popupProps: _.useMemo(() => So(uo, {
			onMouseMove() {
				N.set("allowMouseEnter", !0), V.type === "menu" && N.set("hoverEnabled", !1);
			},
			onClick() {
				N.select("hoverEnabled") && N.set("hoverEnabled", !1);
			},
			onKeyDown(e) {
				let t = N.select("keyboardEventRelay");
				t && !e.isPropagationStopped() && t(e);
			}
		}, pe.floating, de.floating, ce.floating), [
			V.type,
			N,
			pe.floating,
			de.floating,
			ce.floating
		]),
		itemProps: de.item ?? he
	});
	let Ce = _.useMemo(() => ({
		store: N,
		parent: w,
		orientation: c,
		loopFocus: s,
		allowEscape: h,
		generatedPopupId: E,
		setRenderedPopupId: O,
		virtualFocus: p,
		parentVirtualFocus: C,
		syncHighlightedItem: ve
	}), [
		N,
		w,
		c,
		s,
		h,
		E,
		p,
		C,
		ve
	]), we = /*#__PURE__*/ Y.jsx(fg.Provider, {
		value: Ce,
		children: /*#__PURE__*/ Y.jsx(pg.Provider, {
			value: a,
			children: io({
				store: N,
				handle: u,
				children: t,
				payload: F
			})
		})
	});
	return (V.type === void 0 || V.type === "context-menu") && (we = /*#__PURE__*/ Y.jsx(Sr.Provider, {
		value: L,
		children: we
	})), we;
});
function n0(e) {
	let t = _.useContext(e0);
	if (t === null) return /*#__PURE__*/ Y.jsx(t0, { ...e });
	let n = t.Root;
	return /*#__PURE__*/ Y.jsx(e0.Provider, {
		value: null,
		children: /*#__PURE__*/ Y.jsx(n, {
			...t.options,
			...e
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var r0 = 5;
function i0(e) {
	let t = e.getBoundingClientRect(), n = k(e);
	if (at) return t;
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
function a0(e) {
	if (N(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
	if (!ie(e)) return a0(oe(e));
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
var o0 = { type: void 0 }, s0 = C(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, id: s, openOnHover: c, delay: l = 100, closeDelay: u = 0, handle: d, payload: f, ...p } = e, m = mg(!0), h = _c(d) ?? m?.store;
	if (!h) throw Error(ti(85));
	let g = pc(s), v = h.useState("isTriggerActive", g), y = h.useState("isOpenedByTrigger", g), b = h.useState("triggerControlsId", g), x = _.useRef(null), S = _.useContext(x1), C = S?.parent ?? o0, w = C.type === "menubar", T = os(!0), { registerTrigger: E, isMountedByThisTrigger: D } = ho(g, x, h, {
		payload: f,
		closeDelay: u,
		parent: C,
		triggerTree: wr(),
		triggerParentNodeId: Cr(),
		keyboardEventRelay: w ? T?.relayKeyboardEvent : void 0
	}), O = h.useState("disabled"), k = _.useContext(pg), A = m?.store === h ? k : O, j = a || A || w && C.context.disabled, { getButtonProps: M, buttonRef: N } = ls({
		disabled: j,
		native: o
	});
	_.useEffect(() => {
		!y && C.type === void 0 && (h.context.allowMouseUpTriggerRef.current = !1);
	}, [
		h,
		y,
		C.type
	]);
	let P = ye(), F = K((e) => {
		if (!x.current) return;
		P.clear(), h.context.allowMouseUpTriggerRef.current = !1;
		let t = ct(e);
		q(x.current, t) || q(h.select("positionerElement"), t) || t === x.current || t != null && a0(t) === h.select("rootId") || function(e, t) {
			let n = i0(t);
			return e.clientX >= n.left - r0 && e.clientX <= n.right + r0 && e.clientY >= n.top - r0 && e.clientY <= n.bottom + r0;
		}(e, x.current) || Eg(h.select("popupTree")).emit("treeClose", {
			domEvent: e,
			reason: St
		});
	});
	_.useEffect(() => {
		let e = G(x.current);
		if (y && h.select("lastOpenChangeReason") === "trigger-hover") return e.addEventListener("mouseup", F, { once: !0 }), () => {
			e.removeEventListener("mouseup", F);
		};
	}, [
		y,
		F,
		h
	]);
	let I = w && C.context.hasSubmenuOpen, L = fc(h, {
		enabled: (c ?? I) && !j && (!w || I && !D),
		handleClose: Es({ blockPointerEvents: !w }),
		mouseOnly: !0,
		move: !1,
		restMs: C.type === void 0 ? l : void 0,
		delay: { close: u },
		triggerElementRef: x,
		isActiveTrigger: v
	}), R = c0(y, h.select("lastOpenChangeReason")), z = ec(h, {
		enabled: !j,
		event: y && w ? "click" : "mousedown",
		toggle: !0,
		ignoreMouse: !1,
		stickIfOpen: C.type === void 0 && R
	}), B = h.useState("triggerProps", D), ee = h.useState("filterTriggerProps"), { handlePreFocusGuardFocus: V, handleFocusTargetFocus: te } = cu(h, x), ne = {
		disabled: j,
		open: y
	}, re = [
		t,
		N,
		E,
		x
	], ie = (e) => [
		z.reference,
		L ?? he,
		B,
		{
			"aria-haspopup": "menu",
			"aria-controls": b,
			id: g,
			onMouseDown: (e) => {
				h.select("open") || (P.start(200, () => {
					h.context.allowMouseUpTriggerRef.current = !0;
				}), G(e.currentTarget).addEventListener("mouseup", F, { once: !0 }));
			}
		},
		ee,
		e,
		p,
		M
	], H = gs("button", e, {
		enabled: !w,
		stateAttributesMapping: _n,
		state: ne,
		ref: re,
		props: w ? void 0 : ie()
	});
	return S ? /*#__PURE__*/ Y.jsx(S.Trigger, {
		store: h,
		focusEnabled: !j && I,
		render: n,
		className: r,
		style: i,
		state: ne,
		refs: re,
		getProps: ie
	}) : /*#__PURE__*/ Y.jsxs(_.Fragment, { children: [
		y && /*#__PURE__*/ Y.jsx(gc, {
			ref: h.context.beforeTriggerFocusGuardRef,
			onFocus: V
		}),
		H,
		y && /*#__PURE__*/ Y.jsx(gc, {
			ref: h.context.triggerFocusTargetRef,
			onFocus: te
		})
	] });
});
function c0(e, t) {
	let n = ye(), [r, i] = _.useState(!1);
	return J(() => {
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
var l0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { className: n, render: r, orientation: i = "horizontal", style: a, ...o } = e;
	return gs("div", e, {
		state: { orientation: i },
		ref: t,
		props: [{
			role: "separator",
			"aria-orientation": i
		}, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/root/ContextMenuRoot.mjs
function u0(e) {
	let [t, n] = _.useState({ getBoundingClientRect() {
		return DOMRect.fromRect({
			width: 0,
			height: 0,
			x: 0,
			y: 0
		});
	} }), r = _.useRef(null), i = _.useRef(null), a = _.useRef(null), o = _.useRef(null), s = _.useRef(!0), c = _.useRef(null), l = _r(), u = _.useMemo(() => ({
		anchor: t,
		setAnchor: n,
		actionsRef: a,
		backdropRef: r,
		internalBackdropRef: i,
		positionerRef: o,
		allowMouseUpTriggerRef: s,
		initialCursorPointRef: c,
		rootId: l
	}), [t, l]);
	return /*#__PURE__*/ Y.jsx(hg.Provider, {
		value: u,
		children: /*#__PURE__*/ Y.jsx(fg.Provider, {
			value: void 0,
			children: /*#__PURE__*/ Y.jsx(n0, { ...e })
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/context-menu/trigger/ContextMenuTrigger.mjs
var d0 = 500, f0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { setAnchor: o, actionsRef: s, internalBackdropRef: c, backdropRef: l, positionerRef: u, allowMouseUpTriggerRef: d, initialCursorPointRef: f, rootId: p } = gg(!1), { store: m } = mg(!1), h = m.useState("open"), g = m.useState("disabled"), v = _.useRef(null), y = _.useRef(null), b = ye(), x = ye(), S = _.useRef(!1), C = _.useRef(null);
	function w(e, t, n) {
		let r = n.type.startsWith("touch");
		f.current = {
			x: e,
			y: t
		}, o({ getBoundingClientRect() {
			return DOMRect.fromRect({
				width: r ? 10 : 0,
				height: r ? 10 : 0,
				x: e,
				y: t
			});
		} }), S.current = !1, s.current?.setOpen(!0, lt(dt, n)), x.start(d0, () => {
			S.current = !0;
		});
	}
	function E() {
		b.clear(), y.current = null;
	}
	return _.useEffect(() => () => {
		C.current?.abort();
	}, []), _.useEffect(() => T(G(v.current), "contextmenu", function(e) {
		if (g) return;
		let t = ct(e);
		(q(v.current, t) || q(c.current, t) || q(l.current, t)) && e.preventDefault();
	}), [
		l,
		g,
		c
	]), gs("div", e, {
		state: { open: h },
		ref: [v, t],
		props: [{
			onContextMenu: function(e) {
				if (g) return;
				d.current = !0, nr(e), w(e.clientX, e.clientY, e.nativeEvent);
				let t = G(v.current);
				C.current?.abort();
				let n = new AbortController();
				C.current = n, t.addEventListener("mouseup", (e) => {
					if (d.current = !1, !S.current) return;
					x.clear(), S.current = !1;
					let t = ct(e);
					q(u.current, t) || p && t && a0(t) === p || s.current?.setOpen(!1, lt(St, e));
				}, {
					once: !0,
					signal: n.signal
				});
			},
			onTouchStart: function(e) {
				if (g || (d.current = !1, e.touches.length !== 1)) {
					E();
					return;
				}
				e.stopPropagation();
				let t = e.touches[0], n = {
					x: t.clientX,
					y: t.clientY
				};
				y.current = n, b.start(d0, () => {
					w(n.x, n.y, e.nativeEvent);
				});
			},
			onTouchMove: function(e) {
				if (e.touches.length !== 1) E();
				else if (b.isStarted() && y.current) {
					let t = e.touches[0], n = Math.abs(t.clientX - y.current.x), r = Math.abs(t.clientY - y.current.y);
					(n > 10 || r > 10) && E();
				}
			},
			onTouchEnd: E,
			onTouchCancel: E,
			style: { WebkitTouchCallout: "none" }
		}, a],
		stateAttributesMapping: _n
	});
}), p0 = m1, m0 = /*#__PURE__*/ _.createContext(void 0);
function h0(e) {
	let t = _.useContext(m0);
	if (!e && t === void 0) throw Error(ti(27));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
var g0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = h0(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return gs("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: yn,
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
}), _0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, c = h0(), l = c.useState("open"), { getButtonProps: u, buttonRef: d } = ls({
		disabled: a,
		native: o
	});
	return gs("button", e, {
		state: { disabled: a },
		ref: [t, d],
		props: [
			{ onClick: function(e) {
				l && c.setOpen(!1, lt(gt, e.nativeEvent));
			} },
			s,
			u
		]
	});
}), v0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return gs("p", e, {
		ref: t,
		props: [{ id: ih(e, ah(h0(), "descriptionElementId")) }, o]
	});
}), y0 = /*#__PURE__*/ _.createContext(void 0);
function b0() {
	let e = _.useContext(y0);
	if (e === void 0) throw Error(ti(26));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var x0 = "--nested-dialogs", S0 = "data-nested-dialog-open", C0 = {
	...yn,
	nestedDialogOpen(e) {
		return e ? { [S0]: "" } : null;
	}
}, w0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, id: s, ...c } = e, l = h0(), u = function() {
		let e = _.useContext(ug) != null;
		return function(t) {
			Tm.has(t.key) && (e || st(t.currentTarget, "[data-base-ui-composite-root]")) && t.stopPropagation();
		};
	}(), d = l.useState("descriptionElementId"), f = l.useState("disablePointerDismissal"), p = l.useState("popupProps"), m = l.useState("modal"), h = l.useState("mounted"), g = l.useState("nested"), v = l.useState("nestedOpenDialogCount"), y = l.useState("open"), b = l.useState("openMethod"), x = l.useState("titleElementId"), S = l.useState("transitionStatus"), C = l.useState("role"), w = l.useState("defaultPopupId");
	b0(), Ea({
		open: y,
		ref: l.context.popupRef,
		onComplete() {
			y && l.context.onOpenChangeComplete?.(!0);
		}
	});
	let T = o === void 0 ? fo(l.context.popupRef) : o, E = v > 0, D = l.useStateSetter("popupElement"), O = gs("div", e, {
		state: {
			open: y,
			nested: g,
			transitionStatus: S,
			nestedDialogOpen: E
		},
		props: [
			p,
			{
				id: s ?? w,
				"aria-labelledby": x,
				"aria-describedby": d,
				role: C,
				...uo,
				hidden: !h,
				onKeyDown: u,
				style: { [x0]: v }
			},
			c
		],
		ref: [
			t,
			l.context.popupRef,
			D
		],
		stateAttributesMapping: C0
	});
	return /*#__PURE__*/ Y.jsx(Cm, {
		store: l,
		openInteractionType: b,
		disabled: !h,
		closeOnFocusOut: !f,
		initialFocus: T,
		returnFocus: a,
		modal: m !== !1,
		restoreFocus: "popup",
		children: O
	});
}), T0 = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = h0(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return !a && !n ? null : /*#__PURE__*/ Y.jsx(y0.Provider, {
		value: n,
		children: /*#__PURE__*/ Y.jsxs(yu, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Y.jsx(Eu, {
				ref: i.context.internalBackdropRef,
				inert: Cu(!s)
			}), e.children]
		})
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
function E0({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("mounted"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), [c, l] = _.useState(0), [u, d] = _.useState(0), f = c === 0, p = dr(e, {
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
			let n = ct(t);
			if (f && !a) {
				if (o) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || q(n, s) && !(M(n) && n.hasAttribute("data-base-ui-portal")) : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: f
	});
	return Ep(r && o === !0, s), e.useContextCallback("onNestedDialogOpen", (t, n) => {
		(e.select("open") || e.select("mounted")) && (l(t), d(n));
	}), J(() => {
		!r && !i && (l(0), d(0));
	}, [r, i]), J(() => {
		if (r) return t?.onNestedDialogOpen?.(c + 1, u + +!!n), () => t?.onNestedDialogOpen?.(0, 0);
	}, [
		n,
		r,
		c,
		u,
		t
	]), go(e, {
		activeTriggerProps: p.reference,
		inactiveTriggerProps: p.trigger,
		popupProps: p.floating,
		nestedOpenDialogCount: c,
		nestedOpenDrawerCount: u
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var ev = {
	...ra,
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
}, tv = class extends oa {
	constructor(e, t) {
		super(nv(e, t), rv(), ev);
	}
};
function nv(e, t) {
	return {
		...Ci(t),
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
function rv() {
	return {
		...wi(),
		backdropRef: /*#__PURE__*/ _.createRef(),
		internalBackdropRef: /*#__PURE__*/ _.createRef(),
		outsidePressEnabledRef: { current: !0 }
	};
}
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
function iv(e, t) {
	let { children: n, disablePointerDismissal: r = !1, modal: i = !0, handle: a } = t, o = e === "drawer", s = e === "alert-dialog", c = s ? !0 : i, l = s || r, u = s ? "alertdialog" : "dialog", d = h0(!0), f = {
		modal: c,
		disablePointerDismissal: l,
		nested: d != null,
		role: u
	}, { store: p, open: m, mounted: h, payload: g } = to(t, (e, t) => new tv({
		...e,
		...f
	}, t));
	p.useSyncedValues(f), lo(p, m);
	let _ = m || h || a != null;
	return /*#__PURE__*/ Y.jsx(m0.Provider, {
		value: p,
		children: io({
			store: p,
			handle: a,
			interactions: _ && /*#__PURE__*/ Y.jsx(E0, {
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
var av = S(function(e) {
	return iv("dialog", e);
}), ov = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = b0(), c = h0(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return gs("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: C0,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
}), sv = /*#__PURE__*/ _.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e;
	return gs("h2", e, {
		ref: t,
		props: [{ id: ih(e, ah(h0(), "titleElementId")) }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.10.0_@types+react@19.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function cv(e) {
	return iv("alert-dialog", e);
}
// design/air/overlays.tsx
var lv = g(), uv = "Field notes.pdf", dv = {
	sideOffset: 8,
	collisionPadding: 16,
	positionMethod: "fixed"
};
function fv({ kind: e }) {
	return /* @__PURE__ */ Y.jsx("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: e === "check" ? /* @__PURE__ */ Y.jsx("path", { d: "m5 12 4 4L19 6" }) : e === "info" ? /* @__PURE__ */ Y.jsxs(Y.Fragment, { children: [/* @__PURE__ */ Y.jsx("circle", {
			cx: "12",
			cy: "12",
			r: "9"
		}), /* @__PURE__ */ Y.jsx("path", { d: "M12 11v6m0-10v.01" })] }) : /* @__PURE__ */ Y.jsxs(Y.Fragment, { children: [
			/* @__PURE__ */ Y.jsx("circle", {
				cx: "5",
				cy: "12",
				r: "1"
			}),
			/* @__PURE__ */ Y.jsx("circle", {
				cx: "12",
				cy: "12",
				r: "1"
			}),
			/* @__PURE__ */ Y.jsx("circle", {
				cx: "19",
				cy: "12",
				r: "1"
			})
		] })
	});
}
function pv({ focusOnMount: e }) {
	let [t, n] = _.useState(uv), [r, i] = _.useState(uv), [a, o] = _.useState(!1), [s, c] = _.useState(!1), [l, u] = _.useState(!0), [d, f] = _.useState(!1), [p, m] = _.useState("A4"), [h, g] = _.useState(!1), [v, y] = _.useState(!1), [b, x] = _.useState(!1), [S, C] = _.useState(!1), [w, T] = _.useState(!1), [E, D] = _.useState("Local interaction study. No files are changed."), O = _.useRef(null), k = _.useRef(null), A = _.useRef(null), j = _.useRef(null), M = _.useRef(null), N = _.useRef(!1), P = _.useRef(null), F = _.useRef(null), I = _.useRef(!1);
	_.useLayoutEffect(() => {
		!h && I.current && (O.current?.focus(), I.current = !1);
	}, [h]);
	function L(e) {
		let n = () => {
			F.current = e === "context" ? P.current : O.current;
		};
		return /* @__PURE__ */ Y.jsxs(h_, { children: [
			/* @__PURE__ */ Y.jsx(g_, {
				className: "air-menu-label",
				children: "Sample actions"
			}),
			/* @__PURE__ */ Y.jsx(v_, {
				className: "air-menu-item",
				onClick: () => {
					n(), N.current = !0, i(t), o(!1), y(!0);
				},
				children: "Rename sample…"
			}),
			/* @__PURE__ */ Y.jsxs(l_, {
				className: "air-menu-item",
				checked: s,
				onCheckedChange: (e) => {
					c(e), D(e ? "Sample marked as reviewed." : "Review mark removed.");
				},
				closeOnClick: !1,
				children: [/* @__PURE__ */ Y.jsx("span", { children: "Reviewed" }), /* @__PURE__ */ Y.jsx(d_, {
					className: "air-menu-check",
					children: /* @__PURE__ */ Y.jsx(fv, { kind: "check" })
				})]
			}),
			/* @__PURE__ */ Y.jsx(v_, {
				className: "air-menu-item",
				disabled: !0,
				children: "Download original · unavailable"
			}),
			/* @__PURE__ */ Y.jsx(l0, { className: "air-menu-separator" }),
			/* @__PURE__ */ Y.jsx(v_, {
				className: "air-menu-item air-menu-item--danger",
				onClick: () => {
					n(), N.current = !0, x(!0);
				},
				children: "Remove sample…"
			})
		] });
	}
	let R = () => !N.current && O.current;
	return /* @__PURE__ */ Y.jsxs(lg, {
		delay: 400,
		closeDelay: 0,
		children: [
			/* @__PURE__ */ Y.jsxs("div", {
				className: "air-study-overlays",
				children: [
					/* @__PURE__ */ Y.jsxs("div", {
						className: "air-study-toolbar",
						children: [/* @__PURE__ */ Y.jsxs(vo, { children: [/* @__PURE__ */ Y.jsx(fu, {
							className: "air-button",
							id: "air-view-settings",
							autoFocus: e,
							children: "View settings"
						}), /* @__PURE__ */ Y.jsx(Su, { children: /* @__PURE__ */ Y.jsx(nm, {
							...dv,
							className: "air-floating-positioner",
							align: "start",
							children: /* @__PURE__ */ Y.jsxs(nh, {
								className: "air-popover",
								id: "air-settings-popup",
								children: [
									/* @__PURE__ */ Y.jsx(oh, {
										className: "air-floating-title",
										children: "A clearer view."
									}),
									/* @__PURE__ */ Y.jsx(sh, {
										className: "air-help",
										children: "These settings update the sample below."
									}),
									/* @__PURE__ */ Y.jsxs("label", {
										className: "air-check-label",
										children: [/* @__PURE__ */ Y.jsx("input", {
											className: "air-check",
											type: "checkbox",
											checked: l,
											onChange: (e) => u(e.target.checked)
										}), "Show page details"]
									}),
									/* @__PURE__ */ Y.jsx("label", {
										className: "air-label",
										htmlFor: "air-sample-paper",
										children: "Paper size"
									}),
									/* @__PURE__ */ Y.jsxs("select", {
										className: "air-field",
										id: "air-sample-paper",
										value: p,
										onChange: (e) => m(e.target.value),
										children: [/* @__PURE__ */ Y.jsx("option", { children: "A4" }), /* @__PURE__ */ Y.jsx("option", { children: "Letter" })]
									}),
									/* @__PURE__ */ Y.jsx("div", {
										className: "air-floating-actions",
										children: /* @__PURE__ */ Y.jsx(ch, {
											className: "air-button",
											children: "Done"
										})
									})
								]
							})
						}) })] }), /* @__PURE__ */ Y.jsxs(_h, {
							open: d,
							onOpenChange: (e) => f(e),
							children: [/* @__PURE__ */ Y.jsx(eg, {
								className: "air-icon-button",
								id: "air-details-hint",
								"aria-label": "Show page details",
								"aria-describedby": d ? "air-details-tooltip" : void 0,
								"aria-pressed": l,
								onClick: () => u(!l),
								children: /* @__PURE__ */ Y.jsx(fv, { kind: "info" })
							}), /* @__PURE__ */ Y.jsx(ig, { children: /* @__PURE__ */ Y.jsx(sg, {
								...dv,
								className: "air-floating-positioner",
								side: "top",
								children: /* @__PURE__ */ Y.jsx(cg, {
									className: "air-tooltip",
									id: "air-details-tooltip",
									role: "tooltip",
									children: "Show or hide page details"
								})
							}) })]
						})]
					}),
					h ? /* @__PURE__ */ Y.jsx("p", {
						className: "air-study-empty",
						children: "The sample has been removed from this study."
					}) : /* @__PURE__ */ Y.jsxs(u0, {
						open: S,
						onOpenChange: (e) => {
							C(e), e || T(!1);
						},
						children: [/* @__PURE__ */ Y.jsxs(f0, {
							className: "air-study-file",
							id: "air-context-target",
							ref: P,
							role: "group",
							tabIndex: 0,
							onKeyDown: (e) => {
								e.target === e.currentTarget && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey) && (e.preventDefault(), T(!0), C(!0));
							},
							"aria-label": `${t}. Sample document actions`,
							children: [/* @__PURE__ */ Y.jsxs("div", {
								className: "air-study-file-copy",
								children: [
									/* @__PURE__ */ Y.jsx("p", {
										className: "air-study-filename",
										children: t
									}),
									l ? /* @__PURE__ */ Y.jsxs("p", {
										className: "air-help",
										children: [
											"4 pages · ",
											p,
											" · Local sample"
										]
									}) : null,
									s ? /* @__PURE__ */ Y.jsx("p", {
										className: "air-help",
										children: "Reviewed"
									}) : null
								]
							}), /* @__PURE__ */ Y.jsxs(n0, { children: [/* @__PURE__ */ Y.jsx(s0, {
								className: "air-icon-button",
								id: "air-more-actions",
								"aria-label": "Sample actions",
								ref: O,
								children: /* @__PURE__ */ Y.jsx(fv, { kind: "more" })
							}), /* @__PURE__ */ Y.jsx(E_, { children: /* @__PURE__ */ Y.jsx(m1, {
								...dv,
								className: "air-floating-positioner",
								align: "end",
								children: /* @__PURE__ */ Y.jsx(C_, {
									className: "air-menu",
									id: "air-action-menu",
									finalFocus: R,
									children: L("menu")
								})
							}) })] })]
						}), /* @__PURE__ */ Y.jsx(E_, { children: /* @__PURE__ */ Y.jsx(p0, {
							...dv,
							className: "air-floating-positioner",
							anchor: w ? P : void 0,
							children: /* @__PURE__ */ Y.jsx(C_, {
								className: "air-menu",
								id: "air-context-menu",
								finalFocus: () => !N.current && P.current,
								children: L("context")
							})
						}) })]
					}),
					/* @__PURE__ */ Y.jsx("p", {
						className: "air-help",
						children: "Use Sample actions, or right-click the document. The same actions are available by touch and keyboard."
					}),
					/* @__PURE__ */ Y.jsx("div", {
						className: "air-study-toolbar",
						children: /* @__PURE__ */ Y.jsx("button", {
							className: "air-button air-button--quiet",
							id: "air-restore-sample",
							ref: k,
							disabled: !h,
							onClick: () => {
								I.current = !0, g(!1), D("Sample restored with its name and review mark.");
							},
							children: "Restore sample"
						})
					}),
					/* @__PURE__ */ Y.jsx("p", {
						className: "air-help",
						id: "air-overlay-status",
						role: "status",
						"aria-atomic": "true",
						children: E
					})
				]
			}),
			/* @__PURE__ */ Y.jsx(av, {
				open: v,
				onOpenChange: (e) => {
					y(e);
				},
				onOpenChangeComplete: (e) => {
					e || (N.current = !1);
				},
				children: /* @__PURE__ */ Y.jsxs(T0, { children: [/* @__PURE__ */ Y.jsx(g0, { className: "air-modal-backdrop" }), /* @__PURE__ */ Y.jsx(ov, {
					className: "air-modal-viewport",
					children: /* @__PURE__ */ Y.jsxs(w0, {
						className: "air-modal",
						id: "air-rename-dialog",
						ref: M,
						initialFocus: (e) => e === "touch" || matchMedia("(pointer: coarse)").matches ? M.current : j.current,
						finalFocus: () => F.current,
						children: [
							/* @__PURE__ */ Y.jsx(sv, {
								className: "air-floating-title",
								children: "Rename the sample"
							}),
							/* @__PURE__ */ Y.jsx(v0, {
								className: "air-help",
								children: "Only this study changes. The file on your device keeps its name."
							}),
							/* @__PURE__ */ Y.jsxs("form", {
								className: "air-modal-form",
								noValidate: !0,
								onSubmit: (e) => {
									e.preventDefault();
									let t = r.trim();
									t ? (n(t), y(!1), D(`Sample renamed to ${t}.`)) : (o(!0), j.current?.focus());
								},
								children: [
									/* @__PURE__ */ Y.jsx("label", {
										className: "air-label",
										htmlFor: "air-rename-input",
										children: "File name · required"
									}),
									/* @__PURE__ */ Y.jsx("input", {
										className: "air-field",
										id: "air-rename-input",
										ref: j,
										name: "sample-name",
										autoComplete: "off",
										value: r,
										required: !0,
										maxLength: 160,
										"aria-invalid": a,
										"aria-describedby": "air-rename-help air-rename-error",
										onChange: (e) => i(e.target.value),
										onBlur: () => o(!r.trim())
									}),
									/* @__PURE__ */ Y.jsx("p", {
										className: "air-help",
										id: "air-rename-help",
										children: "Up to 160 characters. Keep a name you’ll recognise."
									}),
									/* @__PURE__ */ Y.jsx("p", {
										className: "air-help air-help--error",
										id: "air-rename-error",
										hidden: !a,
										children: "Enter a name before saving."
									}),
									/* @__PURE__ */ Y.jsx("p", {
										className: "air-help",
										role: "status",
										children: a ? "The name is empty. Your previous name is unchanged." : ""
									}),
									/* @__PURE__ */ Y.jsxs("div", {
										className: "air-floating-actions",
										children: [/* @__PURE__ */ Y.jsx(_0, {
											className: "air-button",
											type: "button",
											children: "Cancel"
										}), /* @__PURE__ */ Y.jsx("button", {
											className: "air-button air-button--primary",
											type: "submit",
											children: "Save name"
										})]
									})
								]
							})
						]
					})
				})] })
			}),
			/* @__PURE__ */ Y.jsx(cv, {
				open: b,
				onOpenChange: (e) => {
					x(e);
				},
				onOpenChangeComplete: (e) => {
					e || (N.current = !1);
				},
				children: /* @__PURE__ */ Y.jsxs(T0, { children: [/* @__PURE__ */ Y.jsx(g0, { className: "air-modal-backdrop" }), /* @__PURE__ */ Y.jsx(ov, {
					className: "air-modal-viewport",
					children: /* @__PURE__ */ Y.jsxs(w0, {
						className: "air-modal",
						id: "air-remove-dialog",
						initialFocus: A,
						finalFocus: () => h ? k.current : F.current,
						children: [
							/* @__PURE__ */ Y.jsx(sv, {
								className: "air-floating-title",
								children: "Remove this sample?"
							}),
							/* @__PURE__ */ Y.jsxs(v0, {
								className: "air-help",
								children: [
									"“",
									t,
									"” will leave this study. Your files stay untouched, and you can restore the sample afterward."
								]
							}),
							/* @__PURE__ */ Y.jsxs("div", {
								className: "air-floating-actions",
								children: [/* @__PURE__ */ Y.jsx(_0, {
									className: "air-button",
									ref: A,
									id: "air-remove-cancel",
									children: "Keep sample"
								}), /* @__PURE__ */ Y.jsx("button", {
									className: "air-button air-button--danger",
									id: "air-remove-confirm",
									onClick: () => {
										g(!0), x(!1), D("Sample removed from the study. Restore it whenever you’re ready.");
									},
									children: "Remove sample"
								})]
							})
						]
					})
				})] })
			})
		]
	});
}
function mv(e, t = !1) {
	let n = lv.createRoot(e);
	return n.render(/* @__PURE__ */ Y.jsx(pv, { focusOnMount: t })), () => n.unmount();
}
export { mv as mountOverlayStudy };
