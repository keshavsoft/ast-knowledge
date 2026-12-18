import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (astJson = {}) => {
    const editor = new MonacoEditor({
        elementId: 'astInputEditorId',
        language: 'json',
        value: JSON.stringify(astJson, null, 2)
    });

    return editor.initialize();
};

export default startFunc;
