
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { NewsUpdate } from '../types';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Updates: React.FC = () => {
  const [news, setNews] = useState<NewsUpdate[]>([]);

  useEffect(() => {
    apiService.getNewsUpdates().then(setNews);
  }, []);

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-extrabold text-blue-600 uppercase tracking-[0.2em] mb-4">Latest Insights</h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-slate-900">Stays Updated With Pranayuv</h3>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.id} className="flex flex-col group cursor-pointer">
              <div className="relative h-60 rounded-3xl overflow-hidden mb-6 shadow-md">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </div>
                <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <User className="w-3.5 h-3.5" />
                  {item.author}
                </div>
              </div>

              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                {item.summary}
              </p>
              
              <button className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:gap-3 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Updates;
