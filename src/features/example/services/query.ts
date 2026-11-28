import { getListProductAPI } from "@/features/example/services/api"
import { useQuery } from "@tanstack/react-query"

export const useGetListProduct = () => {
  return useQuery({
    queryKey: ["list-product"],
    queryFn: getListProductAPI
  })
}
