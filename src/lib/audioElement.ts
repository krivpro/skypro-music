let audioElement: HTMLAudioElement | null = null;

export const registerAudioElement = (element: HTMLAudioElement | null) => {
  audioElement = element;
};

export const playTrackAudio = (src: string) => {
  if (!audioElement) {
    return;
  }

  audioElement.src = src;
  void audioElement.play().catch(() => {});
};

export const pauseTrackAudio = () => {
  audioElement?.pause();
};

export const resumeTrackAudio = () => {
  if (!audioElement) {
    return;
  }

  void audioElement.play().catch(() => {});
};
