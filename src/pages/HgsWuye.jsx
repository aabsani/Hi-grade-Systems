import ProjectDetail from '../components/ProjectDetail';
import { getRealEstateProject } from '../data/projects';

function HgsWuye() {
  return <ProjectDetail project={getRealEstateProject('hgs-wuye')} />;
}

export default HgsWuye;
