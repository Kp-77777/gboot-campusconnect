import React, { useState } from 'react';
import { Post, PostTag } from '../types';
import { X, Send, Tag, Image as ImageIcon, Sparkles } from 'lucide-react';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const AVAILABLE_TAGS: PostTag[] = [
  'General',
  'STEM',
  'Career',
  'Clubs',
  'Events',
  'StudyGroups',
  'Sports',
  'DormLife',
];

const SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, setPosts }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<PostTag[]>(['General']);
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const toggleTag = (tag: PostTag) => {
    if (selectedTags.includes(tag)) {
      if (selectedTags.length > 1) {
        setSelectedTags(selectedTags.filter((t) => t !== tag));
      }
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: 'Alex Rivera',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      authorMajor: 'Computer Science & AI',
      authorYear: 'Junior',
      title: title.trim(),
      content: content.trim(),
      tags: selectedTags,
      timestamp: 'Just now',
      likes: 1,
      isLiked: true,
      comments: [],
      imageUrl: imageUrl.trim() || undefined,
      isBookmarked: false,
    };

    setPosts((prev) => [newPost, ...prev]);
    onClose();
    setTitle('');
    setContent('');
    setSelectedTags(['General']);
    setImageUrl('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-campus-lg border border-[#e2e2e5] animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between border-b border-[#eeeef0] pb-3 mb-4">
          <h3 className="font-heading font-extrabold text-lg text-[#000a1e]">
            Create Campus Announcement or Post
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#000a1e] mb-1">Post Headline / Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Looking for a study partner in CS 301 or Hackathon squad members..."
              className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1c1e] focus:outline-none focus:border-[#002147] font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-[#000a1e] mb-1">Post Content</label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Provide details, meeting times, or links for fellow students..."
              className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1c1e] focus:outline-none focus:border-[#002147] leading-relaxed"
            ></textarea>
          </div>

          <div>
            <label className="block font-bold text-[#000a1e] mb-1">Select Topic Tags</label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#000a1e] text-[#fcd400]'
                        : 'bg-[#eeeef0] text-[#44474e] hover:bg-[#e2e2e5]'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#000a1e] mb-1">Image Attachment URL (Optional)</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-xl px-3 py-2 text-xs text-[#1a1c1e] focus:outline-none focus:border-[#002147]"
            />
            
            {/* Quick sample image presets */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] text-gray-500 font-medium">Quick Presets:</span>
              {SAMPLE_IMAGES.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImageUrl(img)}
                  className="text-[10px] bg-[#f3f3f6] hover:bg-[#e2e2e5] text-[#000a1e] px-2 py-0.5 rounded font-semibold"
                >
                  Image #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#eeeef0] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl font-bold text-gray-600 hover:text-[#000a1e]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#000a1e] text-[#fcd400] font-bold px-5 py-2.5 rounded-xl hover:bg-[#002147] transition-all flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publish Post</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
