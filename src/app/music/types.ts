export type MusicErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};
