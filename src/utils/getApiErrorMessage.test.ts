import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';

describe('getApiErrorMessage', () => {
  it('возвращает вложенную ошибку из data.errors', () => {
    const message = getApiErrorMessage({
      success: false,
      message: 'Данные в неверном формате.',
      data: {
        errors: {
          username: ['The username field is required.'],
        },
      },
    });

    expect(message).toBe('The username field is required.');
  });

  it('возвращает строковое message', () => {
    expect(
      getApiErrorMessage({
        message: 'Неверный пароль',
      }),
    ).toBe('Неверный пароль');
  });

  it('возвращает дефолтное сообщение для неизвестного ответа', () => {
    expect(getApiErrorMessage(null)).toBe(API_ERROR_MESSAGES.REQUEST_FAILED);
  });
});
