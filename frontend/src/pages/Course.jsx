import { useParams, Link, useNavigate } from "react-router-dom";

const map = {
  beginner: { title: "Beginner", description: "Basics of spoken English", duration: "4 weeks", level: "A1-A2" },
  intermediate: { title: "Intermediate", description: "Build confidence & accuracy", duration: "6 weeks", level: "B1-B2" },
  advanced: { title: "Advanced", description: "Fluency & public speaking", duration: "8 weeks", level: "C1" },
};

export default function Course() {
  const { id } = useParams();
  const nav = useNavigate();
  const data = map[id];

  if (!data) return <p>Course not found. <Link to="/">Go home</Link></p>;

  return (
    <div>
      <h2>{data.title}</h2>
      <p>{data.description}</p>
      <p><b>Duration:</b> {data.duration}</p>
      <p><b>Level:</b> {data.level}</p>
      <button onClick={() => nav(`/enrol?course=${encodeURIComponent(data.title)}`)}>Enrol Now</button>
    </div>
  );
}
