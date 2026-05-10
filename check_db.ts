import { createAdminClient } from './lib/supabase/admin'

async function check() {
  const supabase = createAdminClient()
  
  console.log('--- PRODUCTS ---')
  const { data: products } = await supabase.from('products').select('*')
  console.log(products)

  console.log('--- CATEGORIES ---')
  const { data: categories } = await supabase.from('categories').select('*')
  console.log(categories)
}

check().catch(console.error)
