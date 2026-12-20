import { Card, Button, Select, Label, TextInput, Textarea } from "flowbite-react";
import { createTask } from "../api/taskapi.js";

export default function TaskForm() {

    async function handelSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const data = new FormData(form);

        const task = {
            title: data.get('title'),
            description: data.get('description') || '',
            status: data.get('status')
        }

        try {
            const savedTask = await createTask(task)
            console.log('task created', savedTask)
            form.reset();
        } catch (error) {
            console.error('Could not create task:', error);
        }

    }

    return (
        <Card className="mx-auto max-w-2xl border-gray-200">
            <form onSubmit={handelSubmit} className="flex max-w-md flex-col gap-4" >
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="title">Task Title</Label>
                    </div>
                    <TextInput id="title" type="text" name="title" placeholder="enter title" required />
                </div>
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="description">description</Label>
                    </div>
                    <Textarea id="description" placeholder="description" name="description" required rows={3} />
                </div>
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="status">status</Label>
                    </div>
                    <Select id="status" name="status">
                        <option value={"pending"}>pending</option>
                        <option value={"in-progress"}>in-progress</option>
                        <option value={"completed"}>completed</option>
                    </Select>
                </div>

                <Button type="submit" color='green' pill>Add task</Button>
            </form>
        </Card>
    );
}
