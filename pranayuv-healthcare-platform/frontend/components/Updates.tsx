import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export const blogPosts = [
  {
    id: 1,
    title: 'Padma Shri awardee Chintakindi Mallesham visited our University',
    excerpt: 'Padma Shri awardee Chintakindi Mallesham visited our University. He appreciated our identification of societal problems and innovative approach to solving real-world challenges.',
    author: 'University Team',
    date: '2024-04-15',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: 'https://via.placeholder.com/600x400?text=Padma+Shri+Visit',
    featured: true,
    videoUrl: null,
  },
  {
    id: 2,
    title: 'Dr. B. Koteswara Rao - General Surgeon visited our facility',
    excerpt: 'Dr. B. Koteswara Rao - General Surgeon and distinguished medical professionals visited our facility. They appreciated our work and provided valuable feedback for healthcare innovations.',
    author: 'Medical Team',
    date: '2024-04-28',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: 'https://via.placeholder.com/600x400?text=Medical+Professionals',
    featured: true,
    videoUrl: null,
  },
  {
    id: 3,
    title: 'Sri Yendamuri Veerendranath visited our creative innovation lab',
    excerpt: 'Sri Yendamuri Veerendranath, renowned Writer and Director from Hyderabad, visited our creative innovation lab and appreciated our interdisciplinary approach.',
    author: 'Creative Team',
    date: '2024-05-16',
    readTime: '2 min read',
    category: 'Distinguished Visits',
    image: 'https://via.placeholder.com/600x400?text=Creative+Lab',
    featured: false,
    videoUrl: null,
  },
  {
    id: 4,
    title: "Hon'ble Minister Sri Kondapalli Srinivas visited our entrepreneurship center",
    excerpt: "Sri Kondapalli Srinivas, Hon'ble Minister of MSME, SERP, NRI Empowerment, visited our entrepreneurship center and lauded our efforts in fostering innovation.",
    author: 'Government Relations',
    date: '2024-09-16',
    readTime: '2 min read',
    category: 'Achievements',
    image: 'https://via.placeholder.com/600x400?text=Minister+Visit',
    featured: false,
    videoUrl: null,
  },
  {
    id: 5,
    title: 'Our university was featured on ETV Yuva',
    excerpt: 'Our university was featured on ETV Yuva, showcasing our innovative projects and student achievements to a broader audience.',
    author: 'Media Relations',
    date: '2024-01-01',
    readTime: '2 min read',
    category: 'Media Coverage',
    image: 'https://via.placeholder.com/600x400?text=ETV+Yuva',
    featured: false,
    videoUrl: "https://www.youtube.com/watch?v=e9LKjmj4guk",
  },
];

const Updates: React.FC = () => {
  const preview = blogPosts.slice(0, 2);

  return (
    <section id="updates" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-4xl lg:text-5xl font-bold text-teal-400 mb-3">Latest Updates</h3>
          <div className="w-16 h-1 bg-teal-400 mx-auto mb-4 rounded-full" />
          <p className="text-slate-500 text-base">Stay informed with our recent activities and achievements</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {preview.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs text-slate-500">
                  <span className="px-2 py-1 bg-teal-50 text-teal-500 rounded-full font-semibold">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-start gap-2 mb-3">
                  <div className="w-7 h-7 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Award className="w-3.5 h-3.5 text-teal-400" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-teal-500 transition-colors leading-tight">
                    {item.title}
                  </h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.excerpt}
                </p>
                <Link
                  to="/updates"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-500 hover:gap-2.5 transition-all"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/updates"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl shadow-lg shadow-teal-500/25 hover:-translate-y-0.5 transition-all"
          >
            View All Updates <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Updates;