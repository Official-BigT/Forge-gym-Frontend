import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/sonner';

export default function DashboardBookings() {
  const { bookings } = useApp();

  const handleCancelBooking = (id: string) => {
    toast.success('Booking cancelled');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
            <p className="text-muted-foreground">View and manage your class bookings</p>
          </div>
          <Link to="/classes">
            <Button className="shadow-primary">
              <Calendar className="h-4 w-4 mr-2" />
              Book Class
            </Button>
          </Link>
        </div>

        {/* Bookings Grid */}
        {bookings.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{booking.className}</span>
                    <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                      {booking.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Date & Time</p>
                        <p className="text-sm text-muted-foreground">{booking.timeslot}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <User className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Instructor</p>
                        <p className="text-sm text-muted-foreground">Marcus Johnson</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-medium">Duration</p>
                        <p className="text-sm text-muted-foreground">45 minutes</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" className="flex-1" onClick={() => toast.info('Added to calendar')}>
                      Add to Calendar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="shadow-card">
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <Calendar className="h-16 w-16 mx-auto text-muted-foreground opacity-50" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">No Bookings Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start your fitness journey by booking your first class
                  </p>
                  <Link to="/classes">
                    <Button className="shadow-primary">Browse Classes</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Booking History */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Past Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { class: 'Morning Strength', date: '2025-11-25', status: 'completed' },
                { class: 'HIIT Blast', date: '2025-11-23', status: 'completed' },
                { class: 'Yoga Flow', date: '2025-11-20', status: 'completed' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.class}</p>
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                  </div>
                  <Badge variant="secondary">{item.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}