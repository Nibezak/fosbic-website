import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image?: string; // Optional now
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, image }) => {
  // Editorial style: Clean typographic header
  return (
    <div className="pt-40 pb-20 px-6 md:px-12 bg-fosbic-light">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-200 pb-12 fade-in-up">
          <div className="md:w-2/3">
             <h1 className="text-5xl md:text-7xl font-serif text-fosbic-black mb-6 leading-tight">
              {title}
            </h1>
          </div>
          <div className="md:w-1/3">
             <p className="text-fosbic-grey text-lg font-light leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;