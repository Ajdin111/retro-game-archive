import { useState } from 'react';

function StarRating({ rating = 0, onRate, readonly = false, size = 'medium' }) {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-4xl'
  };

  const handleClick = (star) => {
    if (!readonly && onRate) {
      // If clicking the same star that's already rated, remove the rating
      if (star === rating) {
        onRate(0); // Pass 0 to indicate removal
      } else {
        onRate(star);
      }
    }
  };

  const getStarColor = (star) => {
    const activeRating = hoverRating || rating;
    return star <= activeRating ? 'text-[#ffd700]' : 'text-gray-600';
  };

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => handleClick(star)}
          onMouseEnter={() => !readonly && setHoverRating(star)}
          onMouseLeave={() => !readonly && setHoverRating(0)}
          className={`${sizeClasses[size]} ${getStarColor(star)} transition-all duration-200 ${
            readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
          }`}
        >
          {star <= (hoverRating || rating) ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}

export default StarRating;