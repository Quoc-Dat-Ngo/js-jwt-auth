require("dotenv/config");
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { hash, compare } = require("bcryptjs");
const { fakeDB } = require("./fakeDb");
const {
  createAccessToken,
  createRefreshToken,
  sendAccessToken,
  sendRefreshToken,
} = require("./token");
const isAuth = require("./isAuth");
const { verify } = require("jsonwebtoken");

const PORT = process.env.PORT;
const app = express();

// Middleware to parse cookie request
app.use(cookieParser());

// For connecting with a frontend (if we end up having one :)
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// For json body request
app.use(express.json());

// For URL-encoded body (possibly query for filter/search/sort)
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Sanity check, still alive...");
});

// Register new user
app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    // Check if user exists (using a fake db)
    const user = fakeDB.find((u) => u.email === email);

    if (user) throw new Error("User already existed");

    const hashedPassword = await hash(password, 10); // Hashing password with bycrypt hashing algo

    // Add user to database
    fakeDB.push({ id: fakeDB.length + 1, email, password: hashedPassword });

    res.status(201).json({
      success: true,
    });
    console.log(fakeDB);
  } catch (e) {
    res.status(500).send({
      err: `${e.message}`,
    });
  }
});

// Login for existing users
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = fakeDB.find((u) => u.email === email);
    if (!user) throw new Error("User does not exist. Please register");

    const valid = await compare(password, user.password);
    if (!valid) throw new Error("Incorrect password");

    // Create Access and Refresh Token
    const accessToken = createAccessToken(user.id);
    const refreshToken = createRefreshToken(user.id);

    // Put refreshToken in db
    user.refreshToken = refreshToken;
    console.log(fakeDB);

    // Send refreshToken as a cookie and accessToken as normal response
    sendRefreshToken(res, refreshToken);
    sendAccessToken(req, res, accessToken);
  } catch (e) {
    res.status(400).send({
      err: `${e.message}`,
    });
  }
});

// Generate a new access token with a refresh token
app.post("/refresh_token", (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.send({ accessToken: "" });

  let payload = null;
  try {
    payload = verify(token, process.env.REFRESH_TOKEN_SECRET);
  } catch {
    return res.send({ accessToken: "" });
  }

  const user = fakeDB.find((u) => u.id === payload.userId);
  if (!user) return res.send({ accessToken: "" });

  if (user.refreshToken !== token) {
    return res.send({ accessToken: "" });
  }

  // Token exists, create new tokens
  const accessToken = createAccessToken(user.id);
  // const refreshToken = createRefreshToken(user.id);
  // user.refreshToken = refreshToken;

  // sendRefreshToken(res, refreshToken);
  // sendAccessToken(req, res, accessToken);
  res.send({ accessToken });
});

// Log out user
app.post("/logout", (_req, res) => {
  res.clearCookie("refreshToken", { path: "/refresh_token" });
  return res.send({
    message: "Logged out",
  });
});

// Protected route
app.post("/protected", (req, res) => {
  try {
    const userId = isAuth(req);
    if (userId) {
      res.send({
        data: "This is protected data",
      });
    }
  } catch (e) {
    res.status(403).send({
      err: `${e.message}`,
    });
  }
});

app.listen(PORT, () =>
  console.log(`Server is on and listening on port ${PORT}`),
);
