import React, { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BlogCard from "./components/BlogCard";
import Footer from "./components/Footer";
import { blogs } from "./data/blogs";
import { Moon, Sun } from "lucide-react";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(true);
  const [openSubscribe, setOpenSubscribe] = useState(false);

  const categories = [
    "All",
    "Technology",
    "Travel",
    "Health",
  ];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch = blog.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || blog.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div
      className={darkMode
        ? "bg-slate-950 text-white min-h-screen"
        : "bg-gray-100 text-black min-h-screen"}
    >
      <Navbar />

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed bottom-6 right-6 z-50 bg-cyan-500 p-4 rounded-full shadow-lg hover:scale-110 transition"
      >
        {darkMode ? <Sun /> : <Moon />}
      </button>

      <Hero />

      <section id="blogs" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12">
          <h2 className="text-4xl font-bold">Latest Blogs</h2>

          <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto">
            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-3 rounded-xl bg-slate-800 text-white outline-none w-full md:w-80"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl bg-slate-800 text-white outline-none"
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl font-bold text-cyan-400">50+</h2>
            <p className="mt-3 text-gray-300">Blogs</p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl font-bold text-cyan-400">10K+</h2>
            <p className="mt-3 text-gray-300">Likes</p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl font-bold text-cyan-400">5K+</h2>
            <p className="mt-3 text-gray-300">Comments</p>
          </div>
          <div className="bg-slate-800 rounded-3xl p-8 text-center hover:scale-105 transition">
  <h2 className="text-5xl font-bold text-cyan-400">1K+</h2>
  <p className="mt-3 text-gray-300">Users</p>
</div>
</div>
</section>

<section className="max-w-7xl mx-auto px-4 py-16">
  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] p-6 md:p-10 text-center">

    <h2 className="text-3xl md:text-5xl font-bold mb-6">
      Subscribe Newsletter
    </h2>

    <p className="text-base md:text-lg mb-8 text-gray-100">
      Get latest blogs and updates directly in your inbox.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">

      <input
        type="email"
        placeholder="Enter your email"
        className="w-full sm:flex-1 px-5 py-4 rounded-2xl text-black outline-none"
      />

      <button
        onClick={() => setOpenSubscribe(true)}
        className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-2xl hover:scale-105 transition duration-300 flex items-center justify-center gap-2"
      >
        🚀 Subscribe Now
      </button>

    </div>
  </div>
</section>

{openSubscribe && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    
    <div className="bg-slate-900 w-full max-w-md rounded-[30px] p-8 relative shadow-2xl border border-cyan-500/20">
      
      <button
        onClick={() => setOpenSubscribe(false)}
        className="absolute top-4 right-4 text-white text-2xl hover:text-red-400"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold text-center mb-4 text-cyan-400">
        Join Our Newsletter
      </h2>

      <p className="text-gray-300 text-center mb-8">
        Subscribe to receive latest blogs and premium updates.
      </p>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full px-5 py-4 rounded-2xl bg-slate-800 outline-none"
        />

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-5 py-4 rounded-2xl bg-slate-800 outline-none"
        />

        <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300">
          Subscribe Now
        </button>

      </div>
    </div>
  </div>
)}

<Footer />
</div>
);
}

export default App;