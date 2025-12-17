import { useState } from 'react';

function StarRating({ rating, onRate, readonly = false, size = 'medium' }) {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-4xl'
  };

  const stars = [1, 2, 3, 4, 5];

  const handleClick = (value) => {
    if (!readonly && onRate) {
      onRate(value);
    }
  };

  const getStarColor = (starValue) => {
    const activeRating = hoverRating || rating;
    if (starValue <= activeRating) {
      return 'text-[#ffd700]';
    }
    return 'text-gray-600';
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => (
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