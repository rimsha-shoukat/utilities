let Expenses = JSON.parse(localStorage.getItem("expense") || "[]");

function getExpenses(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const newExpense = {
    title: formData.get("title"),
    amount: Number(formData.get("amount")),
    category: formData.get("category"),
    date: formData.get("date"),
  };
  Expenses.push(newExpense);
  localStorage.setItem("expense", JSON.stringify(Expenses));
  event.target.reset();
  refreshExpenses(Expenses);
}

function refreshExpenses(EXpense) {
  document.querySelector("#expense-list").innerHTML = EXpense.map((expense) =>
    `<li><span>${expense.title}</span><span>${expense.category}</span><span>${expense.amount}</span></li>`
  ).join(" ");

  const totalsByCategory = {};
  let grandTotal = 0;

  for (const expense of EXpense) {
    const amount = Number(expense.amount) || 0;
    totalsByCategory[expense.category] = (totalsByCategory[expense.category] || 0) + amount;
    grandTotal += amount;
  };
  const categoryStats = Object.entries(totalsByCategory)
    .map(([category, total]) => ({
      category,
      total,
      percent: grandTotal > 0 ? Math.round((total / grandTotal) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);

  document.querySelector("#category-list").innerHTML = categoryStats.map((expense) =>
    `<li>
      <span class="name">${expense.category}</span>
      <div class="track">
        <div class="bar" style="--p: ${expense.percent}"></div><span>${expense.percent}%</span>
      </div>
    </li>`
  ).join(" ");
}
refreshExpenses(Expenses);

document.querySelector("#expense-form").addEventListener("submit", getExpenses);

const monthSelect = document.querySelector("#expenses");
const categorySelect = document.querySelector("#filter");

function getFilteredExpenses() {
  const selectedMonth = monthSelect.value;
  const selectedCategory = categorySelect.value;

  return Expenses.filter((expense) => {
    const matchesCategory =
      selectedCategory === "all" || expense.category === selectedCategory;

    if (!matchesCategory) return false;
    if (selectedMonth === "all") return true;

    const expenseMonth = Number(expense.date?.split("-")[1]);
    return expenseMonth === Number(selectedMonth);
  });
}

function applyFilters() {
  refreshExpenses(getFilteredExpenses());
}

function filterByMonth(month) {
  monthSelect.value = String(month);
  applyFilters();
}

function filterByCategory(category) {
  categorySelect.value = category;
  applyFilters();
}

monthSelect.addEventListener("change", applyFilters);
categorySelect.addEventListener("change", applyFilters);