import { useState, useEffect } from 'react';
import { commentsAPI } from '../services/api';
import { MessageSquare, Trash2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CommentsSection({ gameId, currentUser }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadComments = async () => {
    try {
      const data = await commentsAPI.getGameComments(gameId);
      setComments(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading comments:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();

    // Auto-refresh comments every 10 seconds
    const interval = setInterval(loadComments, 10000);
    return () => clearInterval(interval);
  }, [gameId]);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    setError('');

    if (!newComment.trim()) {
      setError('Please enter a comment');
      return;
    }

    if (newComment.length > 500) {
      setError('Comment must be 500 characters or less');
      return;
    }

    setSubmitting(true);

    try {
      const addedComment = await commentsAPI.addComment(gameId, newComment);
      
      // Add the new comment to the list immediately (optimistic update)
      setComments([addedComment, ...comments]);
      
      setNewComment('');
      setError('');
      
      // Reload comments to ensure consistency
      setTimeout(() => {
        loadComments();
      }, 500);
    } catch (err) {
      console.error('Error posting comment:', err);
      setError(err.response?.data?.error || 'Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await commentsAPI.deleteComment(commentId);
      
      // Remove comment from list immediately
      setComments(comments.filter(c => c.id !== commentId));
      
      // Reload to ensure consistency
      setTimeout(() => {
        loadComments();
      }, 500);
    } catch (err) {
      console.error('Error deleting comment:', err);
      alert(err.response?.data?.error || 'Failed to delete comment');
    }
  };

  const getInitials = (username) => {
    if (!username) return '??';
    return username
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#00f0ff]/20 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <MessageSquare className="w-6 h-6 text-[#00f0ff]" />
        <h2 className="text-2xl font-bold text-[#00f0ff] neon-text-cyan">
          Comments ({comments.length})
        </h2>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8">
        <div className="relative">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts about this game..."
            disabled={submitting}
            className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#00f0ff]/30 rounded-xl text-white 
                     resize-none focus:outline-none focus:border-[#00f0ff] focus:ring-2 
                     focus:ring-[#00f0ff]/20 transition-all duration-300 disabled:opacity-50
                     placeholder-gray-500"
            rows="4"
            maxLength="500"
          />
          <div className="flex justify-between items-center mt-2">
            <span className={`text-xs ${newComment.length > 450 ? 'text-yellow-500' : 'text-gray-500'}`}>
              {newComment.length}/500 characters
            </span>
            <motion.button
              type="submit"
              disabled={submitting || !newComment.trim()}
              whileHover={{ scale: submitting || !newComment.trim() ? 1 : 1.05 }}
              whileTap={{ scale: submitting || !newComment.trim() ? 1 : 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-[#00f0ff] to-[#0080ff] rounded-xl
                       hover:shadow-lg hover:shadow-[#00f0ff]/50 transition-all duration-300
                       disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2
                       font-semibold"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Posting...' : 'Post Comment'}
            </motion.button>
          </div>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 bg-red-500/10 border border-red-500/50 rounded-xl p-3 text-red-400 text-sm"
          >
            {error}
          </motion.div>
        )}
      </form>

      {/* Comments List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="text-center">
            <div className="text-4xl mb-3 animate-pulse">💬</div>
            <p className="text-gray-400">Loading comments...</p>
          </div>
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4 opacity-50">💬</div>
          <p className="text-gray-400 text-lg">No comments yet</p>
          <p className="text-gray-500 text-sm mt-2">Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                className="bg-[#0a0a0f] rounded-2xl p-5 border border-[#b537f2]/20 
                         hover:border-[#b537f2]/40 transition-all duration-300"
              >
                <div className="flex gap-4">
                  {/* User Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] 
                                  flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">
                        {getInitials(comment.user?.username)}
                      </span>
                    </div>
                  </div>

                  {/* Comment Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-white font-semibold">
                          {comment.user?.username || 'Unknown User'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(comment.createdAt)}
                        </p>
                      </div>

                      {/* Delete button (only for own comments or admin) */}
                      {(currentUser?.uid === comment.userId || currentUser?.role === 'admin') && (
                        <motion.button
                          onClick={() => handleDeleteComment(comment.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-red-400 hover:text-red-300 transition-colors p-2 rounded-lg hover:bg-red-500/10"
                          title="Delete comment"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      )}
                    </div>

                    <p className="text-gray-300 leading-relaxed break-words whitespace-pre-wrap">
                      {comment.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default CommentsSection;