import ProjectDetail from '../components/ProjectDetail';
import { getRealEstateProject } from '../data/projects';

function HgsDakibiyu() {
  return <ProjectDetail project={getRealEstateProject('hgs-dakibiyu')} />;
}

export default HgsDakibiyu;
