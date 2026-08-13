const fetch = require('node-fetch');

async function getUserById(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.status}`);
  }
  const data = await response.json();
  return { id: data.id, name: data.name, email: data.email };
}

module.exports = { getUserById };
