module.exports = {
  forbidden: [
    {
      name: 'no-circular-dependencies',
      severity: 'error',
      comment: 'Circular dependencies are prohibited.',
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: 'no-unresolved-imports',
      severity: 'error',
      from: {},
      to: {
        couldNotResolve: true,
      },
    },
    {
      name: 'shared-must-be-independent',
      severity: 'error',
      comment: 'Shared cannot depend on app, features, or widgets.',
      from: {
        path: '^src/shared/',
      },
      to: {
        path: '^src/(app|features|widgets)/',
      },
    },
    {
      name: 'features-cannot-import-app',
      severity: 'error',
      from: {
        path: '^src/features/',
      },
      to: {
        path: '^src/app/',
      },
    },
    {
      name: 'no-cross-feature-imports',
      severity: 'error',
      comment: 'Features must remain independent.',
      from: {
        path: '^src/features/([^/]+)/',
      },
      to: {
        path: '^src/features/[^/]+/',
        pathNot: '^src/features/$1/',
      },
    },
    {
      name: 'no-feature-deep-imports',
      severity: 'error',
      comment: 'Use the public API of each feature.',
      from: {
        path: '^src/app/',
      },
      to: {
        path: '^src/features/[^/]+/',
        pathNot: '^src/features/[^/]+/index\\.(ts|tsx)$',
      },
    },
    {
      name: 'features-cannot-import-widgets',
      severity: 'error',
      comment: 'Features must stay independent of widgets.',
      from: {
        path: '^src/features/',
      },
      to: {
        path: '^src/widgets/',
      },
    },
    {
      name: 'widgets-cannot-import-app',
      severity: 'error',
      comment: 'Widgets must not import the app layer.',
      from: {
        path: '^src/widgets/',
      },
      to: {
        path: '^src/app/',
      },
    },
    {
      name: 'no-cross-widget-imports',
      severity: 'error',
      comment: 'Widgets must not import each other.',
      from: {
        path: '^src/widgets/([^/]+)/',
      },
      to: {
        path: '^src/widgets/[^/]+/',
        pathNot: '^src/widgets/$1/',
      },
    },
    {
      name: 'no-widget-deep-imports',
      severity: 'error',
      comment: 'Use the public API of each widget.',
      from: {
        path: '^src/app/',
      },
      to: {
        path: '^src/widgets/[^/]+/',
        pathNot: '^src/widgets/[^/]+/index\\.(ts|tsx)$',
      },
    },
    {
      name: 'widgets-use-feature-public-api',
      severity: 'error',
      comment: 'Widgets may import a feature only through its public API.',
      from: {
        path: '^src/widgets/',
      },
      to: {
        path: '^src/features/[^/]+/',
        pathNot: '^src/features/[^/]+/index\\.(ts|tsx)$',
      },
    },
  ],

  options: {
    doNotFollow: {
      path: 'node_modules',
    },

    exclude: {
      path: '(^|/)(\\.next|coverage|node_modules)/',
    },

    tsConfig: {
      fileName: 'tsconfig.json',
    },

    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },

    tsPreCompilationDeps: true,
  },
};
