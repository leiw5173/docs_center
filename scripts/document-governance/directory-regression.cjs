const { loadCategories } = require('./categories.cjs');

const allLanguages = ['zh', 'en'];
const value = entry => entry ?? null;
const aliases = entries => [...(entries || [])].sort().join('\u001f');

function sourceInventory(nodes) {
    if (!Array.isArray(nodes)) throw Error('Preview source tree is unavailable');
    const sources = new Map();
    const pending = [...nodes];
    for (const node of pending) {
        if (!node.isDirectory && typeof node.path === 'string') {
            if (sources.has(node.path)) throw Error(`Duplicate preview source path: ${node.path}`);
            sources.set(node.path, githubSource(node.url));
        }
        pending.push(...(node.children || []));
    }
    return sources;
}

function githubSource(address) {
    if (!address) return null;
    const url = new URL(address);
    const parts = url.pathname.split('/').slice(1).map(part => decodeURIComponent(part));
    const repository = parts.slice(0, 2).join('/');
    if (url.protocol !== 'https:') return null;
    if (url.hostname === 'github.com' && parts[2] === 'blob') return `${repository}/${parts.slice(4).join('/')}`;
    if (url.hostname === 'raw.githubusercontent.com') return `${repository}/${parts.slice(3).join('/')}`;
    return null;
}

