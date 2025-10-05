'use client'
import data from '@/data/schedule.json'
import { useState } from 'react'

export default function ScheduleTable() {
  const [filter, setFilter] = useState('All')
  const days = data.hours.map(h => h.day)
  const filtered = data.hours.filter(h => filter === 'All' ? true : h.day === filter)

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button className={`px-3 py-1 border rounded-btn ${filter==='All'?'bg-secondary text-white':''}`} onClick={()=>setFilter('All')}>All</button>
        {days.map(d => (
          <button key={d} className={`px-3 py-1 border rounded-btn ${filter===d?'bg-secondary text-white':''}`} onClick={()=>setFilter(d)}>{d}</button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border">
          <thead className="bg-neutral-100">
            <tr>
              <th className="p-3 border">Day</th>
              <th className="p-3 border">Open</th>
              <th className="p-3 border">Close</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.day} className="odd:bg-white even:bg-neutral-50">
                <td className="p-3 border">{row.day}</td>
                <td className="p-3 border">{row.open}</td>
                <td className="p-3 border">{row.close}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
