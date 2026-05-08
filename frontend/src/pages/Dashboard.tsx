import { useState, FormEvent } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Link } from 'react-router-dom';
import { GET_PROJECTS, CREATE_PROJECT, GET_ANALYTICS } from '../graphql/queries';
import { FolderPlus, Loader2, MoreVertical, LayoutGrid, BarChart3, Eye } from 'lucide-react';

const AnalyticsSummary = () => {
  const { data } = useQuery(GET_ANALYTICS);
  const analytics = data?.analytics || [];
  const totalViews = analytics.reduce((sum: number, a: any) => sum + a.views, 0);

  return (
    <div className="mb-12 bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-500/20">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-2">Total Page Views</h3>
          <p className="text-4xl font-bold">{totalViews}</p>
        </div>
        <div>
          <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-2">Top Page</h3>
          <p className="text-xl font-bold truncate">{analytics[0]?.path || 'N/A'}</p>
        </div>
        <div className="lg:col-span-2 flex items-end justify-end">
          <div className="flex gap-2">
            {analytics.slice(0, 5).map((a: any) => (
              <div key={a.id} className="flex flex-col items-center gap-2">
                <div 
                  className="w-8 bg-white/20 rounded-t-lg transition-all hover:bg-white/40" 
                  style={{ height: `${Math.min(a.views * 10, 100)}px` }}
                  title={`${a.path}: ${a.views} views`}
                ></div>
                <span className="text-[10px] text-indigo-200 font-bold truncate w-8 text-center">{a.path.split('/').pop() || 'home'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <BarChart3 size={160} />
      </div>
    </div>
  );
};

export const Dashboard = () => {
  const { data, loading, error } = useQuery(GET_PROJECTS);
  const [createProject, { loading: creating }] = useMutation(CREATE_PROJECT, {
    refetchQueries: [{ query: GET_PROJECTS }]
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    createProject({ variables: { name: newProjectName, description: newProjectDesc } }).then(() => {
      setIsModalOpen(false);
      setNewProjectName('');
      setNewProjectDesc('');
    });
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 role="status" className="animate-spin text-indigo-600" /></div>;
  if (error) return <div className="p-8 text-red-500">Error loading projects</div>;

  const projects = data?.projects || [];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
          <p className="text-slate-500 mt-1">Manage your team's projects and tasks</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
        >
          <FolderPlus size={18} />
          New Project
        </button>
      </div>

      {/* Analytics Summary */}
      <AnalyticsSummary />

      {projects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
          <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
            <LayoutGrid size={32} />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">No projects yet</h3>
          <p className="text-slate-500 max-w-sm mx-auto mb-6">Get started by creating a new project to organize your tasks.</p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Create your first project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: any) => {
            const totalTasks = project.tasks.length;
            const completedTasks = project.tasks.filter((t: any) => t.status === 'DONE').length;
            const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

            return (
              <Link key={project.id} to={`/projects/${project.id}`} className="group block">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group-hover:border-indigo-300">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{project.name}</h3>
                    <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={18} /></button>
                  </div>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
                    {project.description || 'No description provided.'}
                  </p>
                  
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-2">
                      <span className="text-slate-500">Progress</span>
                      <span className={progress === 100 ? 'text-green-600' : 'text-indigo-600'}>{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${progress === 100 ? 'bg-green-500' : 'bg-indigo-500'}`} 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Create New Project</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                <input 
                  type="text" required autoFocus
                  value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  placeholder="e.g. Website Redesign"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description (Optional)</label>
                <textarea 
                  value={newProjectDesc} onChange={(e) => setNewProjectDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none h-24"
                  placeholder="What is this project about?"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 px-4 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={creating} className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex justify-center items-center">
                  {creating ? <Loader2 className="animate-spin" size={20} /> : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
