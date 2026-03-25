import { Package, CheckCircle, FileText, AlertTriangle } from 'lucide-react';
import { useAppContext } from '@/store/AppContext';
import { Card, CardContent } from '@/components/ui/card';

export function StatsBar() {
  const { state } = useAppContext();
  const total = state.products.length;
  const active = state.products.filter(p => p.status === 'active').length;
  const draft = state.products.filter(p => p.status === 'draft').length;
  const lowStock = state.products.filter(p => p.stock < 10).length;

  const stats = [
    { label: 'Total Products', value: total, icon: Package, color: 'text-foreground' },
    { label: 'Active', value: active, icon: CheckCircle, color: 'text-primary' },
    { label: 'Draft', value: draft, icon: FileText, color: 'text-muted-foreground' },
    { label: 'Low Stock', value: lowStock, icon: AlertTriangle, color: 'text-warning' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map(s => (
        <Card key={s.label}>
          <CardContent className="p-4 flex items-center gap-3">
            <s.icon className={`h-8 w-8 ${s.color}`} />
            <div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
