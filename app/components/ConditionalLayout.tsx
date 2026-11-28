"use client";

import { usePathname } from "next/navigation";
import Footer from "./global/footer";
import Navigation from "./Navigation";
import FloatingContactWidget from "./FloatingContactWidget";
import Link from "next/link";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  
  // Don't show navigation and footer on studio pages
  const isStudioPage = pathname?.startsWith('/studio');

  if (isStudioPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Navigation />
      {children}
      <Footer />
      <FloatingContactWidget />
      
    </>
  );
}