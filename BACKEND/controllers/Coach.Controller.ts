import { useQuery } from "@tanstack/react-query";
import {
  getCoachesList,
  InputType,
} from "../endpoints/coaches/list_GET.schema";

export const COACHES_LIST_QUERY_KEY = "coaches-list";

/**
 * A React Query hook to fetch a paginated and filtered list of coaches.
 *
 * @param params - The filtering and pagination parameters.
 * @param params.search - Optional search string to filter by name or bio.
 * @param params.specialization - Optional specialization to filter coaches.
 * @param params.page - The page number for pagination (defaults to 1).
 * @param params.limit - The number of items per page (defaults to 10).
 * @returns The result of the React Query `useQuery` hook.
 */
export const useCoaches = (params: InputType) => {
  const queryKey = [COACHES_LIST_QUERY_KEY, params];

  return useQuery({
    queryKey,
    queryFn: () => getCoachesList(params),
  });
};