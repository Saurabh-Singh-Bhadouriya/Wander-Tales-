import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { BlogPost } from '../types';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { 
  Heart, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Share2, 
  ArrowLeft, 
  User as UserIcon,
  Sparkles,
  Clock
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';
import { WeatherCard } from '../components/common/WeatherCard';
import { DestinationMap } from '../components/common/DestinationMap';

export function BlogDetails() {
  const { id } = useParams();
  const { user, profile } = useAuth();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    async function fetchPost() {
      const snap = await getDoc(doc(db, 'posts', id!));
      if (snap.exists()) {
        const data = snap.data() as BlogPost;
        setPost(data);
        setLiked(user ? data.likes.includes(user.uid) : false);
      }
      setLoading(false);
    }
    fetchPost();
  }, [id, user]);

  const handleLike = async () => {
    if (!user || !id || !post) return;
    const postRef = doc(db, 'posts', id);
    try {
      if (liked) {
        await updateDoc(postRef, { likes: arrayRemove(user.uid) });
        setPost({ ...post, likes: post.likes.filter(uid => uid !== user.uid) });
        setLiked(false);
      } else {
        await updateDoc(postRef, { likes: arrayUnion(user.uid) });
        setPost({ ...post, likes: [...post.likes, user.uid] });
        setLiked(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="pt-32 text-center text-gray-500">Loading story...</div>;
  if (!post) return <div className="pt-32 text-center text-gray-500">Story not found.</div>;

  return (
    <main className="pt-20 pb-24">
      {/* Hero Header */}
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <img 
          src={post.imageUrl || 'https://images.unsplash.com/photo-1476d12184721-e35e86058515?auto=format&fit=crop&q=80'} 
          className="w-full h-full object-cover"
          alt={post.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <Link to="/destinations" className="inline-flex items-center text-indigo-300 hover:text-white transition-colors mb-6 group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Exploration
            </Link>
            
            <div className="flex items-center space-x-3 mb-6">
              <span className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">
                {post.category}
              </span>
              {post.isAiGenerated && (
                <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase tracking-widest flex items-center border border-white/20">
                  <Sparkles className="w-3 h-3 mr-2" />
                  AI Curated
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-indigo-100 text-sm">
               <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 overflow-hidden">
                     {post.authorAvatar ? (
                       <img src={post.authorAvatar} alt={post.authorName} className="w-full h-full object-cover" />
                     ) : (
                       <UserIcon className="w-full h-full p-2 text-white" />
                     )}
                  </div>
                  <span className="font-bold">{post.authorName}</span>
               </div>
               <div className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {format(post.createdAt, 'MMMM d, yyyy')}</div>
               <div className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> {post.destination}</div>
               <div className="flex items-center"><Clock className="w-4 h-4 mr-2" /> 5 min read</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <aside className="lg:col-span-1 border-r border-gray-100 pr-8 hidden lg:block">
           <div className="sticky top-32 space-y-12">
              <div className="space-y-4">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Interactions</h4>
                 <div className="flex flex-col space-y-4">
                    <button 
                      onClick={handleLike}
                      className={`flex items-center space-x-3 p-3 rounded-2xl transition-all ${liked ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                    >
                       <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                       <span className="font-bold">{post.likes.length} Likes</span>
                    </button>
                    <button className="flex items-center space-x-3 p-3 rounded-2xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-all">
                       <MessageCircle className="w-5 h-5" />
                       <span className="font-bold">{post.commentsCount} Comments</span>
                    </button>
                    <button className="flex items-center space-x-3 p-3 rounded-2xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-all">
                       <Share2 className="w-5 h-5" />
                       <span className="font-bold">Share Story</span>
                    </button>
                 </div>
              </div>

              <div className="p-6 bg-brand-tan rounded-[2rem] border border-brand-border shadow-sm">
                 <Sparkles className="w-8 h-8 text-brand-green mb-4" />
                 <h4 className="font-serif font-bold text-brand-heading mb-2">AI Summary</h4>
                 <p className="text-xs text-brand-text leading-relaxed italic opacity-70">
                   "This journey highlights the profound beauty of ${post.destination}'s local culture and the serenity of its hidden corners."
                 </p>
              </div>

              <WeatherCard location={post.destination} />
           </div>
        </aside>

        {/* Article Body */}
        <div className="lg:col-span-3">
           {post.lat && post.lng && (
             <div className="mb-12">
               <DestinationMap 
                 points={[{ lat: post.lat, lng: post.lng, name: post.destination }]} 
                 zoom={12}
               />
             </div>
           )}
           <div className="prose prose-lg prose-indigo max-w-none font-sans text-gray-700 leading-relaxed prose-headings:font-bold prose-headings:tracking-tight prose-img:rounded-[2rem] prose-img:shadow-2xl">
              <div className="markdown-body">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
           </div>

           {/* Mobile Interactions */}
           <div className="lg:hidden flex border-t border-gray-100 pt-8 mt-12 space-x-6">
              <button onClick={handleLike} className={`flex items-center space-x-2 ${liked ? 'text-red-600' : 'text-gray-500'}`}>
                <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                <span className="font-medium">{post.likes.length}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-500">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{post.commentsCount}</span>
              </button>
           </div>
           
           {/* CTA */}
           <div className="mt-16 p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Loved this trip?</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">Build your own dream itinerary for {post.destination} with a single click.</p>
              <Link to="/planner">
                <Button className="rounded-full px-10">Plan This Now</Button>
              </Link>
           </div>
        </div>
      </div>
    </main>
  );
}
