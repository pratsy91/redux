import Link from 'next/link';

export default function Home() {
  const phases = [
    {
      id: 'phase1',
      title: 'Phase 1: Redux Fundamentals',
      description: 'Master the core concepts and APIs of Redux',
      chapters: [
        {
          id: '1.1',
          title: '1.1 Core Concepts',
          path: '/learn/phase1/1.1-core-concepts',
          topics: [
            'State management basics',
            'Redux architecture',
            'Three principles'
          ]
        },
        {
          id: '1.2',
          title: '1.2 Core Redux API',
          path: '/learn/phase1/1.2-core-redux-api',
          topics: [
            'createStore()',
            'Actions',
            'Reducers',
            'Dispatch & Subscribe'
          ]
        },
        {
          id: '1.3',
          title: '1.3 Advanced Redux Patterns',
          path: '/learn/phase1/1.3-advanced-patterns',
          topics: [
            'Middleware',
            'Store enhancers',
            'Time-travel debugging',
            'Selector patterns'
          ]
        }
      ]
    },
    {
      id: 'phase2',
      title: 'Phase 2: Redux Toolkit Fundamentals',
      description: 'Learn the modern Redux Toolkit APIs and RTK Query',
      chapters: [
        {
          id: '2.1',
          title: '2.1 Core RTK APIs',
          path: '/learn/phase2/2.1-core-rtk-apis',
          topics: [
            'configureStore()',
            'createSlice()',
            'createReducer()',
            'createAction()',
            'createAsyncThunk()'
          ]
        },
        {
          id: '2.2',
          title: '2.2 RTK Query',
          path: '/learn/phase2/2.2-rtk-query',
          topics: [
            'createApi()',
            'Query & Mutation endpoints',
            'RTK Query hooks',
            'Cache management',
            'Advanced patterns'
          ]
        }
      ]
    },
    {
      id: 'phase3',
      title: 'Phase 3: Advanced Redux Patterns',
      description: 'Master advanced patterns for state management, performance, and middleware',
      chapters: [
        {
          id: '3.1',
          title: '3.1 State Normalization',
          path: '/learn/phase3/3.1-state-normalization',
          topics: [
            'Normalized state shape',
            'normalizr library',
            'Custom normalization'
          ]
        },
        {
          id: '3.2',
          title: '3.2 Selectors and Performance',
          path: '/learn/phase3/3.2-selectors-performance',
          topics: [
            'Reselect library',
            'Advanced selector patterns',
            'Performance optimization'
          ]
        },
        {
          id: '3.3',
          title: '3.3 Middleware Deep Dive',
          path: '/learn/phase3/3.3-middleware-deep-dive',
          topics: [
            'redux-thunk',
            'redux-saga',
            'redux-observable',
            'Custom middleware'
          ]
        },
        {
          id: '3.4',
          title: '3.4 Advanced Reducer Patterns',
          path: '/learn/phase3/3.4-advanced-reducer-patterns',
          topics: [
            'Reducer composition',
            'Reducer utilities',
            'State shape design'
          ]
        }
      ]
    },
    {
      id: 'phase4',
      title: 'Phase 4: Redux Toolkit Advanced',
      description: 'Advanced RTK patterns, TypeScript integration, and RTK Query advanced features',
      chapters: [
        {
          id: '4.1',
          title: '4.1 RTK Advanced Patterns',
          path: '/learn/phase4/4.1-rtk-advanced-patterns',
          topics: [
            'Extra reducers',
            'TypeScript integration',
            'Code splitting'
          ]
        },
        {
          id: '4.2',
          title: '4.2 RTK Query Advanced',
          path: '/learn/phase4/4.2-rtk-query-advanced',
          topics: [
            'Custom base queries',
            'Transform and pagination',
            'Optimistic updates',
            'Real-time updates'
          ]
        }
      ]
    },
    {
      id: 'phase5',
      title: 'Phase 5: Testing Redux',
      description: 'Master testing Redux actions, reducers, selectors, middleware, and RTK',
      chapters: [
        {
          id: '5.1',
          title: '5.1 Testing Fundamentals',
          path: '/learn/phase5/5.1-testing-fundamentals',
          topics: [
            'Testing actions',
            'Testing reducers',
            'Testing selectors',
            'Testing middleware'
          ]
        },
        {
          id: '5.2',
          title: '5.2 Testing Redux Toolkit',
          path: '/learn/phase5/5.2-testing-redux-toolkit',
          topics: [
            'Testing slices',
            'Testing createAsyncThunk',
            'Testing RTK Query'
          ]
        },
        {
          id: '5.3',
          title: '5.3 Integration Testing',
          path: '/learn/phase5/5.3-integration-testing',
          topics: [
            'Component integration',
            'E2E testing'
          ]
        }
      ]
    },
    {
      id: 'phase6',
      title: 'Phase 6: Best Practices and Patterns',
      description: 'Learn best practices for project structure, performance, and common patterns',
      chapters: [
        {
          id: '6.1',
          title: '6.1 Project Structure',
          path: '/learn/phase6/6.1-project-structure',
          topics: [
            'Feature-based organization',
            'Naming conventions',
            'Code organization'
          ]
        },
        {
          id: '6.2',
          title: '6.2 Performance Best Practices',
          path: '/learn/phase6/6.2-performance-best-practices',
          topics: [
            'Optimization strategies',
            'Memory management'
          ]
        },
        {
          id: '6.3',
          title: '6.3 Common Patterns',
          path: '/learn/phase6/6.3-common-patterns',
          topics: [
            'Data fetching patterns',
            'Form handling',
            'Authentication patterns',
            'Pagination patterns'
          ]
        }
      ]
    },
    {
      id: 'phase7',
      title: 'Phase 7: Real-world Scenarios',
      description: 'Learn to handle complex state management, integrations, and migrations',
      chapters: [
        {
          id: '7.1',
          title: '7.1 Complex State Management',
          path: '/learn/phase7/7.1-complex-state-management',
          topics: [
            'Multi-step forms',
            'Wizard flows',
            'Shopping cart',
            'Real-time collaboration',
            'Offline-first apps',
            'State persistence'
          ]
        },
        {
          id: '7.2',
          title: '7.2 Integration Patterns',
          path: '/learn/phase7/7.2-integration-patterns',
          topics: [
            'React Router integration',
            'Form libraries integration',
            'UI library integration',
            'Third-party API integration',
            'WebSocket integration'
          ]
        },
        {
          id: '7.3',
          title: '7.3 Migration Patterns',
          path: '/learn/phase7/7.3-migration-patterns',
          topics: [
            'Migrating from Context API',
            'Migrating from MobX',
            'Migrating from old Redux to RTK',
            'Incremental migration strategies'
          ]
        }
      ]
    },
    {
      id: 'phase8',
      title: 'Phase 8: Advanced Topics',
      description: 'Master advanced Redux topics including DevTools, persistence, SSR, and micro-frontends',
      chapters: [
        {
          id: '8.1',
          title: '8.1 Redux DevTools',
          path: '/learn/phase8/8.1-redux-devtools',
          topics: [
            'DevTools Extension',
            'Time-travel debugging',
            'Action replay',
            'Custom DevTools'
          ]
        },
        {
          id: '8.2',
          title: '8.2 State Persistence',
          path: '/learn/phase8/8.2-state-persistence',
          topics: [
            'redux-persist configuration',
            'Storage engines',
            'Migration strategies',
            'Selective persistence'
          ]
        },
        {
          id: '8.3',
          title: '8.3 Server-side Rendering',
          path: '/learn/phase8/8.3-server-side-rendering',
          topics: [
            'State hydration',
            'Server-side state',
            'Client-side rehydration'
          ]
        },
        {
          id: '8.4',
          title: '8.4 Micro-frontends',
          path: '/learn/phase8/8.4-micro-frontends',
          topics: [
            'Shared state',
            'Module federation',
            'Cross-app communication'
          ]
        }
      ]
    },
    {
      id: 'phase9',
      title: 'Phase 9: Ecosystem and Tools',
      description: 'Explore the Redux ecosystem, utility libraries, and build tools',
      chapters: [
        {
          id: '9.1',
          title: '9.1 Redux Ecosystem',
          path: '/learn/phase9/9.1-redux-ecosystem',
          topics: [
            'redux-logger',
            'redux-devtools-extension',
            'redux-persist',
            'redux-form',
            'connected-react-router'
          ]
        },
        {
          id: '9.2',
          title: '9.2 Utility Libraries',
          path: '/learn/phase9/9.2-utility-libraries',
          topics: [
            'reselect',
            'normalizr',
            'redux-actions',
            'redux-act'
          ]
        },
        {
          id: '9.3',
          title: '9.3 Build Tools',
          path: '/learn/phase9/9.3-build-tools',
          topics: [
            'RTK Query code generation',
            'TypeScript tooling',
            'Babel plugins'
          ]
        }
      ]
    },
    {
      id: 'phase10',
      title: 'Phase 10: Mastery and Optimization',
      description: 'Master performance profiling, architecture patterns, and advanced debugging',
      chapters: [
        {
          id: '10.1',
          title: '10.1 Performance Profiling',
          path: '/learn/phase10/10.1-performance-profiling',
          topics: [
            'React DevTools Profiler',
            'Redux DevTools performance',
            'Identifying bottlenecks',
            'Optimization techniques'
          ]
        },
        {
          id: '10.2',
          title: '10.2 Architecture Patterns',
          path: '/learn/phase10/10.2-architecture-patterns',
          topics: [
            'Domain-driven design',
            'CQRS patterns',
            'Event sourcing',
            'State machine integration'
          ]
        },
        {
          id: '10.3',
          title: '10.3 Advanced Debugging',
          path: '/learn/phase10/10.3-advanced-debugging',
          topics: [
            'Debugging strategies',
            'Error tracking',
            'State inspection',
            'Performance monitoring'
          ]
        }
      ]
    },
    {
      id: 'phase11',
      title: 'Phase 11: Interview Cheatsheet',
      description: 'Complete interview preparation guide with quick references, common questions, and code patterns',
      chapters: [
        {
          id: '11.1',
          title: '11.1 Core Concepts & Principles',
          path: '/learn/phase11/11.1-core-concepts-principles',
          topics: [
            'Redux fundamentals',
            'Three principles',
            'Data flow',
            'Key concepts'
          ]
        },
        {
          id: '11.2',
          title: '11.2 Redux Toolkit Quick Reference',
          path: '/learn/phase11/11.2-redux-toolkit-quick-reference',
          topics: [
            'API reference',
            'Common patterns',
            'RTK Query',
            'Quick snippets'
          ]
        },
        {
          id: '11.3',
          title: '11.3 Common Interview Questions',
          path: '/learn/phase11/11.3-common-interview-questions',
          topics: [
            'Conceptual questions',
            'Implementation questions',
            'Problem-solving',
            'Best practices questions'
          ]
        },
        {
          id: '11.4',
          title: '11.4 Code Patterns & Snippets',
          path: '/learn/phase11/11.4-code-patterns-snippets',
          topics: [
            'Common patterns',
            'Ready-to-use snippets',
            'Implementation examples',
            'Quick solutions'
          ]
        },
        {
          id: '11.5',
          title: '11.5 Best Practices & Pitfalls',
          path: '/learn/phase11/11.5-best-practices-pitfalls',
          topics: [
            'Do\'s and Don\'ts',
            'Common mistakes',
            'Performance tips',
            'Architecture guidelines'
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Redux & Redux Toolkit Mastery
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            A comprehensive learning platform to master Redux and Redux Toolkit
          </p>
        </div>

        {phases.map((phase) => (
          <div key={phase.id} className="mb-12">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {phase.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {phase.description}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {phase.chapters.map((chapter) => (
                <Link
                  key={chapter.id}
                  href={chapter.path}
                  className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-200 dark:border-gray-700"
                >
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {chapter.title}
                  </h3>
                  <ul className="space-y-2">
                    {chapter.topics.map((topic, index) => (
                      <li
                        key={index}
                        className="text-sm text-gray-600 dark:text-gray-400 flex items-center"
                      >
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 text-blue-600 dark:text-blue-400 font-medium text-sm">
                    Start Learning →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
