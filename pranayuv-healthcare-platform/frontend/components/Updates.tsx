import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

export const blogPosts = [
  {
    id: 1,
    title: 'Padma Shri awardee Chintakindi Mallesham visited our University',
    excerpt: 'Padma Shri awardee Chintakindi Mallesham visited our University. He appreciated our identification of societal problems and innovative approach to solving real-world challenges.',
    author: 'University Team',
    date: '2024-04-15',
    displayDate: 'Apr 15, 2024',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: '/assets/Latest%20updates/blog1.jpg',
    featured: true,
    videoUrl: null
  },
  {
    id: 2,
    title: 'Dr. B. Koteswara Rao – General Surgeon visited our facility',
    excerpt: 'Dr. B. Koteswara Rao – General Surgeon and distinguished medical professionals visited our facility. They appreciated our work and provided valuable feedback for healthcare innovations.',
    author: 'Medical Team',
    date: '2024-04-28',
    displayDate: 'Apr 28, 2024',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: '/assets/Latest%20updates/blog2.jpg',
    featured: true,
    videoUrl: null
  },
  {
    id: 3,
    title: 'KCP Cements Quality HoDs and E&I HoDs visited our research facilities',
    excerpt: 'KCP Cements Quality HoDs Bhava Narayana, V Srinivasa Rao, and E&I HoDs Vara Prasad and K Rama Koteswara Rao visited our research facilities and appreciated our interdisciplinary innovations.',
    author: 'Research Team',
    date: '2024-04-26',
    displayDate: 'Apr 26, 2024',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: '/assets/Latest%20updates/blog3.jpg',
    featured: false,
    videoUrl: null
  },
  {
    id: 4,
    title: 'Dr. P. V. Radha Devi, Outstanding Scientist and Director ADRIN, Dept. of Space visited',
    excerpt: 'Dr. P. V. Radha Devi, Outstanding Scientist and Director of ADRIN, Department of Space, Hyderabad visited our facility and shared insights on space technology and healthcare innovation.',
    author: 'Science Team',
    date: '2024-05-03',
    displayDate: 'May 03, 2024',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: '/assets/Latest%20updates/blog4.jpg',
    featured: false,
    videoUrl: null
  },
  {
    id: 5,
    title: 'Sri Yandamuri Veerendranath visited our creative innovation lab',
    excerpt: 'Sri Yandamuri Veerendranath, renowned Writer and Director from Hyderabad, visited our creative innovation lab and appreciated our interdisciplinary approach to problem-solving.',
    author: 'Creative Team',
    date: '2024-05-16',
    displayDate: 'May 16, 2024',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: '/assets/Latest%20updates/blog5.jpg',
    featured: false,
    videoUrl: null
  },
  {
    id: 6,
    title: "Sri Kondapalli Srinivas, Hon'ble Minister of MSME visited our entrepreneurship center",
    excerpt: "Sri Kondapalli Srinivas, Hon'ble Minister of MSME, SERP, NRI Empowerment and Relations, Govt. of A.P., visited our entrepreneurship center and lauded our efforts in fostering innovation.",
    author: 'Government Relations',
    date: '2024-09-16',
    displayDate: 'Sep 16, 2024',
    readTime: '2 min read',
    category: 'Achievements',
    image: '/assets/Latest%20updates/blog6.jpg',
    featured: false,
    videoUrl: null
  },
  {
    id: 7,
    title: 'Our university was featured on ETV Yuva',
    excerpt: 'Our university was featured on ETV Yuva, showcasing our innovative projects and student achievements to a broader audience across Andhra Pradesh and Telangana.',
    author: 'Media Relations',
    date: '2024-01-01',
    displayDate: 'Jan 01, 2024',
    readTime: '2 min read',
    category: 'Media Coverage',
    image: '/assets/Latest%20updates/blog7.jpg',
    featured: false,
    videoUrl: 'https://www.youtube.com/watch?v=e9LKjmj4guk'
  },
];

const Updates: React.FC = () => {
  const preview = blogPosts.slice(0, 2);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-600 text-sm font-bold rounded-full uppercase tracking-widest mb-3">
              Latest Updates
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">News & Highlights</h2>
            <p className="text-slate-500 text-lg mt-3">Distinguished visits and achievements at Pranayuv</p>
          </div>
          <Link to="/updates" className="hidden md:flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-teal-500/20">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {preview.map((item, index) => (
            <motion.article key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all group">
              <div className="h-56 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/assets/Latest%20updates/blog1.jpg'; }}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold px-3 py-1 bg-teal-50 text-teal-600 rounded-full">{item.category}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar className="w-3 h-3" />{item.displayDate}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-teal-500 transition-colors line-clamp-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">{item.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/updates" className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-all">
            View All Updates <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Updates;