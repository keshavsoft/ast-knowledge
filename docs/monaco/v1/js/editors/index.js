import leftEditor from './left/index.js';
import rightEditor from './right/index.js';

const wrapEditor = (instance) => ({
    instance,
    get: () => instance.getValue(),
    set: (value) => instance.setValue(value ?? '')
});

const startFunc = async ({ astJson = {}, knowledgeJson = {} } = {}) => {
    const [astInstance, knowledgeInstance] = await Promise.all([
        leftEditor(astJson),
        rightEditor(knowledgeJson)
    ]);

    return {
        astInput: wrapEditor(astInstance),
        knowledgeOutput: wrapEditor(knowledgeInstance)
    };
};

export default startFunc;
