import React from "react";

export default function Footer() {
  return (
    <footer className="border-t bg-white mt-12">
      <div className="container py-6 text-sm text-slate-600 text-center">
        © {new Date().getFullYear()} MyStore — Built with Next.js & Tailwind
      </div>
    </footer>
  );
}
