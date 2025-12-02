// seed.js
db = db.getSiblingDB("testdb");  // use the default database

// Load users.json
var users = cat("/sample-data/users.json");
users = JSON.parse(users);
db.users.insertMany(users);

// Load posts.json
var posts = cat("/sample-data/posts.json");
posts = JSON.parse(posts);
db.posts.insertMany(posts);
