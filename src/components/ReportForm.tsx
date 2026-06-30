import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { MapPin, Camera, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface ReportFormProps {
  onSubmit: (report: any) => void;
  selectedLocation?: { lat: number; lng: number };
}

const CATEGORIES = ['Waste', 'Roads', 'Water', 'Security', 'Power', 'Other'] as const;

export const ReportForm = ({ onSubmit, selectedLocation }: ReportFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '' as any,
    description: '',
    locationName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.description || !formData.locationName || !selectedLocation) {
      toast.error('Please fill all fields and select a location on the map');
      return;
    }

    onSubmit({
      ...formData,
      lat: selectedLocation.lat,
      lng: selectedLocation.lng,
    });
    
    toast.success('Report submitted successfully! Authorities have been notified.');
    setFormData({ category: '', description: '', locationName: '' });
    setStep(1);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          Report an Issue
        </CardTitle>
        <CardDescription>
          Provide details about the infrastructure issue in Gwarinpa.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select 
              value={formData.category} 
              onValueChange={(v) => setFormData({ ...formData, category: v })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="locationName">Specific Location (e.g. 3rd Avenue, Near Market)</Label>
            <Input 
              id="locationName"
              placeholder="Enter location detail"
              value={formData.locationName}
              onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description of Problem</Label>
            <Textarea 
              id="description"
              placeholder="Describe what is wrong..."
              className="min-h-[100px]"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="p-3 bg-muted rounded-md flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className={`w-4 h-4 ${selectedLocation ? 'text-primary' : 'text-muted-foreground'}`} />
              <span>{selectedLocation ? 'Location pinned' : 'Click the map to pin location'}</span>
            </div>
            {!selectedLocation && <span className="text-xs text-destructive animate-pulse">Required*</span>}
          </div>

          <div className="pt-2">
            <Button type="submit" className="w-full" disabled={!selectedLocation}>
              Submit Report
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
