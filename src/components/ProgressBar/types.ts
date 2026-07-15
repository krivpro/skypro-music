import { ChangeEvent } from 'react';

export type ProgressBarProps = {
  max: number;
  value: number;
  step: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};
