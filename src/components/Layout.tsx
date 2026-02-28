import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ 
  children, 
  onUploadClick 
}: { 
  children: React.ReactNode;
  onUploadClick: () => void;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Header onUploadClick={onUploadClick} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
