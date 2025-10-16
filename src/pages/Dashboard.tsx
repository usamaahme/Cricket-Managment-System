import { Users, Trophy, Calendar, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { mockPlayers, mockTeams, mockMatches } from '@/data/mockData';
import heroImage from '@/assets/cricket-hero.jpg';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const Dashboard = () => {
  const totalPlayers = mockPlayers.length;
  const totalTeams = mockTeams.length;
  const upcomingMatches = mockMatches.filter(m => m.status === 'Upcoming').length;
  
  const topScorers = [...mockPlayers]
    .sort((a, b) => b.runs - a.runs)
    .slice(0, 5);

  const chartData = topScorers.map(player => ({
    name: player.name.split(' ')[0],
    runs: player.runs,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Cricket Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              Cricket Management System
            </h1>
            <p className="text-xl md:text-2xl animate-slide-up">
              Manage players, teams, and tournaments all in one place
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Total Players"
            value={totalPlayers}
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Active Teams"
            value={totalTeams}
            icon={Trophy}
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Upcoming Matches"
            value={upcomingMatches}
            icon={Calendar}
          />
          <StatCard
            title="Total Matches"
            value={mockMatches.length}
            icon={TrendingUp}
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        {/* Charts and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Scorers Chart */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Top Scorers</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="runs" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Matches */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {match.team1} vs {match.team2}
                      </p>
                      <p className="text-sm text-muted-foreground">{match.venue}</p>
                      {match.result && (
                        <p className="text-sm text-primary mt-1">{match.result}</p>
                      )}
                    </div>
                    <Badge
                      variant={
                        match.status === 'Completed'
                          ? 'secondary'
                          : match.status === 'Live'
                          ? 'destructive'
                          : 'default'
                      }
                    >
                      {match.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
