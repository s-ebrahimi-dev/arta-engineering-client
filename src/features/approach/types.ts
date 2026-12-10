export type ApproachIconName =
  | 'requirements'
  | 'evaluation'
  | 'sourcing'
  | 'delivery'

export interface ApproachStep {
  number: string
  icon: ApproachIconName
  titleKey: string
  descriptionKey: string
}
