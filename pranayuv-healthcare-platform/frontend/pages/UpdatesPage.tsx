import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Search, Filter, TrendingUp, PlayCircle } from 'lucide-react';
import { blogPosts } from '../components/Updates';

const UpdatesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const categories = ['All', 'Distinguished Visits', 'Achievements', 'Media Coverage'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <motion.section initial="hidden" animate="visible" variants={fadeInUp}
        className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 via-teal-900 to-teal-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-bold mb-6">
            Updates & News
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            Latest{' '}
            <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Updates</span>
          </h1>
          <p className="text-xl text-teal-100 leading-relaxed">
            Distinguished visits, achievements and highlights from Pranayuv
          </p>
        </div>
      </motion.section>

      {/* Search & Filter */}
      <section className="py-8 bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-2xl w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="Search updates..." value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-teal-500 focus:outline-none transition-all" />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <Filter className="w-5 h-5 text-slate-500 flex-shrink-0" />
              {categories.map((category) => (
                <button key={category} onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === category ? 'bg-teal-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'All' && !searchQuery && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-12">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-teal-500" />
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Updates</h2>
              </div>
              <p className="text-slate-600">Our most notable visits and achievements</p>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-slate-100 group">
                  <div className="aspect-video bg-slate-200 overflow-hidden">
                    <img src={post.image} alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).src = '/assets/Latest%20updates/blog1.jpg'; }} />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
                      <span className="px-3 py-1 bg-teal-50 text-teal-600 rounded-full font-semibold">{post.category}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.displayDate}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-500 transition-colors">{post.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">{post.excerpt}</p>
                    {post.videoUrl && (
                      <a href={post.videoUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all mb-6">
                        <PlayCircle className="w-5 h-5" /> Watch on ETV Yuva
                      </a>
                    )}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                        {post.author.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{post.author}</div>
                        <div className="text-slate-500 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />{post.readTime}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {selectedCategory === 'All' ? 'All Updates' : selectedCategory}
            </h2>
            <p className="text-slate-600">{filteredPosts.length} {filteredPosts.length === 1 ? 'update' : 'updates'} found</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-100 group">
                <div className="aspect-video bg-slate-200 overflow-hidden">
                  <img src={post.image} alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/assets/Latest%20updates/blog1.jpg'; }} />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                    <span className="px-2 py-1 bg-teal-50 text-teal-600 rounded-full font-semibold">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.displayDate}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-500 transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  {post.videoUrl && (
                    <a href={post.videoUrl} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition-all mb-3">
                      <PlayCircle className="w-4 h-4" /> Watch on ETV Yuva
                    </a>
                  )}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {post.author.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <span className="text-xs font-semibold text-slate-700">{post.author}</span>
                    </div>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No updates found</h3>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default UpdatesPage;