import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (knowledgeJson = {}) => {
    const editor = new MonacoEditor({
        elementId: 'knowledgeOutputEditorId',
        language: 'json',
        value: JSON.stringify(knowledgeJson, null, 2)
    });

    return editor.initialize();
};

export default startFunc;
