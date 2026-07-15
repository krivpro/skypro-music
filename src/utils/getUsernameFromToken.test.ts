import {
  getUserIdFromToken,
  getUsernameFromToken,
} from '@/utils/getUsernameFromToken';

import { createMockToken } from '@/test-utils/createMockToken';

const createToken = createMockToken;

describe('getUsernameFromToken', () => {
  it('возвращает username из токена', () => {
    const token = createToken({
      id: '10',
      username: 'user@test.com',
      email: 'user@test.com',
    });

    expect(getUsernameFromToken(token)).toBe('user@test.com');
    expect(getUserIdFromToken(token)).toBe(10);
  });

  it('возвращает null для невалидного токена', () => {
    expect(getUsernameFromToken('invalid-token')).toBeNull();
    expect(getUserIdFromToken('invalid-token')).toBeNull();
  });
});
