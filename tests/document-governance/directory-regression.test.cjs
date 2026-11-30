const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { githubDirectory, sourceInventory, verifyDirectory } = require('../../scripts/document-governance/directory-regression.cjs');
const { backendPreview } = require('../../scripts/document-governance/run.cjs');

const repository = 'example/governance';
const revision = 'a'.repeat(40);
const businessRevision = 'b'.repeat(40);
const language = 'zh';

function fixture() {
    const config = {
        schemaVersion: 2, registrationMode: 'directory', verifiedOn: '2026-11-30',
        governanceRepository: repository,
        legacyRegistrationTargets: [{ id: 'os', column: 'os', path: ['操作系统'] }],
        overviewLabel: { zh: '概述', en: 'Overview' },
        startPage: { zh: { showTitle: false, quickStartLabel: '快速开始', productSelectionLabel: '产品选型' }, en: { shortcuts: [] } },
        sourceExclusions: [],
        nodes: [
            { id: 'start', columnId: 'start', locales: {
                zh: { title: '开始', parentId: null, position: 1, kind: 'start' },
                en: { title: 'Start', parentId: null, position: 1, kind: 'start' },
            } },
            { id: 'os', columnId: 'os', locales: {
                zh: { title: '操作系统', parentId: null, position: 2, kind: 'directory' },
                en: { title: 'Operating Systems', parentId: null, position: 2, kind: 'directory' },
            } },
            ...['guide', 'faq'].map((name, index) => ({
                id: 'os/' + name, columnId: 'os',
                locales: {
                    zh: {
                        title: name, parentId: 'os', position: index + 1, kind: 'article',
                        source: { language: 'zh', repository: 'example/docs', repositoryPath: `zh/${name}.md`, sourcePath: `os-docs/${name}.md` },
                        legacyNavIds: ['legacy-' + name],
                    },
                    en: { title: name, parentId: 'os', position: index + 1, kind: 'article', showWhen: 'source-published' },
                },
            })),
        ],
    };
    const actual = {
        zh: [
            { navigationId: 'start', columnId: 'start', name: '开始', language: 'zh', isDirectory: true },
            { navigationId: 'os', columnId: 'os', name: '操作系统', language: 'zh', isDirectory: true, children: [
                { navigationId: 'os/guide', parentId: 'os', columnId: 'os', language: 'zh', name: 'guide', sourcePath: 'os-docs/guide.md', legacyNavIds: ['legacy-guide'] },
                { navigationId: 'os/faq', parentId: 'os', columnId: 'os', language: 'zh', name: 'faq', sourcePath: 'os-docs/faq.md', legacyNavIds: ['legacy-faq'] },
            ] },
        ],
        en: [
            { navigationId: 'start', columnId: 'start', name: 'Start', language: 'en', isDirectory: true },
            { navigationId: 'os', columnId: 'os', name: 'Operating Systems', language: 'en', isDirectory: true },
        ],
    };
    const sources = ['index', 'guide', 'faq'].map(name => ({
        path: `os-docs/${name}.md`, url: `https://github.com/example/docs/blob/${businessRevision}/zh/${name}.md`,
    }));
    return { config, actual, sources, available: { zh: sourceInventory(sources), en: new Map() } };
}

test('directory comparison verifies both languages and rejects same-count replacements and reordering', () => {
    const { config, actual, available } = fixture();
    assert.deepEqual(verifyDirectory(config, actual, { available }), {
        ok: true, coverage: { zh: { expected: 4, observed: 4 }, en: { expected: 2, observed: 2 } }, issues: [],
    });
    actual.zh[1].children.reverse();
    assert.ok(verifyDirectory(config, actual, { available }).issues.some(issue => issue.code === 'wrong-order'));
    actual.zh[1].children[0].navigationId = 'os/unapproved';
    const { issues, ok } = verifyDirectory(config, actual, { available });
    assert.equal(ok, false);
    assert.deepEqual(issues.map(issue => issue.code).sort(), ['missing-entry', 'unexpected-entry']);
});

test('directory comparison detects duplicate IDs, old-link changes and wrong source repository', () => {
    const { config, actual, available } = fixture();
    actual.zh[1].children.push({ ...actual.zh[1].children[0], legacyNavIds: [] });
    available.zh.set('os-docs/faq.md', 'example/other/zh/faq.md');
    const codes = verifyDirectory(config, actual, { available }).issues.map(issue => issue.code);
    for (const expected of ['duplicate-id', 'wrong-old-node-ids', 'wrong-source-origin']) assert.ok(codes.includes(expected));
});

test('conditional English entries cannot use Chinese fallback or hide a declared English source', () => {
    const { config, actual, available } = fixture();
    const guide = config.nodes.find(node => node.id === 'os/guide');
    const english = { ...actual.zh[1].children[0], language: 'en', sourceLanguage: 'zh' };
    actual.en[1].children = [english];
    assert.ok(verifyDirectory(config, actual, { available }).issues.some(issue => issue.code === 'unexpected-entry'));
    guide.locales.en.source = {
        language: 'en', repository: 'example/docs', repositoryPath: 'en/guide.md', sourcePath: 'os-docs/guide.md',
    };
    const declared = { en: new Set(['os-docs/guide.md']) };
    const failures = verifyDirectory(config, actual, { available, declared }).issues.map(issue => issue.code);
    assert.ok(failures.includes('missing-source'));
    assert.ok(failures.includes('wrong-source-language'));
    english.sourceLanguage = 'en';
    english.legacyNavIds = [];
    available.en.set('os-docs/guide.md', 'example/docs/en/guide.md');
    assert.equal(verifyDirectory(config, actual, { available, declared }).ok, true);
});

