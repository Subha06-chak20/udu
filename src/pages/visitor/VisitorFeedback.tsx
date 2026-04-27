import React, { useState } from 'react';
import { useDatabase } from '../../store/DatabaseContext';
import { Star, MessageSquare, Send } from 'lucide-react';

export default function VisitorFeedback() {
  const { addFeedback } = useDatabase();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    
    addFeedback({
      feedback_id: `F${Date.now()}`,
      visitor_id: 'V001',
      rating,
      comments,
      submitted_at: new Date().toISOString()
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-20 glass neon-border border-l-neon-green max-w-xl mx-auto rounded-none mt-10">
        <h2 className="text-2xl font-bold text-neon-green mb-2 uppercase tracking-widest">Thank You!</h2>
        <p className="text-gray-400 font-mono text-sm">Your feedback has been inserted into the Feedback table.</p>
        <button onClick={() => {setSubmitted(false); setRating(0); setComments('');}} className="mt-8 px-6 py-2 border border-gray-700 hover:border-neon-green/50 text-gray-300 hover:text-white uppercase tracking-widest text-xs font-bold transition-all hover:bg-neon-green/10">
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-8 mt-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white flex justify-center items-center gap-2 uppercase tracking-widest">
          <MessageSquare className="text-neon-pink" /> 
          Park Feedback
        </h1>
        <p className="text-gray-500 font-mono text-sm mt-2">Help us improve the thrill experience.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass neon-border border-l-neon-pink p-8 rounded-none space-y-8">
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-6 text-center">Rate your experience (1-5)</label>
          <div className="flex justify-center gap-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star 
                  size={48} 
                  className={`transition-colors ${(hoveredRating || rating) >= star ? 'text-neon-yellow fill-neon-yellow drop-shadow-[0_0_8px_rgba(255,255,0,0.5)]' : 'text-gray-800'}`} 
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3">Additional Comments</label>
          <textarea 
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={4}
            className="w-full bg-black/40 border border-gray-800 p-4 text-white font-mono text-sm focus:outline-none focus:border-neon-pink transition-colors resize-none placeholder:text-gray-700"
            placeholder="Tell us what you loved or what we can improve..."
          />
        </div>

        <button 
          type="submit"
          disabled={rating === 0}
          className="w-full flex justify-center items-center gap-2 bg-black border border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-black font-bold uppercase tracking-widest py-4 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-neon-pink"
        >
          <Send size={18} /> Submit Feedback
        </button>
      </form>
    </div>
  );
}
