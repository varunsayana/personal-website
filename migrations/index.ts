import * as migration_20261212_224225_initial from './20261212_224225_initial';
import * as migration_20261213_031931_organization_logo from './20261213_031931_organization_logo';
import * as migration_20261221_185858_experience_links from './20261221_185858_experience_links';
import * as migration_20261221_194835_project_resources from './20261221_194835_project_resources';

export const migrations = [
  {
    up: migration_20261212_224225_initial.up,
    down: migration_20261212_224225_initial.down,
    name: '20261212_224225_initial',
  },
  {
    up: migration_20261213_031931_organization_logo.up,
    down: migration_20261213_031931_organization_logo.down,
    name: '20261213_031931_organization_logo',
  },
  {
    up: migration_20261221_185858_experience_links.up,
    down: migration_20261221_185858_experience_links.down,
    name: '20261221_185858_experience_links',
  },
  {
    up: migration_20261221_194835_project_resources.up,
    down: migration_20261221_194835_project_resources.down,
    name: '20261221_194835_project_resources'
  },
];
