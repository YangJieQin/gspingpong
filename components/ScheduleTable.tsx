'use client'
import data from '@/data/schedule.json'

export default function ScheduleTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border bg-white rounded-card">
        <thead className="bg-neutral-100">
          <tr>
            <th className="p-3 border">Day</th>
            <th className="p-3 border">Open</th>
            <th className="p-3 border">Close</th>
          </tr>
        </thead>
        <tbody>
          {data.hours.map((row) => (
            <tr key={row.day} className="odd:bg-white even:bg-neutral-50">
              <td className="p-3 border">{row.day}</td>
              <td className="p-3 border">{row.open}</td>
              <td className="p-3 border">{row.close}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
