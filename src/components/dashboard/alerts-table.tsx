"use client";

import { useAlerts } from '@/hooks/use-alerts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BrainCircuit, Ruler, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Alert } from '@/lib/types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


const severityConfig: { [key: string]: { icon: React.ElementType, className: string, variant: "default" | "destructive" | "secondary" | "outline" | null | undefined } } = {
    CRITICAL: {
      icon: AlertCircle,
      variant: 'destructive',
      className: "text-destructive"
    },
    WARNING: {
      icon: AlertTriangle,
      variant: 'default',
      className: "bg-yellow-400 text-yellow-900"
    },
    INFO: {
      icon: Info,
      variant: 'secondary',
      className: "text-muted-foreground"
    },
  };


export function AlertsTable() {
  const { alerts, loading, error } = useAlerts(20);

  const renderContent = () => {
    if (loading) {
      return Array.from({ length: 5 }).map((_, i) => (
        <TableRow key={i}>
          <TableCell><Skeleton className="h-6 w-28" /></TableCell>
          <TableCell><Skeleton className="h-4 w-32" /></TableCell>
          <TableCell><Skeleton className="h-5 w-5 rounded-full" /></TableCell>
          <TableCell><Skeleton className="h-4 w-full" /></TableCell>
          <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        </TableRow>
      ));
    }

    if (error) {
      return (
        <TableRow>
          <TableCell colSpan={5} className="h-24 text-center text-destructive">
            Could not load alerts. Please check connection and Firebase setup.
          </TableCell>
        </TableRow>
      );
    }
    
    if (alerts.length === 0) {
        return (
          <TableRow>
            <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
              No recent alerts. System is stable.
            </TableCell>
          </TableRow>
        );
      }

    return alerts.map((alert) => {
        const severity = alert.severity || 'INFO';
        const config = severityConfig[severity] || severityConfig.INFO;
        const Icon = config.icon;
        
        return (
            <TableRow key={alert.id}>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 shrink-0 ${config.variant !== 'destructive' && config.className}`} />
                        <Badge variant={config.variant} className={config.variant !== 'destructive' ? config.className : ''}>{alert.severity}</Badge>
                    </div>
                </TableCell>
                <TableCell>
                    <div className="font-medium font-code">{alert.entity_id}</div>
                </TableCell>
                <TableCell>
                    <TooltipProvider>
                        <Tooltip>
                        <TooltipTrigger>
                            {alert.source === 'ml' ? <BrainCircuit className="h-5 w-5 text-primary" /> : <Ruler className="h-5 w-5 text-muted-foreground" />}
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Source: {alert.source === 'ml' ? 'Machine Learning' : 'Rule-based'}</p>
                        </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </TableCell>
                <TableCell className="max-w-[400px] truncate">{alert.message}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                    {typeof alert.ts === 'string'
                    ? formatDistanceToNow(new Date(alert.ts), { addSuffix: true })
                    : alert.ts && 'seconds' in alert.ts
                    ? formatDistanceToNow(new Date(alert.ts.seconds * 1000), { addSuffix: true })
                    : 'N/A'}
                </TableCell>
            </TableRow>
        );
    });
  };

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>Real-time Alerts</CardTitle>
        <CardDescription>Live feed of alerts from all connected plants.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[150px]">Severity</TableHead>
                <TableHead className="w-[180px]">Sensor ID</TableHead>
                <TableHead className="w-[80px]">Source</TableHead>
                <TableHead>Message</TableHead>
                <TableHead className="text-right w-[150px]">Timestamp</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {renderContent()}
            </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
