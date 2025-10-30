// IT Company Workers Data
const insanlar = [
  { id: 0, ad: "Əli", soyad: "Əliyev", yaş: 25, peşe: "Frontend Developer" },
  { id: 1, ad: "Zəhra", soyad: "Hüseynova", yaş: 30, peşe: "Backend Developer" },
  { id: 2, ad: "Rəhim", soyad: "Rzayev", yaş: 22, peşe: "UI/UX Designer" },
  { id: 3, ad: "Leyla", soyad: "Quliyeva", yaş: 28, peşe: "Project Manager" },
  { id: 4, ad: "İsmayıl", soyad: "Məmmədov", yaş: 35, peşe: "DevOps Engineer" },
  { id: 5, ad: "Məryəm", soyad: "Əsgərli", yaş: 26, peşe: "Software Tester" },
  { id: 6, ad: "Fərid", soyad: "Abdullayev", yaş: 32, peşe: "Database Administrator" },
  { id: 7, ad: "Şəms", soyad: "Səlimov", yaş: 27, peşe: "Frontend Developer" },
  { id: 8, ad: "Cavid", soyad: "Rəhimli", yaş: 24, peşe: "Backend Developer" },
  { id: 9, ad: "Aysel", soyad: "İbrahimova", yaş: 29, peşe: "UI/UX Designer" },
  { id: 10, ad: "Tural", soyad: "Əfəndiyev", yaş: 31, peşe: "Software Tester" },
  { id: 11, ad: "Gülşən", soyad: "Hacıyeva", yaş: 33, peşe: "Project Manager" },
  { id: 12, ad: "Rauf", soyad: "Məmmədli", yaş: 23, peşe: "Frontend Developer" },
  { id: 13, ad: "Kamil", soyad: "Süleymanov", yaş: 27, peşe: "Backend Developer" },
  { id: 14, ad: "Səbinə", soyad: "Həsənova", yaş: 34, peşe: "DevOps Engineer" },
  { id: 15, ad: "Adil", soyad: "Aliyev", yaş: 21, peşe: "Backend Developer" },
];

// html elements
const searchInp = document.getElementById("searchInp");
const addUserForm = document.getElementById("addUserForm");

// Functions
const showUsers = (arr) => {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  if (arr.length > 0) {
    arr.forEach((user) => {
      tableBody.innerHTML += `<tr>
        <td>${user.id}</td>
        <td>${user.ad}</td>
        <td>${user.soyad}</td>
        <td>${user.yaş}</td>
        <td>${user.peşe}</td>
        <td>
          <button id="editBtn" onclick="editUser('${user.id}')">edit</button>
          <button id="deleteBtn" onclick="deleteUser('${user.id}')">delete</button>
        </td>
      </tr>`;
    });
  } else {
    tableBody.innerHTML = "<p class='noData'>data yoxdur</p>";
  }
};

const toast = (mesaj, type) => {
  let background = "";
  let color = "white";

  if (type === "success") background = "green";
  if (type === "error") background = "red";
  if (type === "warning") {
    background = "yellow";
    color = "black";
  }

  Toastify({
    text: mesaj,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    style: { color, background, fontSize: "12px" },
  }).showToast();
};

const deleteUser = (id) => {
  const isAgree = confirm("Eminsen?");
  if (isAgree) {
    const index = insanlar.findIndex((u) => u.id == id);
    insanlar.splice(index, 1);
    showUsers(insanlar);
    toast("İstifadəçi uğurla silindi", "success");
  }
};

const editUser = (id) => {
  const user = insanlar.find((u) => u.id == id);
  const index = insanlar.findIndex((u) => u.id == id);

  const newName = prompt("Yeni ad", user.ad);
  const newSurname = prompt("Yeni soyad", user.soyad);
  const newAge = prompt("Yeni yaş", user.yaş);
  const newProfession = prompt("Yeni peşə", user.peşe);

  insanlar.splice(index, 1, {
    id,
    ad: newName,
    soyad: newSurname,
    yaş: newAge,
    peşe: newProfession,
  });

  showUsers(insanlar);
  toast("İstifadəçi uğurla yeniləndi", "success");
};

const handleSubmit = (e) => {
  e.preventDefault();
  const nameInp = document.getElementsByName("nameInp")[0];
  const surnameInp = document.getElementsByName("surnameInp")[0];
  const ageInp = document.getElementsByName("ageInp")[0];
  const professionInp = document.getElementsByName("professionInp")[0];

  if (nameInp.value && surnameInp.value && ageInp.value && professionInp.value) {
    const newUser = {
      id: new Date().getTime(),
      ad: nameInp.value,
      soyad: surnameInp.value,
      yaş: ageInp.value,
      peşe: professionInp.value,
    };
    insanlar.unshift(newUser);
    addUserForm.reset();
    nameInp.focus();
    showUsers(insanlar);
  } else {
    toast("Bütün xanalari doldurun", "error");
  }
};

const handleSearch = (e) => {
  const word = e.target.value.toLowerCase();
  const filteredUsers = insanlar.filter(
    (u) =>
      u.ad.toLowerCase().includes(word) ||
      u.soyad.toLowerCase().includes(word) ||
      u.yaş.toString().includes(word) ||
      u.peşe.toLowerCase().includes(word)
  );
  showUsers(filteredUsers);
};


showUsers(insanlar);
searchInp.addEventListener("input", handleSearch);
addUserForm.addEventListener("submit", handleSubmit);
