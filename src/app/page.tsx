// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-red-50 min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-extrabold text-red-700">Taste Paradise</h1>
      <p className="mt-4 text-gray-600 max-w-lg">
        Delicious meals, cozy ambiance, and a place where every bite tells a story.
      </p>
      <a href="/menu" className="mt-6 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700">
        Explore Menu
      </a>
    </main>
  );
}
