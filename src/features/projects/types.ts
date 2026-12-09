export interface ProjectGalleryImage {
  src: string
  altKey: string
}

export interface ConceptProject {
  slug: string

  titleKey: string
  industryKey: string
  cardDescriptionKey: string

  overviewKey: string
  scopeKey: string
  challengesKey: string
  solutionKey: string

  coverImage: string
  coverAltKey: string

  gallery: ProjectGalleryImage[]

  equipmentKeys: string[]
  relatedServiceKeys: string[]
}