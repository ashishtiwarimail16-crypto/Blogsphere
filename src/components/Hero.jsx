import React, { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
       <h1 className="text-5xl md:text-7xl font-bold mb-6">
  Discover Amazing Blogs
</h1>

       
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-800 flex flex-col p-4 gap-4">
          <a href="#">Home</a>
          <a href="#blogs">Blogs</a>
          <a href="#">Contact</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;