import type { ListProductResponse } from "@/features/example/services/type"
import { api } from "@/global/libs/axios"

export const getListProductAPI = async (): Promise<ListProductResponse> => {
  const response = await api.get<ListProductResponse>("/products", {
    // params: {
    //   limit: 10,
    //   skip: 0
    // }
  })
  return response.data
}
