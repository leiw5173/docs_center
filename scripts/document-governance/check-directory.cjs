const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { verifyDirectory } = require('./directory-regression.cjs');

const [folder, reportFile] = process.argv.slice(2);
if (!folder) throw Error('Use PILOT_DIRECTORY [REPORT_JSON]');
const read = file => JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));
const pilot = read('pilot.json');
const catalog = fs.readFileSync(path.join(folder, 'catalog.json'));
if (!pilot.previewOnly || !/^[a-f0-9]{40}$/.test(pilot.catalogCommit || '') ||
    createHash('sha256').update(catalog).digest('hex') !== pilot.catalogSha256) {
    throw Error('Pilot directory is not bound to the fixed catalog fingerprint');
}
const available = {};
for (const language of ['zh', 'en']) {
    const { scope } = pilot.languages[language];
    if (scope.language !== language || scope.commit !== pilot.businessCommit ||
        !Array.isArray(scope.documents) || !scope.documents.length) throw Error(`Invalid pilot source scope: ${language}`);
    available[language] = new Map(scope.documents.map(document => [
        `${scope.prefix}/${document.path.slice(language.length + 1)}`,
        `${scope.repository}/${document.path}`,
    ]));
}
const result = verifyDirectory(JSON.parse(catalog), read('navigation.json'), { rootId: pilot.rootId, available });
const json = JSON.stringify(result, null, 2) + '\n';
if (reportFile) fs.writeFileSync(reportFile, json);
process.stdout.write(json);
if (!result.ok) process.exitCode = 1;
