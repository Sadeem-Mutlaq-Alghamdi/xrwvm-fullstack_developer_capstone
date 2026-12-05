import React, { useState } from "react";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const gohome = () => {
    window.location.href = window.location.origin;
  };

  const register = async (e) => {
    e.preventDefault();

    const register_url = window.location.origin + "/djangoapp/register";

    const res = await fetch(register_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: userName,
        password: password,
        firstName: firstName,
        lastName: lastName,
        email: email,
      }),
    });

    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem("username", json.userName);
      window.location.href = window.location.origin;
    } else if (json.error === "Already Registered") {
      alert("The user with same username is already registered");
      window.location.href = window.location.origin;
    }
  };

  return (
    <div className="register_container" style={{ width: "50%", margin: "40px auto" }}>
      <div className="header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="text" style={{ fontSize: "30px", fontWeight: "bold" }}>Sign Up</span>
        <a href="/" onClick={gohome} style={{ textDecoration: "none", fontSize: "24px" }}>X</a>
      </div>
      <hr />

      <form onSubmit={register}>
        <div className="inputs">
          <div className="input" style={{ marginBottom: "15px" }}>
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-control"
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div className="input" style={{ marginBottom: "15px" }}>
            <label>First Name</label>
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              className="form-control"
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>

          <div className="input" style={{ marginBottom: "15px" }}>
            <label>Last Name</label>
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              className="form-control"
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          <div className="input" style={{ marginBottom: "15px" }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input" style={{ marginBottom: "15px" }}>
            <label>Password</label>
            <input
              type="password"
              name="psw"
              placeholder="Password"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="submit_panel">
          <input className="submit btn btn-primary" type="submit" value="Register" />
        </div>
      </form>
    </div>
  );
};

export default Register;
