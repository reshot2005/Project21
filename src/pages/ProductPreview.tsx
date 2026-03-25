import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '@/store/AppContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Pencil } from 'lucide-react';

export default function ProductPreview() {
  const { id } = useParams();
  const { state } = useAppContext();
  const navigate = useNavigate();
  const product = state.products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Product not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={() => navigate('/products')}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <Button onClick={() => navigate(`/products/${id}/edit`)}>
          <Pencil className="h-4 w-4 mr-2" /> Edit
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          {product.images[0] ? (
            <img src={product.images[0]} alt={product.name} className="w-full rounded-lg object-cover aspect-square border" />
          ) : (
            <div className="w-full rounded-lg bg-muted aspect-square flex items-center justify-center text-muted-foreground">No image</div>
          )}
          {product.images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {product.images.slice(1).map((url, i) => (
                <img key={i} src={url} alt="" className="w-16 h-16 rounded object-cover border" />
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div>
            <Badge variant={product.status === 'active' ? 'default' : 'secondary'} className="mb-2">{product.status}</Badge>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-sm text-muted-foreground font-mono">{product.sku}</p>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <span className="text-xl text-muted-foreground line-through">${product.comparePrice.toFixed(2)}</span>
            )}
          </div>
          <div>
            <Badge variant="secondary">{product.category}</Badge>
          </div>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          <div>
            <p className="text-sm font-medium mb-1">Stock: <span className={product.stock < 10 ? 'text-destructive' : 'text-primary'}>{product.stock} units</span></p>
          </div>
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map(t => <Badge key={t} variant="outline">{t}</Badge>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
