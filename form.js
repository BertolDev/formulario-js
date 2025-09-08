const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("telefone");
const userList = document.getElementById("userList");
const errorMsg = document.querySelector("p");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const telefone = phoneInput.value.trim();

  if (!name || !email || !telefone) {
    errorMsg.textContent = "Preencha todos os campos!";
    return;
  }

  if (!email.includes("@")) {
    errorMsg.textContent = "Digite um email válido!";
    return;
  }

  errorMsg.textContent = "";

  const li = document.createElement("li");
  li.textContent = `${name} - ${email} - ${telefone}`;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remover";
  removeBtn.style.marginLeft = "1rem";
  removeBtn.addEventListener("click", () => {
    userList.removeChild(li);
  });
  li.appendChild(removeBtn);
  userList.appendChild(li);

  form.reset();
});
