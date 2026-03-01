import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateAPI, historyAPI } from '../services/api';
import CopyButton from '../components/CopyButton';

function ResultSection({ title, children }) {
  return (
    <div className="bg-[#12121a] border border-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const res = await generateAPI.generate(topic);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    setHistoryLoading(true);
    try {
      const res = await historyAPI.getHistory();
      setHistory(res.data);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setHistoryLoading(false);
    }
  };

  const toggleHistory = () => {
    if (!showHistory) {
      loadHistory();
    }
    setShowHistory(!showHistory);
  };

  const loadFromHistory = (item) => {
    setResult(item);
    setTopic(item.topic);
    setShowHistory(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
            DevTube AI
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleHistory}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white border border-gray-700 rounded-lg hover:border-gray-600 transition-colors cursor-pointer"
            >
              {showHistory ? 'Back to Generator' : 'History'}
            </button>
            <span className="text-sm text-gray-400 hidden sm:block">
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-red-400 border border-gray-700 rounded-lg hover:border-red-500/50 transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showHistory ? (
          /* History View */
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Generation History</h2>
            {historyLoading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400 mt-4">Loading history...</p>
              </div>
            ) : history.length === 0 ? (
              <div className="text-center py-12 bg-[#12121a] border border-gray-800 rounded-xl">
                <p className="text-gray-400">No generations yet. Start by generating your first content!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {history.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => loadFromHistory(item)}
                    className="bg-[#12121a] border border-gray-800 rounded-xl p-5 cursor-pointer hover:border-violet-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-medium">{item.topic}</h3>
                      <span className="text-xs text-gray-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                      {item.titles?.[0] || 'No titles generated'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Generator View */
          <div>
            {/* Topic Input */}
            <div className="mb-8">
              <div className="bg-[#12121a] border border-gray-800 rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-white mb-2">Generate YouTube Content</h2>
                <p className="text-gray-400 text-sm mb-6">
                  Enter a topic and let AI generate titles, descriptions, hashtags, thumbnail text, and a full script.
                </p>
                <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    placeholder="e.g. How to learn React in 2025"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold rounded-lg hover:from-violet-700 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap cursor-pointer"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Generating...
                      </span>
                    ) : (
                      'Generate'
                    )}
                  </button>
                </form>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}

            {loading && (
              <div className="text-center py-16">
                <div className="inline-block w-12 h-12 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400 mt-4">Generating content with AI... This may take a moment.</p>
              </div>
            )}

            {result && !loading && (
              <div className="grid gap-6">
                {/* Titles */}
                <ResultSection title="Titles">
                  <div className="space-y-3">
                    {result.titles?.map((title, i) => (
                      <div key={i} className="flex items-start justify-between gap-3 bg-[#0a0a0f] border border-gray-800 rounded-lg p-3">
                        <span className="text-gray-200 text-sm">{title}</span>
                        <CopyButton text={title} />
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Description */}
                <ResultSection title="Description">
                  <div className="bg-[#0a0a0f] border border-gray-800 rounded-lg p-4">
                    <div className="flex justify-end mb-2">
                      <CopyButton text={result.description} />
                    </div>
                    <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
                      {result.description}
                    </p>
                  </div>
                </ResultSection>

                {/* Hashtags */}
                <ResultSection title="Hashtags">
                  <div className="bg-[#0a0a0f] border border-gray-800 rounded-lg p-4">
                    <div className="flex justify-end mb-3">
                      <CopyButton text={result.hashtags?.join(' ')} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.hashtags?.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ResultSection>

                {/* Thumbnail Text */}
                <ResultSection title="Thumbnail Text">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.thumbnailTexts?.map((text, i) => (
                      <div key={i} className="flex items-center justify-between gap-3 bg-[#0a0a0f] border border-gray-800 rounded-lg p-3">
                        <span className="text-gray-200 font-medium text-sm">{text}</span>
                        <CopyButton text={text} />
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Script */}
                <ResultSection title="Script">
                  <div className="bg-[#0a0a0f] border border-gray-800 rounded-lg p-4">
                    <div className="flex justify-end mb-2">
                      <CopyButton text={result.script} />
                    </div>
                    <div className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed max-h-[600px] overflow-y-auto pr-2">
                      {result.script}
                    </div>
                  </div>
                </ResultSection>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
