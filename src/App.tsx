import { useState } from 'react';
import { Layout } from './components/Layout';
import { Map } from './components/Map';
import { ReportForm } from './components/ReportForm';
import { ServiceDirectory } from './components/ServiceDirectory';
import { TransparencyDashboard } from './components/TransparencyDashboard';
import { useReports } from './hooks/useReports';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { MapPin, ThumbsUp, MessageSquare, AlertCircle } from 'lucide-react';
import { Toaster } from 'sonner';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | undefined>();
  const { reports, addReport, upvoteReport } = useReports();

  const handleReportSubmit = (reportData: any) => {
    addReport(reportData);
    setSelectedLocation(undefined);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <section className="text-center space-y-4 py-6">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
                Building a Better <span className="text-primary">Gwarinpa</span> Together
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Report infrastructure issues, access government services, and track community progress in real-time.
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Interactive Issue Map
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Pin your issue on the map or click existing markers to support them.
                  </p>
                  <Map 
                    reports={reports} 
                    onUpvote={upvoteReport} 
                    onSelectLocation={(lat, lng) => setSelectedLocation({ lat, lng })}
                    selectable={true}
                  />
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-bold">Recent Community Reports</h2>
                  <div className="grid gap-4">
                    {reports.slice(0, 5).map((report) => (
                      <Card key={report.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex justify-between items-start">
                              <Badge variant={report.status === 'Resolved' ? 'default' : 'secondary'} className="rounded-sm">
                                {report.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(report.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            <h3 className="font-semibold text-lg">{report.locationName}</h3>
                            <p className="text-sm text-muted-foreground">{report.description}</p>
                            <div className="flex items-center gap-4 pt-2">
                              <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider">
                                {report.category}
                              </Badge>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 px-2 text-muted-foreground hover:text-primary"
                                onClick={() => upvoteReport(report.id)}
                              >
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                {report.upvotes}
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
                                <MessageSquare className="w-4 h-4 mr-1" />
                                0
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <ReportForm onSubmit={handleReportSubmit} selectedLocation={selectedLocation} />
                
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-md flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      Quick Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-3">
                    <p>• Be specific about the location for faster response.</p>
                    <p>• Upvote issues you also experience to help authorities prioritize.</p>
                    <p>• Check the Service Directory for agency requirements before visiting.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );
      case 'directory':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="space-y-2">
                <h1 className="text-3xl font-bold">Service Directory</h1>
                <p className="text-muted-foreground">Access official information and requirements for government agencies in Abuja.</p>
             </div>
             <ServiceDirectory />
          </div>
        );
      case 'dashboard':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="space-y-2">
                <h1 className="text-3xl font-bold">Transparency Dashboard</h1>
                <p className="text-muted-foreground">Live data tracking government responsiveness and community needs in Gwarinpa.</p>
             </div>
             <TransparencyDashboard reports={reports} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
      <Toaster position="top-center" />
    </Layout>
  );
}

export default App;
