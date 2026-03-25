import { useNavigate } from 'react-router-dom';
import { useAppContext } from '@/store/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Pencil } from 'lucide-react';

export default function InventoryAlerts() {
  const { state } = useAppContext();
  const navigate = useNavigate();
  const lowStock = state.products.filter(p => p.stock < 10).sort((a, b) => a.stock - b.stock);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <AlertTriangle className="h-6 w-6 text-warning" /> Inventory Alerts
      </h1>
      {lowStock.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            All products are well-stocked! No alerts at this time.
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader><CardTitle>Products with stock below 10</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {lowStock.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  {p.images[0] ? <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded object-cover" /> : <div className="w-10 h-10 rounded bg-muted" />}
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.sku}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={p.stock === 0 ? 'destructive' : 'secondary'}>
                    {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                  </Badge>
                  <Button size="sm" variant="outline" onClick={() => navigate(`/products/${p.id}/edit`)}>
                    <Pencil className="h-3 w-3 mr-1" /> Update
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
