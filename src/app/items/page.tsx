import Link from "next/link";
async function fetchItems() {
  const res = await fetch("/api/items", { cache: "no-store" });
  return res.ok ? res.json() : [];
}
export default async function ItemsPage() {
  const items = await fetchItems();
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">GolfBuddy
9.2
golf
Moderate; requires user profile management and event scheduling features. Complexity
Social networking in sports
Problem&#x2F;Gap
Difficulty in finding compatible playing partners with similar skill levels and schedules.
Solution
A social networking app connecting golfers based on skill level, location, and availability.
Key Features

Profile creation with skill assessment
Matchmaking for compatible playing partners
Event organization
Integration with calendar apps
Community forums
Target Audience
Golfers seeking to expand their social circle and find regular playing partners.
Monetization
Freemium model with premium features for event management and advanced matchmaking.
Market Size
Growing interest in social sports and networking applications.
Competitive Edge
Tailored matchmaking based on detailed user profiles and preferences.: Items</h1>
      <Link className="text-blue-600 underline" href="/items/new">Create New</Link>
      <ul className="divide-y">
        {Array.isArray(items) && items.map((it: any) => (
          <li key={it.id} className="py-3">
            <div className="font-medium">{it.title}</div>
            {it.description && (<p className="text-sm text-gray-600">{it.description}</p>)}
          </li>
        ))}
      </ul>
    </main>
  );
}
