import React from 'react';
import PageLayout from './PageLayout';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  return (
    <PageLayout
      seoTitle="Artificium Informatica - AI Solutions"
      seoDescription="Discover intelligent AI solutions powered by cutting-edge technology"
      seoKeywords="AI, artificial intelligence, chatbot, virtual assistant"
      ogTitle="Artificium Informatica - AI Solutions"
      ogDescription="Discover intelligent AI solutions powered by cutting-edge technology"
    >
      <div>{/* Empty content - just header and footer from PageLayout */}</div>
    </PageLayout>
  );
};

export default LandingPage;
