import React, { Suspense, lazy, useCallback, useState } from "react";
import { ProjectDrawerContext, loadProjectDetail } from "@/lib/projectDrawer";

const ProjectDetail = lazy(loadProjectDetail);

function ProjectDrawerProvider({ children }) {
  const [project, setProject] = useState(null);
  const [open, setOpen] = useState(false);

  const openProject = useCallback((next) => {
    setProject(next);
    setOpen(true);
  }, []);

  return (
    <ProjectDrawerContext.Provider value={openProject}>
      {children}
      {project && (
        <Suspense fallback={null}>
          <ProjectDetail project={project} open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </ProjectDrawerContext.Provider>
  );
}

export default ProjectDrawerProvider;
