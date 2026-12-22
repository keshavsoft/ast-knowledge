let context = {};

const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },

    analyzeAstAction: () => {
        const astJson = JSON.parse(context.editors.astInput.get());
        const knowledge = window.ks.ast.knowledge.analyzeAst(astJson);
        context.editors.knowledgeOutput.set(JSON.stringify(knowledge, null, 2));
    },

    copyResultAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.knowledgeOutput.get(), matchElement);
    }
};

export default actions;