function verifyDirectory(config, actual, options) {
    const { children, navigation } = loadCategories(config);
    const {
        available, declared = {}, rootId, languages = allLanguages,
    } = options;
    const issues = [];
    const coverage = {};
    for (const language of languages) {
        const issue = (code, id, expected, observed) => issues.push({ language, code, id, expected, observed });
        if (!Array.isArray(actual[language]) || !(available?.[language] instanceof Map) || !children[language]) {
            throw Error(`Missing directory or source tree for ${language}`);
        }
        const expectedScope = rootId ? [navigation[language].get(rootId)] : children[language].get(null);
        if (expectedScope.includes(undefined)) throw Error(`Scope is missing from the reviewed directory: ${language}:${rootId}`);
        const has = binding => binding && available[binding.language]?.has(binding.sourcePath);
        const ready = binding => has(binding) || (binding && declared[binding.language]?.has(binding.sourcePath));

        function project(entry) {
            const projectedChildren = (children[language].get(entry.id) || []).map(project).filter(Boolean);
            const ownSource = Boolean(ready(entry.source) || ready(entry.overviewSource));
            const childSource = projectedChildren.some(child => child.readable);
            const visible = {
                'source-published': ownSource,
                'child-published': childSource,
                'source-or-child-published': ownSource || childSource,
            };
            if (entry.showWhen && !visible[entry.showWhen]) return null;
            return { ...entry, children: projectedChildren, readable: ownSource || childSource };
        }
        const expected = new Map();
        const actualIndex = new Map();
        const comparableSiblings = new Map();
        function indexExpected(entries, parent) {
            for (const [position, entry] of entries.entries()) {
                expected.set(entry.id, { entry, parent, position });
                for (const source of [entry.source, entry.overviewSource]) {
                    if (source && !has(source)) issue('missing-source', entry.id, source.sourcePath, null);
                    if (has(source)) {
                        const actualOrigin = available[source.language].get(source.sourcePath);
                        const expectedOrigin = `${source.repository}/${source.repositoryPath}`;
                        if (actualOrigin !== expectedOrigin) issue('wrong-source-origin', entry.id, expectedOrigin, actualOrigin);
                    }
                }
                indexExpected(entry.children, entry.id);
            }
        }
        function indexActual(entries, parent, index, reportParent) {
            for (const [position, entry] of entries.entries()) {
                const id = entry.navigationId;
                if (typeof id !== 'string' || !id.trim() || (entry.children !== undefined && !Array.isArray(entry.children))) {
                    throw Error(`Invalid preview navigation entry in ${language}`);
                }
                if (index.has(id) && (!rootId || !reportParent)) issue('duplicate-id', id, 1, 'multiple');
                if (reportParent && value(entry.parentId) !== parent) issue('inconsistent-parent', id, parent, value(entry.parentId));
                index.set(id, { entry, parent, position });
                indexActual(entry.children || [], id, index, reportParent);
            }
        }
        const projected = expectedScope.map(project).filter(Boolean);
        indexExpected(projected, rootId ? expectedScope[0].parentId : null);
        if (rootId) {
            const all = new Map();
            indexActual(actual[language], null, all, false);
            const root = all.get(rootId);
            if (root) indexActual([root.entry], root.parent, actualIndex, true);
            // A selected node reappearing elsewhere is an extra placement within the scope.
            for (const id of expected.keys()) {
                if (all.has(id) && !actualIndex.has(id)) {
                    issue('wrong-parent', id, expected.get(id).parent, all.get(id).parent);
                }
            }
        } else {
            indexActual(actual[language], null, actualIndex, true);
        }

        for (const [id, row] of expected) {
            const current = actualIndex.get(id);
            if (!current) {
                issue('missing-entry', id, row.parent, null);
                continue;
            }
            const entry = row.entry;
            const node = current.entry;
            if (row.parent === current.parent) {
                if (!comparableSiblings.has(row.parent)) comparableSiblings.set(row.parent, []);
                comparableSiblings.get(row.parent).push(id);
            }
            const fields = [
                ['wrong-title', entry.title, node.name],
                ['wrong-column', entry.column, node.columnId],
                ['wrong-language', language, node.language],
                ['wrong-parent', row.parent, current.parent],
                ['wrong-source', entry.source?.sourcePath, node.sourcePath],
                ['wrong-source-language', entry.source?.language, node.sourcePath ? (node.sourceLanguage || language) : null],
                ['wrong-overview', entry.overviewSource?.sourcePath, node.overviewSourcePath],
                ['wrong-kind', entry.kind !== 'article', Boolean(node.isDirectory || node.children?.length)],
                ['wrong-placement', entry.placement, node.placement],
                ['wrong-heading-link', Boolean(entry.headingLink), Boolean(node.headingLink)],
                ['wrong-navigation-only', Boolean(entry.navigationOnly), Boolean(node.navigationOnly)],
                ['wrong-old-node-ids', aliases(entry.legacyNavIds), aliases(node.legacyNavIds)],
                ['wrong-old-source-paths', aliases(entry.legacySourcePaths), aliases(node.legacySourcePaths)],
            ];
            for (const [code, expectedValue, actualValue] of fields) {
                if (value(expectedValue) !== value(actualValue)) issue(code, id, value(expectedValue), value(actualValue));
            }
        }
        for (const [id, row] of actualIndex) {
            if (!expected.has(id)) issue('unexpected-entry', id, null, row.parent);
        }
        for (const [parent, comparable] of comparableSiblings) {
            const observed = [...comparable].sort((left, right) => actualIndex.get(left).position - actualIndex.get(right).position);
            if (comparable.some((id, position) => id !== observed[position])) {
                issue('wrong-order', parent, comparable, observed);
            }
        }
        coverage[language] = { expected: expected.size, observed: actualIndex.size };
    }
    return { ok: issues.length === 0, coverage, issues };
}

async function githubDirectory(repository, revision, token, request = fetch) {
    if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repository || '') || !/^[a-f0-9]{40}$/.test(revision || '') || !token) {
        throw Error('Published directory check requires a GitHub repository, fixed commit and access token');
    }
    const url = `https://api.github.com/repos/${repository}/contents/document-center/categories.json?ref=${revision}`;
    const response = await request(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github.raw+json',
            'X-GitHub-Api-Version': '2022-11-28',
        },
        redirect: 'error',
        signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) throw Error(`GitHub directory unavailable at ${revision}: HTTP ${response.status}`);
    const config = await response.json();
    if (config.schemaVersion === 2) loadCategories(config);
    else if (config.schemaVersion !== 1 || !Array.isArray(config.categories) || !config.categories.length) {
        throw Error(`Unexpected directory schema at ${revision}`);
    }
    return config;
}

module.exports = { githubDirectory, sourceInventory, verifyDirectory };
