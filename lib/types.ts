export type Classification = 'Oro' | 'Plata' | 'Bronce'

export interface Store {
  code: string
  name: string
  route: string
  address: string
  neighborhood: string
  lng: number
  lat: number
  lastMonthSales: number
  classification: Classification
}
