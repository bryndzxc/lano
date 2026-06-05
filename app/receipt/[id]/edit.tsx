import { useLocalSearchParams } from 'expo-router';

import { EditReceiptScreen } from '@/screens/EditReceipt/EditReceiptScreen';

export default function EditReceiptRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <EditReceiptScreen receiptId={id ?? ''} />;
}
