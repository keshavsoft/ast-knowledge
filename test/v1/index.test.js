import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import analyzeAst from "../../src/index.js";

const templatesDir = path.resolve("../json-api-builder-input/src/v8/source-of-truth/templates");

test("analyzes app.json AST knowledge", () => {
    const appAst = JSON.parse(fs.readFileSync(path.join(templatesDir, "app.json"), "utf8"));
    const knowledge = analyzeAst(appAst);

    assert.equal(knowledge.summary.importCount, 2);
    assert.equal(knowledge.summary.exportCount, 1);
    assert.equal(knowledge.summary.functionBodyCount, 0);
    assert.equal(knowledge.imports.startIndex, 0);
    assert.equal(knowledge.imports.endIndex, 1);
    assert.equal(knowledge.exports.defaultExport.index, 5);
    assert.equal(knowledge.exports.defaultExport.name, "app");
    assert.equal(knowledge.routeCalls.length, 1);
    assert.equal(knowledge.routeCalls[0].method, "use");
});

test("analyzes routes.estree.json AST knowledge", () => {
    const routesAst = JSON.parse(fs.readFileSync(path.join(templatesDir, "routes.estree.json"), "utf8"));
    const knowledge = analyzeAst(routesAst);

    assert.equal(knowledge.summary.importCount, 1);
    assert.equal(knowledge.summary.exportCount, 1);
    assert.equal(knowledge.summary.functionBodyCount, 1);
    assert.equal(knowledge.imports.startIndex, 0);
    assert.equal(knowledge.imports.endIndex, 0);
    assert.equal(knowledge.exports.defaultExport.declarationType, "FunctionDeclaration");
    assert.equal(knowledge.functionBodies[0].name, "routes");
    assert.equal(knowledge.functionBodies[0].returnIndex, 1);
});
