import test from "node:test";
import builderInput from "json-api-builder-input";
import analyzeAst from "../../src/index.js";

test("logs AST knowledge for appJson, routesJson, and endPointsJson", () => {
    const { appJson, routesJson, endPointsJson } = builderInput.templates;

    console.log("appJson knowledge:\n", JSON.stringify(analyzeAst(appJson), null, 2));
    console.log("routesJson knowledge:\n", JSON.stringify(analyzeAst(routesJson), null, 2));
    console.log("endPointsJson knowledge:\n", JSON.stringify(analyzeAst(endPointsJson), null, 2));
});
