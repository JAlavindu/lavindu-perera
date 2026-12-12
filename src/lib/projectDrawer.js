import { createContext, useContext } from "react";

// Opens the case-study drawer for a project. Provided by
// components/ProjectDrawerProvider.jsx so both the Projects section and the
// command palette can use it.
export const ProjectDrawerContext = createContext(() => {});

export const useOpenProject = () => useContext(ProjectDrawerContext);

// The drawer lives in its own chunk; call this on hover to warm it up.
export const loadProjectDetail = () => import("@/components/ProjectDetail");
