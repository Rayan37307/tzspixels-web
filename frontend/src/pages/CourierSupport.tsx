import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../components/ui/Base';
import { Package, Plus } from 'lucide-react';

export const CourierSupport: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Courier Support</h1>
          <p className="text-muted-foreground mt-1">Track shipments and manage courier partners.</p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Create Shipment</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle>Tracking</CardTitle></CardHeader>
          <CardContent className="space-y-4">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Enter Tracking ID..." 
                  className="w-full bg-background border border-white/10 rounded-lg py-3 px-4 text-sm focus:outline-none"
                />
             </div>
             <Button className="w-full">Track Order</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader><CardTitle>Live Shipments</CardTitle></CardHeader>
          <CardContent>
             <div className="space-y-4">
                {[
                  { id: 'TRK-4421', status: 'In Transit', location: 'Dubai Hub', courier: 'FedEx', time: 'Expected Today' },
                  { id: 'TRK-4422', status: 'Delayed', location: 'London Port', courier: 'DHL', time: 'Oct 22' },
                ].map((s) => (
                  <div key={s.id} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-400" />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-white">{s.id}</p>
                          <p className="text-xs text-muted-foreground">{s.courier} • {s.location}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <Badge variant={s.status === 'Delayed' ? 'danger' : 'info'}>{s.status}</Badge>
                       <p className="text-[10px] text-muted-foreground mt-1">{s.time}</p>
                    </div>
                  </div>
                ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
