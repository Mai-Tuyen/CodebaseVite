import { useGetListProduct } from "@/features/example/services/query"
import { ProductsTable } from "@/features/example/components/products-table"
import { DataTableSkeleton } from "@/components/data-table/data-table-skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/shared/components/ui/alert"
import { Button } from "@/shared/components/ui/button"

export default function Example() {
  const { data, isPending, isError, error, refetch, isFetching } = useGetListProduct()

  return (
    <section className='flex min-h-full flex-col gap-4 py-4'>
      <header className='flex flex-wrap items-end justify-between gap-3'>
        <div>
          <h1 className='text-xl font-semibold tracking-tight'>Products</h1>
          <p className='text-sm text-muted-foreground'>
            {data ? `${data.total} products from DummyJSON` : "Catalog from DummyJSON"}
            {isFetching && !isPending ? " · Updating…" : ""}
          </p>
        </div>
      </header>

      {isPending ? (
        <DataTableSkeleton columnCount={10} filterCount={6} rowCount={10} />
      ) : isError ? (
        <Alert variant='destructive'>
          <AlertTitle>Could not load products</AlertTitle>
          <AlertDescription>{getErrorMessage(error)}</AlertDescription>
          <Button className='mt-3' variant='outline' onClick={() => refetch()}>
            Try again
          </Button>
        </Alert>
      ) : (
        <ProductsTable products={data.products} />
      )}
    </section>
  )
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  return "The products request failed."
}
