import { getListProductAPI } from '@/features/example/api'
import { useQuery } from '@tanstack/react-query'

export const useGetListProduct = () => {
  return useQuery({
    queryKey: ['list-product'],
    queryFn: getListProductAPI
  })
}
