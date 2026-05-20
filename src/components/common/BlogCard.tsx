import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Clock, MapPin, User as UserIcon, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BlogPost } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-brand-muted/20 transition-all border border-brand-border flex flex-col"
    >
      <Link to={`/blog/${post.id}`} className="relative h-64 overflow-hidden block">
        <img
          src={post.imageUrl || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80'}
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-brand-tan/90 backdrop-blur-sm text-brand-green text-[10px] font-bold rounded-full uppercase tracking-widest border border-brand-muted/30">
            {post.category}
          </span>
        </div>
        {post.isAiGenerated && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-brand-green/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-full uppercase tracking-widest flex items-center shadow-sm">
              <Sparkles className="w-3 h-3 mr-1" /> AI Curated
            </span>
          </div>
        )}
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center text-brand-muted text-[10px] uppercase font-bold tracking-widest mb-4 space-x-4">
          <div className="flex items-center">
            <MapPin className="w-3 h-3 mr-1 text-brand-green" />
            {post.destination}
          </div>
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1 text-brand-green" />
            {formatDistanceToNow(post.createdAt)} ago
          </div>
        </div>

        <Link to={`/blog/${post.id}`}>
          <h3 className="text-2xl font-serif font-bold text-brand-heading group-hover:text-brand-green transition-colors line-clamp-2 leading-tight mb-4">
            {post.title}
          </h3>
        </Link>
        <p className="text-brand-text text-sm line-clamp-3 mb-6 flex-grow leading-relaxed opacity-80">
          {post.excerpt}
        </p>

        <div className="pt-6 border-t border-brand-border flex items-center justify-between mt-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-brand-tan rounded-full flex items-center justify-center overflow-hidden border border-brand-border">
               {post.authorAvatar ? (
                 <img src={post.authorAvatar} alt={post.authorName} className="w-full h-full object-cover" />
               ) : (
                 <UserIcon className="w-4 h-4 text-brand-green" />
               )}
            </div>
            <span className="text-xs font-bold text-brand-heading uppercase tracking-widest">{post.authorName}</span>
          </div>

          <div className="flex items-center space-x-4 text-brand-muted">
            <div className="flex items-center space-x-1 group/btn cursor-pointer">
              <Heart className="w-4 h-4 group-hover/btn:fill-red-500 group-hover/btn:text-red-500 transition-colors" />
              <span className="text-xs font-bold">{post.likes.length}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
