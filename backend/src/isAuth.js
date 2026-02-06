const { verify } = require("jsonwebtoken");

const isAuth = (req) => {
  const authorisation = req.headers["authorization"];
  if (!authorisation) throw new Error("You need to log in!!!");

  // Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc3MDEwMTQ5NSwiZXhwIjoxNzcwMTAyMzk1fQ.inLWdCyqMm0m5_4ZzvvEwzXUkULDzwE8q5iVCHK41XU
  const token = authorisation.split(" ")[1];
  const { userId } = verify(token, process.env.ACCESS_TOKEN_SECRET);
  return userId;
};

module.exports = isAuth;
