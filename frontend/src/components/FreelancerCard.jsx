const FreelancerCard = ({ freelancer }) => {
  return (
    <div className="card">
      <h3>{freelancer.name}</h3>
      <p>{freelancer.bio}</p>
      <p>Skills: {freelancer.skills.join(", ")}</p>
      <p>Hourly Rate: ${freelancer.hourlyRate}</p>
    </div>
  );
};

export default FreelancerCard;
