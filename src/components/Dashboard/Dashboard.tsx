import AddWordBtn from '../AddWordBtn/AddWordBtn';
import Filters from '../Filters/Filters';
import LinkTrainOneself from '../LinkTrainOneself/LinkTrainOneself';
import Statistics from '../Statistics/Statistics';
import css from './Dashboard.module.css';

type DashboardProps = {
  showAddWord?: boolean;
};

export default function Dashboard({ showAddWord = false }: DashboardProps) {
  return (
    <div className={css.dashboard}>
      <Filters />
      <div className={css.statisticsAndButtons}>
        <Statistics />
        <div className={css.actions}>
          {showAddWord && <AddWordBtn />}
          <LinkTrainOneself />
        </div>
      </div>
    </div>
  );
}
