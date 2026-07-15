type TokenPayload = {
  id?: string | number;
  username?: string;
  email?: string;
};

const parseTokenPayload = (token: string): TokenPayload | null => {
  try {
    const payloadPart = token.split('.')[1];

    if (!payloadPart) {
      return null;
    }

    const normalized = payloadPart.replace(/-/g, '+').replace(/_/g, '/');

    return JSON.parse(atob(normalized)) as TokenPayload;
  } catch {
    return null;
  }
};

export const getUserIdFromToken = (token: string): number | null => {
  const payload = parseTokenPayload(token);

  if (!payload || payload.id === undefined || payload.id === null) {
    return null;
  }

  const userId = Number(payload.id);

  return Number.isNaN(userId) ? null : userId;
};

export const getUsernameFromToken = (token: string): string | null => {
  const payload = parseTokenPayload(token);

  if (!payload) {
    return null;
  }

  if (typeof payload.username === 'string') {
    return payload.username;
  }

  if (typeof payload.email === 'string') {
    return payload.email;
  }

  return null;
};
