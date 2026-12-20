import { useEffect, useState } from 'react';
import {
    Alert,
    Spinner,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    Card,
    Button,
    Select
} from 'flowbite-react';
import { getTasks, deleteTask, updateTask } from '../api/taskapi.js';

export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadTasks = async () => {
            try {
                setTasks(await getTasks());
            } catch {
                setError('Could not load tasks.');
            } finally {
                setLoading(false);
            }
        };

        loadTasks();
    }, []);

    const handelDelete = async (id) => {
        try {
            await deleteTask(id);
            setTasks((tasks) => tasks.filter(task => task._id !== id))
        } catch (error) {
            setError('Could not delete task.');
        }
    }

    const handleStatusChange = async (id, status) => {
        try {
            const updatedTask = await updateTask(id, { status });
            setTasks((currentTasks) =>
                currentTasks.map((task) => (task._id === id ? updatedTask : task))
            );
        } catch {
            setError('Could not update task.');
        }
    };

    if (loading) {
        return <Spinner aria-label="Loading tasks" />;
    }

    if (error) {
        return <Alert color="failure">{error}</Alert>;
    }

    return (
        <Card className='mx-auto max-w-2xl border-gray-200'>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeadCell>Task</TableHeadCell>
                        <TableHeadCell>Description</TableHeadCell>
                        <TableHeadCell>Status</TableHeadCell>
                        <TableHeadCell>Action</TableHeadCell>
                    </TableRow>
                </TableHead>
                <TableBody className="divide-y">
                    {tasks.map((task, index) => (
                        <TableRow key={task._id ?? index} className="bg-white">
                            <TableCell className="font-medium">{task.title}</TableCell>
                            <TableCell>{task.description || '—'}</TableCell>
                            <TableCell>
                                <Select
                                    sizing="sm"
                                    value={task.status}
                                    onChange={(e) => handleStatusChange(task._id, e.target.value)}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In progress</option>
                                    <option value="completed">Completed</option>
                                </Select>
                            </TableCell>
                            <TableCell>
                                <Button color="red" onClick={() => handelDelete(task._id)}>
                                    Delete
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>

            </Table>
        </Card>
    );
}