import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black">
      <style>{`
        :root {
          --background: 0 0% 0%;
          --foreground: 0 0% 100%;
        }
        
        body {
          background-color: #000;
          color: #fff;
        }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #000;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #dc2626;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #ef4444;
        }
        
        /* Smooth Scroll */
        html {
          scroll-behavior: smooth;
        }
        
        /* Selection */
        ::selection {
          background: rgba(220, 38, 38, 0.5);
          color: #fff;
        }
      `}</style>
      {children}
    </div>
  );
}
