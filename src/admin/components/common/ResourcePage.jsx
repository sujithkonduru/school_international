import { MetricCard } from './MetricCard'
import { PageHeading } from './PageHeading'
import { Panel } from './Panel'
import { DataTable } from './DataTable'

export function ResourcePage({
  title,
  description,
  eyebrow = 'School administration',
  summary,
  columns,
  rows,
  tableTitle,
}) {
  return (
    <>
      <PageHeading eyebrow={eyebrow} title={title} description={description} />
      {summary?.length > 0 && (
        <div className="admin-metrics-grid admin-metrics-grid--compact">
          {summary.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      )}
      <Panel
        className="admin-resource-panel"
        title={tableTitle ?? `${title} overview`}
        description="Illustrative demo records · No information is stored."
      >
        <DataTable columns={columns} rows={rows} label={`${title} records`} />
      </Panel>
    </>
  )
}
