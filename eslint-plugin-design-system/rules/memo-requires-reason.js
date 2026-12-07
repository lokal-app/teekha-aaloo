// Manual memoization needs a stated reason (§A10 #13). React Compiler memoizes automatically, so a
// useMemo / useCallback / memo call is allowed only with a `// MEMO: <reason>` comment on the line
// directly above it.

const MEMO_CALLS = new Set(['useMemo', 'useCallback', 'memo']);
const REASON = /^\s*MEMO:\s*\S/;

function calledName(callee) {
  if (callee.type === 'Identifier') return callee.name;
  if (
    callee.type === 'MemberExpression' &&
    !callee.computed &&
    callee.object.type === 'Identifier' &&
    callee.object.name === 'React' &&
    callee.property.type === 'Identifier'
  ) {
    return callee.property.name;
  }
  return null;
}

module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'useMemo / useCallback / memo need a `// MEMO: <reason>` comment (§A10 #13)',
    },
    schema: [],
  },
  create(context) {
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    const reasonLines = new Set(
      sourceCode
        .getAllComments()
        .filter((comment) => REASON.test(comment.value))
        .map((comment) => comment.loc.end.line),
    );
    return {
      CallExpression(node) {
        const name = calledName(node.callee);
        if (!name || !MEMO_CALLS.has(name)) return;
        if (reasonLines.has(node.loc.start.line - 1)) return;
        context.report({
          node: node.callee,
          message: `${name}: React Compiler memoizes automatically. Remove it, or add a \`// MEMO: <reason>\` comment on the line above — (a) the compiler skipped this code, (b) a measured performance problem, or (c) an API that needs a stable identity (§A10 #13).`,
        });
      },
    };
  },
};
