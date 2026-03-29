// components/LikeButton.jsx
import React, { useState } from 'react';

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      className="btn btn-outline-danger d-flex align-items-center"
      onClick={() => setLikes(likes + 1)}
    >
      <i className="bi bi-heart-fill me-2"></i>
      {likes}
    </button>
  );
}

export default LikeButton;