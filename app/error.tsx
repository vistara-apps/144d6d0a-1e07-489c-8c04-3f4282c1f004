'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg p-4">
      <div className="glass-card rounded-xl p-8 text-center max-w-md w-full">
        <h2 className="text-2xl font-bold text-white mb-4">
          Something went wrong!
        </h2>
        <p className="text-white/80 mb-6">
          {error.message || 'An unexpected error occurred'}
        </p>
        <button
          onClick={reset}
          className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
