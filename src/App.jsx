import ProjectsSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import { useState } from "react";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [newProjects, setNewProjects] = useState({
    sideProjectsId: undefined,
    projects: [],
    tasks: [],
  });

  function clickAddTask(text) {
    setNewProjects((prevState) => {
      const taskId = Math.random();
      const newTask = {
        text: text,
        projectId: prevState.sideProjectsId,
        id: taskId,
      };

      return {
        ...prevState,
        tasks: [newTask, ...prevState.tasks],
      };
    });
  }

  function clickDeleteTask(id) {
    setNewProjects((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter((task) => task.id !== id),
      };
    });
  }

  function clickViewAddProject(id) {
    setNewProjects((prevState) => {
      return {
        ...prevState,
        sideProjectsId: id,
      };
    });
  }

  function clickAddNewProject() {
    setNewProjects((prevState) => {
      return {
        ...prevState,
        sideProjectsId: null,
      };
    });
  }

  function clickDeleteProject() {
    setNewProjects((prevState) => {
      return {
        ...prevState,
        sideProjectsId: undefined,
        projects: newProjects.projects.filter(
          (project) => project.id !== prevState.sideProjectsId
        ),
      };
    });
  }

  function clickCancelProject() {
    setNewProjects((prevState) => {
      return {
        ...prevState,
        sideProjectsId: undefined,
      };
    });
  }

  function clickAddedProject(projectData) {
    setNewProjects((prevState) => {
      const projectId = Math.random();
      const newProject = {
        ...projectData,
        id: projectId,
      };

      return {
        ...prevState,
        sideProjectsId: undefined,
        projects: [...prevState.projects, newProject],
      };
    });
  }

  const selectedProject = newProjects.projects.find(
    (project) => project.id === newProjects.sideProjectsId
  );

  let content = (
    <SelectedProject
      onDelete={clickDeleteProject}
      project={selectedProject}
      onAddTask={clickAddTask}
      onDeleteTask={clickDeleteTask}
      tasks={newProjects.tasks.filter(
        (task) => task.projectId === newProjects.sideProjectsId
      )}
    />
  );

  if (newProjects.sideProjectsId === null) {
    content = (
      <NewProject onAdd={clickAddedProject} onCancel={clickCancelProject} />
    );
  } else if (newProjects.sideProjectsId === undefined) {
    content = <NoProjectSelected onAddNewProject={clickAddNewProject} />;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar
        onViewAddedProject={clickViewAddProject}
        onAddNewProject={clickAddNewProject}
        projects={newProjects.projects}
        selectedProjectId={newProjects.sideProjectsId}
      />
      {content}
    </main>
  );
}

export default App;
