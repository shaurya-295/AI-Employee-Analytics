import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from 'recharts';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Users, TrendingUp, Award, Target, RefreshCw, BarChart3 } from 'lucide-react';

const COLORS = ['#ea580c', '#06b6d4', '#fb923c', '#f43f5e'];
const CHART_TOOLTIP_STYLE = {
  contentStyle: {
    background: '#ffffff',
    border: '1px solid rgba(20,184,166,0.1)',
    borderRadius: '12px',
    color: '#1e293b',
    fontSize: '12px',
  },
  cursor: { fill: 'rgba(20,184,166,0.1)' },
};

const StatCard = ({ icon: Icon, label, value, sub, color }) => (
  <div className="stat-card group">
    <div className="flex items-center justify-between mb-4">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ background: `${color}20`, border: `1px solid ${color}40` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <span className="text-xs text-surface-muted font-medium uppercase tracking-wider">Analytics</span>
    </div>
    <div className="font-display font-bold text-3xl text-surface-text mb-1">{value}</div>
    <div className="text-sm text-surface-muted">{label}</div>
    {sub && <div className="text-xs text-surface-muted mt-1">{sub}</div>}
  </div>
);

const DashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnalytics = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await api.get('/employees/analytics/stats');
      setAnalytics(res.data.analytics);
    } catch (err) {
      console.error('Failed to fetch analytics', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="xl" text="Loading analytics..." />
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center py-20">
        <BarChart3 className="w-16 h-16 text-surface-muted mx-auto mb-4" />
        <p className="text-surface-muted">Failed to load analytics</p>
      </div>
    );
  }

  const {
    totalEmployees, avgPerformanceScore,
    departmentWise = [], performanceDistribution = [],
    topSkills = [], topPerformers = [],
  } = analytics;

  const promotionReady = performanceDistribution.find((p) => p.category === 'Excellent')?.count || 0;
  const needsTraining = (performanceDistribution.find((p) => p.category === 'Average')?.count || 0) +
    (performanceDistribution.find((p) => p.category === 'Needs Improvement')?.count || 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-surface-text">Analytics Dashboard</h1>
          <p className="text-surface-muted text-sm mt-1">Real-time workforce performance insights</p>
        </div>
        <button onClick={() => fetchAnalytics(true)} className="btn-secondary" disabled={refreshing}>
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Employees" value={totalEmployees} color="#14b8a6" sub="In the system" />
        <StatCard icon={TrendingUp} label="Avg. Performance" value={`${avgPerformanceScore}%`} color="#06b6d4" sub="Company-wide" />
        <StatCard icon={Award} label="Promotion Ready" value={promotionReady} color="#ea580c" sub="Score ≥ 85" />
        <StatCard icon={Target} label="Need Training" value={needsTraining} color="#fb923c" sub="Score < 70" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Bar Chart */}
        <div className="chart-container">
          <h2 className="font-display font-semibold text-surface-text mb-6 flex items-center gap-2">
            <div className="w-2 h-6 rounded-full" style={{ background: 'linear-gradient(#2dd4bf, #14b8a6)' }} />
            Employees by Department
          </h2>
          {departmentWise.length > 0 ? (
            <div className="w-full flex justify-center overflow-hidden" style={{ height: 220 }}>
              <BarChart width={500} height={220} data={departmentWise} barSize={28} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="department" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...CHART_TOOLTIP_STYLE} />
                <Bar dataKey="count" name="Employees" radius={[4, 4, 0, 0]}>
                  {departmentWise.map((_, i) => (
                    <Cell key={i} fill={`hsl(${170 + i * 18}, 80%, 45%)`} />
                  ))}
                </Bar>
              </BarChart>
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-surface-muted text-sm">No department data yet</div>
          )}
        </div>

        {/* Performance Distribution Pie */}
        <div className="chart-container">
          <h2 className="font-display font-semibold text-surface-text mb-6 flex items-center gap-2">
            <div className="w-2 h-6 rounded-full" style={{ background: 'linear-gradient(#ea580c, #06b6d4)' }} />
            Performance Distribution
          </h2>
          {performanceDistribution.some((p) => p.count > 0) ? (
            <div className="w-full flex justify-center overflow-hidden" style={{ height: 220 }}>
              <PieChart width={500} height={220} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={performanceDistribution.filter((p) => p.count > 0)}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {performanceDistribution.filter((p) => p.count > 0).map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE.contentStyle} />
                <Legend
                  formatter={(value) => <span style={{ color: '#64748b', fontSize: '12px' }}>{value}</span>}
                />
              </PieChart>
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-surface-muted text-sm">No performance data yet</div>
          )}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers */}
        <div className="chart-container">
          <h2 className="font-display font-semibold text-surface-text mb-6 flex items-center gap-2">
            <div className="w-2 h-6 rounded-full" style={{ background: 'linear-gradient(#fb923c, #f43f5e)' }} />
            Top 5 Performers
          </h2>
          {topPerformers.length > 0 ? (
            <div className="space-y-3">
              {topPerformers.map((emp, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-base w-6 text-center flex-shrink-0">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-surface-text truncate">{emp.name}</span>
                      <span className="text-xs text-surface-muted ml-2 flex-shrink-0">{emp.performanceScore}/100</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar flex-1">
                        <div className="progress-fill" style={{ width: `${emp.performanceScore}%` }} />
                      </div>
                      <span className="text-[10px] text-surface-muted flex-shrink-0 w-16 text-right truncate">{emp.department}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-surface-muted text-sm">Add employees to see top performers</div>
          )}
        </div>

        {/* Top Skills */}
        <div className="chart-container">
          <h2 className="font-display font-semibold text-surface-text mb-6 flex items-center gap-2">
            <div className="w-2 h-6 rounded-full" style={{ background: 'linear-gradient(#06b6d4, #ea580c)' }} />
            Most Common Skills
          </h2>
          {topSkills.length > 0 ? (
            <div className="w-full flex justify-center overflow-hidden" style={{ height: 220 }}>
              <BarChart width={500} height={220} data={topSkills} layout="vertical" barSize={16} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="skill" type="category" width={80} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...CHART_TOOLTIP_STYLE} />
                <Bar dataKey="count" name="Employees" radius={[0, 4, 4, 0]}>
                  {topSkills.map((_, i) => (
                    <Cell key={i} fill={`hsl(${180 + i * 15}, 75%, 45%)`} />
                  ))}
                </Bar>
              </BarChart>
            </div>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-surface-muted text-sm">No skills data yet</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
