import { ProgressBarProps } from './types';
import styles from './ProgressBar.module.css';

export default function ProgressBar({
  max,
  value,
  step,
  onChange,
}: ProgressBarProps) {
  return (
    <input
      className={styles.styledProgressInput}
      type="range"
      min="0"
      max={max || 0}
      value={value}
      step={step}
      onChange={onChange}
    />
  );
}
