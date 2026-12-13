import * as migration_20261212_224225_initial from './20261212_224225_initial';

export const migrations = [
  {
    up: migration_20261212_224225_initial.up,
    down: migration_20261212_224225_initial.down,
    name: '20261212_224225_initial'
  },
];
