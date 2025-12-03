import { useState } from "react";
import { Search, Star, MessageSquare, ThumbsUp, Flag, Reply } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import reviews from "@/data/reviews.json";
import products from "@/data/products.json";
import users from "@/data/users.json";

export default function ReviewManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<typeof reviews[0] | null>(null);
  const [replyText, setReplyText] = useState("");

  const enrichedReviews = reviews.map(review => ({
    ...review,
    product: products.find(p => p.id === review.productId),
    user: users.find(u => u.id === review.userId),
  }));

  const filteredReviews = enrichedReviews.filter(review => {
    const matchesSearch = 
      review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.product?.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = ratingFilter === null || review.rating === ratingFilter;
    return matchesSearch && matchesRating;
  });

  const averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100,
  }));

  const handleReply = () => {
    if (!replyText.trim()) {
      toast.error("Please enter a reply");
      return;
    }
    toast.success("Reply sent successfully");
    setReplyDialogOpen(false);
    setReplyText("");
    setSelectedReview(null);
  };

  const renderStars = (rating: number, size = "h-4 w-4") => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`${size} ${i < rating ? "fill-accent text-accent" : "text-muted-foreground/30"}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold">Review Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and respond to customer reviews</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Average Rating Card */}
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="text-5xl font-bold">{averageRating.toFixed(1)}</div>
              <div>
                <div className="flex">{renderStars(Math.round(averageRating), "h-5 w-5")}</div>
                <p className="text-sm text-muted-foreground mt-1">{reviews.length} total reviews</p>
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="glass rounded-xl p-6 col-span-2">
            <p className="text-sm font-medium mb-3">Rating Distribution</p>
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <button
                  key={rating}
                  onClick={() => setRatingFilter(ratingFilter === rating ? null : rating)}
                  className={`w-full flex items-center gap-3 p-1 rounded transition-colors ${
                    ratingFilter === rating ? "bg-primary/10" : "hover:bg-muted/50"
                  }`}
                >
                  <span className="text-sm w-8">{rating} ★</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full gold-gradient rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-12">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          {ratingFilter && (
            <Button variant="outline" onClick={() => setRatingFilter(null)}>
              Clear Filter
            </Button>
          )}
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div key={review.id} className="glass rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Product Info */}
                  <div className="flex items-center gap-3 mb-3">
                    {review.product && (
                      <>
                        <img
                          src={review.product.images[0]}
                          alt={review.product.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium line-clamp-1">{review.product.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <div className="flex">{renderStars(review.rating)}</div>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Review Content */}
                  <p className="text-foreground/90">{review.comment}</p>

                  {/* Reviewer */}
                  <div className="flex items-center gap-2 mt-3">
                    <img
                      src={review.user?.avatar || "/placeholder.svg"}
                      alt={review.user?.username}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm text-muted-foreground">
                      {review.user?.username || "Anonymous"}
                    </span>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Verified Purchase
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => {
                      setSelectedReview(review);
                      setReplyDialogOpen(true);
                    }}
                  >
                    <Reply className="h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ThumbsUp className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                    <Flag className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Dialog */}
        <Dialog open={replyDialogOpen} onOpenChange={setReplyDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reply to Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {selectedReview && (
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex mb-2">{renderStars(selectedReview.rating)}</div>
                  <p className="text-sm">{selectedReview.comment}</p>
                </div>
              )}
              <Textarea
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setReplyDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleReply}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Send Reply
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
