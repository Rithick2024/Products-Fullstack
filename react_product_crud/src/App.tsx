import { useEffect, useState, useCallback } from 'react'
import { productService } from './services/productService'
import { Product } from './types/product'
import ProductModal from './components/ProductModal'
import ProductHeader from './components/ProductHeader'
import ProductFilters from './components/ProductFilters'
import ProductTable from './components/ProductTable'
import ProductPagination from './components/ProductPagination'
import toast, { Toaster } from 'react-hot-toast'
import Swal from 'sweetalert2'


export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  
  // Filters & Pagination
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [isActiveFilter, setIsActiveFilter] = useState<string>('')
  const [page, setPage] = useState(1)
  const [limit] = useState(5)
  const [total, setTotal] = useState(0)
  const [sortBy, setSortBy] = useState('product_name')
  const [sortOrder, setSortOrder] = useState('asc')

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const data = await productService.getCategories()
      setCategories(data)
    } catch (err) {
      console.error("Failed to fetch categories", err)
      toast.error('Failed to load categories.')
    }
  }

  // Fetch Products
  const fetchProducts = useCallback(async () => {
    try {
      const data = await productService.getProducts({
        page,
        limit,
        search: debouncedSearch,
        category: categoryFilter,
        is_active: isActiveFilter,
        sort_by: sortBy,
        sort_order: sortOrder
      })
      setProducts(data.data)
      setTotal(data.total)
    } catch (err) {
      console.error("Failed to fetch products", err)
      toast.error('Failed to load products.')
    }
  }, [page, limit, debouncedSearch, categoryFilter, isActiveFilter, sortBy, sortOrder])

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1) // reset to page 1 on new search
    }, 500)
    return () => clearTimeout(handler)
  }, [search])

  // Fetch data on mount / changes
  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('asc')
    }
    setPage(1)
  }

  const handleSave = async (data: Product) => {
    try {
      if (editing?.id) {
        await productService.updateProduct(editing.id, data)
        toast.success('Product updated successfully!')
      } else {
        await productService.createProduct(data)
        toast.success('Product created successfully!')
      }
      setOpen(false)
      setEditing(null)
      fetchProducts()
    } catch (err) {
      console.error("Failed to save product", err)
      toast.error('Failed to save product. Please try again.')
    }
  }

  const handleDelete = async (id?: string) => {
    if (!id) return

    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    })

    if (result.isConfirmed) {
      try {
        await productService.deleteProduct(id)
        toast.success('Product deleted successfully!')
        
        // Reset to page 1 if we are on the last item of a page
        if (products.length === 1 && page > 1) {
          setPage(page - 1)
        } else {
          fetchProducts()
        }
      } catch (err) {
        console.error("Failed to delete product", err)
        toast.error('Failed to delete product.')
      }
    }
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="min-h-screen p-8 bg-slate-50 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <ProductHeader 
          onAddProduct={() => {
            setEditing(null)
            setOpen(true)
          }} 
        />

        <ProductFilters 
          search={search}
          setSearch={setSearch}
          categoryFilter={categoryFilter}
          setCategoryFilter={(val) => {
            setCategoryFilter(val)
            setPage(1)
          }}
          isActiveFilter={isActiveFilter}
          setIsActiveFilter={(val) => {
            setIsActiveFilter(val)
            setPage(1)
          }}
          categories={categories}
        />

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <ProductTable 
            products={products}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={(product) => {
              setEditing(product)
              setOpen(true)
            }}
            onDelete={handleDelete}
          />
          
          <ProductPagination 
            page={page}
            limit={limit}
            total={total}
            totalPages={totalPages}
            setPage={setPage}
          />
        </div>
      </div>

      <ProductModal
        open={open}
        categories={categories}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        product={editing}
      />
      <Toaster position="top-right" />
    </div>
  )
}
