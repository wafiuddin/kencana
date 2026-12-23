/** One observation, in display order. Pie and donut charts accept nonnegative values. */
export interface ChartItem {
  label: string
  value: number
}

/** A named line. Use null to leave a gap at a particular observation. */
export interface ChartSeries {
  label: string
  items: readonly { label: string; value: number | null }[]
}

/** The horizontal coordinate is x and the vertical coordinate is value. */
export interface ScatterChartItem extends ChartItem {
  x: number
}

export interface GraphNode {
  /** A stable, nonempty identifier unique within the graph. */
  value: string
  label: string
  /** Undirected connections to other node values. Supply each connection at either end. */
  links?: readonly string[]
}
