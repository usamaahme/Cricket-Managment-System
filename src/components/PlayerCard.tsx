import { Player } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, User } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  onEdit: (player: Player) => void;
  onDelete: (id: string) => void;
}

export const PlayerCard = ({ player, onEdit, onDelete }: PlayerCardProps) => {
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Batsman':
        return 'bg-primary text-primary-foreground';
      case 'Bowler':
        return 'bg-secondary text-secondary-foreground';
      case 'All-rounder':
        return 'bg-accent text-accent-foreground';
      case 'Wicketkeeper':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="overflow-hidden bg-gradient-card shadow-card hover:shadow-hover transition-all duration-300 animate-fade-in">
      <CardHeader className="p-0">
        <div className="relative h-48 bg-muted flex items-center justify-center">
          {player.image ? (
            <img
              src={player.image}
              alt={player.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="h-20 w-20 text-muted-foreground" />
          )}
          <Badge className={`absolute top-2 right-2 ${getRoleBadgeColor(player.role)}`}>
            {player.role}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-foreground mb-1">{player.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">Age: {player.age}</p>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">Matches</p>
            <p className="font-semibold text-foreground">{player.matchesPlayed}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Runs</p>
            <p className="font-semibold text-foreground">{player.runs}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Avg</p>
            <p className="font-semibold text-foreground">{player.battingAverage.toFixed(1)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">SR</p>
            <p className="font-semibold text-foreground">{player.strikeRate.toFixed(1)}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onEdit(player)}
        >
          <Edit className="h-4 w-4 mr-1" />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(player.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
