import WelcomeHeader from '../components/WelcomeHeader';
import StatsGrid from '../components/StatsGrid';
import WeeklyConsistency from '../components/WeeklyConsistency';
import Insights from '../components/Insights';

export default function Dashboard() {
    return (
        <div>
            <WelcomeHeader />
            <StatsGrid />
            <WeeklyConsistency />
            <Insights />
        </div>
    );
}
