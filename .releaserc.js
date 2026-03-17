module.exports = {
  branches: ['main'],
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        releaseRules: [
          {
            type: 'build',
            release: 'patch',
          },
          {
            type: 'revert',
            release: 'patch',
          },
          {
            type: 'refactor',
            release: 'minor',
          },
        ],
      },
    ],
    '@semantic-release/release-notes-generator',
    '@semantic-release/changelog',
    '@semantic-release/git',
    '@semantic-release/github',
    [
      '@semantic-release/exec',
      {
        prepareCmd: 'docker build --tag cokoapps/icml:${nextRelease.version} .',
        publishCmd: 'docker push cokoapps/icml:${nextRelease.version}',
      },
    ],
  ],
}