test('GitHub directory fetch uses the candidate SHA and fails closed on a missing file', async () => {
    const { config } = fixture();
    const fetchGithub = async (url, options) => {
        assert.equal(url, `https://api.github.com/repos/${repository}/contents/document-center/categories.json?ref=${revision}`);
        assert.equal(options.redirect, 'error');
        assert.equal(options.headers.Accept, 'application/vnd.github.raw+json');
        return Response.json(config);
    };
    assert.deepEqual(await githubDirectory(repository, revision, 'fixture-only', fetchGithub), config);
    await assert.rejects(githubDirectory(repository, revision, 'fixture-only', async () =>
        new Response('', { status: 404 })), /GitHub directory unavailable.*HTTP 404/);
    await assert.rejects(githubDirectory(repository, 'main', 'fixture-only', fetchGithub), /fixed commit/);
});

test('backend preview compares the GitHub directory and stops before marking a mismatched preview ready', async t => {
    const { config, actual, sources } = fixture();
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'directory-preview-gate-'));
    const savedFetch = global.fetch;
    const savedArgv = process.argv;
    const environment = {
        GH_TOKEN: 'fixture-only', GITHUB_REPOSITORY: repository, GITHUB_EVENT_PATH: path.join(folder, 'event.json'),
        DOCUMENT_PREVIEW_MODE: 'shared', DOCUMENT_PREVIEW_URL: 'https://preview.example', DOCUMENT_PREVIEW_TOKEN: 'fixture-only',
        GITHUB_OUTPUT: path.join(folder, 'github-output.txt'),
    };
    const saved = Object.fromEntries(Object.keys(environment).map(key => [key, process.env[key]]));
    Object.assign(process.env, environment);
    process.argv = ['node', 'run.cjs', 'backend-preview', '--output', path.join(folder, 'preview.zip')];
    t.after(() => {
        Object.assign(process.env, Object.fromEntries(Object.entries(saved).filter(([, value]) => value !== undefined)));
        for (const key of Object.keys(saved)) if (saved[key] === undefined) delete process.env[key];
        global.fetch = savedFetch;
        process.argv = savedArgv;
        fs.rmSync(folder, { recursive: true, force: true });
    });

    fs.writeFileSync(environment.GITHUB_EVENT_PATH, JSON.stringify({
        pull_request: { head: { repo: { full_name: repository }, sha: revision, ref: 'document-release/zh/g-' + 'c'.repeat(20) } },
    }));
    const scope = {
        repoId: 'docs', commit: businessRevision, language, prefix: 'os-docs',
        documents: [{ path: 'zh/index.md', references: ['docs/zh/guide.md', 'docs/zh/faq.md'] },
            { path: 'zh/guide.md', title: 'guide' }, { path: 'zh/faq.md', title: 'faq' }],
    };
    const manifest = { language, scopes: [scope] };
    const digest = createHash('sha256').update(JSON.stringify(manifest)).digest('hex');
    const siteUrl = `https://preview.example/community/document?lang=zh&preview=${digest}`;
    actual.zh[1].children.reverse();
    let requestsForDirectory = 0;
    global.fetch = async (address, options) => {
        const url = new URL(address);
        if (url.hostname === 'api.github.com') {
            assert.equal(url.searchParams.get('ref'), revision);
            if (url.pathname.endsWith('/document-center/categories.json')) {
                requestsForDirectory++;
                return Response.json(config);
            }
            assert.match(url.pathname, /\/releases\/zh\/g-c+\.json$/);
            return Response.json({ content: Buffer.from(JSON.stringify(manifest)).toString('base64') });
        }
        if (options?.method === 'POST') return new Response('archive', {
            headers: { 'content-type': 'application/zip', 'x-document-preview-url': siteUrl },
        });
        if (url.href === siteUrl) return new Response('<div id="app"></div>', { headers: { 'content-type': 'text/html' } });
        if (url.pathname.endsWith('/preview-context')) return Response.json({ data: { digest, scopes: [scope] } });
        if (url.pathname.endsWith('/get-doc-tree')) {
            return Response.json({ data: url.searchParams.get('language') === 'zh' ? sources : [] });
        }
        if (url.pathname.endsWith('/get-navigation-tree')) {
            assert.equal(url.searchParams.get('presentation'), 'portal');
            return Response.json({ data: actual.zh });
        }
        throw Error('Unexpected test request ' + url.pathname);
    };
    await assert.rejects(backendPreview(), /GitHub 固定配置不一致.*wrong-order/);
    assert.equal(requestsForDirectory, 1);
    assert.equal(fs.existsSync(environment.GITHUB_OUTPUT), false);
    const report = JSON.parse(fs.readFileSync(path.join(folder, 'directory-zh.json')));
    assert.equal(report.githubCommit, revision);
    assert.equal(report.ok, false);
});
