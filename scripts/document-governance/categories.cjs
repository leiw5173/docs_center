const catalog = require('../../document-center/categories.json');

const languages = ['zh', 'en'];
const nodeKinds = new Set(['start', 'directory', 'article']);
const visibilityRules = new Set(['source-published', 'child-published', 'source-or-child-published']);
const shortcutRules = new Set(['target-visible', 'same-language-source-published']);
const label = target => target.path.join(' / ');
const isText = value => typeof value === 'string' && value.trim() !== '' && !/[\x00-\x1f]/.test(value);
const isRepository = value => typeof value === 'string' && /^[\w-]+\/[\w-][\w.-]*$/.test(value);
const isColumn = value => typeof value === 'string' && /^[\w-]+$/.test(value);
const isPath = value => isText(value) && !/[\\?#]/.test(value) &&
    value.split('/').every(part => part && part !== '.' && part !== '..');
const belongsToColumn = (id, column) => id === column || id.startsWith(`${column}/`);

function verifySource(source, context) {
    if (!source || !languages.includes(source.language) || !isRepository(source.repository) ||
        !isPath(source.repositoryPath) || !source.repositoryPath.startsWith(`${source.language}/`) ||
        !source.repositoryPath.endsWith('.md') || !isPath(source.sourcePath) || !source.sourcePath.endsWith('.md') ||
        (source.githubRevision !== undefined && !/^[a-f0-9]{40}$/.test(source.githubRevision))) {
        throw Error(`Invalid Markdown source for ${context}`);
    }
}

function verifyTargets(targets, context) {
    const ids = new Set();
    const labels = new Set();
    if (!Array.isArray(targets) || !targets.length) throw Error(`Missing ${context} targets`);
    for (const { id, column, path } of targets) {
        if (!isColumn(column) || !isPath(id) || !/^[\w/-]+$/.test(id) ||
            id.length > 256 || !belongsToColumn(id, column) ||
            !Array.isArray(path) || path.length < 1 || path.length > 2 ||
            path.some(part => !isText(part) || part.length > 100 || part.includes(' / ') || part.includes('|'))) {
            throw Error(`Invalid ${context} registration target: ${id}`);
        }
        const name = path.join(' / ');
        if (ids.has(id) || labels.has(name)) throw Error(`Duplicate ${context} registration target: ${name}`);
        ids.add(id);
        labels.add(name);
    }
}

function loadCategories(config) {
    if (config.schemaVersion !== 2 || !Array.isArray(config.nodes) || !config.nodes.length ||
        !isRepository(config.governanceRepository) || !/^\d{4}-\d{2}-\d{2}$/.test(config.verifiedOn) ||
        !['legacy', 'directory'].includes(config.registrationMode)) {
        throw Error('Missing or invalid developer document directory');
    }
    verifyTargets(config.legacyRegistrationTargets, 'legacy');
    if (!Array.isArray(config.sourceExclusions)) throw Error('Missing directory source exclusions');
    for (const rule of config.sourceExclusions) {
        if (!languages.includes(rule.locale) || !languages.includes(rule.sourceLanguage) ||
            rule.locale === rule.sourceLanguage || typeof rule.sourcePathPrefix !== 'string' ||
            !rule.sourcePathPrefix.endsWith('/') || !isPath(rule.sourcePathPrefix.slice(0, -1))) {
            throw Error('Invalid directory source exclusion');
        }
    }

    const ids = new Set();
    const navigation = Object.fromEntries(languages.map(language => [language, new Map()]));
    for (const node of config.nodes) {
        if (!isPath(node.id) || ids.has(node.id) || !isColumn(node.columnId) ||
            !belongsToColumn(node.id, node.columnId)) {
            throw Error(`Invalid or duplicate directory ID: ${node.id}`);
        }
        ids.add(node.id);
        const locales = Object.entries(node.locales || {});
        if (!locales.length) throw Error(`Missing directory locale for ${node.id}`);
        for (const [language, entry] of locales) {
            const context = `${language}:${node.id}`;
            if (!languages.includes(language) || !isText(entry.title) ||
                !nodeKinds.has(entry.kind) || !Number.isSafeInteger(entry.position) || entry.position < 1 ||
                (entry.parentId !== null && !isPath(entry.parentId)) ||
                (entry.kind === 'start' && (node.id !== 'start' || entry.parentId !== null)) ||
                (entry.parentId === null && (node.id !== node.columnId || entry.kind === 'article')) ||
                (entry.showWhen !== undefined && !visibilityRules.has(entry.showWhen)) ||
                (entry.titleFromSource !== undefined && typeof entry.titleFromSource !== 'boolean') ||
                (entry.overviewSource && (entry.parentId !== null || entry.kind !== 'directory'))) {
                throw Error(`Invalid directory placement: ${context}`);
            }
            for (const source of [entry.source, entry.overviewSource]) {
                if (source === undefined) continue;
                verifySource(source, context);
                if ((entry.showWhen && source.language !== language) ||
                    config.sourceExclusions.some(rule => rule.locale === language &&
                        rule.sourceLanguage === source.language && source.sourcePath.startsWith(rule.sourcePathPrefix))) {
                    throw Error(`Directory placement exposes an excluded source: ${context}`);
                }
            }
            if (entry.titleFromSource && !entry.source && entry.showWhen !== 'source-published') {
                throw Error(`Missing title source for ${context}`);
            }
            const index = navigation[language];
            index.set(node.id, { ...entry, id: node.id, column: node.columnId });
        }
    }

    const children = {};
    for (const language of languages) {
        const index = navigation[language];
        const byParent = new Map();
        for (const entry of index.values()) {
            const parent = index.get(entry.parentId);
            if (entry.parentId !== null && (!parent || parent.column !== entry.column || parent.kind !== 'directory')) {
                throw Error(`Invalid directory parent for ${language}:${entry.id}`);
            }
            if (!byParent.has(entry.parentId)) byParent.set(entry.parentId, []);
            byParent.get(entry.parentId).push(entry);
        }
        for (const [parentId, siblings] of byParent) {
            siblings.sort((left, right) => left.position - right.position);
            if (siblings.some((entry, index) => entry.position !== index + 1)) {
                throw Error(`Invalid sibling order for ${language}:${parentId ?? 'root'}`);
            }
        }
        const roots = byParent.get(null) || [];
        const reachable = [...roots];
        for (const entry of reachable) reachable.push(...(byParent.get(entry.id) || []));
        if (!isText(config.overviewLabel?.[language]) || !roots.some(entry => entry.kind === 'start') ||
            reachable.length !== index.size) throw Error(`Missing root or disconnected directory in ${language}`);
        children[language] = byParent;
    }

    const start = config.startPage;
    if (typeof start?.zh?.showTitle !== 'boolean' || !isText(start.zh.quickStartLabel) ||
        !isText(start.zh.productSelectionLabel) || !Array.isArray(start.en?.shortcuts)) {
        throw Error('Invalid start page settings');
    }
    const shortcutIds = new Set();
    for (const shortcut of start.en.shortcuts) {
        if (!isText(shortcut.id) || shortcutIds.has(shortcut.id) ||
            !navigation.en.has(shortcut.targetId) || !shortcutRules.has(shortcut.showWhen)) {
            throw Error(`Invalid English start shortcut: ${shortcut.id}`);
        }
        shortcutIds.add(shortcut.id);
    }

    const directoryTargets = [];
    for (const root of children.zh.get(null)) {
        if (root.kind !== 'directory' || root.showWhen) continue;
        directoryTargets.push({ id: root.id, column: root.column, path: [root.title] });
        for (const entry of children.zh.get(root.id) || []) {
            if (entry.kind === 'directory' && !entry.showWhen &&
                (entry.source || entry.overviewSource || children.zh.has(entry.id))) {
                directoryTargets.push({ id: entry.id, column: root.column, path: [root.title, entry.title] });
            }
        }
    }
    verifyTargets(directoryTargets, 'directory');
    const activeTargets = config.registrationMode === 'legacy' ? config.legacyRegistrationTargets : directoryTargets;
    const supportedColumns = new Set([...config.legacyRegistrationTargets, ...activeTargets].map(target => target.column));
    return { children, navigation, directoryTargets, activeTargets, supportedColumns };
}

module.exports = { ...loadCategories(catalog), catalog, label, loadCategories };
