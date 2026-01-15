const shoppingInput = document.getElementById("shopping-input")
const addButton = document.getElementById("add-button")
const shoppingList = document.getElementById("shopping-list")
let shoppingItems = []

addButton.addEventListener("click", () => {
  const itemText = shoppingInput.value.trim()
  if (itemText !== "") {
    const newItem = {
      text: itemText,
    }

    shoppingItems.push(newItem)
    saveItems()
    createShoppingItem(newItem, shoppingItems.length - 1)
    shoppingInput.value = ""
  }
})

shoppingInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addButton.click()
  }
})

function createShoppingItem(item, index) {
  const listItem = document.createElement("li")
  const p = document.createElement("p")
  p.textContent = item.text

  const deleteButton = document.createElement("button")
  deleteButton.textContent = "Delete"
  deleteButton.addEventListener("click", () => {
    shoppingItems.splice(index, 1)
    saveItems()
    renderItems()
  })

  listItem.appendChild(p)
  listItem.appendChild(deleteButton)
  shoppingList.appendChild(listItem)
}

function saveItems() {
  localStorage.setItem("shoppingItems", JSON.stringify(shoppingItems))
}

function loadItems() {
  const savedItems = JSON.parse(localStorage.getItem("shoppingItems"))

  if (savedItems) {
    shoppingItems = savedItems
    renderItems()
  }
}

function renderItems() {
  shoppingList.innerHTML = ""
  shoppingItems.forEach((item, index) => {
    createShoppingItem(item, index)
  })
}

loadItems()
