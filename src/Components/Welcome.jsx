import { useEffect, useState } from "react";

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative my-10 flex items-center justify-center">
      {showWelcome && (
        <div className="absolute  inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-4 text-center shadow-lg animate-fadeIn">
            <h1 className="text-3xl font-bold text-purple-900 mb-2">
              🌸 Welcome to My Website 🌸
            </h1>
            <p className="text-gray-600">Glad to see you here!</p>
          </div>
        </div>
      )}

      <h2 className="text-4xl font-bold text-purple-900">
        This is My Homepage.
      </h2>
    </div>
  );
}
