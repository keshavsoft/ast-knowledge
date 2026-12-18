// src/v1/extractImports.js
var e = (e = []) => {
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
}, t = /* @__PURE__ */ new Set([
	"ExportDefaultDeclaration",
	"ExportNamedDeclaration",
	"ExportAllDeclaration"
]), n = (e) => e ? e.type === "Identifier" ? e.name : e.id?.name ? e.id.name : null : null, r = (e = []) => {
	let r = [], i = null;
	return e.forEach((e, a) => {
		if (!t.has(e.type)) return;
		let o = {
			index: a,
			type: e.type,
			declarationType: e.declaration?.type ?? null,
			name: n(e.declaration)
		};
		r.push(o), e.type === "ExportDefaultDeclaration" && (i = o);
	}), {
		count: r.length,
		startIndex: r.length ? r[0].index : -1,
		endIndex: r.length ? r[r.length - 1].index : -1,
		defaultExport: i,
		items: r
	};
}, i = /* @__PURE__ */ new Set([
	"route",
	"get",
	"post",
	"put",
	"delete",
	"patch",
	"use"
]), a = (e = [], t = "program") => {
	let n = [];
	return e.forEach((e, r) => {
		if (e.type !== "ExpressionStatement") return;
		let a = e.expression;
		if (a?.type !== "CallExpression" || a.callee?.type !== "MemberExpression") return;
		let o = a.callee.property?.name ?? null;
		i.has(o) && n.push({
			index: r,
			scope: t,
			object: a.callee.object?.name ?? null,
			method: o,
			path: a.arguments?.[0]?.value ?? null
		});
	}), n;
}, o = (e) => e.type === "FunctionDeclaration" ? e : e.type === "ExportDefaultDeclaration" && e.declaration?.type === "FunctionDeclaration" ? e.declaration : null, s = (e = []) => {
	let t = [];
	return e.forEach((e, n) => {
		let r = o(e), i = r?.body?.body;
		if (!Array.isArray(i)) return;
		let s = r.id?.name ?? "anonymous", c = i.findIndex((e) => e.type === "ReturnStatement");
		t.push({
			name: s,
			programIndex: n,
			statementCount: i.length,
			returnIndex: c,
			routeCalls: a(i, `function:${s}`)
		});
	}), t;
}, c = {
	name: "ast-knowledge",
	version: "1.0.0"
}, l = (e) => {
	e && typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.ast ??= {}, globalThis.ks.ast.knowledge = {
		meta: c,
		analyzeAst: e
	});
}, u = (t) => {
	let n = t?.body ?? [], i = e(n), o = r(n), c = s(n), l = [...a(n, "program"), ...c.flatMap((e) => e.routeCalls)];
	return {
		summary: {
			sourceType: t?.sourceType ?? null,
			totalStatements: n.length,
			importCount: i.count,
			exportCount: o.count,
			functionBodyCount: c.length,
			variableCount: n.filter((e) => e.type === "VariableDeclaration").length,
			routeCallCount: l.length
		},
		imports: i,
		exports: o,
		functionBodies: c,
		routeCalls: l
	};
};
l(u);
export { u as analyzeAst, u as default };
