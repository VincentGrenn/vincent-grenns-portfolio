function ProjectCard(props) {
  return (
    <div className="bg-emerald-300 rounded-lg shadow p-4">
      <img src={props.image} className="rounded w-35 h-35" />
      <h3 className="text-xl text-white font-bold mt-3">{props.title}</h3>
      <p className="text-sm text-white">{props.date}</p>
      <p className="text-white">{props.description}</p>
      <div className="flex gap-4 mt-2">
        <a href={props.link} className="text-blue-600 font-semibold">View project</a>
        <a href={props.repo} className="text-blue-600 font-semibold">Source code</a>
      </div>
    </div>
  );
}

export default ProjectCard;