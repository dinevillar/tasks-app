import { useQuery } from '@apollo/client';
import { useParams, Link } from 'react-router-dom';
import { GET_PROJECT } from '../graphql/queries';
import { Loader2, ArrowLeft, Users, Calendar, CheckCircle2, Clock, ListTodo } from 'lucide-react';

export const ProjectDetails = () => {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_PROJECT, {
    variables: { id }
  });

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-brand-500" /></div>;
  if (error) return <div className="p-8 text-red-500">Error loading project</div>;

  const project = data?.project;
  if (!project) return <div className="p-8">Project not found</div>;

  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((t: any) => t.status === 'DONE').length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <Link to="/" className="inline-flex items-center text-slate-500 hover:text-brand-600 mb-6 transition-colors font-medium gap-2">
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  project.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">{project.name}</h1>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                {project.description || 'No description provided for this project.'}
              </p>
            </div>
            
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 p-8 text-slate-50 opacity-[0.03] pointer-events-none">
              <CheckCircle2 size={200} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <ListTodo size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Tasks</p>
                  <p className="text-2xl font-bold text-slate-900">{totalTasks}</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="bg-green-50 p-3 rounded-xl text-green-600">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">{completedTasks}</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Pending</p>
                  <p className="text-2xl font-bold text-slate-900">{pendingTasks}</p>
                </div>
             </div>
          </div>

          <div className="flex gap-4">
            <Link 
              to={`/projects/${project.id}/board`}
              className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-brand-500/20 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              Open Kanban Board
            </Link>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calendar size={16} className="text-slate-400" />
              Project Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Created</span>
                <span className="font-medium text-slate-900">May 12, 2026</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Owner</span>
                <span className="font-medium text-slate-900">Dine Villar</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Users size={16} className="text-slate-400" />
              Team Members
            </h3>
            <div className="space-y-3">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs">DV</div>
                 <div>
                    <p className="text-sm font-bold text-slate-900">Dine Villar</p>
                    <p className="text-xs text-slate-500">Owner</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
