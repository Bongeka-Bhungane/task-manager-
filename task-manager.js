// //imports
// let process = require('process');
// let nextId = 1;


//  function createTask (name) {
//      console.log(name);
//  };
//  createTask("Do maths");


let tasks = [];

function readTasks (tasks) {
    console.log("display " + tasks);
};
readTasks("read");

function createTasks(tasks) {
  console.log("display " + tasks);
}
createTasks("create");

let actionGiven = process.argv[2]; 

if (actionGiven === "create") {
    console.log("ation is create")
    createTasks();
} else {
    console.log("action is not create")
}

if (actionGiven === "read") {
  console.log("ation is read");
  readTasks();
} else {
  console.log("action is not read");
}

if (actionGiven === "update") {
  console.log("ation is update");
} else {
  console.log("action is not update");
}

if (actionGiven === "delete") {
  console.log("ation is delete");
} else {
  console.log("action is not delete");
}



