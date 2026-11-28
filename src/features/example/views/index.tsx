import { useGetListProduct } from "../services/query"

export default function Example() {
  const { data } = useGetListProduct()
  return (
    <div>
      {data?.products?.map((product) => (
        <div key={product.id}>{product.title}</div>
      ))}
    </div>
  )
}
