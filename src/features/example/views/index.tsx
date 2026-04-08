import { useGetListProduct } from '@/features/example/hooks/query'
import React from 'react'

export default function Example() {
  const { data } = useGetListProduct()
  return (
    <div>
      {data?.products.map((product) => (
        <div key={product.id}>{product.title}</div>
      ))}
    </div>
  )
}
