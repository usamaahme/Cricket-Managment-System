import { useState } from 'react';
import { Player } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Upload } from 'lucide-react';

interface PlayerFormProps {
  player?: Player;
  onSubmit: (player: Omit<Player, 'id'>) => void;
  onCancel: () => void;
}

export const PlayerForm = ({ player, onSubmit, onCancel }: PlayerFormProps) => {
  const [formData, setFormData] = useState({
    name: player?.name || '',
    age: player?.age || 18,
    role: player?.role || 'Batsman',
    battingStyle: player?.battingStyle || '',
    bowlingStyle: player?.bowlingStyle || '',
    matchesPlayed: player?.matchesPlayed || 0,
    runs: player?.runs || 0,
    wickets: player?.wickets || 0,
    battingAverage: player?.battingAverage || 0,
    strikeRate: player?.strikeRate || 0,
    economyRate: player?.economyRate || 0,
    image: player?.image || '',
  });

  const [imagePreview, setImagePreview] = useState<string>(player?.image || '');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as Omit<Player, 'id'>);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Select
            value={formData.role}
            onValueChange={(value) => setFormData({ ...formData, role: value as Player['role'] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              <SelectItem value="Batsman">Batsman</SelectItem>
              <SelectItem value="Bowler">Bowler</SelectItem>
              <SelectItem value="All-rounder">All-rounder</SelectItem>
              <SelectItem value="Wicketkeeper">Wicketkeeper</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="battingStyle">Batting Style</Label>
          <Input
            id="battingStyle"
            value={formData.battingStyle}
            onChange={(e) => setFormData({ ...formData, battingStyle: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bowlingStyle">Bowling Style</Label>
          <Input
            id="bowlingStyle"
            value={formData.bowlingStyle}
            onChange={(e) => setFormData({ ...formData, bowlingStyle: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="matchesPlayed">Matches Played</Label>
          <Input
            id="matchesPlayed"
            type="number"
            value={formData.matchesPlayed}
            onChange={(e) => setFormData({ ...formData, matchesPlayed: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="runs">Runs</Label>
          <Input
            id="runs"
            type="number"
            value={formData.runs}
            onChange={(e) => setFormData({ ...formData, runs: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="wickets">Wickets</Label>
          <Input
            id="wickets"
            type="number"
            value={formData.wickets}
            onChange={(e) => setFormData({ ...formData, wickets: parseInt(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="battingAverage">Batting Average</Label>
          <Input
            id="battingAverage"
            type="number"
            step="0.01"
            value={formData.battingAverage}
            onChange={(e) => setFormData({ ...formData, battingAverage: parseFloat(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="strikeRate">Strike Rate</Label>
          <Input
            id="strikeRate"
            type="number"
            step="0.01"
            value={formData.strikeRate}
            onChange={(e) => setFormData({ ...formData, strikeRate: parseFloat(e.target.value) })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="economyRate">Economy Rate</Label>
          <Input
            id="economyRate"
            type="number"
            step="0.01"
            value={formData.economyRate}
            onChange={(e) => setFormData({ ...formData, economyRate: parseFloat(e.target.value) })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Profile Image</Label>
        <div className="flex items-center gap-4">
          <Input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById('image')?.click()}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Image
          </Button>
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="h-16 w-16 object-cover rounded-lg"
            />
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          {player ? 'Update' : 'Add'} Player
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
