import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroPage from './components/HeroPage';
import AboutPage from './components/AboutPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectStoryPage from './components/ProjectStoryPage';
import ContactPage from './components/ContactPage';
import { Toaster } from 'sonner@2.0.3';

type PageType = 'hero' | 'about' | 'projects' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('hero');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    setSelectedProjectId(null);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectClick = (projectId: number) => {
    setSelectedProjectId(projectId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-screen relative">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="relative">
        {currentPage === 'hero' && <HeroPage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'projects' && (
          selectedProjectId ? (
            <ProjectStoryPage 
              projectId={selectedProjectId} 
              onBack={handleBackToProjects}
            />
          ) : (
            <ProjectsPage onProjectClick={handleProjectClick} />
          )
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>
      
      <Toaster position="top-center" richColors />
    </div>
  );
}