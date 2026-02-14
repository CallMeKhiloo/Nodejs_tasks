const fs = require("fs");
const path = require("path");

const [exex_path, file_path, ...rest] = process.argv;
const todosPath = path.join(__dirname, "todos.json");

const command = rest[0];

function loadTodos() {
  const data = fs.readFileSync(todosPath, "utf-8");
  return JSON.parse(data);
}

function saveTodos(items) {
  fs.writeFileSync(todosPath, JSON.stringify(items));
}

function getStatus(quantity) {
  if (quantity > 2) return "available";
  else if (quantity > 0) return "low stock";
  return "out of stock";
}

if (command == "add") {
  const name = rest[1];

  if (!name) {
    console.log("please provide an item name");
    process.exit(1);
  }

  const items = loadTodos();
  const newItem = {
    id: items.length + 1,
    name: name,
    quantity: 1,
    category: "General",
  };
  items.push(newItem);
  saveTodos(items);

  console.log(`added a new item:`, newItem);
} else if (command == "destock") {
  const id = parseInt(rest[1]);
  const quantity = parseInt(rest[2]);
  if (isNaN(id) || isNaN(quantity) || quantity <= 0) {
    console.log("enter a valid id and quantity plz!!");
    process.exit(1);
  }

  const items = loadTodos();
  const item = items.find((item) => item.id == id);
  if (!item) {
    console.log("Couldn't find an item with this id!!");
    process.exit(1);
  }

  if (quantity > item.quantity) {
    console.log("insufficient quantity in the stock!!");
    process.exit(1);
  }

  item.quantity -= 1;
  saveTodos(items);
  console.log(
    `Destocked ${quantity} from "${item.name}". New quantity: ${item.quantity}`,
  );
} else if (command == "restock") {
  const id = parseInt(rest[1]);
  const quantity = parseInt(rest[2]);
  if (isNaN(id) || isNaN(quantity) || quantity <= 0) {
    console.log("enter a valid id and quantity plz!!");
    process.exit(1);
  }

  const items = loadTodos();
  const item = items.find((item) => item.id == id);
  if (!item) {
    console.log("Couldn't find an item with this id!!");
    process.exit(1);
  }

  item.quantity += quantity;
  saveTodos(items);
  console.log(
    `restocked ${quantity} into "${item.name}". New quantity: ${item.quantity}`,
  );
} else if (command == "edit") {
  const id = parseInt(rest[1]);
  const newName = rest[2];

  if (isNaN(id) || !newName) {
    console.log("enter a valid id and new name");
    process.exit(1);
  }

  const items = loadTodos();
  const item = items.find((item) => item.id == id);

  if (!item) {
    console.log("Couldn't find an item with this id!!");
    process.exit(1);
  }

  item.name = newName;
  saveTodos(items);

  console.log(`Changed the name of item with id: ${id} into ${newName}`);
} else if (command == "delete") {
  const id = parseInt(rest[1]);

  if (isNaN(id)) {
    console.log("enter a valid id");
    process.exit(1);
  }

  const items = loadTodos();
  const updatedItems = items.filter((item) => item.id != id);
  saveTodos(updatedItems);
} else if (command == "list") {
  const items = loadTodos();
  if (items.length === 0) {
    console.log("Inventory is empty.");
    return;
  }

  const itemsWithStatus = items.map((item) => ({
    ...item,
    status: getStatus(item.quantity),
  }));

  console.log(itemsWithStatus);
}
