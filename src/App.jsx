import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import "./App.css";

const Articles = [
  {
    id: 1,
    title: "Understanding React Hooks",
    content:
      "An in-depth look at React Hooks and how to use them effectively in your applications.",
  },
  {
    id: 2,
    title: "Getting Started with Vite",
    content:
      "A beginner's guide to setting up a new project using Vite as your build tool.",
  },
  {
    id: 3,
    title: "Advanced JavaScript Concepts",
    content:
      "Explore some of the more advanced features of JavaScript and how they can improve your coding skills.",
  },
  {
    id: 4,
    title: "State Management in React",
    content:
      "An overview of different state management techniques in React, including Context API and Redux.",
  },
  {
    id: 5,
    title: "Building Responsive UIs",
    content:
      "Tips and tricks for creating responsive user interfaces that look great on all devices.",
  },
];

function HighlightedText({ text, highlight }) {
  if (!highlight.trim) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight})`, "gi");
  const parts = text.split(regex);
  return (
    <span>
      {parts.filter(String).map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-yellow-200 text-gray-900 px-0.5 rounded">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

function ArticleCard({ article, SearchText }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold mb-2">
        {SearchText ? (
          <HighlightedText text={article.title} highlight={SearchText} />
        ) : (
          article.title
        )}
      </h3>
      <p className="text-gray-700">
        {SearchText ? (
          <HighlightedText text={article.content} highlight={SearchText} />
        ) : (
          article.content
        )}
      </p>
    </div>
  );
}

function App() {
  const [searchText, setSearchText] = useState("");

  const filteredArticles = useMemo(() => {
    if (!searchText.trim()) return Articles;

    const txt = searchText.toLowerCase();
    return Articles.filter(
      (article) =>
        article.title.toLowerCase().includes(txt) ||
        article.content.toLowerCase().includes(txt)
    );
  }, [searchText]);

  const handleClearSearch = () => {
    setSearchText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to gray-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-gray-800">Search</h1>

            <div className="text-right">
              <div className="text-md font-semibold text-gray-800">
                abc abcd abcd
              </div>
              <div className="text-sm underline text-gray-800">xx xxx xxxx</div>
              <div className="text-sm  text-gray-800">alfa beta gamma</div>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Search size={20} />
              </div>

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-12 py-4 text-lg border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {searchText && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                SearchText={searchText}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-20">
            No articles found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
