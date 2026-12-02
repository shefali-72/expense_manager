import { useDashboardViewModel } from '@/viewmodels';
import { DashboardView } from '@/views';

export default function DashboardScreen() {
  const viewModel = useDashboardViewModel();
  return <DashboardView viewModel={viewModel} />;
}
