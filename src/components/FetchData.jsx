import { useState, useEffect } from "react";

function FetchData() {
  const [data, setData] = useState([]); // ✅ array, not null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchData() {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal }
        );

        if (!res.ok) throw new Error("Fetch failed");

        const json = await res.json();
        setData(json);
        setLoading(false); // ✅ only here
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Fetch aborted");
          return; // 🚨 stop everything
        }
        setError(err.message);
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Fetch Data Component</h1>
      <ul>
        {data.slice(0, 5).map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;
