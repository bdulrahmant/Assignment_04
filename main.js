const path = require('node:path')
const fs = require('node:fs')
const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

const usersFilePath = path.resolve('./users.json');


app.post('/user', (req, res, next) => {

  const name = req.body.name;
  const age = req.body.age;
  const email = req.body.email;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  const emailExists = users.find(user => user.email === email);
  if (emailExists) {
    return res.json({ message: "Email already exists." });
  }

  let newId = 1;
  if (users.length > 0) {
    newId = users[users.length - 1].id + 1;
  }

  const newUser = {
    id: newId,
    name: name,
    age: age,
    email: email
  };

  users.push(newUser);

  fs.writeFileSync(
    usersFilePath,
    JSON.stringify({ users: users }, null, 2)
  );

  res.json({ message: "User added successfully." });
});


app.patch('/user/:id', (req, res, next) => {

  const id = req.params.id;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  const userIndex = users.findIndex(user => user.id == id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found." });
  }

  if (req.body.name) {
    users[userIndex].name = req.body.name;
  }

  if (req.body.age) {
    users[userIndex].age = req.body.age;
  }

  if (req.body.email) {
    users[userIndex].email = req.body.email;
  }

  fs.writeFileSync(
    usersFilePath,
    JSON.stringify({ users: users }, null, 2)
  );

  res.json({ message: "User updated successfully." });
});


app.delete('/user/:id', (req, res, next) => {

  const id = req.params.id;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  const userIndex = users.findIndex(user => user.id == id);

  if (userIndex === -1) {
    return res.json({ message: "User ID not found." });
  }

  users.splice(userIndex, 1);

  fs.writeFileSync(
    usersFilePath,
    JSON.stringify({ users: users }, null, 2)
  );

  res.json({ message: "User deleted successfully." });
});


app.get('/user/getByName', (req, res, next) => {

  const name = req.query.name;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  const user = users.find(user => user.name === name);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  res.json(user);
});


app.get('/user', (req, res, next) => {

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  res.json(users);
});


app.get('/user/filter', (req, res, next) => {

  const minAge = req.query.minAge;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  let result = [];

  for (let i = 0; i < users.length; i++) {
    if (users[i].age >= minAge) {
      result.push(users[i]);
    }
  }

  if (result.length == 0) {
    return res.status(404).json({ message: "no user found" });
  }

  res.json(result);
});


app.get('/user/:id', (req, res, next) => {

  const id = req.params.id;

  const data = fs.readFileSync(usersFilePath, 'utf-8');
  const parsedData = JSON.parse(data);
  const users = parsedData.users;

  for (let i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return res.json(users[i]);
    }
  }

  res.status(404).json({ message: "User not found." });
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
