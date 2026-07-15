import { fireEvent, render, screen } from '@testing-library/react';
import ProgressBar from '@/components/ProgressBar/ProgressBar';

describe('ProgressBar', () => {
  it('рендерит input range с переданными значениями', () => {
    render(
      <ProgressBar max={100} value={25} step={1} onChange={jest.fn()} />,
    );

    const input = screen.getByRole('slider');

    expect(input).toHaveAttribute('max', '100');
    expect(input).toHaveAttribute('value', '25');
  });

  it('вызывает onChange при изменении значения', () => {
    const handleChange = jest.fn();

    render(
      <ProgressBar max={100} value={25} step={1} onChange={handleChange} />,
    );

    fireEvent.change(screen.getByRole('slider'), {
      target: { value: '40' },
    });

    expect(handleChange).toHaveBeenCalled();
  });
});
