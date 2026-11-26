import { useState } from "react";
import { useNavigate } from "react-router";

export default function SearchOrder() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query) return;

    navigate(`order/${query}`);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        placeholder="Search order #"
        onChange={(e) => setQuery(e.target.value)}
        className="focus: rounded-full bg-yellow-100 px-4 py-2 text-sm transition-all placeholder:text-stone-500 focus:ring focus:ring-yellow-300 focus:outline-none sm:w-64 sm:focus:w-72"
      />
    </form>
  );
}
