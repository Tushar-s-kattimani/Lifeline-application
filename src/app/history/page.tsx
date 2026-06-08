"use client";

import { useMemo } from 'react';
import { AppLayout } from '@/components/app-layout';
import { History, Loader2, Calendar, MapPin, Activity, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export default function HistoryPage() {
  const db = useFirestore();
  const { user } = useUser();

  const requestsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, 'bloodRequests'), where('requesterId', '==', user.uid));
  }, [db, user]);

  const { data: rawRequests, isLoading } = useCollection(requestsQuery);

  const requests = useMemo(() => {
    if (!rawRequests) return [];
    return [...rawRequests].sort((a, b) => {
      const timeA = a.createdAt?.toMillis?.() || 0;
      const timeB = b.createdAt?.toMillis?.() || 0;
      return timeB - timeA;
    });
  }, [rawRequests]);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Fulfilled': return <CheckCircle className="h-4 w-4" />;
      case 'Canceled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch(status) {
      case 'Fulfilled': return 'default'; // Or use a custom class for green
      case 'Canceled': return 'destructive';
      default: return 'secondary';
    }
  };

  const formatDate = (createdAt: any) => {
    if (!createdAt) return 'Unknown Date';
    const date = createdAt.toDate ? createdAt.toDate() : new Date(createdAt);
    return `${date.toLocaleDateString()} at ${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
  };

  return (
    <AppLayout>
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 max-w-4xl mx-auto w-full">
        <div className="grid gap-6">
          <div>
            <h1 className="font-headline text-3xl font-black tracking-tight text-primary flex items-center gap-3">
              <History className="h-8 w-8 text-primary" />
              Impact & Request History
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Track the status of your blood requests and view your history.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          ) : requests.length > 0 ? (
            <div className="grid gap-4">
              {requests.map(req => (
                <Card key={req.id} className="border-2 border-primary/10 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row gap-0">
                      {/* Left color bar */}
                      <div className="w-full md:w-2 bg-primary/20 group-hover:bg-primary transition-colors h-2 md:h-auto" />
                      
                      <div className="p-5 flex-1 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="destructive" className="font-black px-3 py-1 text-sm tracking-tight">
                              {req.requestedBloodGroup}
                            </Badge>
                            <Badge variant="outline" className="font-bold text-xs uppercase text-muted-foreground border-muted-foreground/30">
                              {req.urgencyLevel} Urgency
                            </Badge>
                          </div>
                          
                          <div className="space-y-1.5">
                            <p className="text-base font-bold flex items-start gap-2">
                              <MapPin className="h-5 w-5 shrink-0 text-primary/70 mt-0.5" />
                              {req.hospitalName}
                            </p>
                            <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                              <Calendar className="h-4 w-4 shrink-0 text-muted-foreground/70" />
                              {formatDate(req.createdAt)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-start md:items-end gap-2 mt-2 md:mt-0">
                          <Badge 
                            variant={getStatusBadgeVariant(req.status)} 
                            className="flex items-center gap-1.5 px-4 py-1.5 font-bold text-sm shadow-sm"
                          >
                            {getStatusIcon(req.status)}
                            {req.status || 'Pending'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-2 border-dashed border-primary/20 bg-muted/5">
              <CardContent className="flex flex-col items-center justify-center text-center gap-5 py-24">
                <div className="p-4 bg-primary/5 rounded-full">
                  <Activity className="w-12 h-12 text-primary/40" />
                </div>
                <div className="space-y-2">
                  <p className="font-black text-2xl text-foreground">No Request History</p>
                  <p className="text-muted-foreground text-base max-w-md mx-auto">
                    You haven't made any blood requests yet. When you do, they will appear here along with their current status.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
