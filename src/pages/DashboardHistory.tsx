import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar, Download, LogIn, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';

export default function DashboardHistory() {
  // Mock check-in data
  const checkIns = [
    { id: '1', date: '2025-11-30', time: '06:15 AM', action: 'in', location: 'Main Entrance' },
    { id: '2', date: '2025-11-30', time: '08:45 AM', action: 'out', location: 'Main Entrance' },
    { id: '3', date: '2025-11-29', time: '05:45 PM', action: 'in', location: 'Main Entrance' },
    { id: '4', date: '2025-11-29', time: '07:30 PM', action: 'out', location: 'Main Entrance' },
    { id: '5', date: '2025-11-28', time: '06:00 AM', action: 'in', location: 'Main Entrance' },
    { id: '6', date: '2025-11-28', time: '07:45 AM', action: 'out', location: 'Main Entrance' },
  ];

  const handleExport = () => {
    toast.success('Check-in history exported');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Check-in History</h1>
            <p className="text-muted-foreground">View your gym attendance records</p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">This Month</p>
                <h3 className="text-3xl font-bold mt-2">16</h3>
                <p className="text-xs text-muted-foreground mt-1">Check-ins</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">This Week</p>
                <h3 className="text-3xl font-bold mt-2">4</h3>
                <p className="text-xs text-muted-foreground mt-1">Check-ins</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <h3 className="text-3xl font-bold mt-2">7</h3>
                <p className="text-xs text-muted-foreground mt-1">Days</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Filter Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Start Date</label>
                <Input type="date" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">End Date</label>
                <Input type="date" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Action</label>
                <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                  <option value="">All</option>
                  <option value="in">Check In</option>
                  <option value="out">Check Out</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Check-in Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {checkIns.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.date}</TableCell>
                      <TableCell>{record.time}</TableCell>
                      <TableCell>
                        <Badge
                          variant={record.action === 'in' ? 'default' : 'secondary'}
                          className="gap-1"
                        >
                          {record.action === 'in' ? (
                            <LogIn className="h-3 w-3" />
                          ) : (
                            <LogOut className="h-3 w-3" />
                          )}
                          {record.action === 'in' ? 'Check In' : 'Check Out'}
                        </Badge>
                      </TableCell>
                      <TableCell>{record.location}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}