const ProjectCard = ({ project }) => {
  return (
    <div className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p>Budget: ${project.budget}</p>
    </div>
  );
};

export default ProjectCard;
