import { useState } from "react";
import { ReviewForm } from "./ReviewForm";
import { ReviewList } from "./ReviewList";
import { Button } from "@/components/ui/button";
import { MessageSquarePlus, ChevronDown, ChevronUp } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface Review {
  id: string;
  productId: string;
  userId: string;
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

interface ReviewSectionProps {
  productId: string;
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

export function ReviewSection({
  productId,
  reviews,
  averageRating,
  totalReviews,
}: ReviewSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [localReviews, setLocalReviews] = useState(reviews);

  const handleSubmitReview = (newReview: {
    rating: number;
    comment: string;
    images: string[];
  }) => {
    const review: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userId: "current-user",
      userName: "You",
      userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser",
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
      images: newReview.images,
      helpful: 0,
      notHelpful: 0,
    };

    setLocalReviews(prev => [review, ...prev]);
    setShowForm(false);
  };

  // Recalculate average with local reviews
  const currentAverage = localReviews.length > 0
    ? localReviews.reduce((acc, r) => acc + r.rating, 0) / localReviews.length
    : averageRating;

  return (
    <div className="space-y-8">
      {/* Write Review Section */}
      <Collapsible open={showForm} onOpenChange={setShowForm}>
        <CollapsibleTrigger asChild>
          <Button
            variant={showForm ? "secondary" : "default"}
            className="gap-2 w-full sm:w-auto"
          >
            {showForm ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Cancel Review
              </>
            ) : (
              <>
                <MessageSquarePlus className="h-4 w-4" />
                Write a Review
              </>
            )}
          </Button>
        </CollapsibleTrigger>
        
        <CollapsibleContent className="mt-6">
          <div className="p-6 rounded-2xl glass border border-accent/20 animate-fade-in">
            <h3 className="text-lg font-semibold mb-6">Share Your Experience</h3>
            <ReviewForm productId={productId} onSubmit={handleSubmitReview} />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Reviews List */}
      <ReviewList
        reviews={localReviews}
        averageRating={currentAverage}
        totalReviews={localReviews.length}
      />
    </div>
  );
}
