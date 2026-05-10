'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ShoppingCart, Plus, Minus } from 'lucide-react'
import { useCart, type CartItem } from '@/lib/cart-context'

interface Product {
  id: string
  name: string
  description: string | null
  image_url: string | null
  price_per_piece: number | null
  price_per_dozen: number | null
  price_per_kg: number | null
  thar_price: number | null
  stock_quantity: number
  is_active: boolean
}

type PricingUnit = 'piece' | 'dozen' | 'kg' | 'thar'

export function ProductsSection() {
  const { addItem } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [selectedUnits, setSelectedUnits] = useState<Record<string, PricingUnit>>({})

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        setProducts(data)
        console.log('[v0] Loaded', data.length, 'products')

        // Initialize quantities and units
        const initialQuantities: Record<string, number> = {}
        const initialUnits: Record<string, PricingUnit> = {}
        data.forEach((product: Product) => {
          initialQuantities[product.id] = 1
          initialUnits[product.id] = 'piece'
        })
        setQuantities(initialQuantities)
        setSelectedUnits(initialUnits)
      } catch (error) {
        console.error('[v0] Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const getPrice = (product: Product, unit: PricingUnit): number => {
    switch (unit) {
      case 'piece':
        return product.price_per_piece || 0
      case 'dozen':
        return product.price_per_dozen || 0
      case 'kg':
        return product.price_per_kg || 0
      case 'thar':
        return product.thar_price || 0
      default:
        return 0
    }
  }

  const getUnitLabel = (unit: PricingUnit): string => {
    switch (unit) {
      case 'piece':
        return 'Per Piece'
      case 'dozen':
        return 'Per Dozen'
      case 'kg':
        return 'Per KG'
      case 'thar':
        return 'Full Thar'
      default:
        return unit
    }
  }

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }))
  }

  const handleUnitChange = (productId: string, unit: PricingUnit) => {
    setSelectedUnits((prev) => ({
      ...prev,
      [productId]: unit,
    }))
    console.log('[v0] Changed unit for product', productId, 'to', unit)
  }

  const handleAddToCart = (product: Product) => {
    const unit = selectedUnits[product.id] || 'piece'
    const quantity = quantities[product.id] || 1
    const price = getPrice(product, unit)

    if (price <= 0) {
      console.error('[v0] Invalid price for unit:', unit)
      return
    }

    const cartItem: CartItem = {
      productId: product.id,
      name: product.name,
      quantity,
      unit,
      price,
      image_url: product.image_url,
    }

    addItem(cartItem)
    console.log('[v0] Added to cart:', product.name, quantity, unit, '₹' + price)

    // Reset quantity
    setQuantities((prev) => ({
      ...prev,
      [product.id]: 1,
    }))
  }

  if (loading) {
    return (
      <section id="products" className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-muted-foreground">Loading products...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="products" className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Fresh Bananas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium quality bananas sourced fresh from local farmers. Choose your preferred quantity and unit.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const currentUnit = selectedUnits[product.id] || 'piece'
            const currentPrice = getPrice(product, currentUnit)
            const currentQuantity = quantities[product.id] || 1

            return (
              <Card
                key={product.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                {/* Product Image */}
                <div className="relative w-full h-48 bg-muted/20 overflow-hidden flex items-center justify-center">
                  <Image
                    src={product.image_url && product.image_url.trim() !== '' ? product.image_url : 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80'}
                    alt={product.name}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      img.src = 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80'
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 p-4 flex flex-col">
                  <h3 className="text-lg font-bold text-foreground mb-2">{product.name}</h3>

                  {product.description && (
                    <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                  )}

                  {/* Unit Selector */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-foreground mb-2">
                      Select Unit
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['piece', 'dozen', 'kg', 'thar'] as PricingUnit[]).map((unit) => {
                        const unitPrice = getPrice(product, unit)
                        const isAvailable = unitPrice > 0

                        return (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => handleUnitChange(product.id, unit)}
                            disabled={!isAvailable}
                            className={`text-xs py-2 px-2 rounded font-medium transition-colors ${
                              currentUnit === unit
                                ? 'bg-primary text-white'
                                : isAvailable
                                  ? 'bg-muted text-foreground hover:bg-muted/80'
                                  : 'bg-muted/30 text-muted-foreground cursor-not-allowed'
                            }`}
                          >
                            <div className="font-semibold text-xs">
                              {unit === 'piece' ? 'Piece' : unit === 'dozen' ? 'Dozen' : unit === 'kg' ? 'KG' : 'Thar'}
                            </div>
                            <div className="text-xs">₹{unitPrice}</div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Current Price */}
                  <div className="bg-primary/5 rounded-lg p-3 mb-4 border border-primary/20">
                    <p className="text-xs text-muted-foreground mb-1">Unit Price</p>
                    <p className="text-2xl font-bold text-primary">₹{currentPrice.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground mt-1">{getUnitLabel(currentUnit)}</p>
                  </div>

                  {/* Quantity Selector */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-foreground mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center justify-between bg-muted/20 rounded-lg p-2">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, -1)}
                        className="p-1 hover:bg-muted rounded"
                        disabled={product.stock_quantity === 0}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold min-w-[2rem] text-center">
                        {currentQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, 1)}
                        className="p-1 hover:bg-muted rounded"
                        disabled={product.stock_quantity === 0}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Total for this item */}
                  <div className="text-center mb-4">
                    <p className="text-xs text-muted-foreground">Total for this selection</p>
                    <p className="text-xl font-bold text-secondary">
                      ₹{(currentPrice * currentQuantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-primary hover:bg-primary/90 text-white gap-2 mt-auto"
                    disabled={product.stock_quantity === 0}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </Button>

                  {product.stock_quantity === 0 && (
                    <p className="text-xs text-destructive mt-2 text-center">Out of stock</p>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  )
}
