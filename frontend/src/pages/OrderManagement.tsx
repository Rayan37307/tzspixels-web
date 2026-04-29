import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  Eye, 
  Truck, 
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown
} from 'lucide-react';
import { Card, Badge, Button } from '../components/ui/Base';
import { cn } from '../utils/cn';

const mockOrders = [
  { id: 'ORD-1245', customer: 'Sarah Johnson', phone: '+1 234 567 8901', amount: '$458.00', status: 'Delivered', fraudRisk: 'Low', courier: 'FedEx', date: 'Oct 12, 2023' },
  { id: 'ORD-1246', customer: 'Michael Chen', phone: '+1 234 567 8902', amount: '$125.50', status: 'Pending', fraudRisk: 'Medium', courier: 'DHL', date: 'Oct 13, 2023' },
  { id: 'ORD-1247', customer: 'Emma Wilson', phone: '+1 234 567 8903', amount: '$890.00', status: 'Shipped', fraudRisk: 'High', courier: 'UPS', date: 'Oct 13, 2023' },
  { id: 'ORD-1248', customer: 'James Miller', phone: '+1 234 567 8904', amount: '$67.20', status: 'Pending', fraudRisk: 'Low', courier: 'FedEx', date: 'Oct 14, 2023' },
  { id: 'ORD-1249', customer: 'Sophia Davis', phone: '+1 234 567 8905', amount: '$1,200.00', status: 'Delivered', fraudRisk: 'Low', courier: 'DHL', date: 'Oct 14, 2023' },
  { id: 'ORD-1250', customer: 'Robert Brown', phone: '+1 234 567 8906', amount: '$230.45', status: 'Processing', fraudRisk: 'Low', courier: 'UPS', date: 'Oct 15, 2023' },
  { id: 'ORD-1251', customer: 'Olivia Taylor', phone: '+1 234 567 8907', amount: '$45.00', status: 'Cancelled', fraudRisk: 'Low', courier: 'FedEx', date: 'Oct 15, 2023' },
];

export const OrderManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Orders</h1>
          <p className="text-muted-foreground mt-1">Manage and track all customer orders in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Create Order
          </Button>
        </div>
      </div>

      <Card className="p-0 overflow-hidden border-white/5">
        <div className="p-4 border-b border-white/5 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search orders, customers..." 
                className="w-full bg-background border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="shrink-0">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
             <div className="flex border border-white/10 rounded-lg overflow-hidden">
                <button className="px-3 py-2 text-xs font-medium bg-white/10 text-white border-r border-white/10">All</button>
                <button className="px-3 py-2 text-xs font-medium hover:bg-white/5 text-muted-foreground transition-colors border-r border-white/10">Pending</button>
                <button className="px-3 py-2 text-xs font-medium hover:bg-white/5 text-muted-foreground transition-colors">Shipped</button>
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.01]">
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">
                   <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                     Order ID <ArrowUpDown className="w-3 h-3" />
                   </div>
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">Fraud Risk</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5">Courier</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-white">{order.id}</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{order.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">{order.customer}</span>
                      <span className="text-xs text-muted-foreground">{order.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{order.amount}</td>
                  <td className="px-6 py-4">
                    <Badge variant={
                      order.status === 'Delivered' ? 'success' : 
                      order.status === 'Cancelled' ? 'danger' : 
                      order.status === 'Pending' ? 'warning' : 'info'
                    }>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <ShieldAlert className={cn(
                         "w-4 h-4",
                         order.fraudRisk === 'Low' ? 'text-emerald-500' : 
                         order.fraudRisk === 'Medium' ? 'text-amber-500' : 'text-red-500'
                       )} />
                       <span className="text-xs text-white">{order.fraudRisk}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-white">{order.courier}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-white/5 flex items-center justify-between">
           <p className="text-xs text-muted-foreground">Showing 1 to 7 of 24 orders</p>
           <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-1">
                 <Button variant="secondary" size="sm" className="h-8 w-8 p-0 text-xs">1</Button>
                 <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs">2</Button>
                 <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-xs">3</Button>
              </div>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                <ChevronRight className="w-4 h-4" />
              </Button>
           </div>
        </div>
      </Card>
    </div>
  );
};
