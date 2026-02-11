import React from "react";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionContainer = ({ children, className = "", id }: SectionContainerProps) => {
  return (
    <section 
      id={id}
      className={`max-w-3xl mx-auto px-6 py-12 md:py-20 ${className}`}
    >
      {children}
    </section>
  );
};
