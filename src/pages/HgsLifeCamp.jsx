import ProjectDetail from '../components/ProjectDetail';
import { getRealEstateProject } from '../data/projects';

function HgsLifeCamp() {
  return <ProjectDetail project={getRealEstateProject('hgs-life-camp')} />;
}

export default HgsLifeCamp;
