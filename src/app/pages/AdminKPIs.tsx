import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  LineChart,
  AreaChart,
  RadialBarChart,
  RadialBar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
  Line,
  Area,
  PolarAngleAxis,
} from 'recharts';
import { BarChart3, Gauge, ShieldCheck, Users, Clock3, Star } from 'lucide-react';

type MonthlyMetric = {
  month: string;
  mau: number;
  dau: number;
  quizScore: number;
  completion: number;
  retention: number;
  reliability: number;
};

const monthlyData: MonthlyMetric[] = [
  { month: 'May', mau: 3, dau: 2, quizScore: 76, completion: 70, retention: 55, reliability: 99.8 },
  { month: 'Jun', mau: 4, dau: 2, quizScore: 78, completion: 71, retention: 58, reliability: 99.8 },
  { month: 'Jul', mau: 5, dau: 3, quizScore: 80, completion: 72, retention: 60, reliability: 99.9 },
  { month: 'Aug', mau: 6, dau: 3, quizScore: 82, completion: 73, retention: 62, reliability: 99.9 },
  { month: 'Sep', mau: 7, dau: 4, quizScore: 84, completion: 74, retention: 65, reliability: 99.9 },
  { month: 'Oct', mau: 6, dau: 3, quizScore: 83, completion: 75, retention: 64, reliability: 99.9 },
  { month: 'Nov', mau: 7, dau: 4, quizScore: 85, completion: 75, retention: 68, reliability: 99.9 },
  { month: 'Dec', mau: 8, dau: 4, quizScore: 86, completion: 76, retention: 70, reliability: 99.9 },
  { month: 'Jan', mau: 9, dau: 5, quizScore: 87, completion: 76, retention: 71, reliability: 99.9 },
  { month: 'Feb', mau: 9, dau: 5, quizScore: 88, completion: 77, retention: 72, reliability: 99.9 },
  { month: 'Mar', mau: 10, dau: 5, quizScore: 89, completion: 78, retention: 73, reliability: 99.9 },
  { month: 'Apr', mau: 10, dau: 5, quizScore: 90, completion: 83, retention: 74, reliability: 99.9 },
];

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div
      className={`rounded-[32px] border border-white/70 bg-white/70 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  );
}

type MetricRowProps = {
  label: string;
  value: string;
};

function MetricRow({ label, value }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200/70 py-4 last:border-b-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}

type CardHeaderProps = {
  icon: React.ReactNode;
  title: string;
};

function CardHeader({ icon, title }: CardHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="grid size-12 place-items-center rounded-full bg-slate-900 text-white shadow-sm">
        {icon}
      </div>
      <h2 className="text-xl font-semibold tracking-tight text-slate-800">{title}</h2>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-slate-800">{value}</div>
    </div>
  );
}

function TrendCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-full bg-white/90 text-slate-800 shadow-sm">{icon}</div>
        <div>
          <div className="text-lg font-semibold text-slate-800">{title}</div>
        </div>
      </div>
      <div className="mt-5 h-48">{children}</div>
    </GlassCard>
  );
}

export default function AdminKPIs() {
  const latest = monthlyData[monthlyData.length - 1];
  const completionAverage = Math.round(
    monthlyData.reduce((sum, item) => sum + item.completion, 0) / monthlyData.length,
  );
  const engagementScore = 85;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(191,219,254,0.55),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(226,232,240,0.7),_transparent_24%),linear-gradient(180deg,_#f8fbff_0%,_#eef3fb_100%)] px-5 py-6 text-slate-900 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6">
          <h1 className="text-4xl font-medium tracking-tight text-slate-800 sm:text-5xl">KPI Review</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            A clean glass dashboard for engagement, learning progress, and platform health.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="space-y-6">
            <GlassCard className="p-6">
              <CardHeader icon={<Gauge className="size-5" />} title="Overall Performance" />

              <div className="mt-6 flex items-center justify-center">
                <div className="relative size-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      cx="50%"
                      cy="50%"
                      innerRadius="72%"
                      outerRadius="100%"
                      barSize={18}
                      data={[{ value: engagementScore }]}
                      startAngle={180}
                      endAngle={0}
                    >
                      <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                      <RadialBar
                        dataKey="value"
                        cornerRadius={999}
                        fill="var(--color-chart-1)"
                        background={{ fill: '#e8edf7' }}
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-10 text-center">
                    <div className="text-5xl font-semibold tracking-tight text-slate-800">{engagementScore}%</div>
                    <div className="mt-1 rounded-full border border-violet-300 bg-violet-100 px-3 py-0.5 text-xs font-medium text-violet-700">
                      Platform Health
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200/70 pt-5">
                <StatPill label="Avg. Quiz Score" value={`${latest.quizScore}%`} />
                <StatPill label="Completion Rate" value={`${completionAverage}%`} />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <CardHeader icon={<BarChart3 className="size-5" />} title="KPI Metrics" />

              <div className="mt-6">
                <MetricRow label="Monthly Active Users" value={`${latest.mau}`} />
                <MetricRow label="Daily Active Users" value={`${latest.dau}`} />
                <MetricRow label="Quiz Score" value={`${latest.quizScore}%`} />
                <MetricRow label="Course Completion" value={`${completionAverage}%`} />
                <MetricRow label="Retention Rate" value={`${latest.retention}%`} />
                <MetricRow label="Site Reliability" value={`${latest.reliability.toFixed(1)}%`} />
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6">
            <GlassCard className="p-6 lg:p-8">
              <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-start">
                <div>
                  <CardHeader icon={<Users className="size-5" />} title="Growth Performance Trends" />

                  <div className="mt-7 space-y-6">
                    <div>
                      <div className="text-4xl font-semibold tracking-tight text-slate-800">{latest.mau}</div>
                      <div className="mt-1 text-sm text-slate-500">Monthly active users</div>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <div className="mb-2 text-sm font-medium text-slate-700">Customer Satisfaction</div>
                        <div className="h-4 rounded-full bg-slate-200/80">
                          <div className="h-4 rounded-full bg-blue-500" style={{ width: '91%' }} />
                        </div>
                        <div className="mt-1 text-xs text-slate-500">91% - excellent feedback</div>
                      </div>

                      <div>
                        <div className="mb-2 text-sm font-medium text-slate-700">Operational Efficiency</div>
                        <div className="h-4 rounded-full bg-slate-200/80">
                          <div className="h-4 rounded-full bg-blue-500" style={{ width: '76%' }} />
                        </div>
                        <div className="mt-1 text-xs text-slate-500">87% - strong overall</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[26px] border border-slate-200/70 bg-white/80 p-4 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
                  <div style={{ width: '100%', height: 330 }}>
                    <ResponsiveContainer>
                      <LineChart data={monthlyData} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis yAxisId="left" domain={[0, 12]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '18px',
                            border: '1px solid rgba(148, 163, 184, 0.25)',
                            background: 'rgba(255,255,255,0.92)',
                            boxShadow: '0 12px 35px rgba(15,23,42,0.12)',
                          }}
                          formatter={(value: any, name: any) => {
                            if (name === 'Retention') return [`${value}%`, name];
                            return [value, name];
                          }}
                        />
                        <Line yAxisId="left" type="monotone" dataKey="mau" name="MAU" stroke="var(--color-chart-1)" strokeWidth={3} dot={{ r: 4 }} />
                        <Line yAxisId="right" type="monotone" dataKey="retention" name="Retention" stroke="var(--color-chart-2)" strokeWidth={3} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-4 sm:grid-cols-2">
                    <StatPill label="Monthly Active Users" value="10 current users" />
                    <StatPill label="Monthly Retention" value="74% retained" />
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="grid gap-6 xl:grid-cols-3">
              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-sky-100 text-sky-600">
                    <Clock3 className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Course Completion</div>
                    <div className="text-sm text-slate-500">Course completion over time</div>
                  </div>
                </div>

                <div className="mt-5 h-48">
                  <ResponsiveContainer>
                    <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.16} vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148, 163, 184, 0.25)', background: 'rgba(255,255,255,0.92)' }} formatter={(value: any) => `${value}%`} />
                      <Bar dataKey="completion" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <Star className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Quiz Score</div>
                    <div className="text-sm text-slate-500">Quiz score over time</div>
                  </div>
                </div>

                <div className="mt-5 h-48">
                  <ResponsiveContainer>
                    <LineChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.16} vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148, 163, 184, 0.25)', background: 'rgba(255,255,255,0.92)' }} formatter={(value: any) => `${value}%`} />
                      <Line type="monotone" dataKey="quizScore" stroke="var(--color-chart-2)" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-amber-100 text-amber-600">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Site Reliability</div>
                    <div className="text-sm text-slate-500">Site reliability over time</div>
                  </div>
                </div>

                <div className="mt-5 h-48">
                  <ResponsiveContainer>
                    <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.16} vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[99.6, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148, 163, 184, 0.25)', background: 'rgba(255,255,255,0.92)' }} formatter={(value: any) => `${value}%`} />
                      <Area type="monotone" dataKey="reliability" stroke="var(--color-chart-3)" fill="var(--color-chart-3)" fillOpacity={0.16} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-sky-100 text-sky-600">
                    <Clock3 className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Course Completion</div>
                    <div className="text-sm text-slate-500">Courses completed by active users</div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center">
                  <div className="relative size-[190px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius="72%"
                        outerRadius="100%"
                        barSize={16}
                        data={[{ value: latest.completion }]}
                        startAngle={180}
                        endAngle={0}
                      >
                        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                        <RadialBar dataKey="value" cornerRadius={999} fill="var(--color-chart-1)" background={{ fill: '#e8edf7' }} />
                      </RadialBarChart>
                    </ResponsiveContainer>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-6">
                      <div className="text-4xl font-semibold text-slate-800">{latest.completion}%</div>
                      <div className="text-xs text-slate-500">Total completion</div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-violet-100 text-violet-600">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Site Reliability</div>
                    <div className="text-sm text-slate-500">Availability over the last 30 days</div>
                  </div>
                </div>

                <div className="mt-5 h-48">
                  <ResponsiveContainer>
                    <LineChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.16} vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[99.6, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148, 163, 184, 0.25)', background: 'rgba(255,255,255,0.92)' }} formatter={(value: any) => `${value}%`} />
                      <Line type="monotone" dataKey="reliability" stroke="var(--color-chart-4)" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-full bg-slate-900 text-white">
                    <Users className="size-5" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800">Snapshot</div>
                    <div className="text-sm text-slate-500">Compact overview</div>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Current MAU</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-800">{latest.mau}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Current DAU</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-800">{latest.dau}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Quiz Score</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-800">{latest.quizScore}%</div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}