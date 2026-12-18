# ast-knowledge

Pure ESTree AST analyzer returning a structured knowledge JSON (`summary`, `imports`, `exports`, `functionBodies`, and `routeCalls`).

## Usage

```js
import analyzeAst from "ast-knowledge";

const knowledge = analyzeAst(astJson);
console.log(knowledge);
```
# ast-knowledge
