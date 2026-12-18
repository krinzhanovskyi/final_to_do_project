export function login(req, res) {
  const { username, password } = req.body ?? {};

  //console.log("Body username:", username);
  //console.log("ENV username:", process.env.USERNAME);
  //console.log("Password received:", password !== undefined);
  //console.log("ENV password loaded:", process.env.PASSWORD !== undefined);
  //console.log("Passwords match:", password === process.env.PASSWORD);

  if (
    !username ||
    !password ||
    username !== process.env.AUTH_USERNAME ||
    password !== process.env.AUTH_PASSWORD
  ) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).json({ error: "Session error" });
    }

    req.session.user = username;

    res.status(200).json({ message: "Login successful" });
  });
}

export function verify(req, res) {
  if (!req.session.user) {
    return res.status(401).json({ authenticated: false });
  }

  res.status(200).json({ authenticated: true });
}

export function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    res.status(204).end();
  });
}
