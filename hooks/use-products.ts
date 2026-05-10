import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export interface Product {
  id: string
  name: string
  description: string | null
  image_url: string | null
  price_per_piece: number | null
  price_per_dozen: number | null
  price_per_kg: number | null
  stock_quantity: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CartItem {
  productId: string
  name: string
  quantity: number
  unit: 'piece' | 'dozen' | 'kg'
  price: number
  image_url: string | null
}

export function useProducts() {
  const { data, error, isLoading } = useSWR<Product[]>(
    '/api/products',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  )

  return {
    products: data || [],
    isLoading,
    isError: error,
  }
}

export function calculatePrice(product: Product, unit: 'piece' | 'dozen' | 'kg', quantity: number): number {
  let unitPrice = 0
  
  switch (unit) {
    case 'piece':
      unitPrice = product.price_per_piece || 0
      break
    case 'dozen':
      unitPrice = product.price_per_dozen || 0
      break
    case 'kg':
      unitPrice = product.price_per_kg || 0
      break
  }
  
  return unitPrice * quantity
}
