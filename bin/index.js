#!/usr/bin/env node

const process = require('process');
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const args = process.argv.slice(2); // Slice to get only the arguments after the script name
// console.log(args);

const FILE_PATH = path.join(__dirname, "data.json");

if (!fs.existsSync(FILE_PATH)) {
  fs.writeFileSync('data.json', JSON.stringify([]));
  console.log("File Created!"); 
}

async function addEntry(desc) {
  try {
    const data = await fsPromises.readFile(FILE_PATH, 'utf8');
    // console.log(data);
    const json = JSON.parse(data);
    // console.log(json);

    // const maxId = json[json.length - 1].id + 1; 
    const maxId = json.length > 0 ? json[json.length - 1].id + 1 : 1;
    
    const newTask = {
      id: maxId,
      description: desc,
      status: "Todo"
    }

    json.push(newTask);
    await fsPromises.writeFile(FILE_PATH, JSON.stringify(json));

    console.log("Task added");

  } catch (err) {
    console.log(err); 
  }
}

async function updateEntry(taskID, taskDesc) {
  try {
    const data = await fsPromises.readFile(FILE_PATH, 'utf8');
    const json = JSON.parse(data);
    console.log(json);

    const found = json.find(item => item.id === Number(taskID));

    if (found) {
      found.description = taskDesc; // found is object from the array that matches the condition
      await fsPromises.writeFile(FILE_PATH, JSON.stringify(json));
      console.log(`Updated the description for the id ${taskID}.`);
    }
    else {
      console.log("ID not found.");
    }
  }
  catch (err) {
    console.log(err);
  }
}

async function deleteEntry(taskID) {
  try {
    const data = await fsPromises.readFile(FILE_PATH, 'utf8');
    const json = JSON.parse(data);

    const taskIDint = parseInt(taskID);

    const updatedTasks = json.filter((task) => task.id !== taskIDint);

    if (updatedTasks.length === json.length) {
      console.log("Task ID not found.");
      return;
    }
    else {
      for (let i = 0; i < updatedTasks.length; i++) {
        updatedTasks[i].id = i + 1;
      }

      await fsPromises.writeFile(FILE_PATH, JSON.stringify(updatedTasks));
      console.log("Deleted the ID and reindexed all.");
    }

    
  } catch (error) {
    console.log(error);
  }
}

async function inProgress(taskID) {
  try {
    const data = await fsPromises.readFile(FILE_PATH, 'utf8');
    const json = JSON.parse(data);

    const taskIDint = parseInt(taskID);

    const found = json.find(item => item.id === taskIDint);

    if (found) {
      found.status = 'In Progress';
      await fsPromises.writeFile(FILE_PATH, JSON.stringify(json));
      console.log("Updated the status to in progress.");
    }
    else {
      console.log("ID not found.");
    }
  } catch (error) {
    console.log(error);
  } 
}

async function done(taskID) {
  try {
    const data = await fsPromises.readFile(FILE_PATH, 'utf8');
    const json = JSON.parse(data);

    const taskIDint = parseInt(taskID);

    const found = json.find(item => item.id === taskIDint);

    if (found) {
      found.status = 'Done';
      await fsPromises.writeFile(FILE_PATH, JSON.stringify(json));
      console.log("Updated the status to done.");
    }
    else {
      console.log("ID not found.");
    }
  } catch (error) {
    console.log(error);
  } 
}
  
async function list() {
  const data = await fsPromises.readFile(FILE_PATH, 'utf8');
  const json = JSON.parse(data);

  console.table(Object.values(json));
}

async function listDone() {
  const data = await fsPromises.readFile(FILE_PATH, 'utf8');
  const json = JSON.parse(data);  

  const doneData = json.filter(item => item.status === 'Done');

  console.table(Object.values(doneData));
}

async function listTodo() {
  const data = await fsPromises.readFile(FILE_PATH, 'utf8');
  const json = JSON.parse(data);

  const todoData = json.filter(item => item.status === 'Todo');

  console.table(Object.values(todoData));
}

async function listProgress() {
  const data = await fsPromises.readFile(FILE_PATH, 'utf8');
  const json = JSON.parse(data);

  const progressData = json.filter(item => item.status === 'In Progress');

  console.table(Object.values(progressData));
}

function showHelp() {
  console.log(`
    Usage:
      please <command> [arguments]
    
    Commands:
      add "description"
      update <id> "new description
      delete <id>
      mark-in-progress <id>
      mark-done <id>
      list
      list done
      list todo
      list in-progress
    `)
}

if (!args[0]) {
  console.log("No command provided");
}
else if (args[0] === 'add') {
  if (!args[1]) {
    console.log("No description provided");
  }
  else {
    addEntry(args[1]);
  }
}
else if (args[0] === 'update') {
  if (!args[1] || !args[2]) {
    console.log("Missing arguments");
  }
  else {
    updateEntry(args[1], args[2]);
  }
}
else if (args[0] === 'delete') {
  if (!args[1]) {
    console.log("Missing id");
  }
  else {
    deleteEntry(args[1]);
  }
}
else if (args[0] === 'mark-in-progress') {
  if (!args[1]) {
    console.log("Missing id");
  }
  else {
    inProgress(args[1]);
  }
}
else if (args[0] === 'mark-done') {
  if (!args[1]) {
    console.log("Missing id");
  }
  else {
    done(args[1]);
  }
}
else if (args[0] === 'list') {
  if (args.length > 1 && args[1] === 'done') {
    listDone();
  }
  else if (args.length > 1 && args[1] === 'todo') {
    listTodo();
  }
  else if (args.length > 1 && args[1] === 'in-progress') {
    listProgress();
  }
  else {
    list();
  }
}
else if (args[0] === 'help') {
  showHelp();
}
else {
  console.log(`${args[0]} command not known`);
  console.log("type 'please help' for more information");
}