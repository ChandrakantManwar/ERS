import { useState } from "react";

function User() {
  let [user, setUser] = useState({
    userName: "",
    password: "",
  });

  const hChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const onc = () => {
    console.log(user);
    if (user.password === "") {
      alert("password is emty");
    } else {
      alert(user.password + " and " + user.userName);
    }
  };

  return (
    <div className="v">
      <div className="div">
        <div className="div1">
          User Name:
          <input
            type="text"
            name="userName"
            className="uInput"
            onChange={hChange}
            placeholder="Enter your name"></input>
        </div>

        <br></br>
        <div className="div2">
          Password :
          <input
            type="text"
            name="password"
            className="pInput"
            onChange={hChange}
            placeholder="Enter your password"></input>
        </div>
        <div className="bt-1">
          <button onClick={onc}> Login </button>
        </div>
      </div>
    </div>
  );
}
export default User;
