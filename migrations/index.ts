import * as migration_20261212_224225_initial from './20261212_224225_initial';
import * as migration_20261213_031931_organization_logo from './20261213_031931_organization_logo';

export const migrations = [
  {
    up: migration_20261212_224225_initial.up,
    down: migration_20261212_224225_initial.down,
    name: '20261212_224225_initial',
  },
  {
    up: migration_20261213_031931_organization_logo.up,
    down: migration_20261213_031931_organization_logo.down,
    name: '20261213_031931_organization_logo'
  },
];
