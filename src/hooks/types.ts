export type UseLikeTrackReturn = {
  isLoading: boolean;
  errorMessage: string | null;
  toggleLike: () => void;
  isLiked: boolean;
  likesCount: number;
};
