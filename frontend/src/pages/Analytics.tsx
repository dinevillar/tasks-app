import { useQuery } from '@apollo/client';
import { GET_ANALYTICS } from '../graphql/queries';
import { Loader2, BarChart3, Eye, TrendingUp, MousePointer2 } from 'lucide-react';

export const Analytics = () => {
  const { data, loading, error } = useQuery(GET_ANALYTICS);

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-brand-500" /></div>;
  if (error) return <div className="p-8 text-red-500">Error loading analytics</div>;

  const analytics = data?.analytics || [];
  const totalViews = analytics.reduce((sum: number, a: any) => sum + a.views, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Page Analytics</h1>
        <p className="text-slate-500 mt-1">Real-time tracking of application usage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 mb-4">
            <Eye size={20} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Total Views</p>
          <p className="text-3xl font-bold text-slate-900">{totalViews}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-green-50 w-10 h-10 rounded-xl flex items-center justify-center text-green-600 mb-4">
            <TrendingUp size={20} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Unique Pages</p>
          <p className="text-3xl font-bold text-slate-900">{analytics.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="bg-purple-50 w-10 h-10 rounded-xl flex items-center justify-center text-purple-600 mb-4">
            <MousePointer2 size={20} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Top Page Views</p>
          <p className="text-3xl font-bold text-slate-900">{analytics[0]?.views || 0}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 size={18} className="text-slate-400" />
            Page Performance
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {analytics.map((item: any) => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span className="font-medium text-slate-700">{item.path}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-500 h-full rounded-full" 
                    style={{ width: `${(item.views / totalViews) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-slate-900 w-12 text-right">{item.views}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
