export interface PullRecord<T> {
  id: string
  title: string
  subtitle?: string
  /** Short figure line shown on the right, e.g. a price. */
  detail?: string
  /** The source record, handed back to onPull. */
  data: T
}
