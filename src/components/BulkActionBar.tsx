import { Trash2, ToggleLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/store/AppContext';

interface BulkActionBarProps {
  selectedIds: string[];
  onClear: () => void;
}

export function BulkActionBar({ selectedIds, onClear }: BulkActionBarProps) {
  const { dispatch } = useAppContext();

  if (selectedIds.length === 0) return null;

  return (
    <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg mb-4">
      <span className="text-sm font-medium">{selectedIds.length} selected</span>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          dispatch({ type: 'BULK_STATUS', payload: { ids: selectedIds, status: 'active' } });
          onClear();
        }}
      >
        <ToggleLeft className="h-4 w-4 mr-1" /> Set Active
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          dispatch({ type: 'BULK_STATUS', payload: { ids: selectedIds, status: 'draft' } });
          onClear();
        }}
      >
        <ToggleLeft className="h-4 w-4 mr-1" /> Set Draft
      </Button>
      <Button
        size="sm"
        variant="destructive"
        onClick={() => {
          dispatch({ type: 'BULK_DELETE', payload: selectedIds });
          onClear();
        }}
      >
        <Trash2 className="h-4 w-4 mr-1" /> Delete
      </Button>
      <Button size="sm" variant="ghost" onClick={onClear}>
        Cancel
      </Button>
    </div>
  );
}
