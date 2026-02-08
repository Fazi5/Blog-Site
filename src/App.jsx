import React, { useState, useEffect } from 'react';

// --- Components ---

// 1. Layout Component (Header & Footer)
const Layout = ({ children, setView }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
      {/* Header with Navigation */}
      <header className="bg-slate-900 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight">EntBlog</div>
          <nav className="flex gap-6 font-medium text-sm sm:text-base">
            <button onClick={() => setView('home')} className="hover:text-blue-400 transition-colors">Home</button>
            <button onClick={() => setView('blogs')} className="hover:text-blue-400 transition-colors">Blogs</button>
            <button onClick={() => setView('status')} className="hover:text-blue-400 transition-colors">System Status</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto w-full p-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white text-center p-6 text-sm text-gray-500 border-t border-gray-200 mt-auto">
        <p>&copy; {new Date().getFullYear()} Enterprise Blog Platform. All rights reserved.</p>
        <p className="text-xs mt-1">Prototype Version 1.0.0</p>
      </footer>
    </div>
  );
};

// 2. Home Page View
const HomeView = ({ setView }) => (
  <div className="text-center py-20 animate-fade-in">
    <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">
        Enterprise Blog <span className="text-blue-600">Prototype</span>
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
        A minimum viable platform demonstrating UI consistency, API integration, and user interactivity.
      </p>
      <button 
        onClick={() => setView('blogs')}
        className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:shadow-lg transition-all transform hover:-translate-y-1"
      >
        Explore Blogs
      </button>
    </div>
  </div>
);

// 3. Blogs Index View (Simulating "Build Time" fetch by fetching once on mount)
const BlogsView = ({ setView, setActivePostId }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating SSG: Fetching data once and caching it in state would be the closest equivalent
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 12)); // Limit to 12 posts for cleaner UI
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch posts", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold mb-8 text-slate-900 border-b pb-4">Latest Articles</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all flex flex-col h-full group">
            <h3 className="font-bold text-lg mb-3 text-slate-800 capitalize leading-snug group-hover:text-blue-600 transition-colors">
              {post.title.substring(0, 40)}{post.title.length > 40 ? '...' : ''}
            </h3>
            <p className="text-gray-500 text-sm mb-4 flex-grow leading-relaxed">
              {post.body.substring(0, 80)}...
            </p>
            <button 
              onClick={() => {
                setActivePostId(post.id);
                setView('blog_detail');
              }}
              className="text-blue-600 font-semibold text-sm hover:underline mt-auto self-start flex items-center gap-1"
            >
              Read More <span>&rarr;</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Dynamic Blog Detail View
const BlogDetailView = ({ postId, setView }) => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Client-side state for the "Like" button
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setLoading(false);
      });
  }, [postId]);

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <article className="max-w-2xl mx-auto py-4 animate-fade-in">
      <button 
        onClick={() => setView('blogs')}
        className="text-gray-500 hover:text-slate-900 mb-6 flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <span>&larr;</span> Back to Blogs
      </button>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-slate-900 capitalize leading-tight">
          {post.title}
        </h1>
        
        <div className="prose prose-lg text-gray-600 leading-relaxed mb-8">
          {post.body}
          <p className="mt-4">
            (This is simulated full content. In a real application, the API would return more distinct paragraphs here.)
          </p>
        </div>

        <hr className="border-gray-100 my-6" />

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400 italic">Posted via API</span>
          
          {/* Interactive Client Component */}
          <button 
            onClick={() => setLikes(likes + 1)}
            className="flex items-center gap-2 bg-rose-50 text-rose-600 px-5 py-2.5 rounded-full font-semibold hover:bg-rose-100 hover:scale-105 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${likes > 0 ? 'fill-current' : 'fill-none stroke-current'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Like {likes > 0 && <span className="ml-1">({likes})</span>}
          </button>
        </div>
      </div>
    </article>
  );
};

// 5. System Status View (Simulated SSR behavior)
const SystemStatusView = () => {
  // To simulate "Server Time" (SSR) in a client-side app:
  // We capture the time exactly when this component *renders* (mounts).
  // In a real SSR app, this time would be fixed in the HTML sent from the server.
  // Here, it updates every time you navigate to this tab (simulating a page refresh).
  const [renderTime] = useState(new Date().toLocaleTimeString());
  const [renderDate] = useState(new Date().toLocaleDateString());

  return (
    <div className="max-w-xl mx-auto animate-fade-in">
      <div className="bg-white border-l-4 border-emerald-500 rounded-r-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
          System Status
        </h2>
        <p className="text-gray-500 mb-6 text-sm">Operational | No Outages Detected</p>
        
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 mb-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            Live Server Timestamp
          </p>
          <div className="font-mono text-4xl text-slate-800 font-bold tracking-tight">
            {renderTime}
          </div>
          <div className="font-mono text-sm text-slate-500 mt-1">
            {renderDate}
          </div>
        </div>

        <div className="bg-amber-50 text-amber-800 text-xs p-3 rounded border border-amber-100">
          <strong>Note:</strong> In a real SSR environment, this timestamp is generated on the server. 
          Here, it updates on every view mount to simulate the "No Caching" requirement.
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  // Simple State-Based Routing (No React Router)
  const [view, setView] = useState('home');
  const [activePostId, setActivePostId] = useState(null);

  return (
    <Layout setView={setView}>
      {view === 'home' && <HomeView setView={setView} />}
      
      {view === 'blogs' && (
        <BlogsView 
          setView={setView} 
          setActivePostId={setActivePostId} 
        />
      )}
      
      {view === 'blog_detail' && (
        <BlogDetailView 
          postId={activePostId} 
          setView={setView} 
        />
      )}
      
      {view === 'status' && <SystemStatusView />}
    </Layout>
  );
};

export default App;