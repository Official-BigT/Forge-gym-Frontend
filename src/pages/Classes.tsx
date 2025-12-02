import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Calendar, Clock, Users, MapPin } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { toast } from '@/components/ui/sonner';

export default function Classes() {
  const { classes } = useApp();
  const [selectedClass, setSelectedClass] = useState<any>(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const weekSchedule = daysOfWeek.map(day => ({
    day,
    classes: classes.map((cls, idx) => ({
      ...cls,
      time: ['06:00', '09:00', '12:00', '18:00', '20:00'][idx % 5]
    }))
  }));

  const handleBookClass = () => {
    toast.success('Class booked successfully!');
    setSelectedClass(null);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4">Class Schedule</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Perfect Class</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From high-intensity workouts to relaxing yoga sessions, we have something for everyone
            </p>
          </div>

          {/* Class Types */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {classes.map((cls) => (
              <Card key={cls.id} className="shadow-card hover:shadow-primary transition-all cursor-pointer" onClick={() => setSelectedClass(cls)}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{cls.title}</span>
                    <Badge variant="secondary">{cls.bookedSlots}/{cls.maxSlots}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{cls.description}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    <span>Instructor: {cls.trainerName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>45 minutes</span>
                  </div>
                  <Button className="w-full" variant="outline">View Schedule</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Weekly Schedule */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Weekly Schedule</h2>
            <Card className="shadow-card overflow-x-auto">
              <CardContent className="p-0">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold sticky left-0 bg-muted/50">Time</th>
                      {daysOfWeek.map((day) => (
                        <th key={day} className="text-center p-4 font-semibold min-w-[120px]">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {['06:00', '09:00', '12:00', '18:00', '20:00'].map((time, timeIdx) => (
                      <tr key={time}>
                        <td className="p-4 font-medium sticky left-0 bg-background">{time}</td>
                        {daysOfWeek.map((day, dayIdx) => {
                          const classForSlot = classes[((timeIdx + dayIdx) % classes.length)];
                          return (
                            <td key={day} className="p-2">
                              {classForSlot && (
                                <button
                                  onClick={() => setSelectedClass({ ...classForSlot, time, day })}
                                  className="w-full p-2 text-xs rounded bg-primary/10 hover:bg-primary/20 transition-colors text-left"
                                >
                                  <div className="font-medium">{classForSlot.title}</div>
                                  <div className="text-muted-foreground mt-1">
                                    {classForSlot.bookedSlots}/{classForSlot.maxSlots}
                                  </div>
                                </button>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Class Details Modal */}
      <Dialog open={!!selectedClass} onOpenChange={() => setSelectedClass(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedClass?.title}</DialogTitle>
            <DialogDescription>{selectedClass?.description}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium">Date & Time</div>
                <div className="text-sm text-muted-foreground">
                  {selectedClass?.day} at {selectedClass?.time}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium">Instructor</div>
                <div className="text-sm text-muted-foreground">{selectedClass?.trainerName}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium">Location</div>
                <div className="text-sm text-muted-foreground">Studio A</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium">Duration</div>
                <div className="text-sm text-muted-foreground">45 minutes</div>
              </div>
            </div>
            <div className="pt-4 space-y-2">
              <Button className="w-full shadow-primary" onClick={handleBookClass}>
                Book This Class
              </Button>
              <Button className="w-full" variant="outline" onClick={() => toast.info('Added to calendar')}>
                Add to Calendar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}