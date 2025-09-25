export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Noise cancelling, 20h battery, deep bass.",
    price: 99,
    image: "https://via.placeholder.com/300x200"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Tracks steps, heart rate, notifications.",
    price: 199,
    image: "https://via.placeholder.com/300x200"
  },
  {
    id: 3,
    name: "Gaming Mouse",
    description: "Ergonomic, RGB lights, precision sensor.",
    price: 49,
    image: "https://via.placeholder.com/300x200"
  }
]
