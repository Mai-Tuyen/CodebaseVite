import type { ColumnDef, ReactTable } from "@tanstack/react-table"
import type { Product } from "@/features/example/services/type"
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header"
import { Checkbox } from "@/shared/components/ui/checkbox"
import type { DataTableFeatures } from "@/shared/libs/data-table-features"
import { AvailabilityBadge, ProductSelectHeader } from "@/features/example/components/product-cells"
import type { ColumnSelectOption } from "@/shared/libs/data-table-types"
import { formatDate } from "@/shared/libs/format"

export interface ProductColumnOptions {
  brands: ColumnSelectOption[]
  categories: ColumnSelectOption[]
  availability: ColumnSelectOption[]
  price: { min: number; max: number }
  discount: { min: number; max: number }
  rating: { min: number; max: number }
  stock: { min: number; max: number }
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
})

export function getProductColumnOptions(products: Product[]): ProductColumnOptions {
  let priceMin = Number.POSITIVE_INFINITY
  let priceMax = Number.NEGATIVE_INFINITY
  let discountMin = Number.POSITIVE_INFINITY
  let discountMax = Number.NEGATIVE_INFINITY
  let ratingMin = Number.POSITIVE_INFINITY
  let ratingMax = Number.NEGATIVE_INFINITY
  let stockMin = Number.POSITIVE_INFINITY
  let stockMax = Number.NEGATIVE_INFINITY
  const brands = new Set<string>()
  const categories = new Set<string>()
  const availability = new Set<string>()

  for (const product of products) {
    priceMin = Math.min(priceMin, product.price)
    priceMax = Math.max(priceMax, product.price)
    discountMin = Math.min(discountMin, product.discountPercentage)
    discountMax = Math.max(discountMax, product.discountPercentage)
    ratingMin = Math.min(ratingMin, product.rating)
    ratingMax = Math.max(ratingMax, product.rating)
    stockMin = Math.min(stockMin, product.stock)
    stockMax = Math.max(stockMax, product.stock)
    if (product.brand) brands.add(product.brand)
    categories.add(product.category)
    availability.add(product.availabilityStatus)
  }

  return {
    brands: toOptions([...brands]),
    categories: toOptions([...categories]),
    availability: toOptions([...availability], false),
    price: finiteRange(priceMin, priceMax),
    discount: finiteRange(discountMin, discountMax),
    rating: finiteRange(ratingMin, ratingMax),
    stock: finiteRange(stockMin, stockMax)
  }
}

export function getProductColumns(options: ProductColumnOptions): ColumnDef<DataTableFeatures, Product>[] {
  return [
    {
      id: "select",
      size: 40,
      enableHiding: false,
      enableSorting: false,
      header: ({ table }) => <ProductSelectHeader table={table as ReactTable<DataTableFeatures, Product, unknown>} />,
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(checked) => row.toggleSelected(checked)}
          aria-label={`Select ${row.original.title}`}
        />
      )
    },
    {
      id: "title",
      accessorKey: "title",
      size: 280,
      enableHiding: false,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: { label: "Product" },
      cell: ({ row }) => (
        <div className='flex min-w-0 items-center gap-3'>
          <img src={row.original.thumbnail} alt='' className='size-9 shrink-0 rounded-md border object-cover' />
          <div className='min-w-0'>
            <p className='truncate font-medium'>{row.original.title}</p>
            <p className='truncate text-xs text-muted-foreground'>{row.original.sku}</p>
          </div>
        </div>
      )
    },
    {
      id: "brand",
      accessorKey: "brand",
      size: 160,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: { label: "Brand", variant: "select", options: options.brands },
      cell: ({ getValue }) => getValue<string>() || "—"
    },
    {
      id: "category",
      accessorKey: "category",
      size: 170,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: { label: "Category", variant: "select", options: options.categories },
      cell: ({ getValue }) => formatToken(getValue<string>())
    },
    {
      id: "price",
      accessorKey: "price",
      size: 120,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: {
        label: "Price",
        variant: "number",
        unit: "$",
        min: options.price.min,
        max: options.price.max
      },
      cell: ({ getValue }) => <span className='tabular-nums'>{currency.format(getValue<number>())}</span>
    },
    {
      id: "discountPercentage",
      accessorKey: "discountPercentage",
      size: 130,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: {
        label: "Discount",
        variant: "number",
        unit: "%",
        min: options.discount.min,
        max: options.discount.max
      },
      cell: ({ getValue }) => <span className='tabular-nums'>{getValue<number>().toFixed(2)}%</span>
    },
    {
      id: "rating",
      accessorKey: "rating",
      size: 110,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: {
        label: "Rating",
        variant: "number",
        min: options.rating.min,
        max: options.rating.max
      },
      cell: ({ getValue }) => <span className='tabular-nums'>{getValue<number>().toFixed(2)}</span>
    },
    {
      id: "stock",
      accessorKey: "stock",
      size: 110,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: {
        label: "Stock",
        variant: "number",
        min: options.stock.min,
        max: options.stock.max
      },
      cell: ({ getValue }) => <span className='tabular-nums'>{getValue<number>()}</span>
    },
    {
      id: "availabilityStatus",
      accessorKey: "availabilityStatus",
      size: 150,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: {
        label: "Availability",
        variant: "select",
        options: options.availability
      },
      cell: ({ getValue }) => <AvailabilityBadge status={getValue<string>()} />
    },
    {
      id: "inStock",
      accessorFn: (product) => product.stock > 0,
      size: 120,
      enableColumnFilter: true,
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: { label: "In stock", variant: "boolean" },
      cell: ({ getValue }) => (getValue<boolean>() ? "Yes" : "No")
    },
    {
      id: "updatedAt",
      accessorFn: (product) => product.meta.updatedAt,
      size: 170,
      enableColumnFilter: true,
      sortFn: "datetime",
      header: ({ column }) => <DataTableColumnHeader column={column} />,
      meta: { label: "Updated", variant: "date" },
      cell: ({ getValue }) => formatDate(getValue<string>())
    }
  ]
}

function toOptions(values: string[], format = true): ColumnSelectOption[] {
  return values
    .toSorted((a, b) => a.localeCompare(b))
    .map((value) => ({
      label: format ? formatToken(value) : value,
      value
    }))
}

function formatToken(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function finiteRange(min: number, max: number) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return { min: 0, max: 0 }
  if (min === max) return { min, max: min + 1 }
  return { min, max }
}
