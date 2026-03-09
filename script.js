const $ = id => document.getElementById(id);
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editId = null;

const sync = () =>
  localStorage.setItem("contacts", JSON.stringify(contacts));

const clearForm = () => {
  ["firstName","lastName","phone","email"].forEach(i => $(i).value = "");
  editId = null;
};

function showContacts() {
  const s = $( "search" ).value.toLowerCase();
  const html = contacts
    .filter(c =>
      [c.firstName, c.lastName, c.phone, c.email]
        .some(v => v.toLowerCase().includes(s))
    )
    .map(c =>
      `<div><b>${c.firstName} ${c.lastName}</b><br>${c.phone}<br>${c.email}<br>
       <button onclick="editContact('${c.id}')">Ред</button>
       <button onclick="deleteContact('${c.id}')">Вид</button><br><br></div>`
    )
    .join("");
  $("contacts").innerHTML = html || "<p>Немає контактів</p>";
}

function saveContact() {
  const f = $("firstName").value,
        l = $("lastName").value,
        p = $("phone").value,
        e = $("email").value;
  if (!f || !p || !e) return alert("Заповніть всі поля");

  if (editId) {
    Object.assign(contacts.find(c => c.id === editId), { f, l, p, e });
    editId = null;
  } else {
    contacts.push({ id: Date.now(), firstName: f, lastName: l, phone: p, email: e });
  }
  sync();
  clearForm();
  showContacts();
}

function deleteContact(id) {
  contacts = contacts.filter(c => c.id != id);
  if (editId == id) editId = null;
  sync();
  showContacts();
}

function editContact(id) {
  const c = contacts.find(c => c.id == id);
  ["firstName","lastName","phone","email"].forEach(i => $(i).value = c[i]);
  editId = id;
}

showContacts();