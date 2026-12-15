const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

test('Backend server file exists', () => {
    assert.ok(
        fs.existsSync('./server/server.js'),
        'Backend server file is missing'
    );
});

test('Frontend package.json exists', () => {
    assert.ok(
        fs.existsSync('./client/package.json'),
        'Frontend package.json is missing'
    );
});

test('Frontend build script exists', () => {
    const packageJson = require('../client/package.json');

    assert.ok(
        packageJson.scripts.build,
        'Frontend build script is missing'
    );
});

test('Root package.json exists', () => {
    assert.ok(fs.existsSync('./package.json'));
});

test('Dependencies lock files exist', () => {
    assert.ok(fs.existsSync('./package-lock.json'));
    assert.ok(fs.existsSync('./client/package-lock.json'));
});