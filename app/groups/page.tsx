import GroupCard from "@/components/GroupCard";
import { getGroups } from "@/lib/data";

export default async function GroupsPage() {
  const groups = await getGroups();

  return (
    <div>
      <h1 className="text-3xl font-bold">All Groups</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {groups.map((group) => (
            <GroupCard key={group.id} group={group}/>
          ))}
      </div>
    </div>
  );
}