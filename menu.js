import { useState } from "react";

function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="container">
      <div className="navbar">
        <button onClick={() => setOpen(!open)}> |☰| </button>

        <h2>Dashboard</h2>

        <div>User</div>
      </div>

      <div className="body">
        <div className={`sidebar ${open ? "open" : "close"}`}>
          <ul>
            <li>
              {" "}
              <a href="/">🏠 Home</a>
            </li>
            <li>
              <a href="/users">👤 Users</a>
            </li>
            <li>
              <a href="/settings">⚙ Settings </a>
            </li>
            <li>
              <a href="/contact">📞 Contact</a>
            </li>
          </ul> 
        </div>

        <div className={`content ${open ? "" : "full"}`}>
          <h1>Welcome</h1>
        </div>
      </div>
    </div>
  );
}

export default Menu;
