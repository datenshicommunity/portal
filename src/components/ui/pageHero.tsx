import React from "react";
import HeaderImage from "@/components/ui/headerImage";

// Title block shared by the inner pages so their sizes and spacing match the home page.
const PageHero = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) => (
  <>
    <HeaderImage />
    <header className="flex flex-col items-center gap-4 px-6 py-16 md:py-24 text-center">
      <h1 className="text-h2 md:text-h0 font-bold leading-tight text-balance">{title}</h1>
      {subtitle && <p className="max-w-xl text-b2 md:text-b1 text-primary-50/80 text-balance">{subtitle}</p>}
      {children}
    </header>
  </>
);

export default PageHero;
