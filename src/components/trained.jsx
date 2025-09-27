import { useEffect, useState } from "react";

function Counter() {
      const [name, setName] = useState("");

  return (
    <form>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <p>Hello, {name}</p>
    </form>
  );

}

export default Counter

