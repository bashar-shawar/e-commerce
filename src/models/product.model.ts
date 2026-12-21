export interface Product {
  name: string
  description: string | null
  price: number
  stock: number
}

export interface ProductRow {
  id: number
  name: string
  description: string | null
  price: string // string instead of number because the decimal value from pg will be returned as string
  stock: number
}
