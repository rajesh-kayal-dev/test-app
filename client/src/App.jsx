import { Button } from "flowbite-react";
import TaskForm from "./components/taskForm";
import TaskList from "./components/taskList";
function App() {


  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <h2 className="text-center font-bold ">Task Manager</h2>

      <TaskForm />

      <section>
        <h2 className="text-center font-bold ">Task List</h2>
        <TaskList />
      </section>
    </main>
  )
}

export default App
