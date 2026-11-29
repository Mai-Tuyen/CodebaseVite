import { useMemo } from "react"
import type { ReactTable } from "@tanstack/react-table"
import type { Product } from "@/features/example/services/type"
import { DataTable } from "@/components/data-table/data-table"
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar"
import { useDataTable } from "@/hooks/use-data-table"
import { getVisibleSelectedRows } from "@/shared/libs/data-table-utils"
import type { DataTableFeatures } from "@/shared/libs/data-table-features"
import { Button } from "@/shared/components/ui/button"
import { getProductColumnOptions, getProductColumns } from "@/features/example/components/product-columns"

export function ProductsTable({ products }: { products: Product[] }) {
  const columnOptions = useMemo(() => getProductColumnOptions(products), [products])
  const columns = useMemo(() => getProductColumns(columnOptions), [columnOptions])

  const { table } = useDataTable({
    data: products,
    columns,
    mode: "client",
    getRowId: (product) => String(product.id),
    enableRowSelection: true,
    config: {
      defaultPageSize: 10,
      defaultSorting: [{ id: "title", desc: false }]
    },
    initialState: {
      columnPinning: { start: ["select", "title"], end: [] }
    }
  })

  return (
    <DataTable
      table={table}
      aria-label='Products'
      stickyHeader
      className='min-h-0'
      actionBar={<ProductSelectionBar table={table} />}
    >
      <DataTableToolbar table={table} globalFilterPlaceholder='Search products' />
    </DataTable>
  )
}

function ProductSelectionBar({ table }: { table: ReactTable<DataTableFeatures, Product, unknown> }) {
  return (
    <table.Subscribe selector={() => getVisibleSelectedRows(table).length}>
      {(count) => (
        <div className='flex items-center justify-between gap-3 rounded-md border bg-muted/40 px-3 py-2'>
          <p className='text-sm'>{count} selected</p>
          <Button variant='outline' size='sm' onClick={() => table.resetRowSelection()}>
            Clear
          </Button>
        </div>
      )}
    </table.Subscribe>
  )
}
