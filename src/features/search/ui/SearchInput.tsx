import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function SearchInput() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const submit = () => {
    const q = value.trim();
    if (q.length < 3) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <input
      placeholder="Пошук…"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && submit()}
    />
  );
}
