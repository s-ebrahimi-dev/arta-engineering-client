export type ProductCategory =
  | 'pumps'
  | 'valves'
  | 'instrumentation'
  | 'electricalEquipment'

export interface FeaturedProduct {
  slug: string
  category: ProductCategory
  image: string
  titleKey: string
  descriptionKey: string
}