const descInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const addBtn = document.getElementById("add-btn");

const transactionsUl = document.getElementById("transactions");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const totalDisplay = document.getElementById("total");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Formato moneda COP
function formatCOP(value) {
  return value.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  });
}

// Guardar
function saveLocal() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Actualizar resumen
function updateSummary() {
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const total = income + expense;

  incomeDisplay.textContent = formatCOP(income);
  expenseDisplay.textContent = formatCOP(Math.abs(expense));
  totalDisplay.textContent = formatCOP(total);

  totalDisplay.style.color = total < 0 ? "#ef4444" : "#22c55e";
}

// Renderizar lista
function renderTransactions() {
  transactionsUl.innerHTML = "";

  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.className = t.type;

    li.innerHTML = `
      <span>${t.desc}</span>
      <span>${t.amount > 0 ? "+" : "-"}${formatCOP(Math.abs(t.amount))}</span>
      <button class="delete" onclick="removeTransaction(${index})">✕</button>
    `;

    transactionsUl.appendChild(li);
  });

  updateSummary();
  saveLocal();
}

// Agregar movimiento
addBtn.addEventListener("click", () => {
  const desc = descInput.value.trim();
  const amount = Math.abs(Number(amountInput.value));
  const type = typeInput.value;

  if (!desc || amount <= 0) {
    alert("Ingresa una descripción y un monto válido");
    return;
  }

  const currentTotal = transactions.reduce((sum, t) => sum + t.amount, 0);

  if (type === "gasto" && amount > currentTotal) {
    alert("Saldo insuficiente para este gasto");
    return;
  }

  transactions.push({
    desc,
    amount: type === "gasto" ? -amount : amount,
    type,
  });

  descInput.value = "";
  amountInput.value = "";

  renderTransactions();
});

// Eliminar
function removeTransaction(index) {
  transactions.splice(index, 1);
  renderTransactions();
}

// Inicializar
renderTransactions();
