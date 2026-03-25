import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '@/store/AppContext';
import { generateSKU, Product } from '@/store/productReducer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();
  const { toast } = useToast();

  const existing = isEdit ? state.products.find(p => p.id === id) : null;

  const [name, setName] = useState(existing?.name || '');
  const [sku, setSku] = useState(existing?.sku || generateSKU());
  const [category, setCategory] = useState(existing?.category || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [price, setPrice] = useState(existing?.price?.toString() || '');
  const [comparePrice, setComparePrice] = useState(existing?.comparePrice?.toString() || '');
  const [stock, setStock] = useState(existing?.stock?.toString() || '');
  const [status, setStatus] = useState<'active' | 'draft'>(existing?.status || 'draft');
  const [tags, setTags] = useState<string[]>(existing?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [images, setImages] = useState<string[]>(existing?.images || []);
  const [imageInput, setImageInput] = useState('');
  const [dirty, setDirty] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) { e.preventDefault(); e.returnValue = ''; }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const markDirty = useCallback(() => setDirty(true), []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!price || isNaN(Number(price)) || Number(price) <= 0) e.price = 'Valid price is required';
    if (stock === '' || isNaN(Number(stock)) || Number(stock) < 0) e.stock = 'Valid stock is required';
    if (!category) e.category = 'Category is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const now = new Date().toISOString();
    const product: Product = {
      id: existing?.id || crypto.randomUUID(),
      name: name.trim(), sku, category, description: description.trim(),
      price: Number(price),
      comparePrice: comparePrice ? Number(comparePrice) : undefined,
      stock: Number(stock), status, tags, images,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    dispatch({ type: isEdit ? 'UPDATE_PRODUCT' : 'ADD_PRODUCT', payload: product });
    setDirty(false);
    toast({ title: isEdit ? 'Product updated' : 'Product created' });
    navigate('/products');
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
      markDirty();
    }
  };

  const addImage = () => {
    if (imageInput.trim()) {
      setImages([...images, imageInput.trim()]);
      setImageInput('');
      markDirty();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Button variant="ghost" className="mb-4" onClick={() => {
        if (dirty && !confirm('You have unsaved changes. Leave?')) return;
        navigate('/products');
      }}>
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Products
      </Button>
      <h1 className="text-2xl font-bold mb-6">{isEdit ? 'Edit Product' : 'New Product'}</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Name *</Label>
              <Input value={name} onChange={e => { setName(e.target.value); markDirty(); }} />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>SKU</Label>
                <Input value={sku} onChange={e => { setSku(e.target.value); markDirty(); }} className="font-mono" />
              </div>
              <div>
                <Label>Category *</Label>
                <Select value={category} onValueChange={v => { setCategory(v); markDirty(); }}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {state.categories.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-destructive mt-1">{errors.category}</p>}
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={description} onChange={e => { setDescription(e.target.value); markDirty(); }} rows={3} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Pricing & Stock</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price *</Label>
                <Input type="number" step="0.01" value={price} onChange={e => { setPrice(e.target.value); markDirty(); }} />
                {errors.price && <p className="text-sm text-destructive mt-1">{errors.price}</p>}
              </div>
              <div>
                <Label>Compare Price</Label>
                <Input type="number" step="0.01" value={comparePrice} onChange={e => { setComparePrice(e.target.value); markDirty(); }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Stock *</Label>
                <Input type="number" value={stock} onChange={e => { setStock(e.target.value); markDirty(); }} />
                {errors.stock && <p className="text-sm text-destructive mt-1">{errors.stock}</p>}
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Label>Status</Label>
                <Switch checked={status === 'active'} onCheckedChange={v => { setStatus(v ? 'active' : 'draft'); markDirty(); }} />
                <Badge variant={status === 'active' ? 'default' : 'secondary'}>{status}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Tags</CardTitle></CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-2">
              <Input value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Add tag" onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())} />
              <Button type="button" variant="outline" onClick={addTag}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map(t => (
                <Badge key={t} variant="secondary" className="cursor-pointer" onClick={() => { setTags(tags.filter(x => x !== t)); markDirty(); }}>
                  {t} <X className="h-3 w-3 ml-1" />
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Images</CardTitle></CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-3">
              <Input value={imageInput} onChange={e => setImageInput(e.target.value)} placeholder="Image URL" onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImage())} />
              <Button type="button" variant="outline" onClick={addImage}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              {images.map((url, i) => (
                <div key={i} className="relative group">
                  <img src={url} alt="" className="w-20 h-20 rounded object-cover border" />
                  <button type="button" onClick={() => { setImages(images.filter((_, j) => j !== i)); markDirty(); }}
                    className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit">{isEdit ? 'Update Product' : 'Create Product'}</Button>
          <Button type="button" variant="outline" onClick={() => {
            if (dirty && !confirm('Discard changes?')) return;
            navigate('/products');
          }}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
