import { StatsBar } from '@/components/StatsBar';
import { useAppContext } from '@/store/AppContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { state } = useAppContext();
  const navigate = useNavigate();
  const lowStock = state.products.filter(p => p.stock < 10);
  const recent = [...state.products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button onClick={() => navigate('/products/new')}>
          <Plus className="h-4 w-4 mr-2" /> Add Product
        </Button>
      </div>
      <StatsBar />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-lg">Recent Products</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {recent.map(p => (
              <div key={p.id} className="flex items-center justify-between cursor-pointer hover:bg-muted/50 p-2 rounded" onClick={() => navigate(`/products/${p.id}`)}>
                <div className="flex items-center gap-3">
                  {p.images[0] && <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded object-cover" />}
                  <div>
                    <p className="font-medium text-sm">{p.name}</p>
                    <p className="text-xs text-muted-foreground">${p.price.toFixed(2)}</p>
                  </div>
                </div>
                <Badge variant={p.status === 'active' ? 'default' : 'secondary'}>{p.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-lg flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-warning" /> Low Stock Alerts</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {lowStock.length === 0 ? (
              <p className="text-sm text-muted-foreground">All products are well-stocked!</p>
            ) : lowStock.map(p => (
              <div key={p.id} className="flex items-center justify-between p-2 rounded hover:bg-muted/50 cursor-pointer" onClick={() => navigate(`/products/${p.id}/edit`)}>
                <span className="text-sm font-medium">{p.name}</span>
                <Badge variant="destructive">{p.stock} left</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
