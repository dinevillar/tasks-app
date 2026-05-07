import React, { useState, useEffect, FormEvent } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useParams, useNavigate } from 'react-router-dom';
import { GET_TASK, UPDATE_TASK, ADD_COMMENT } from '../graphql/queries';
import { Loader2, ArrowLeft, Save, Trash2, MessageSquare, Send } from 'lucide-react';

export const TaskEditor = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  
  const { data, loading, error, refetch } = useQuery(GET_TASK, {
    variables: { id: taskId }
  });

  const [updateTask, { loading: updating }] = useMutation(UPDATE_TASK);
  const [addComment, { loading: commenting }] = useMutation(ADD_COMMENT);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    if (data?.task) {
      setTitle(data.task.title);
      setDescription(data.task.description || '');
      setStatus(data.task.status);
    }
  }, [data]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    await updateTask({
      variables: {
        id: taskId,
        title,
        description,
        status
      }
    });
    navigate(-1);
  };

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    await addComment({
      variables: { taskId, content: newComment }
    });
    setNewComment('');
    refetch();
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-brand-500" /></div>;
  if (error) return <div className="p-8 text-red-500">Error loading task</div>;

  const task = data?.task;
  if (!task) return <div className="p-8">Task not found</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="inline-flex items-center text-slate-500 hover:text-brand-600 mb-6 transition-colors font-medium gap-2">
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{task.project.name}</p>
            <h1 className="text-2xl font-bold text-slate-900">Edit Task</h1>
          </div>
          <button className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition-colors">
            <Trash2 size={20} />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Title</label>
            <input 
              type="text" required
              value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all font-medium"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea 
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none h-40 font-medium"
              placeholder="What needs to be done?"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
              <select 
                value={status} onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all font-medium"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Assignee</label>
              <div className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-medium">
                {task.assignee?.name || 'Unassigned'}
              </div>
            </div>
          </div>

          <div className="pt-6 flex gap-4">
             <button 
                type="submit"
                disabled={updating}
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2"
             >
               {updating ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
               Save Changes
             </button>
             <button 
                type="button"
                onClick={() => navigate(-1)}
                className="px-8 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all"
             >
               Cancel
             </button>
          </div>
        </form>

        {/* Comments Section */}
        <div className="bg-slate-50 p-8 border-t border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <MessageSquare size={20} className="text-slate-400" />
            Comments
          </h3>
          
          <div className="space-y-6 mb-8">
            {task.comments.length === 0 ? (
              <p className="text-slate-500 text-sm italic">No comments yet.</p>
            ) : (
              task.comments.map((comment: any) => (
                <div key={comment.id} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs shrink-0">
                    {comment.user.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-slate-900">{comment.user.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        {new Date(parseInt(comment.createdAt)).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed bg-white p-3 rounded-2xl border border-slate-200 inline-block shadow-sm">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="flex gap-4">
            <input 
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none transition-all"
            />
            <button 
              type="submit"
              disabled={commenting || !newComment.trim()}
              className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center gap-2"
            >
              {commenting ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
