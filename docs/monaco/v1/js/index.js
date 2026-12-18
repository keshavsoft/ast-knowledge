import '../../../../src/index.js';
import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import actions from './addListeners/actions.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v8/index.json' with {type: 'json'};

const start = async () => {
    const editorApi = await editors({ astJson: indexJson.templates.routesJson });
    addListeners({ editors: editorApi });
    actions.analyzeAstAction();
};

start();
