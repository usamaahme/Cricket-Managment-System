import { useState } from 'react';
import { Match } from '@/types';
import { mockMatches } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Plus } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';

const Matches = () => {
  const [matches] = useState<Match[]>(mockMatches);

  const upcomingMatches = matches.filter((m) => m.status === 'Upcoming');
  const completedMatches = matches.filter((m) => m.status === 'Completed');

  const getStatusBadge = (status: Match['status']) => {
    const variants = {
      Upcoming: 'default',
      Live: 'destructive',
      Completed: 'secondary',
    };
    return variants[status] as 'default' | 'destructive' | 'secondary';
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Matches</h1>
            <p className="text-muted-foreground">
              View upcoming and past cricket matches
            </p>
          </div>
          <Button onClick={() => toast.info('Match scheduling coming soon!')}>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Match
          </Button>
        </div>

        {/* Upcoming Matches */}
        <Card className="mb-6 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-primary" />
              Upcoming Matches
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingMatches.length > 0 ? (
              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg bg-gradient-card border"
                  >
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {match.team1} vs {match.team2}
                      </h3>
                      <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(match.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {match.venue}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center gap-2">
                      <Badge variant={getStatusBadge(match.status)}>
                        {match.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No upcoming matches scheduled
              </p>
            )}
          </CardContent>
        </Card>

        {/* Completed Matches */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Match History</CardTitle>
          </CardHeader>
          <CardContent>
            {completedMatches.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Match</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedMatches.map((match) => (
                    <TableRow key={match.id}>
                      <TableCell className="font-medium">
                        {match.team1} vs {match.team2}
                      </TableCell>
                      <TableCell>
                        {new Date(match.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{match.venue}</TableCell>
                      <TableCell className="text-primary">
                        {match.result || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(match.status)}>
                          {match.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No completed matches yet
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Matches;
