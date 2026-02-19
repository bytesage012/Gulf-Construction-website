import React from 'react';
import HeroSection from '../Home/HeroSection';
import FeaturedSection from '../Home/FeaturedSection';
import VideoSection from '../Home/VideoSection';
import LatestNews from '../Home/LatestNews';
import ReviewsSection from '../Home/ReviewsSection';

const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <VideoSection />
      <LatestNews />
      <ReviewsSection />
    </>
  );
};

export default HomePage;