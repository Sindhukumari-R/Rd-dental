import { useState } from 'react';
import { ExternalLink, MessageSquareQuote, Star } from 'lucide-react';
import { CLINIC_INFO, REVIEWS, REVIEW_TAGS } from '../data/clinicData';

export default function ReviewsSection() {
  const [activeTag, setActiveTag] = useState('All');

  const visibleReviews =
    activeTag === 'All' ? REVIEWS : REVIEWS.filter((r) => r.topic === activeTag);

  return (
    <section id="reviews" className="section-pad reviews-section">
      <div className="container">
        <div className="reviews-header-row">
          <div>
            <span className="eyebrow eyebrow--gold">
              <MessageSquareQuote size={14} />
              Verified Patient Trust
            </span>
            <h2 className="section-heading">Rated 5.0 by Mannivakkam Families</h2>
            <p className="section-lead">
              Patients consistently highlight calm explanations, painless procedures, transparent
              pricing, and responsive post-treatment care.
            </p>
          </div>

          <div className="rating-summary-card">
            <div className="rating-summary-score">{CLINIC_INFO.rating}</div>
            <div>
              <div style={{ display: 'flex', gap: '2px', color: '#f5b942', marginBottom: '0.25rem' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                {CLINIC_INFO.reviewCount} Google Reviews
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.72 }}>
                {CLINIC_INFO.fiveStarCount} five-star · {CLINIC_INFO.fourStarCount} four-star
              </div>
            </div>
          </div>
        </div>

        <div className="filter-chips" role="group" aria-label="Filter patient reviews by topic">
          {REVIEW_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-chip ${activeTag === tag ? 'is-active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="reviews-grid">
          {visibleReviews.map((review) => (
            <article key={review.id} className="review-card">
              <div>
                <div className="review-card__top">
                  <div style={{ display: 'flex', gap: '2px', color: '#f5b942' }}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="review-card__tag">{review.topic}</span>
                </div>
                <p className="review-card__quote" style={{ marginTop: '1rem' }}>
                  “{review.quote}”
                </p>
              </div>

              <div className="review-card__author">
                <div className="review-avatar" aria-hidden="true">
                  {review.author.slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{review.author}</div>
                  <div style={{ fontSize: '0.77rem', opacity: 0.65 }}>{review.timeframe}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <a
            href={CLINIC_INFO.googleShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            View Clinic Profile on Google
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
