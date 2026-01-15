"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase-client";
import { Session } from "@supabase/supabase-js";
import { useEffect, useState, FormEvent } from "react";

type Task = {
  id: number;
  title: string;
  description: string;
  created_at: string;
};

export const TaskManager = ({ session }: { session: Session }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
  });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState(false);

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = await supabase
      .from("tasks")
      .insert({ ...newTask, email: session.user.email })
      .single();
    if (error) {
      console.error("error adding task", error.message);
    }
    setNewTask({
      title: "",
      description: "",
    });
  };

  const fetchData = async () => {
    const { error, data } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("error reading task", error.message);
    }
    setTasks(data || []);
  };

  useEffect(() => {
    (async () => {
      await fetchData();
    })();
  }, []);

  const handleEditClick = () => {
    setEditingTask(true);
  };

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      console.error("error deleting task", error.message);
    }
  };

  const handleSave = async (id: number, newDesc: string) => {
    const { error } = await supabase
      .from("tasks")
      .update({ description: newDesc })
      .eq("id", id);
    if (error) {
      console.error("error deleting task", error.message);
    }
    setEditingTask(false);
  };

  return (
    <main className="min-h-screen  flex items-center justify-center px-4">
      <div className="w-full max-w-xl space-y-8">
        <h1 className="text-center text-3xl font-bold text-white">
          Task Manager CRUD
        </h1>

        {/* Add Task Form */}
        <form onSubmit={handleFormSubmit}>
          <Card className="bg-zinc-900/80 border-zinc-700">
            <CardContent className="p-6 space-y-4">
              <Input
                placeholder="Task Title"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask((prev) => ({ ...prev, title: e.target.value }))
                }
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400"
              />
              <Textarea
                placeholder="Task Description"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400"
              />
              <Button className="w-full cursor-pointer">Add Task</Button>
            </CardContent>
          </Card>
        </form>

        {/* TASK LIST */}
        {tasks.map((task) => (
          <Card key={task.id} className="bg-zinc-900/80 border-zinc-700">
            <CardHeader>
              <CardTitle className="text-white text-lg">{task.title}</CardTitle>
              {editingTask ? (
                <Textarea
                  defaultValue={task.description}
                  className="bg-zinc-800 border-zinc-700 text-white"
                  onChange={(e) => (task.description = e.target.value)}
                />
              ) : (
                <>
                  <p className="text-sm text-zinc-400">{task.description}</p>
                </>
              )}
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex gap-3">
                {editingTask ? (
                  <Button
                    onClick={() => handleSave(task.id, task.description)}
                    className="cursor-pointer"
                  >
                    Save
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => handleEditClick()}
                    className="cursor-pointer"
                  >
                    Edit
                  </Button>
                )}

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(task.id)}
                  className="cursor-pointer"
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
};
