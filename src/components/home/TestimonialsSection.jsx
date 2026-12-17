import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import VideoEmbed from '@/components/ui/VideoEmbed';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialVideos as defaultTestimonials } from '@/components/data/testimonials';
import { useContent, useCollection } from '@/hooks/useSiteContent';

export default function TestimonialsSection() {
  const { get } = useContent('Home');
  const { data: memberStories = [] } = useCollection('Testimonial', { visible: true });
  const testimonialVideos = memberStories.length
    ? memberStories
        .filter((story) => story.video_url || story.quote)
        .map((story) => ({
          url: story.video_url,
          name: story.member_name,
          duration: story.member_since,
          quote: story.quote,
          aspectRatio: story.aspect_ratio
        }))
    : defaultTestimonials;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialVideos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialVideos.length) % testimonialVideos.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 8000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex]);

  const handleInteraction = () => {
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading 
            subtitle={get('test-subtitle', 'Real Stories')}
            title={get('test-title', 'Testimonials')}
            className="mb-16"
          />
        </motion.div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-50 overflow-hidden"
            >
              <VideoEmbed
                url={testimonialVideos[currentIndex].url}
                title={`${testimonialVideos[currentIndex].name}'s Story`}
                className="w-full"
                aspectRatio={testimonialVideos[currentIndex].aspectRatio || "16/9"}
              />
              <div className="p-4 sm:p-6 md:p-8">
                <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mb-3 sm:mb-4" />
                <p className="text-zinc-700 text-base sm:text-lg md:text-xl italic mb-4 sm:mb-6">
                  "{testimonialVideos[currentIndex].quote}"
                </p>
                <div>
                  <p className="font-bold text-black text-lg">
                    {testimonialVideos[currentIndex].name}
                  </p>
                  <p className="text-sm text-zinc-500">
                    {testimonialVideos[currentIndex].duration}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={() => { prevSlide(); handleInteraction(); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 md:-translate-x-12 w-10 h-10 sm:w-12 sm:h-12 bg-black border-2 border-black hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center group z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          
          <button
            onClick={() => { nextSlide(); handleInteraction(); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 md:translate-x-12 w-10 h-10 sm:w-12 sm:h-12 bg-black border-2 border-black hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center group z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonialVideos.map((_, index) => (
              <button
                key={index}
                onClick={() => { setCurrentIndex(index); handleInteraction(); }}
                className={`w-2 h-2 transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-zinc-300 hover:bg-zinc-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <p className="text-center text-zinc-400 text-sm mt-8 md:hidden">
          Use arrows to see more stories
        </p>
      </div>
    </section>
  );
}