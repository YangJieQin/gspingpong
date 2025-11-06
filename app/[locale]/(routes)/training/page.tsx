import SectionHeader from '@/components/SectionHeader'
import priv from '@/data/privateLessons.json'
import adult from '@/data/adultGroup.json'
import kids from '@/data/groupLessons.json'

export default function Training() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 space-y-16">
      <section>
        <SectionHeader title="Private Lessons" subtitle="Per-coach rates for team and non-team members." />
        <div className="overflow-x-auto bg-white rounded-card border">
          <table className="w-full text-left">
            <thead className="bg-neutral-100">
              <tr>
                <th className="p-3 border">Coach</th>
                <th className="p-3 border">Single (Non-Team)</th>
                <th className="p-3 border">Single (Team)</th>
                <th className="p-3 border">10-Pack (Non-Team)</th>
                <th className="p-3 border">10-Pack (Team)</th>
                <th className="p-3 border">10-Pack w/ Group</th>
              </tr>
            </thead>
            <tbody>
              {priv.coaches.map((c) => (
                <tr key={c.name} className="odd:bg-white even:bg-neutral-50">
                  <td className="p-3 border font-medium">{c.name}</td>
                  <td className="p-3 border">
                    ${c.singleSession.nonTeam.oneHour}/hr · ${c.singleSession.nonTeam.halfHour}/30m · ${c.singleSession.nonTeam.fortyFiveMin}/45m
                  </td>
                  <td className="p-3 border">
                    ${c.singleSession.team.oneHour}/hr · ${c.singleSession.team.halfHour}/30m · ${c.singleSession.team.fortyFiveMin}/45m
                  </td>
                  <td className="p-3 border">
                    ${c.tenPack.nonTeam.oneHour} (hr) · ${c.tenPack.nonTeam.halfHour} (30m) · ${c.tenPack.nonTeam.fortyFiveMin} (45m)
                  </td>
                  <td className="p-3 border">
                    ${c.tenPack.team.oneHour} (hr) · ${c.tenPack.team.halfHour} (30m) · ${c.tenPack.team.fortyFiveMin} (45m)
                  </td>
                  <td className="p-3 border">
                    ${c.tenPackWithGroup.oneHour} (hr) · ${c.tenPackWithGroup.halfHour} (30m) · ${c.tenPackWithGroup.fortyFiveMin} (45m)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-neutral-600">Tip: “10-Pack w/ Group” pricing applies if you also purchase a group lesson package.</p>
      </section>

      <section>
        <SectionHeader title="Adult Group Training" subtitle="Coach-led and open sessions." />
        <div className="overflow-x-auto bg-white rounded-card border">
          <table className="w-full text-left">
            <thead className="bg-neutral-100">
              <tr>
                <th className="p-3 border">Title</th>
                <th className="p-3 border">Day</th>
                <th className="p-3 border">Time</th>
                <th className="p-3 border">Price</th>
              </tr>
            </thead>
            <tbody>
              {adult.sessions.map((s, i) => (
                <tr key={i} className="odd:bg-white even:bg-neutral-50">
                  <td className="p-3 border">{s.title}</td>
                  <td className="p-3 border">{s.day}</td>
                  <td className="p-3 border">{s.time}</td>
                  <td className="p-3 border">${s.price} {s.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-neutral-600">{adult.registration}</p>
      </section>

      <section>
        <SectionHeader title="Group Lesson Packages" subtitle={kids.window ? `Session Window: ${kids.window}` : ''} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kids.plans.map((p) => (
            <div key={p.name} className="bg-white rounded-card border p-5 shadow-card">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-neutral-700">{p.frequency}</p>
              <p className="text-neutral-700">{p.duration}</p>
              {"totalClasses" in p && <p className="text-neutral-600 text-sm">Total Classes: {(p as any).totalClasses}</p>}
              <p className="mt-3 font-semibold text-primary text-xl">${p.price}</p>
            </div>
          ))}
        </div>
        <ul className="mt-6 list-disc ml-6 text-neutral-700 space-y-1">
          {kids.policy.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </section>
    </main>
  )
}
