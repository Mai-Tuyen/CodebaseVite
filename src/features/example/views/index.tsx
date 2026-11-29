import { useQueryStates } from "nuqs"
import { useGetListProduct, useProductCategories } from "@/features/example/services/query"
import type { ProductListParams } from "@/features/example/services/api"
import { ProductsTable } from "@/features/example/components/products-table"
import { productTableConfig } from "@/features/example/product-table-config"
import { getActiveFilters } from "@/shared/libs/data-table-utils"
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert"
import { Button } from "@/shared/components/ui/button"

export default function Example() {
  const queryStateOptions = {
    history: "replace" as const,
    scroll: false,
    shallow: true,
    urlKeys: productTableConfig.urlKeys
  }
  const [tableState] = useQueryStates(productTableConfig.stateParsers, queryStateOptions)
  const [filterState] = useQueryStates(productTableConfig.filterParsers, queryStateOptions)
  const sort = tableState.sort[0]
  const params: ProductListParams = {
    page: tableState.page,
    perPage: tableState.perPage,
    sortBy: sort?.id,
    order: sort ? (sort.desc ? "desc" : "asc") : undefined,
    search: tableState.search,
    filters: getActiveFilters(Object.values(filterState).flatMap((items) => items ?? []))
  }
  const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useGetListProduct(params)
  const categories = useProductCategories()
  const rowCount = data?.total ?? 0
  const pageCount = rowCount === 0 ? 0 : Math.ceil(rowCount / params.perPage)

  return (
    <section className='flex min-h-full flex-col gap-4 py-4'>
      <header>
        <h1 className='text-xl font-semibold tracking-tight'>Products</h1>
        <p className='text-sm text-muted-foreground'>
          {data ? `${data.total} products from DummyJSON` : "Catalog from DummyJSON"}
          {isFetching && !isPending ? " · Updating…" : ""}
        </p>
      </header>

      {isPending ? (
        <DataTableSkeleton columnCount={9} filterCount={2} rowCount={10} />
      ) : isError ? (
        <Alert variant='destructive'>
          <AlertTitle>Could not load products</AlertTitle>
          <AlertDescription>{getErrorMessage(error)}</AlertDescription>
          <Button className='mt-3' variant='outline' onClick={() => refetch()}>
            Try again
          </Button>
        </Alert>
      ) : (
        <div className={isPlaceholderData ? "opacity-70" : undefined}>
          <ProductsTable
            products={data.products}
            pageCount={pageCount}
            rowCount={rowCount}
            categories={categories.data ?? []}
          />
        </div>
      )}
    </section>
  )
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  return "The products request failed."
}
