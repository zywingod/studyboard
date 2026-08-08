import TaskItem from "@/components/TaskItem";
import { getGroupById } from "@/lib/data";

export default async function GroupPage({params}:{params:{id:string}}){
    const { id } = await params;
    const group = await getGroupById(id);
    console.log(group);

    async function getTasks(id: string) {
        const group = await getGroupById(id);
        return group?.tasks;
    }

    const tasks = await getTasks(id);

    return(
        <div className="p-6 max-w-2xl mx-auto border border-gray-700 rounded-lg">
            <h1 className="text-xl font-semibold">
                {group?.name}
            </h1>
            <h2 className="text-gray-400">
                {group?.subject}
            </h2>
            <h3 className="text-gray-500 text-sm mb-4">
                {group?.memberCount}
            </h3>
            <ul className="space-y-2">
                {tasks?.map((task) => (
                    <TaskItem key={task.id} task={task} />
                ))}
            </ul>
        </div>
    )
}