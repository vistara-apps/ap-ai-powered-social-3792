import React, { useState } from 'react';
import { Heart, MessageCircle, Share, MoreHorizontal, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';

const SocialFeed: React.FC = () => {
  const { socialFeed } = useData();
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="bg-dark-surface rounded-xl p-6 border border-dark-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">AI Curated Content</h3>
        <div className="flex items-center text-sm text-gray-400">
          <Sparkles className="h-4 w-4 mr-1" />
          AI Powered
        </div>
      </div>

      <div className="space-y-6">
        {socialFeed.map((post) => (
          <div key={post.id} className="border-b border-dark-border pb-6 last:border-b-0 last:pb-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-brand rounded-full mr-3"></div>
                <div>
                  <h4 className="text-sm font-medium text-white">{post.author}</h4>
                  <p className="text-xs text-gray-400">{post.timestamp}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                  <Sparkles className="h-3 w-3 mr-1" />
                  {post.aiScore}% match
                </div>
                <button className="text-gray-400 hover:text-white">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-gray-300 mb-3 leading-relaxed">{post.content}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, index) => (
                <span 
                  key={index}
                  className="text-xs text-brand-purple bg-brand-purple/10 px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-2 text-sm transition-colors ${
                    likedPosts.has(post.id) ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                  <span>{post.engagement + (likedPosts.has(post.id) ? 1 : 0)}</span>
                </button>
                <button className="flex items-center space-x-2 text-sm text-gray-400 hover:text-blue-400">
                  <MessageCircle className="h-4 w-4" />
                  <span>{Math.floor(post.engagement * 0.3)}</span>
                </button>
                <button className="flex items-center space-x-2 text-sm text-gray-400 hover:text-green-400">
                  <Share className="h-4 w-4" />
                  <span>{Math.floor(post.engagement * 0.1)}</span>
                </button>
              </div>
              <div className="text-xs text-gray-400">
                {post.engagement} total engagements
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-3 border border-dark-border rounded-lg text-gray-400 hover:text-white hover:bg-dark-bg transition-colors">
        Load More Content
      </button>
    </div>
  );
};

export default SocialFeed;