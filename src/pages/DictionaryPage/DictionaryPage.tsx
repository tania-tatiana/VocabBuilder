import Dashboard from '../../components/Dashboard/Dashboard';
import Header from '../../components/Header/Header';

export default function DictionaryPage() {
  return (
    <>
      <Header />
      <h1>Dictionary</h1>
      <Dashboard showAddWord />
    </>
  );
}
