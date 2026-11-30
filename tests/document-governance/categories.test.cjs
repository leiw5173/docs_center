const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const MarkdownIt = require('markdown-it');
const { activeTargets, catalog, children, directoryTargets, label, loadCategories, navigation } =
    require('../../scripts/document-governance/categories.cjs');

const root = path.resolve(__dirname, '../..');

test('new registration form lists canonical two-level categories in reviewed order', () => {
    const script = path.join(root, 'scripts/document-governance/sync-registration.cjs');
    const output = execFileSync(process.execPath, [script, '--directory-form'], { encoding: 'utf8' });
    const field = yaml.load(output).body.find(item => item.id === 'category');
    assert.deepEqual(field.attributes.options, directoryTargets.map(label));
    assert.deepEqual(directoryTargets.filter(item => item.column === 'os').map(label), [
        '操作系统',
        '操作系统 / Bianbu',
        '操作系统 / Buildroot',
        '操作系统 / OpenHarmony',
        '操作系统 / OpenWrt',
        '操作系统 / 其他生态系统',
    ]);
    assert.ok(field.attributes.options.includes('AI Computer 专题 / 基础 SDK'));
    assert.ok(field.attributes.options.includes('AI Robot 专题 / K3'));
    assert.ok(directoryTargets.every(target => target.path.length <= 2));
    assert.ok(!field.attributes.options.includes('开始'));
    assert.ok(!field.attributes.options.includes('软件栈 / 概述'));
});

test('active registration keeps the existing placement contract during the directory trial', () => {
    const legacy = loadCategories({ ...catalog, registrationMode: 'legacy' });
    assert.deepEqual(legacy.activeTargets, catalog.legacyRegistrationTargets);
    assert.ok(legacy.supportedColumns.has('cases'));
    assert.ok(!legacy.supportedColumns.has('teaching'));
    const directory = loadCategories({ ...catalog, registrationMode: 'directory' });
    assert.deepEqual(directory.activeTargets, directoryTargets);
    assert.ok(directory.supportedColumns.has('teaching'));
    assert.ok(directory.supportedColumns.has('cases'));
    assert.deepEqual(activeTargets, catalog.registrationMode === 'legacy' ? legacy.activeTargets : directory.activeTargets);
});

test('conditional English entries require their own language source', () => {
    const root = navigation.en.get('teaching');
    assert.equal(root.showWhen, 'child-published');
    assert.ok(children.en.get(root.id).every(entry => entry.showWhen === 'source-published'));
    const shortcut = catalog.startPage.en.shortcuts.find(entry => entry.id === 'get-started');
    assert.deepEqual(shortcut, { id: 'get-started', targetId: 'teaching', showWhen: 'target-visible' });
    const ubuntu = catalog.startPage.en.shortcuts.find(entry => entry.id === 'ubuntu');
    assert.equal(ubuntu.showWhen, 'same-language-source-published');
    const technicalTopics = [...navigation.en.values()].find(entry => entry.title === 'Technical Topics');
    const pendingTopics = children.en.get(technicalTopics.id).filter(entry => entry.titleFromSource);
    assert.ok(pendingTopics.length > 0);
    assert.ok(pendingTopics.every(entry => entry.showWhen === 'source-published' && entry.titleFromSource));

    const changed = structuredClone(catalog);
    const topic = changed.nodes.find(node => node.id === pendingTopics[0].id);
    topic.locales.en.source = topic.locales.zh.source;
    assert.throws(() => loadCategories(changed), /exposes an excluded source/);
});

test('GitHub titles preserve each document identity, including genuinely identical headings', () => {
    const series = [...navigation.en.values()].find(entry => entry.title === 'K1 Series');
    const products = children.en.get(series.id).filter(entry => entry.titleFromSource);
    assert.ok(products.some(entry => entry.title === 'K1 MUSE Pi Pro Brief'));
    assert.equal(new Set(products.map(entry => entry.title)).size, products.length);
    const buildroot = [...navigation.en.values()].find(entry => entry.title === 'Buildroot');
    const introductions = children.en.get(buildroot.id).filter(entry => entry.title === 'Introduction');
    assert.equal(introductions.length, 2);
    assert.equal(new Set(introductions.map(entry => entry.id)).size, 2);
    assert.ok(introductions.every(entry => entry.titleFromSource));
});

test('catalog validation blocks ambiguous order and orphaned placements', () => {
    const changed = structuredClone(catalog);
    const openWrt = changed.nodes.find(node => node.locales.zh?.title === 'OpenWrt');
    const originalParent = openWrt.locales.zh.parentId;
    openWrt.locales.zh.parentId = 'unknown';
    assert.throws(() => loadCategories(changed), /Invalid directory parent/);
    openWrt.locales.zh.parentId = originalParent;
    openWrt.locales.zh.position = 1;
    assert.throws(() => loadCategories(changed), /Invalid sibling order/);
});

test('Quick Start overview points at the approved repository Markdown', () => {
    const source = navigation.zh.get('teaching').overviewSource;
    assert.equal(source.repository, catalog.governanceRepository);
    const page = fs.readFileSync(path.join(root, source.repositoryPath), 'utf8');
    for (const group of children.zh.get('teaching')) assert.ok(page.includes(`## ${group.title}`));
});

test('human catalog keeps the bilingual directory and collapses its linked top-level sections', () => {
    const doc = fs.readFileSync(path.join(root, 'docs/category-catalog.md'), 'utf8');
    assert.deepEqual(doc.match(/^#+ .+$/gm), ['# 文档中心目录表', '## 中文', '## English']);
    const rendered = new MarkdownIt({ html: true }).parse(doc, {});
    const sections = ['zh', 'en'].flatMap(lang => children[lang].get(null).filter(entry => children[lang].has(entry.id)));
    const listItems = rendered.filter(token => token.type === 'list_item_open').length;
    assert.equal(doc.match(/^<details>$/gm).length, sections.length);
    assert.equal(doc.match(/^<summary>/gm).length, sections.length);
    assert.equal(listItems + sections.length, navigation.zh.size + navigation.en.size);
    assert.match(doc, /<summary><a href="\.\.\/zh\/teaching\.md">快速上手<\/a><\/summary>/);
    assert.match(doc, /\[Bianbu\]\(https:\/\/github\.com\/spacemit-com\/docs-bianbu\/blob\/main\/zh\/root_overview\.md\)/);
    assert.match(doc, /\[使用手册\]\(https:\/\/github\.com\/spacemit-com\/docs-tool\/tree\/main\/zh\/user_guide\)/);
    assert.match(doc, /^<summary>Get Started（待至少一个下级文档发布）<\/summary>$/m);
    assert.match(doc, /\/docs-ai\/blob\/[a-f0-9]{40}\/zh\/application_tools\/langchain\.md\)（历史版本）/);
});
