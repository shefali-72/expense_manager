import { useWelcomeViewModel } from '@/viewmodels';
import { WelcomeView } from '@/views';

export default function WelcomeScreen() {
  const viewModel = useWelcomeViewModel();
  return <WelcomeView viewModel={viewModel} />;
}
