'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const phases = [
    {
      id: 'phase1',
      title: 'Phase 1: Redux Fundamentals',
      chapters: [
        { id: '1.1', title: '1.1 Core Concepts', path: '/learn/phase1/1.1-core-concepts' },
        { id: '1.2', title: '1.2 Core Redux API', path: '/learn/phase1/1.2-core-redux-api' },
        { id: '1.3', title: '1.3 Advanced Redux Patterns', path: '/learn/phase1/1.3-advanced-patterns' },
      ]
    },
    {
      id: 'phase2',
      title: 'Phase 2: Redux Toolkit Fundamentals',
      chapters: [
        { id: '2.1', title: '2.1 Core RTK APIs', path: '/learn/phase2/2.1-core-rtk-apis' },
        { id: '2.2', title: '2.2 RTK Query', path: '/learn/phase2/2.2-rtk-query' },
      ]
    },
    {
      id: 'phase3',
      title: 'Phase 3: Advanced Redux Patterns',
      chapters: [
        { id: '3.1', title: '3.1 State Normalization', path: '/learn/phase3/3.1-state-normalization' },
        { id: '3.2', title: '3.2 Selectors and Performance', path: '/learn/phase3/3.2-selectors-performance' },
        { id: '3.3', title: '3.3 Middleware Deep Dive', path: '/learn/phase3/3.3-middleware-deep-dive' },
        { id: '3.4', title: '3.4 Advanced Reducer Patterns', path: '/learn/phase3/3.4-advanced-reducer-patterns' },
      ]
    },
    {
      id: 'phase4',
      title: 'Phase 4: Redux Toolkit Advanced',
      chapters: [
        { id: '4.1', title: '4.1 RTK Advanced Patterns', path: '/learn/phase4/4.1-rtk-advanced-patterns' },
        { id: '4.2', title: '4.2 RTK Query Advanced', path: '/learn/phase4/4.2-rtk-query-advanced' },
      ]
    },
    {
      id: 'phase5',
      title: 'Phase 5: Testing Redux',
      chapters: [
        { id: '5.1', title: '5.1 Testing Fundamentals', path: '/learn/phase5/5.1-testing-fundamentals' },
        { id: '5.2', title: '5.2 Testing Redux Toolkit', path: '/learn/phase5/5.2-testing-redux-toolkit' },
        { id: '5.3', title: '5.3 Integration Testing', path: '/learn/phase5/5.3-integration-testing' },
      ]
    },
    {
      id: 'phase6',
      title: 'Phase 6: Best Practices and Patterns',
      chapters: [
        { id: '6.1', title: '6.1 Project Structure', path: '/learn/phase6/6.1-project-structure' },
        { id: '6.2', title: '6.2 Performance Best Practices', path: '/learn/phase6/6.2-performance-best-practices' },
        { id: '6.3', title: '6.3 Common Patterns', path: '/learn/phase6/6.3-common-patterns' },
      ]
    },
    {
      id: 'phase7',
      title: 'Phase 7: Real-world Scenarios',
      chapters: [
        { id: '7.1', title: '7.1 Complex State Management', path: '/learn/phase7/7.1-complex-state-management' },
        { id: '7.2', title: '7.2 Integration Patterns', path: '/learn/phase7/7.2-integration-patterns' },
        { id: '7.3', title: '7.3 Migration Patterns', path: '/learn/phase7/7.3-migration-patterns' },
      ]
    },
    {
      id: 'phase8',
      title: 'Phase 8: Advanced Topics',
      chapters: [
        { id: '8.1', title: '8.1 Redux DevTools', path: '/learn/phase8/8.1-redux-devtools' },
        { id: '8.2', title: '8.2 State Persistence', path: '/learn/phase8/8.2-state-persistence' },
        { id: '8.3', title: '8.3 Server-side Rendering', path: '/learn/phase8/8.3-server-side-rendering' },
        { id: '8.4', title: '8.4 Micro-frontends', path: '/learn/phase8/8.4-micro-frontends' },
      ]
    },
    {
      id: 'phase9',
      title: 'Phase 9: Ecosystem and Tools',
      chapters: [
        { id: '9.1', title: '9.1 Redux Ecosystem', path: '/learn/phase9/9.1-redux-ecosystem' },
        { id: '9.2', title: '9.2 Utility Libraries', path: '/learn/phase9/9.2-utility-libraries' },
        { id: '9.3', title: '9.3 Build Tools', path: '/learn/phase9/9.3-build-tools' },
      ]
    },
    {
      id: 'phase10',
      title: 'Phase 10: Mastery and Optimization',
      chapters: [
        { id: '10.1', title: '10.1 Performance Profiling', path: '/learn/phase10/10.1-performance-profiling' },
        { id: '10.2', title: '10.2 Architecture Patterns', path: '/learn/phase10/10.2-architecture-patterns' },
        { id: '10.3', title: '10.3 Advanced Debugging', path: '/learn/phase10/10.3-advanced-debugging' },
      ]
    },
    {
      id: 'phase11',
      title: 'Phase 11: Interview Cheatsheet',
      chapters: [
        { id: '11.1', title: '11.1 Core Concepts & Principles', path: '/learn/phase11/11.1-core-concepts-principles' },
        { id: '11.2', title: '11.2 Redux Toolkit Quick Reference', path: '/learn/phase11/11.2-redux-toolkit-quick-reference' },
        { id: '11.3', title: '11.3 Common Interview Questions', path: '/learn/phase11/11.3-common-interview-questions' },
        { id: '11.4', title: '11.4 Code Patterns & Snippets', path: '/learn/phase11/11.4-code-patterns-snippets' },
        { id: '11.5', title: '11.5 Best Practices & Pitfalls', path: '/learn/phase11/11.5-best-practices-pitfalls' },
      ]
    }
  ];

  return (
    <nav className="w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen overflow-y-auto fixed left-0 top-0">
      <div className="p-4">
        <Link href="/" className="block mb-6">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Redux Mastery
          </h1>
        </Link>
        
        {phases.map((phase) => (
          <div key={phase.id} className="mb-6">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {phase.title}
            </h2>
            <ul className="space-y-1">
              {phase.chapters.map((chapter) => (
                <li key={chapter.id}>
                  <Link
                    href={chapter.path}
                    className={`block px-3 py-2 rounded text-sm transition-colors ${
                      pathname === chapter.path
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {chapter.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

