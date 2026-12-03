import { Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import AgentsAtWork from './AgentsAtWork';
import { Contact, Experience, NotFound, ProjectDetail, Projects, Skills } from './pages';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<AgentsAtWork />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="experience" element={<Experience />} />
        <Route path="skills" element={<Skills />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
