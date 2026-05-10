'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LogOut, Package, ShoppingBag, TrendingUp, Check, X, Upload } from 'lucide-react'
import useSWR from 'swr'
import { useImageUpload } from '@/hooks/use-image-upload'

const fetcher = (url: string) => fetch(url).then(res => res.json())

interface Product {
  id: string
  name: string
  image_url: string | null
  price_per_piece: number | null
  price_per_dozen: number | null
  price_per_kg: number | null
  thar_price: number | null
  stock_quantity: number
  is_active: boolean
  category_id: string | null
}


interface Order {
  id: string
  customer_name: string
  total_price: number
  order_status: string
  created_at: string
}

const ORDER_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  { value: 'processing', label: 'Processing', color: 'bg-indigo-100 text-indigo-800' },
  { value: 'out_for_delivery', label: 'Out for Delivery', color: 'bg-purple-100 text-purple-800' },
  { value: 'delivered', label: 'Delivered', color: 'bg-green-100 text-green-800' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
]

function getStatusColor(status: string) {
  return ORDER_STATUSES.find(s => s.value === status)?.color || 'bg-gray-100 text-gray-800'
}

function getStatusLabel(status: string) {
  return ORDER_STATUSES.find(s => s.value === status)?.label || status
}

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthed, setIsAuthed] = useState(false)
  const [editingPrices, setEditingPrices] = useState<Record<string, any>>({})
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState<Record<string, boolean>>({})
  const [saveError, setSaveError] = useState<Record<string, string>>({})
  const [categoryError, setCategoryError] = useState<string | null>(null)
  const [categorySuccess, setCategorySuccess] = useState(false)
  const [uploadingImageForProduct, setUploadingImageForProduct] = useState<string | null>(null)
  
  const { uploadImage, isUploading } = useImageUpload()

  const { data: products, mutate: mutateProducts } = useSWR<Product[]>('/api/products?all=true', fetcher, {
    revalidateOnFocus: false,
  })

  const { data: orders, mutate: mutateOrders } = useSWR<Order[]>('/api/orders', fetcher, {
    revalidateOnFocus: false,
  })


  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      router.push('/admin/login')
    } else {
      setIsAuthed(true)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    router.push('/admin/login')
  }

  const handlePriceUpdate = async (productId: string) => {
    try {
      const updates = editingPrices[productId]
      if (!updates) return

      setSaveError(prev => { const n = { ...prev }; delete n[productId]; return n })

      const response = await fetch(`/api/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        mutateProducts()
        setEditingPrices(prev => {
          const newState = { ...prev }
          delete newState[productId]
          return newState
        })
        setSaveSuccess(prev => ({ ...prev, [productId]: true }))
        setTimeout(() => setSaveSuccess(prev => { const n = { ...prev }; delete n[productId]; return n }), 3000)
      } else {
        const errorData = await response.json()
        setSaveError(prev => ({ ...prev, [productId]: errorData.error || 'Failed to save' }))
      }
    } catch (error) {
      console.error('[v0] Error updating product:', error)
      setSaveError(prev => ({ ...prev, [productId]: 'Network error. Please try again.' }))
    }
  }

  const handleOrderStatusChange = async (orderId: string, newStatus: string) => {
    try {
      setUpdatingOrderId(orderId)

      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: newStatus }),
      })

      if (response.ok) {
        mutateOrders()
      } else {
        const errorData = await response.json()
        console.error('[v0] Failed to update order status:', errorData)
        alert(`Failed to update order status: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('[v0] Error updating order status:', error)
      alert('Network error. Please try again.')
    } finally {
      setUpdatingOrderId(null)
    }
  }

  const [showProductManager, setShowProductManager] = useState(false)
  const [productToDelete, setProductToDelete] = useState<string | null>(null)
  const [productError, setProductError] = useState<string | null>(null)
  const [productSuccess, setProductSuccess] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    image_url: '',
    price_per_piece: 0,
    price_per_dozen: 0,
    price_per_kg: 0,
    thar_price: 0,
    stock_quantity: 100,
    is_active: true
  })

  const handleAddProduct = async () => {
    try {
      setProductError(null)
      setProductSuccess(false)

      if (!newProduct.name.trim()) {
        setProductError('Product name is required')
        return
      }

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      })

      if (response.ok) {
        mutateProducts()
        setNewProduct({
          name: '',
          description: '',
          image_url: '',
          price_per_piece: 0,
          price_per_dozen: 0,
          price_per_kg: 0,
          thar_price: 0,
          stock_quantity: 100,
          is_active: true
        })
        setProductSuccess(true)
        setTimeout(() => setProductSuccess(false), 3000)
        setShowProductManager(false)
      } else {
        const errorData = await response.json()
        setProductError(errorData.error || 'Failed to create product')
      }
    } catch (error) {
      console.error('[v0] Error adding product:', error)
      setProductError('Network error. Please try again.')
    }
  }


  if (!isAuthed) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>
  }

  const totalOrders = orders?.length || 0
  const totalRevenue = orders?.reduce((sum, order) => sum + order.total_price, 0) || 0
  const pendingOrders = orders?.filter(o => o.order_status === 'pending').length || 0

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-white p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-primary/80 mt-1">Kulithalai Bananas Management</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-primary mt-2">{totalOrders}</p>
              </div>
              <ShoppingBag className="w-8 h-8 text-secondary/50" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Revenue</p>
                <p className="text-3xl font-bold text-secondary mt-2">₹{totalRevenue.toFixed(0)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-secondary/50" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Pending Orders</p>
                <p className="text-3xl font-bold text-accent mt-2">{pendingOrders}</p>
              </div>
              <Package className="w-8 h-8 text-accent/50" />
            </div>
          </Card>
        </div>



        {/* Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">Products</h2>
            <Button
              onClick={() => setShowProductManager(!showProductManager)}
              variant={showProductManager ? "outline" : "default"}
              className={showProductManager ? "text-red-500 hover:text-red-600" : "bg-secondary hover:bg-secondary/90 text-white"}
            >
              {showProductManager ? 'Close Product Manager' : 'Add New Product'}
            </Button>
          </div>

          {showProductManager && (
            <Card className="p-6 border-border mb-8 bg-primary/5">
              <h3 className="text-lg font-bold text-primary mb-4">Add New Product</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
                <input
                  type="text"
                  placeholder="Description (Optional)"
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
                <input
                  type="text"
                  placeholder="Image URL (Optional)"
                  value={newProduct.image_url}
                  onChange={e => setNewProduct({...newProduct, image_url: e.target.value})}
                  className="px-3 py-2 border border-border rounded-lg bg-white col-span-1 md:col-span-2"
                />
                <div className="col-span-1 md:col-span-2">
                  <label className="text-sm text-muted-foreground mb-2 block">Or upload an image:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        setUploadingImageForProduct('new')
                        const result = await uploadImage(file)
                        if (result.success && result.imageUrl) {
                          setNewProduct({...newProduct, image_url: result.imageUrl})
                          alert('Image uploaded successfully!')
                        } else {
                          alert(`Upload failed: ${result.error}`)
                        }
                        setUploadingImageForProduct(null)
                        e.target.value = ''
                      }
                    }}
                    disabled={uploadingImageForProduct === 'new'}
                    className="px-3 py-2 border border-border rounded-lg bg-white w-full"
                  />
                  {uploadingImageForProduct === 'new' && (
                    <p className="text-xs text-blue-600 mt-1">Uploading image...</p>
                  )}
                </div>
                <input
                  type="number"
                  placeholder="Price Per Piece (₹)"
                  value={newProduct.price_per_piece || ''}
                  onChange={e => setNewProduct({...newProduct, price_per_piece: parseFloat(e.target.value) || 0})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
                <input
                  type="number"
                  placeholder="Price Per Dozen (₹)"
                  value={newProduct.price_per_dozen || ''}
                  onChange={e => setNewProduct({...newProduct, price_per_dozen: parseFloat(e.target.value) || 0})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
                <input
                  type="number"
                  placeholder="Price Per KG (₹)"
                  value={newProduct.price_per_kg || ''}
                  onChange={e => setNewProduct({...newProduct, price_per_kg: parseFloat(e.target.value) || 0})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
                <input
                  type="number"
                  placeholder="Price Per Thar (₹)"
                  value={newProduct.thar_price || ''}
                  onChange={e => setNewProduct({...newProduct, thar_price: parseFloat(e.target.value) || 0})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />

                <input
                  type="number"
                  placeholder="Stock Quantity"
                  value={newProduct.stock_quantity || ''}
                  onChange={e => setNewProduct({...newProduct, stock_quantity: parseInt(e.target.value) || 0})}
                  className="px-3 py-2 border border-border rounded-lg bg-white"
                />
              </div>

              {productError && (
                <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
                  <X className="w-4 h-4" /> {productError}
                </div>
              )}
              {productSuccess && (
                <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2">
                  <Check className="w-4 h-4" /> Product created successfully
                </div>
              )}

              <Button onClick={handleAddProduct} className="w-full md:w-auto bg-secondary hover:bg-secondary/90">
                Create Product
              </Button>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-4">
            {products?.map((product) => (
              <Card key={product.id} className="p-6 border-border">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Stock: {product.stock_quantity} | Status: {product.is_active ? 'Active' : 'Inactive'}
                    </p>
                    {/* Current Prices */}
                    <div className="flex flex-wrap gap-3 mt-2">
                      {product.price_per_piece != null && product.price_per_piece > 0 && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Piece: ₹{product.price_per_piece}</span>
                      )}
                      {product.price_per_dozen != null && product.price_per_dozen > 0 && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Dozen: ₹{product.price_per_dozen}</span>
                      )}
                      {product.price_per_kg != null && product.price_per_kg > 0 && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">KG: ₹{product.price_per_kg}</span>
                      )}
                      {product.thar_price != null && product.thar_price > 0 && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Thar: ₹{product.thar_price}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      {saveSuccess[product.id] && (
                        <span className="text-xs text-green-600 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Saved
                        </span>
                      )}
                      <Button
                        onClick={() => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: {
                            name: product.name || '',
                            image_url: product.image_url || '',
                            price_per_piece: product.price_per_piece || 0,
                            price_per_dozen: product.price_per_dozen || 0,
                            price_per_kg: product.price_per_kg || 0,
                            thar_price: product.thar_price || 0,
                            is_active: product.is_active ?? true,
                          }
                        }))}
                        variant="outline"
                        className="text-sm"
                      >
                        Edit Product
                      </Button>
                      <Button
                        onClick={() => setProductToDelete(product.id)}
                        variant="destructive"
                        className="text-sm"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>

                </div>

                {saveError[product.id] && (
                  <div className="mt-2 px-3 py-2 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {saveError[product.id]}
                  </div>
                )}

                {editingPrices[product.id] && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4">
                    {/* Name */}
                    <div>
                      <label className="text-sm font-medium">Product Name</label>
                      <input
                        type="text"
                        value={editingPrices[product.id].name}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], name: e.target.value }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                    </div>

                    {/* Image URL */}
                    <div>
                      <label className="text-sm font-medium">Image URL</label>
                      <input
                        type="text"
                        value={editingPrices[product.id].image_url}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], image_url: e.target.value }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                      <label className="text-xs text-muted-foreground mt-2 block">Or upload new image:</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            setUploadingImageForProduct(product.id)
                            const result = await uploadImage(file)
                            if (result.success && result.imageUrl) {
                              setEditingPrices(prev => ({
                                ...prev,
                                [product.id]: { ...prev[product.id], image_url: result.imageUrl }
                              }))
                              alert('Image uploaded successfully!')
                            } else {
                              alert(`Upload failed: ${result.error}`)
                            }
                            setUploadingImageForProduct(null)
                            e.target.value = ''
                          }
                        }}
                        disabled={uploadingImageForProduct === product.id}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                      {uploadingImageForProduct === product.id && (
                        <p className="text-xs text-blue-600 mt-1">Uploading image...</p>
                      )}
                    </div>

                    {/* Price Per Piece */}
                    <div>
                      <label className="text-sm font-medium">Price Per Piece (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editingPrices[product.id].price_per_piece}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], price_per_piece: parseFloat(e.target.value) || 0 }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                    </div>

                    {/* Price Per Dozen */}
                    <div>
                      <label className="text-sm font-medium">Price Per Dozen (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editingPrices[product.id].price_per_dozen}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], price_per_dozen: parseFloat(e.target.value) || 0 }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                    </div>

                    {/* Price Per KG */}
                    <div>
                      <label className="text-sm font-medium">Price Per KG (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editingPrices[product.id].price_per_kg}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], price_per_kg: parseFloat(e.target.value) || 0 }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                    </div>

                    {/* Price Per Thar */}
                    <div>
                      <label className="text-sm font-medium">Price Per Thar (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={editingPrices[product.id].thar_price}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], thar_price: parseFloat(e.target.value) || 0 }
                        }))}
                        className="w-full mt-1 px-3 py-2 border border-border rounded-lg bg-background"
                      />
                    </div>

                    {/* Is Active */}
                    <div className="flex items-center gap-2 mt-4 mb-4">
                      <input
                        type="checkbox"
                        id={`active-${product.id}`}
                        checked={editingPrices[product.id].is_active}
                        onChange={(e) => setEditingPrices(prev => ({
                          ...prev,
                          [product.id]: { ...prev[product.id], is_active: e.target.checked }
                        }))}
                        className="w-4 h-4 text-primary"
                      />
                      <label htmlFor={`active-${product.id}`} className="text-sm font-medium cursor-pointer">
                        Product is Active (Visible on Home Page)
                      </label>
                    </div>

                    <div className="flex gap-2">

                      <Button
                        onClick={() => handlePriceUpdate(product.id)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Save
                      </Button>
                      <Button
                        onClick={() => setEditingPrices(prev => {
                          const newState = { ...prev }
                          delete newState[product.id]
                          return newState
                        })}
                        variant="outline"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-foreground">Customer</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders?.slice(0, 20).map((order) => (
                  <tr key={order.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 text-foreground">{order.customer_name}</td>
                    <td className="py-3 px-4 font-medium text-secondary">₹{order.total_price.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <select
                        value={order.order_status}
                        disabled={updatingOrderId === order.id}
                        onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                        className={`px-2 py-1 rounded-lg text-xs font-medium border-0 cursor-pointer focus:ring-2 focus:ring-primary/30 ${getStatusColor(order.order_status)} ${updatingOrderId === order.id ? 'opacity-50 cursor-wait' : ''}`}
                      >
                        {ORDER_STATUSES.map(status => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {(!orders || orders.length === 0) && (
              <p className="text-center text-muted-foreground py-8">No orders yet</p>
            )}
          </div>
        </div>
        {/* Delete Confirmation Modal */}
        {productToDelete && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to delete this product? This action cannot be undone and will forcefully remove it from all past orders.</p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setProductToDelete(null)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={async () => {
                    const id = productToDelete;
                    setProductToDelete(null);
                    try {
                      console.log('[v0] Deleting product:', id)
                      const res = await fetch(`/api/products/${id}`, { 
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' }
                      })
                      
                      const responseData = await res.json()
                      
                      if (res.ok) {
                        mutateProducts()
                        alert('Product deleted successfully')
                      } else {
                        console.error('[v0] Delete failed:', responseData)
                        alert(`Failed to delete product: ${responseData.error || 'Unknown error'}`)
                      }
                    } catch (e: any) {
                      console.error('[v0] Delete error:', e)
                      alert(`Network error during delete: ${e.message}`)
                    }
                  }}
                >
                  Confirm Delete
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
