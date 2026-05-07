import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useParams, Link } from 'react-router-dom';
import { GET_PROJECT, UPDATE_TASK_STATUS, CREATE_TASK } from '../graphql/queries';
import { Loader2, ArrowLeft, Plus, MoreHorizontal, MessageSquare, Clock } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';

const COLUMNS = [
  { id: 'TODO', title: 'To Do', color: 'bg-slate-100 text-slate-700' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: 'bg-blue-100 text-blue-700' },
  { id: 'DONE', title: 'Completed', color: 'bg-green-100 text-green-700' }
];

export const KanbanBoard = () => {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(GET_PROJECT, {
    variables: { id }
  });

  const [updateStatus] = useMutation(UPDATE_TASK_STATUS);
  const [createTask, { loading: creating }] = useMutation(CREATE_TASK);
  const { sendNotification } = useNotifications();
  const [isAddingTask, setIsAddingTask] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const project = data?.project;
  const tasks = project?.tasks || [];

  useEffect(() => {
    if (project?.name) {
      document.title = `${project.name} | Kanban Board - Taskify`;
    }
  }, [project]);

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-brand-500" /></div>;
  if (error) return <div className="p-8 text-red-500">Error loading board</div>;

  const handleAddTask = async (columnId: string) => {
    if (!newTaskTitle.trim()) return;
    await createTask({
      variables: {
        title: newTaskTitle,
        projectId: id,
      }
    });
    sendNotification('New Task Created', `Task "${newTaskTitle}" has been added to ${project?.name}`);
    setNewTaskTitle('');
    setIsAddingTask(null);
    refetch();
  };

  const handleMoveTask = async (taskId: string, newStatus: string) => {
    await updateStatus({
      variables: { id: taskId, status: newStatus }
    });
    refetch();
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="p-6 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={`/projects/${id}`} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="text-brand-600">{project?.name}</span>
                <span className="text-slate-300 font-light">/</span>
                <span>Kanban Board</span>
              </h1>
              <p className="text-sm text-slate-500">Manage tasks and track progress</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto bg-slate-50 p-8">
        <div className="flex gap-6 min-h-full">
          {COLUMNS.map(column => (
            <div key={column.id} className="w-80 flex-shrink-0 flex flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900">{column.title}</h3>
                  <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
                    {tasks.filter((t: any) => t.status === column.id).length}
                  </span>
                </div>
                <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18} /></button>
              </div>

              <div className="flex-1 flex flex-col gap-3">
                {tasks.filter((t: any) => t.status === column.id).map((task: any) => (
                  <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex flex-col gap-1 mb-3">
                      <span className="text-[10px] font-bold text-brand-600 uppercase tracking-tighter opacity-70">
                        {project?.name}
                      </span>
                      <Link to={`/tasks/${task.id}`} className="text-sm font-bold text-slate-900 hover:text-brand-600 transition-colors">
                        {task.title}
                      </Link>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                      <div className="flex items-center gap-1">
                        <MessageSquare size={14} />
                        0
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        Today
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                      <div className="flex -space-x-2">
                        {task.assignee ? (
                          <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-[10px] border-2 border-white">
                            {task.assignee.name.split(' ').map((n: string) => n[0]).join('')}
                          </div>
                        ) : (
                           <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center border-2 border-white">
                             <Plus size={10} />
                           </div>
                        )}
                      </div>
                      
                      <select 
                        value={task.status}
                        onChange={(e) => handleMoveTask(task.id, e.target.value)}
                        className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 border-none rounded px-2 py-1 text-slate-500 focus:ring-0 cursor-pointer"
                      >
                        {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                      </select>
                    </div>
                  </div>
                ))}

                {isAddingTask === column.id ? (
                  <div className="bg-white p-4 rounded-xl border-2 border-brand-500 shadow-sm">
                    <input 
                      autoFocus
                      placeholder="Task title..."
                      className="w-full text-sm font-bold text-slate-900 border-none p-0 focus:ring-0 mb-3"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddTask(column.id)}
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleAddTask(column.id)}
                        disabled={creating}
                        className="bg-brand-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                      >
                        Add
                      </button>
                      <button 
                        onClick={() => setIsAddingTask(null)}
                        className="text-slate-500 px-3 py-1.5 hover:bg-slate-100 rounded-lg text-xs font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsAddingTask(column.id)}
                    className="flex items-center gap-2 text-slate-400 hover:text-brand-600 hover:bg-white p-2 rounded-xl transition-all text-sm font-bold"
                  >
                    <Plus size={18} />
                    Add Task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
