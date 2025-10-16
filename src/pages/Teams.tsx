import { useState } from 'react';
import { Team } from '@/types';
import { mockTeams, mockPlayers } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Trophy, Plus } from 'lucide-react';
import { toast } from 'sonner';

const Teams = () => {
  const [teams] = useState<Team[]>(mockTeams);

  const getTeamPlayers = (teamId: string) => {
    return mockPlayers.filter((p) => p.teamId === teamId);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Teams</h1>
            <p className="text-muted-foreground">
              Manage your cricket teams and rosters
            </p>
          </div>
          <Button onClick={() => toast.info('Team creation coming soon!')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Team
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teams.map((team) => {
            const teamPlayers = getTeamPlayers(team.id);
            return (
              <Card
                key={team.id}
                className="shadow-card hover:shadow-hover transition-shadow duration-300"
              >
                <CardHeader className="bg-gradient-hero text-white rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">{team.name}</CardTitle>
                    <Trophy className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Captain</p>
                        <p className="font-semibold text-foreground">{team.captain}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Coach</p>
                        <p className="font-semibold text-foreground">{team.coach}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Founded</p>
                        <p className="font-semibold text-foreground">{team.founded}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Players</p>
                        <p className="font-semibold text-foreground flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {teamPlayers.length}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Team Roster</h4>
                      <div className="space-y-2">
                        {teamPlayers.map((player) => (
                          <div
                            key={player.id}
                            className="flex items-center justify-between p-2 rounded-lg bg-muted"
                          >
                            <div>
                              <p className="font-medium text-foreground">{player.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {player.battingStyle}
                              </p>
                            </div>
                            <Badge variant="outline">{player.role}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" className="flex-1">
                        Edit Team
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Teams;
