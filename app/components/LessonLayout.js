import Navigation from './Navigation';

export default function LessonLayout({ children, title, description }) {
  return (
    <div className="flex min-h-screen bg-white dark:bg-black">
      <Navigation />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          {title && (
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
                {title}
              </h1>
              {description && (
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              )}
            </div>
          )}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

