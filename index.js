const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const app = express();

const port = 3000;

const jsonPath = "./users.json";
const users = JSON.parse(fs.readFileSync(jsonPath, { encoding: "utf-8" }));

//Q1
app.post(
  "/user",
  express.json(),
  (req, res, next) => {
    const { email } = req.body;
    const userExists = users.find((user) => user.email == email);
    if (userExists) {
      return res.status(409).json({ message: "User already exists" });
    }
    next();
  },
  (req, res, next) => {
    const { name, email, age, id } = req.body;
    if (!name || !email || !age || !id) {
      return res.status(400).json({ message: "All fields are required" });
    }
    next();
  },
  (req, res, next) => {
    const { name, email, age, id } = req.body;
    users.push({ name, email, age, id });
    fs.writeFileSync(jsonPath, JSON.stringify(users, null, 2));
    return res.status(201).json({ message: "User added successfully", users });
  }
);

//Q2
app.patch(
  "/user/:id",
  express.json(),
  (req, res, next) => {
    const { id } = req.params;
    const userExists = users.find((user) => user.id == id);
    if (!userExists) {
      return res.status(409).json({ message: "User doesn't exists" });
    }
    next();
  },
  (req, res, next) => {
    const { name, email, age } = req.body;
    const { id } = req.params;
    const updatedUser = users.find((user) => user.id == id);
    updatedUser.name = name;
    updatedUser.email = email;
    updatedUser.age = age;
    fs.writeFileSync(jsonPath, JSON.stringify(users, null, 2));
    return res
      .status(200)
      .json({ message: "User updated successfully", updatedUser });
  }
);

//Q3
app.delete(
  "/user{/:id}",
  express.json(),
  (req, res, next) => {
    const { id } = req.body || req.params;
    const userExists = users.find((user) => user.id == id);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }
    next();
  },
  (req, res, next) => {
    const { id } = req.body || req.params;
    const deletedUser = users.findIndex((user) => user.id == id);
    users.splice(deletedUser, 1);
    fs.writeFileSync(jsonPath, JSON.stringify(users, null, 2));
    return res
      .status(200)
      .json({ message: "User deleted successfully", users });
  }
);

//Q4
app.get(
  "/user/getByName",
  (req, res, next) => {
    const { name } = req.query;
    const userExists = users.find((user) => user.name == name);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }
    next();
  },
  (req, res, next) => {
    const { name } = req.query;
    targetUser = users.find((user) => user.name == name);
    return res.status(200).json({ message: "Done", targetUser });
  }
);

//Q5
app.get("/user", (req, res, next) => {
  return res.status(200).json({ message: "Done", users });
});

//Q6
app.get("/user/filter", (req, res, next) => {
  const { minAge } = req.query;
  const filteredUsers = users.filter((user) => user.age >= minAge);
  return res.status(200).json({ message: "Done", filteredUsers });
});

//Q7
app.get(
  "/user/:id",
  (req, res, next) => {
    const { id } = req.params;
    const userExists = users.find((user) => user.id == id);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }
    next();
  },
  (req, res, next) => {
    const { id } = req.params;
    const selectedUser = users.find((user) => user.id == id);
    return res.status(200).json({ message: "Done", selectedUser });
  }
);

app.listen(3000, () => {
  console.log(`Server is running on port ${port}`);
});
