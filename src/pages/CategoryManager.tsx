import { useState } from 'react';
import { useAppContext } from '@/store/AppContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Pencil, Check, X, Plus } from 'lucide-react';

export default function CategoryManager() {
  const { state, dispatch } = useAppContext();
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const addCategory = () => {
    if (!newName.trim()) return;
    dispatch({ type: 'ADD_CATEGORY', payload: { id: crypto.randomUUID(), name: newName.trim() } });
    setNewName('');
  };

  const startEdit = (id: string, name: string) => { setEditingId(id); setEditName(name); };

  const saveEdit = () => {
    if (editingId && editName.trim()) {
      dispatch({ type: 'RENAME_CATEGORY', payload: { id: editingId, name: editName.trim() } });
      setEditingId(null);
    }
  };

  const productCount = (catName: string) => state.products.filter(p => p.category === catName).length;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input value={newName} onChange={e => setNewName(e.target.value)} placeholder="New category name"
              onKeyDown={e => e.key === 'Enter' && addCategory()} />
            <Button onClick={addCategory}><Plus className="h-4 w-4 mr-1" /> Add</Button>
          </div>
          <div className="divide-y">
            {state.categories.map(c => (
              <div key={c.id} className="flex items-center justify-between py-3">
                {editingId === c.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <Input value={editName} onChange={e => setEditName(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveEdit()} autoFocus />
                    <Button size="icon" variant="ghost" onClick={saveEdit}><Check className="h-4 w-4 text-primary" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => setEditingId(null)}><X className="h-4 w-4" /></Button>
                  </div>
                ) : (
                  <>
                    <div>
                      <span className="font-medium">{c.name}</span>
                      <span className="text-muted-foreground text-sm ml-2">({productCount(c.name)} products)</span>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => startEdit(c.id, c.name)}><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => dispatch({ type: 'DELETE_CATEGORY', payload: c.id })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
