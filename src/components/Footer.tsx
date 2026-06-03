export default function Footer() {
  return (
    <footer className="border-t border-[#242424] py-8 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#F5F5F5]">
            MFS<span className="text-[#22C55E]">.</span>
          </span>
          <span className="text-[#242424]">—</span>
          <span className="text-xs text-[#A3A3A3]">Muhammad Fadly Switanto</span>
        </div>
        <p className="text-xs text-[#A3A3A3] text-center">
          Built with React, Tailwind CSS, and deployed on Vercel.
        </p>
        <p className="text-xs text-[#A3A3A3]">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
