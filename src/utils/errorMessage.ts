interface ApiErrorLike {
  response?: { data?: { message?: string; Message?: string } };
}

/** Message sent by the API, or the fallback when the API sent none. */
export const getErrorMessage = (error: unknown, fallback: string): string => {
  const data = (error as ApiErrorLike | undefined)?.response?.data;
  return data?.message || data?.Message || fallback;
};
