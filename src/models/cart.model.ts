export interface CartItemRow {
  productId: number
  productName: string
  price: string // pg returns NUMERIC values as string
  quantity: number
}
