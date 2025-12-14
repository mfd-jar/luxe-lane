import { useState } from "react";
import { Star, ThumbsUp, ThumbsDown, CheckCircle, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  images?: string[];
  helpful?: number;
  notHelpful?: number;
}

interface ReviewListProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

export function ReviewList({ reviews, averageRating, totalReviews }: ReviewListProps) {
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  // Calculate rating distribution
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100 || 0,
  }));

  const filteredReviews = filterRating
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const handleHelpful = (reviewId: string, isHelpful: boolean) => {
    if (helpfulReviews.has(reviewId)) return;
    setHelpfulReviews(prev => new Set(prev).add(reviewId));
  };

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 rounded-2xl bg-gradient-to-br from-card to-muted/30 border border-border/50">
        {/* Left: Overall Rating */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="text-6xl font-bold text-foreground mb-2">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-6 w-6 ${
                  star <= Math.round(averageRating)
                    ? "fill-accent text-accent"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <p className="text-muted-foreground">
            Based on {totalReviews} reviews
          </p>
        </div>

        {/* Right: Rating Distribution */}
        <div className="space-y-2">
          {ratingCounts.map(({ rating, count, percentage }) => (
            <button
              key={rating}
              onClick={() => setFilterRating(filterRating === rating ? null : rating)}
              className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                filterRating === rating
                  ? "bg-accent/10"
                  : "hover:bg-muted/50"
              }`}
            >
              <span className="text-sm font-medium w-6">{rating}</span>
              <Star className="h-4 w-4 fill-accent text-accent" />
              <Progress value={percentage} className="flex-1 h-2" />
              <span className="text-sm text-muted-foreground w-10 text-right">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter indicator */}
      {filterRating && (
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            Showing {filterRating}-star reviews
            <button
              onClick={() => setFilterRating(null)}
              className="ml-1 hover:text-destructive"
            >
              ×
            </button>
          </Badge>
          <span className="text-sm text-muted-foreground">
            {filteredReviews.length} reviews
          </span>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No reviews found for this rating.
          </div>
        ) : (
          filteredReviews.map((review, index) => (
            <div
              key={review.id}
              className="group p-6 rounded-2xl glass border border-border/50 hover:border-accent/30 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="w-12 h-12 rounded-full ring-2 ring-border"
                  />
                  {review.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-accent-foreground" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h4 className="font-semibold">{review.userName}</h4>
                    {review.verified && (
                      <Badge variant="outline" className="text-xs bg-accent/10 text-accent border-accent/30">
                        Verified Purchase
                      </Badge>
                    )}
                    <span className="text-sm text-muted-foreground ml-auto">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating
                            ? "fill-accent text-accent"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {review.comment}
                  </p>

                  {/* Review Images */}
                  {review.images && review.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {review.images.map((img, imgIndex) => (
                        <Dialog key={imgIndex}>
                          <DialogTrigger asChild>
                            <button className="relative group/img overflow-hidden rounded-lg">
                              <img
                                src={img}
                                alt={`Review image ${imgIndex + 1}`}
                                className="w-20 h-20 object-cover transition-transform group-hover/img:scale-110"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors flex items-center justify-center">
                                <ImageIcon className="h-5 w-5 text-white opacity-0 group-hover/img:opacity-100 transition-opacity" />
                              </div>
                            </button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl p-2">
                            <img
                              src={img}
                              alt={`Review image ${imgIndex + 1}`}
                              className="w-full h-auto rounded-lg"
                            />
                          </DialogContent>
                        </Dialog>
                      ))}
                    </div>
                  )}

                  {/* Helpful Actions */}
                  <div className="flex items-center gap-4 pt-3 border-t border-border/50">
                    <span className="text-sm text-muted-foreground">Was this helpful?</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleHelpful(review.id, true)}
                      disabled={helpfulReviews.has(review.id)}
                      className="gap-1.5 text-muted-foreground hover:text-accent"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>{(review.helpful || 0) + (helpfulReviews.has(review.id) ? 1 : 0)}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleHelpful(review.id, false)}
                      disabled={helpfulReviews.has(review.id)}
                      className="gap-1.5 text-muted-foreground hover:text-destructive"
                    >
                      <ThumbsDown className="h-4 w-4" />
                      <span>{review.notHelpful || 0}</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
