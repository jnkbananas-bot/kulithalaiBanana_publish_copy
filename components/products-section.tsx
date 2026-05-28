'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ShoppingCart, Plus, Minus, CheckCircle2 } from 'lucide-react'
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
  const [addedToCartId, setAddedToCartId] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        
        // Ensure data is an array
        const productsArray = Array.isArray(data) ? data : []
        setProducts(productsArray)
        console.log('[v0] Loaded', productsArray.length, 'products')

        // Initialize quantities and units
        const initialQuantities: Record<string, number> = {}
        const initialUnits: Record<string, PricingUnit> = {}
        productsArray.forEach((product: Product) => {
          initialQuantities[product.id] = 1
          initialUnits[product.id] = 'piece'
        })
        setQuantities(initialQuantities)
        setSelectedUnits(initialUnits)
      } catch (error) {
        console.error('[v0] Error fetching products:', error)
        setProducts([])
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
    
    // Show success animation on button
    setAddedToCartId(product.id)
    setTimeout(() => {
      setAddedToCartId(null)
    }, 1500)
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
    <section id="products" className="relative py-12 sm:py-24 px-4 bg-background overflow-hidden">

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center space-y-4">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full mb-2">
            FRESH FROM THE FARM
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Fresh Bananas</h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Premium quality bananas sourced fresh from local farmers in Kulithalai. 
            Directly from our fields to your doorstep.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const currentUnit = selectedUnits[product.id] || 'piece'
            const currentPrice = getPrice(product, currentUnit)
            const currentQuantity = quantities[product.id] || 1

            return (
              <Card
                key={product.id}
                className="group overflow-hidden border-border/50 hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col glass-morphism rounded-2xl h-full"
              >
                {/* Product Image */}
                <div className="relative w-full h-48 bg-muted/20 overflow-hidden flex items-center justify-center">
                  <Image
                    src={product.image_url && product.image_url.trim() !== '' ? product.image_url : 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80'}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      img.src = 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&q=80'
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 p-5 flex flex-col">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{product.name}</h3>

                  {product.description && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                  )}

                  {/* Unit Selector */}
                  <div className="mb-4">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-2">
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
                            className={`relative text-[10px] py-2 px-1 rounded-lg font-bold transition-all duration-200 active:scale-95 flex flex-col items-center justify-center ${
                              currentUnit === unit
                                ? 'bg-primary text-white shadow-lg shadow-primary/30 ring-2 ring-primary ring-offset-1 scale-[1.02]'
                                : isAvailable
                                  ? 'bg-muted/50 text-foreground hover:bg-primary/10 hover:text-primary border border-transparent'
                                  : 'bg-muted/20 text-muted-foreground cursor-not-allowed opacity-50'
                            }`}
                          >
                            {currentUnit === unit && (
                              <div className="absolute -top-1.5 -right-1.5 bg-white rounded-full text-primary shadow-sm">
                                <CheckCircle2 className="w-4 h-4" />
                              </div>
                            )}
                            <div>{unit.toUpperCase()}</div>
                            <div className={currentUnit === unit ? 'text-primary-foreground/90' : 'text-primary'}>₹{unitPrice}</div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Pricing and Qty */}
                  <div className="flex items-center justify-between gap-4 mb-4 mt-auto bg-primary/5 p-3 rounded-xl border border-primary/10">
                    <div className="flex-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground mb-0.5">Total Amount</p>
                      <p 
                        key={`${currentUnit}-${currentQuantity}`}
                        className="text-2xl font-black text-primary animate-in zoom-in duration-300"
                      >
                        ₹{(currentPrice * currentQuantity).toFixed(0)}
                      </p>
                    </div>
                    <div className="flex items-center bg-muted/30 rounded-full px-2 py-1 border border-border/50">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, -1)}
                        className="p-1 hover:text-primary transition-colors"
                        disabled={product.stock_quantity === 0}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-sm min-w-[1.5rem] text-center">
                        {currentQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(product.id, 1)}
                        className="p-1 hover:text-primary transition-colors"
                        disabled={product.stock_quantity === 0}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className={`w-full gap-2 rounded-xl shadow-lg transition-all active:scale-95 duration-300 ${
                      addedToCartId === product.id
                        ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-600/30'
                        : 'bg-primary hover:bg-primary/90 text-white shadow-primary/20 hover:translate-y-[-2px]'
                    }`}
                    disabled={product.stock_quantity === 0 || addedToCartId === product.id}
                  >
                    {addedToCartId === product.id ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 animate-in zoom-in duration-300" />
                        <span className="animate-in fade-in duration-300">Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </Button>

                  {product.stock_quantity === 0 && (
                    <p className="text-[10px] font-bold text-destructive mt-2 text-center uppercase tracking-widest">Out of stock</p>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20 glass-morphism rounded-3xl mt-12">
            <p className="text-muted-foreground font-medium">No fresh bananas available right now. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  )
}
