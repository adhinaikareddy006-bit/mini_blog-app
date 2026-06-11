import { useParams, Link } from "react-router-dom";

const posts = [
  {
    id: 1,
    title: "React Basics",
    content:
      "React is a JavaScript library used to build user interfaces.",
  },
  {
    id: 2,
    title: "Understanding useState",
    content:
      "useState lets you manage state in functional components.",
  },
  {
    id: 3,
    title: "Understanding useEffect",
    content:
      "useEffect handles side effects like API calls.",
  },
  {
    id: 4,
    title: "React Router Guide",
    content:
      "React Router helps create multi-page applications.",
  },
  {
    id: 5,
    title: "Building Projects",
    content:
      "Projects improve your React skills significantly.",
  },
];

function Details() {
  const { id } = useParams();

  const post = posts.find(
    (p) => p.id === Number(id)
  );

  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "600px",
          padding: "30px",
          borderRadius: "20px",
          boxShadow:
            "0px 5px 20px rgba(0,0,0,0.4)",
        }}
      >
        <h1>{post.title}</h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.6",
          }}
        >
          {post.content}
        </p>

        <Link
          to="/"
          style={{
            backgroundColor: "#2563EB",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Details;