import { useCallback, useState } from 'react';
import { copyToClipboard } from '@/lib/utils';
import { useToast } from '@/context/ToastContext';

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copy = useCallback(
    async (value: string, label = 'Copied to clipboard') => {
      try {
        await copyToClipboard(value);
        setCopied(true);
        toast({ title: label, description: value, variant: 'success' });
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        toast({ title: 'Could not copy', description: 'Please select and copy the text manually.', variant: 'error' });
      }
    },
    [toast],
  );

  return { copy, copied };
}
