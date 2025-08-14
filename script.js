const form = document.getElementById("bookForm");
const tbody = document.getElementById("book-rows");

const myLibrary = [];

function Book(title, author, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.read = !!read;
}

function addBookToLibrary(title, author, read){
    let book = new Book(title, author, read);
    myLibrary.push(book);
    renderTable(myLibrary);
}

function renderTable(myLibrary){
    tbody.innerHTML = "";
    myLibrary.forEach(({id, title, author, read}) => {
        const tr = document.createElement("tr"); 
        const td1 = document.createElement("td"); td1.textContent = id;
        const td2 = document.createElement("td"); td2.textContent = title;
        const td3 = document.createElement("td"); td3.textContent = author;

        const td4 = document.createElement("td");
        const readCb = document.createElement("input");
        readCb.type = "checkbox";
        readCb.className = "read-toggle";
        readCb.dataset.id = id;
        readCb.checked = !!read;
        
        td4.append(readCb);

        const td5 = document.createElement("td");
        const removeBtnEl = document.createElement("button");
        removeBtnEl.type = "button";
        removeBtnEl.className = "remove-book";
        removeBtnEl.dataset.id = id;
        removeBtnEl.textContent = "REMOVE";
        td5.append(removeBtnEl);

        tr.append(td1, td2, td3, td4, td5);
        tbody.append(tr); 
    });
}

tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("button.remove-book");
    if (!btn) return;

    const id = btn.dataset.id;
    const idx = myLibrary.findIndex(b => b.id === id);
    if(idx !== -1){
        myLibrary.splice(idx, 1);
        renderTable(myLibrary);
    }
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()){
        form.reportValidity();
        return;
    }
    const data = new FormData(form);
    const title = data.get('title').trim();
    const author = data.get('author').trim();
    const read = data.get("read") !== null;

    addBookToLibrary(title, author, read);
    form.reset();
    form.elements.title.focus();
})

tbody.addEventListener("change", (e) => {
  const cb = e.target.closest("input.read-toggle");
  if (!cb) return;
  const id = cb.dataset.id;
  const book = myLibrary.find(b => b.id === id);
  if (book) book.read = cb.checked;
});

tbody.addEventListener("change", (e) => {
  const cb = e.target.closest("input.read-toggle");
  if (!cb) return;
  const id = cb.dataset.id;
  const book = myLibrary.find(b => b.id === id);
  if (book) book.read = cb.checked;
});

//Seed data
addBookToLibrary('Diary of a Wimpy Kid', 'Jeff Kinney', true);
addBookToLibrary('The Hunger Games', 'Suzanne Collins', true);

