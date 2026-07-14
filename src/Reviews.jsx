import "./Reviews.css";
import { useState } from "react";

function Reviews() {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState("");
  const [reviews, setReviews] = useState([]);

  const handleSubmit = () => {
    if (review === "" || rating === "") {
      alert("Please enter a review and select a rating.");
      return;
    }

    const newReview = {
      review,
      rating,
    };

    setReviews([...reviews, newReview]);
    setReview("");
    setRating("");
  };

  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <p>Share your experience with us!</p>

      <div className="review-form">
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Select Rating</option>
          <option>⭐☆☆☆☆</option>
          <option>⭐⭐☆☆☆</option>
          <option>⭐⭐⭐☆☆</option>
          <option>⭐⭐⭐⭐☆</option>
          <option>⭐⭐⭐⭐⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        ></textarea>

        <button onClick={handleSubmit}>Submit Review</button>
      </div>

      <div className="review-list">
        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((item, index) => (
            <div className="review-card" key={index}>
              <h3>{item.rating}</h3>
              <p>{item.review}</p>
              <small>Anonymous Customer</small>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default Reviews;