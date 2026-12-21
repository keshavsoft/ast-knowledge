// src/v2/extractVariableDeclaration.js
var e = (e = []) => {
	let t = [];
	return e.forEach((e, n) => {
		if (e.type !== "VariableDeclaration") return;
		let r = (e.specifiers ?? []).map((e) => e.local?.name).filter(Boolean);
		t.push({
			index: n,
			source: e.source?.value ?? null,
			locals: r
		});
	}), {
		count: t.length,
		startIndex: t.length ? t[0].index : -1,
		endIndex: t.length ? t[t.length - 1].index : -1,
		items: t
	};
}, t = (e = []) => {
	let t = [];
	return e.forEach((e, n) => {
		if (e.type !== "ImportDeclaration") return;
		let r = (e.specifiers ?? []).map((e) => e.local?.name).filter(Boolean);
		t.push({
			index: n,
			source: e.source?.value ?? null,
			locals: r
		});
	}), {
		count: t.length,
		startIndex: t.length ? t[0].index : -1,
		endIndex: t.length ? t[t.length - 1].index : -1,
		items: t
	};
}, n = /* @__PURE__ */ new Set([
	"ExportDefaultDeclaration",
	"ExportNamedDeclaration",
	"ExportAllDeclaration"
]), r = (e) => e ? e.type === "Identifier" ? e.name : e.id?.name ? e.id.name : null : null, i = (e = []) => {
	let t = [], i = null;
	return e.forEach((e, a) => {
		if (!n.has(e.type)) return;
		let o = {
			index: a,
			type: e.type,
			declarationType: e.declaration?.type ?? null,
			name: r(e.declaration)
		};
		t.push(o), e.type === "ExportDefaultDeclaration" && (i = o);
	}), {
		count: t.length,
		startIndex: t.length ? t[0].index : -1,
		endIndex: t.length ? t[t.length - 1].index : -1,
		defaultExport: i,
		items: t
	};
}, a = /* @__PURE__ */ new Set([
	"route",
	"get",
	"post",
	"put",
	"delete",
	"patch",
	"use"
]), o = (e = [], t = "program") => {
	let n = [];
	return e.forEach((e, r) => {
		if (e.type !== "ExpressionStatement") return;
		let i = e.expression;
		if (i?.type !== "CallExpression" || i.callee?.type !== "MemberExpression") return;
		let o = i.callee.property?.name ?? null;
		a.has(o) && n.push({
			index: r,
			scope: t,
			object: i.callee.object?.name ?? null,
			method: o,
			path: i.arguments?.[0]?.value ?? null
		});
	}), n;
}, s = (e) => e.type === "FunctionDeclaration" ? e : e.type === "ExportDefaultDeclaration" && e.declaration?.type === "FunctionDeclaration" ? e.declaration : null, c = (e = []) => {
	let t = [];
	return e.forEach((e, n) => {
		let r = s(e), i = r?.body?.body;
		if (!Array.isArray(i)) return;
		let a = r.id?.name ?? "anonymous", c = i.findIndex((e) => e.type === "ReturnStatement");
		t.push({
			name: a,
			programIndex: n,
			statementCount: i.length,
			returnIndex: c,
			routeCalls: o(i, `function:${a}`)
		});
	}), t;
}, l = {
	name: "ast-knowledge",
	version: "1.2.1"
}, u = (e) => {
	e && typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.ast ??= {}, globalThis.ks.ast.knowledge = {
		meta: l,
		analyzeAst: e
	});
}, d = (n) => {
	let r = n?.body ?? [], a = e(r), s = t(r), l = i(r), u = c(r), d = [...o(r, "program"), ...u.flatMap((e) => e.routeCalls)];
	return {
		summary: {
			sourceType: n?.sourceType ?? null,
			totalStatements: r.length,
			importCount: s.count,
			exportCount: l.count,
			functionBodyCount: u.length,
			variableCount: r.filter((e) => e.type === "VariableDeclaration").length,
			routeCallCount: d.length
		},
		imports: s,
		exports: l,
		functionBodies: u,
		routeCalls: d,
		variableDeclaration: a
	};
};
u(d);
export { d as analyzeAst, d as default };
