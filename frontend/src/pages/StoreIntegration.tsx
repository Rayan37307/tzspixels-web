import React from 'react';
import { 
  RefreshCw, 
  ExternalLink, 
  Plus,
  CheckCircle2,
  Copy,
  Layout
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Button } from '../components/ui/Base';

const connectedStores = [
  { id: 1, name: 'Tzs Fashion Store', platform: 'Shopify', status: 'Connected', lastSync: '2 mins ago', url: 'tzsfashion.myshopify.com' },
  { id: 2, name: 'GamerGear Hub', platform: 'WooCommerce', status: 'Syncing', lastSync: '10 mins ago', url: 'gamergear.com' },
];

export const StoreIntegration: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Store Integration</h1>
          <p className="text-muted-foreground mt-1">Connect and sync your ecommerce platforms.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add New Store
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stores List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {connectedStores.map((store) => (
              <Card key={store.id} className="relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <Badge variant={store.status === 'Connected' ? 'success' : 'warning'}>
                    {store.status}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                    {store.platform === 'Shopify' ? '🛍️' : '🛒'}
                  </div>
                  <CardTitle>{store.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    {store.url} <ExternalLink className="w-3 h-3" />
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mt-4 py-3 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <RefreshCw className={cn("w-3 h-3", store.status === 'Syncing' && "animate-spin")} />
                      Last sync: {store.lastSync}
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <button className="border-2 border-dashed border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:bg-white/[0.02] transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Connect Platform</span>
            </button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Manual Integration</CardTitle>
              <CardDescription>Use our JS tracking script for custom storefronts.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-black/50 rounded-xl p-4 border border-white/5 font-mono text-xs text-primary overflow-x-auto">
                {`<script src="https://cdn.scalefy.ai/v1/pixel.js" data-id="SK_LIVE_9921"></script>`}
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="text-xs text-muted-foreground">Place this script inside the {`<head>`} tag of your store.</p>
                <Button variant="outline" size="sm" className="gap-2">
                  <Copy className="w-3 h-3" /> Copy Script
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Integration Guides */}
        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <Layout className="w-4 h-4" /> Setup Webhooks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To receive real-time order updates, ensure you've configured webhooks in your store admin.
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  'Orders created',
                  'Orders fulfilled',
                  'Checkout abandoned',
                  'Refunds processed'
                ].map((step) => (
                  <li key={step} className="flex items-center gap-2 text-xs text-white font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {step}
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-6 bg-primary text-black">Get API Key</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Platforms</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {['Shopify', 'Woo', 'Magento', 'BigCommerce', 'Wix', 'Presta'].map((p) => (
                <div key={p} className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5 text-xs font-medium text-white cursor-pointer hover:bg-white/10">
                  {p}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

import { cn } from '../utils/cn';
