import { toOptions } from '@/constants/filter.constants'

/** City choices of one country, biggest first. Each country is a small file in public/cities. */
export const useCities = (country: MaybeRefOrGetter<string>) => {
  const url = computed(
    () => `${import.meta.env.BASE_URL}cities/${encodeURIComponent(toValue(country))}.json`,
  )
  const { data, isFetching, error, execute } = useFetch(url, { refetch: true }).json<string[]>()

  // While the next country loads, the previous one's cities must not be offered.
  const options = computed(() => toOptions((!isFetching.value && data.value) || []))
  const hasFailed = computed(() => !isFetching.value && !!error.value)

  return { options, isFetching, hasFailed, retry: () => execute() }
}
