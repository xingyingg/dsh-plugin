#!/usr/bin/env node
/**
 * Regenerate market/index.json for this bundle from its git history.
 *
 * Run after tagging a release (`git tag -a v<version>`): it takes the commit the
 * tag points at, its committer time, the package's `engines.dsh`, and the
 * `origin` remote, and writes (or refreshes) this package's version record.
 * Existing versions are kept, and the entry's display fields are left alone.
 *
 * Usage:
 *   node tools/build-index.mjs            # tag v<package version>
 *   node tools/build-index.mjs --dry-run  # print the result, write nothing
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dryRun = process.argv.includes('--dry-run')

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
}

/** Turn a git remote into the https URL the index format requires. */
function httpsRemote(remote) {
  const scp = /^git@([^:]+):(.+)$/.exec(remote)
  if (scp !== null) return `https://${scp[1]}/${scp[2]}`.replace(/\.git$/, '')
  const ssh = /^ssh:\/\/git@([^/]+)\/(.+)$/.exec(remote)
  if (ssh !== null) return `https://${ssh[1]}/${ssh[2]}`.replace(/\.git$/, '')
  return remote.replace(/\.git$/, '')
}

const pkg = JSON.parse(readFileSync(`${root}/package.json`, 'utf8'))
const version = pkg.version
let commit
let committerIso
try {
  commit = git(['rev-parse', `v${version}^{commit}`])
  committerIso = git(['show', '-s', '--format=%cI', commit])
} catch (error) {
  console.error(`no v${version} tag; falling back to HEAD (${error.message.split('\n')[0]})`)
  commit = git(['rev-parse', 'HEAD'])
  committerIso = git(['show', '-s', '--format=%cI', commit])
}
const publishTimestamp = Math.floor(Date.parse(committerIso) / 1000)
if (!Number.isFinite(publishTimestamp)) throw new Error(`cannot read the commit time of ${commit}`)

const remote = httpsRemote(git(['remote', 'get-url', 'origin']))
const owner = httpsRemote(git(['remote', 'get-url', 'origin'])).replace('https://github.com/', '').split('/')[0]
const indexFile = `${root}/index.json`
const index = JSON.parse(readFileSync(indexFile, 'utf8'))

let plugin = index.plugins.find(entry => entry.name === pkg.name)
if (plugin === undefined) {
  plugin = { name: pkg.name, versions: [] }
  index.plugins.push(plugin)
}
plugin.repository = { url: remote }
plugin.homepage = `${remote}#readme`
// jsDelivr serves the repository contents, which keeps the icon usable both for
// HTTP indexes and for a git-hosted index that requires absolute icon URLs.
plugin.icon = `https://cdn.jsdelivr.net/gh/${owner}/${pkg.name}@main/icon.svg`
const engines = pkg.engines !== undefined && pkg.engines.dsh !== undefined
  ? { dsh: pkg.engines.dsh }
  : undefined
const record = {
  version,
  publishTimestamp,
  source: { type: 'git', url: remote, commit },
  ...(engines === undefined ? {} : { engines }),
}
plugin.versions = [
  record,
  ...plugin.versions.filter(existing => existing.version !== version),
].sort((left, right) => (left.version === right.version ? 0 : left.version < right.version ? 1 : -1))

const next = `${JSON.stringify(index, null, 2)}\n`
if (dryRun) {
  console.log(next)
  process.exit(0)
}
writeFileSync(indexFile, next)
console.log(`index.json: ${pkg.name}@${version} ${commit} ${remote} (${publishTimestamp})`)
