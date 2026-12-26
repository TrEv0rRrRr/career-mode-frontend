export const userKeys = {
  all: ['users'] as const,

  byEmail: (email: string | undefined) => [...userKeys.all, email] as const,
};
