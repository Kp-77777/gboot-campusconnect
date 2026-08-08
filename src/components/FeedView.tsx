import React, { useState } from 'react';
import { Post, PostTag } from '../types';
import { 
  Heart, MessageSquare, Bookmark, Share2, Pin, Tag, Sparkles, Send, 
  Image as ImageIcon, MoreHorizontal, Check, Plus
} from 'lucide-react';

interface FeedViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  searchQuery: string;
  openCreatePostModal: () => void;
  onSelectEventTab?: () => void;
}

const TAG_OPTIONS: (PostTag | 'All')[] = [
  'All',
  'Events',
  'STEM',
  'StudyGroups',
  'Clubs',
  'Career',
  'Sports',
  'DormLife',
  'General',
];

export const FeedView: React.FC<FeedViewProps> = ({
  posts,
  setPosts,
  searchQuery,
  openCreatePostModal,
  onSelectEventTab,
}) => {
  const [selectedTag, setSelectedTag] = useState<PostTag | 'All'>('All');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState<string>('');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Toggle Like Handler
  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      })
    );
  };

  // Toggle Bookmark Handler
  const toggleBookmark = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return { ...post, isBookmarked: !post.isBookmarked };
        }
        return post;
      })
    );
  };

  // Add Comment Handler
  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const newComment = {
            id: `comment-${Date.now()}`,
            author: 'Alex Rivera',
            authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
            authorMajor: 'Computer Science',
            content: commentInput.trim(),
            timestamp: 'Just now',
            likes: 0,
          };
          return {
            ...post,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );

    setCommentInput('');
  };

  // Copy shareable link
  const handleShare = (postId: string) => {
    navigator.clipboard?.writeText?.(`${window.location.origin}/#post-${postId}`);
    setCopiedPostId(postId);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  // Filtered posts based on search and selected tag
  const filteredPosts = posts.filter((post) => {
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag as PostTag);
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Creation Banner */}
      <div className="bg-white rounded-2xl p-4 shadow-campus border border-[#e2e2e5] flex items-center gap-3">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
          alt="User Avatar"
          className="w-10 h-10 rounded-full object-cover border border-[#fcd400]"
        />
        <button
          onClick={openCreatePostModal}
          className="flex-1 bg-[#f3f3f6] hover:bg-[#e8e8ea] text-[#44474e] text-left text-sm font-medium px-4 py-2.5 rounded-full border border-[#e2e2e5] transition-colors flex items-center justify-between"
        >
          <span>Share an announcement, question, or study group update...</span>
          <Plus className="w-4 h-4 text-[#000a1e] shrink-0" />
        </button>
      </div>

      {/* Tag Filter Scrollbar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-[#44474e] uppercase flex items-center gap-1 shrink-0 mr-1">
          <Tag className="w-3.5 h-3.5 text-[#000a1e]" /> Filter:
        </span>
        {TAG_OPTIONS.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
              selectedTag === tag
                ? 'bg-[#000a1e] text-[#fcd400] shadow-sm'
                : 'bg-white text-[#44474e] hover:bg-[#eeeef0] border border-[#e2e2e5]'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Feed Posts List */}
      <div className="space-y-5">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#e2e2e5]">
            <Sparkles className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-lg text-[#000a1e]">No posts found</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Try adjusting your tag filter or search query, or be the first to post something new!
            </p>
            <button
              onClick={openCreatePostModal}
              className="mt-4 inline-flex items-center gap-2 bg-[#000a1e] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#002147] transition-colors"
            >
              <Plus className="w-4 h-4 text-[#fcd400]" />
              Create Campus Post
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className={`bg-white rounded-2xl border transition-all duration-200 shadow-campus hover:shadow-campus-lg overflow-hidden ${
                post.isPinned ? 'border-[#fcd400] ring-1 ring-[#fcd400]/40' : 'border-[#e2e2e5]'
              }`}
            >
              {/* Pinned Badge */}
              {post.isPinned && (
                <div className="bg-[#000a1e] text-[#fcd400] px-4 py-1.5 text-xs font-bold flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Pin className="w-3.5 h-3.5 fill-[#fcd400]" />
                    <span>Official Campus Announcement</span>
                  </div>
                  {onSelectEventTab && post.tags.includes('Events') && (
                    <button
                      onClick={onSelectEventTab}
                      className="text-[11px] underline text-white hover:text-[#fcd400]"
                    >
                      View Event Page →
                    </button>
                  )}
                </div>
              )}

              <div className="p-5">
                {/* Author Info */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.authorAvatar}
                      alt={post.author}
                      className="w-10 h-10 rounded-full object-cover border border-[#e2e2e5]"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-heading font-bold text-sm text-[#000a1e]">{post.author}</h4>
                        <span className="bg-[#f3f3f6] text-[#44474e] text-[11px] font-semibold px-2 py-0.5 rounded-md">
                          {post.authorMajor} ({post.authorYear})
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium">{post.timestamp}</p>
                    </div>
                  </div>

                  <button className="text-gray-400 hover:text-gray-600 p-1">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                {/* Post Title & Content */}
                <h3 className="font-heading font-bold text-base text-[#000a1e] mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-[#1a1c1e] font-body leading-relaxed whitespace-pre-line mb-3">
                  {post.content}
                </p>

                {/* Attachment Image (if available) */}
                {post.imageUrl && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-[#eeeef0] max-h-80 bg-gray-50">
                    <img
                      src={post.imageUrl}
                      alt="Post visual attachment"
                      className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Tags */}
                <div className="flex items-center gap-1.5 flex-wrap mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className="cursor-pointer bg-[#eeeef0] hover:bg-[#e2e2e5] text-[#002147] text-[11px] font-semibold px-2.5 py-0.5 rounded-full transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Interactive Actions Bar */}
                <div className="pt-3 border-t border-[#eeeef0] flex items-center justify-between text-xs font-semibold text-[#44474e]">
                  <div className="flex items-center gap-4">
                    {/* Like Button */}
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors ${
                        post.isLiked
                          ? 'text-red-600 bg-red-50'
                          : 'hover:bg-[#f3f3f6] hover:text-[#000a1e]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${post.isLiked ? 'fill-red-600 stroke-red-600' : ''}`}
                      />
                      <span>{post.likes}</span>
                    </button>

                    {/* Comments Toggle Button */}
                    <button
                      onClick={() =>
                        setActiveCommentPostId(
                          activeCommentPostId === post.id ? null : post.id
                        )
                      }
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-[#f3f3f6] hover:text-[#000a1e] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.comments.length} Comments</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Share Button */}
                    <button
                      onClick={() => handleShare(post.id)}
                      className="p-1.5 rounded-lg hover:bg-[#f3f3f6] hover:text-[#000a1e] transition-colors relative"
                      title="Share post link"
                    >
                      {copiedPostId === post.id ? (
                        <span className="flex items-center gap-1 text-emerald-600 font-bold text-[10px]">
                          <Check className="w-3.5 h-3.5" /> Copied
                        </span>
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>

                    {/* Bookmark Button */}
                    <button
                      onClick={() => toggleBookmark(post.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        post.isBookmarked
                          ? 'text-[#002147] bg-[#f0f4fa]'
                          : 'hover:bg-[#f3f3f6] hover:text-[#000a1e]'
                      }`}
                      title="Save post"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${post.isBookmarked ? 'fill-[#002147]' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Comments Section */}
                {activeCommentPostId === post.id && (
                  <div className="mt-4 pt-4 border-t border-[#eeeef0] space-y-3 bg-[#f9f9fc] p-3 rounded-xl">
                    <p className="text-xs font-bold text-[#000a1e]">Comments ({post.comments.length})</p>

                    {/* Comment List */}
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {post.comments.length === 0 ? (
                        <p className="text-xs text-gray-400 italic">No comments yet. Start the conversation!</p>
                      ) : (
                        post.comments.map((comment) => (
                          <div
                            key={comment.id}
                            className="bg-white p-2.5 rounded-lg border border-[#e2e2e5] text-xs"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-bold text-[#000a1e]">{comment.author}</span>
                              <span className="text-[10px] text-gray-400">{comment.timestamp}</span>
                            </div>
                            <p className="text-gray-700 leading-normal">{comment.content}</p>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Comment Input */}
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                        placeholder="Write a reply..."
                        className="flex-1 bg-white border border-[#c4c6cf] rounded-lg px-3 py-1.5 text-xs text-[#1a1c1e] focus:outline-none focus:border-[#002147]"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="bg-[#000a1e] text-white p-2 rounded-lg hover:bg-[#002147] transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
