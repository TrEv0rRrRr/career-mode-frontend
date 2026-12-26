export const userKeys = {
  all: ['users'] as const,

  byEmail: (email: string) => [...userKeys.all, email] as const,
};
