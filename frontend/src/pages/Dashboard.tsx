export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Personal Cyber Safety Dashboard</h2>
        <p className="text-muted-foreground mt-2">Welcome back. Here is your recent threat timeline.</p>
      </div>
      
      {/* Skeleton for charts */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card text-card-foreground p-6 shadow-sm">
            <div className="h-12 w-12 rounded-full bg-muted animate-pulse mb-4" />
            <div className="h-4 w-24 bg-muted animate-pulse mb-2 rounded" />
            <div className="h-6 w-16 bg-muted animate-pulse rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
