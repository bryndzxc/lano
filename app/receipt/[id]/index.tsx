import { useLocalSearchParams } from 'expo-router';

import { ReceiptDetailScreen } from '@/screens/ReceiptDetail/ReceiptDetailScreen';

export default function ReceiptDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ReceiptDetailScreen receiptId={id ?? ''} />;
}
