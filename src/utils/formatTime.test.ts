import { formatTime } from '@/utils/formatTime';

describe('formatTime', () => {
  it('форматирует секунды в mm:ss', () => {
    expect(formatTime(125)).toBe('2:05');
  });

  it('добавляет ведущий ноль для секунд', () => {
    expect(formatTime(61)).toBe('1:01');
  });

  it('округляет дробные секунды вниз', () => {
    expect(formatTime(59.9)).toBe('0:59');
  });
});
