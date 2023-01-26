import { reactive, toRefs } from "vue";

interface State<T> {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | undefined;
}

export const useFetch = async <T>(
  url: string,
  options?: Record<string, unknown>
) => {
  const state = reactive<State<T>>({
    data: null,
    isLoading: false,
    isError: false,
    errorMessage: undefined,
  });

  const fetchData = async () => {
    state.isLoading = true;
    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        state.isError = true;
        // state.errorMessage =
        //   (await response.json()).message ?? `errorCode${response.status}`;
        try {
          state.errorMessage = (await response.json()).message;
        } catch (error: unknown) {
          if (error instanceof Error) {
            state.errorMessage = `error.code.${response.status}`;
          }
        }
      }

      state.data = await response.json();
    } catch (error: unknown) {
      if (error instanceof Error) {
        state.isError = true;
        state.errorMessage = state.errorMessage ?? "error.code.500";
        // throw new Error(error.message);
      }
    } finally {
      state.isLoading = false;
    }
  };

  await fetchData();

  return {
    ...toRefs(state),
  };
};
