import React from "react";

function Layout({ children }: { children: React.ReactNode }) {
  return <div className="max-w-5xl mx-auto px-8 py-4">{children}</div>;
}

export default Layout;
