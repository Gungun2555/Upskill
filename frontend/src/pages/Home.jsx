import { Link } from "react-router-dom";

const courses = [
  {
    id: "beginner",
    title: "Beginner",
    description:
      "Start your English journey: basic vocabulary, pronunciation and everyday phrases.",
    duration: "4 weeks",
    level: "A1-A2",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    description:
      "Speak with confidence: grammar practice and conversation drills.",
    duration: "6 weeks",
    level: "B1-B2",
  },
  {
    id: "advanced",
    title: "Advanced",
    description:
      "Master fluency: debates, presentations, and real-world scenarios.",
    duration: "8 weeks",
    level: "C1",
  },
];

export default function Home() {
  return (
    <div>
      <section style={{ marginBottom: 24 }}>
        <h2>Welcome to the Spoken English Course</h2>
        <p>
          Improve your communication and professional skills with our structured
          courses.
        </p>
      </section>

      <h3>Courses</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
        {courses.map((c) => (
          <div
            key={c.id}
            style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}
          >
            <h4 style={{ marginTop: 0 }}>{c.title}</h4>
            <p style={{ margin: "8px 0" }}>{c.description}</p>
            <p style={{ margin: "4px 0" }}>
              <b>Duration:</b> {c.duration}
            </p>
            <p style={{ margin: "4px 0" }}>
              <b>Level:</b> {c.level}
            </p>
            <Link to={`/course/${c.id}`}>View details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
