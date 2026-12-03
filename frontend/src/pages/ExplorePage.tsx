import { PublicNavbar } from '../components/layout/PublicNavbar';
import CareerExplorerPage from './CareerExplorerPage';

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CareerExplorerPage />
      </main>
    </div>
  );
}
