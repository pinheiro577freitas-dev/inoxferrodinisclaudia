const priceData = [
    { category: "TUBOS QUADRADOS", items: [
        { name: "30X20", price: 13.50, unit: "un" },
        { name: "80X40", price: 28.00, unit: "un" },
        { name: "60X40", price: 23.00, unit: "un" },
        { name: "50X20", price: 17.65, unit: "un" },
        { name: "30", price: 13.00, unit: "un" },
        { name: "35", price: 18.20, unit: "un" },
        { name: "40", price: 18.50, unit: "un" },
        { name: "150X150X3", price: 176.00, unit: "un" },
        { name: "100X50X2MM", price: 47.00, unit: "un" },
        { name: "200X200X4MM", price: 213.00, unit: "un" }
    ]},
    { category: "TUBOS REDONDOS", items: [
        { name: "40", price: 16.45, unit: "un" },
        { name: "30", price: 12.00, unit: "un" },
        { name: "90X3MM", price: 65.00, unit: "un" },
        { name: "50x1.5", price: 20.00, unit: "un" },
        { name: "16", price: 7.00, unit: "un" },
        { name: "20", price: 8.50, unit: "un" }
    ]},
    { category: "BARRAS", items: [
        { name: "150X10", price: 105.00, unit: "un" },
        { name: "40X8", price: 23.50, unit: "un" },
        { name: "30X5", price: 12.00, unit: "un" },
        { name: "16X5", price: 7.00, unit: "un" },
        { name: "50X8", price: 33.00, unit: "un" },
        { name: "200X8", price: 100.00, unit: "un" }
    ]},
    { category: "CHAPAS", items: [
        { name: "2000x1000x1.25", price: 39.00, unit: "un" },
        { name: "2500x1250x1.25", price: 55.00, unit: "un" },
        { name: "3000x1500x1.25", price: 80.00, unit: "un" },
        { name: "2000x1000x2", price: 55.00, unit: "un" },
        { name: "Chapa alumínio 2mm 3000x1500", price: 175.00, unit: "un" }
    ]},
    { category: "INOX MERCAINOX", items: [
        { name: "TUBO REDONDO 40", price: 35.00, unit: "un" },
        { name: "TUBO REDONDO 20", price: 19.50, unit: "un" },
        { name: "PATER REDONDO 40", price: 2.50, unit: "un" },
        { name: "VERGALHÃO 10 COM 3M", price: 9.00, unit: "un" }
    ]},
    { category: "MOTORES RUI E AGOSTINHO", items: [
        { name: "MOTOR TETO COM CREMALHEIRA", price: 250.00, unit: "un" },
        { name: "MOTOR BRAÇOS LINCE 400", price: 400.00, unit: "un" },
        { name: "MOTOR BRAÇOS LINCE 600", price: 480.00, unit: "un" },
        { name: "MOTOR CORRER BRAVO 500", price: 350.00, unit: "un" },
        { name: "COMANDO", price: 30.00, unit: "un" }
    ]},
    { category: "RUCOBRIX", items: [
        { name: "Painel telha/madeira 40mm", price: 32.00, unit: "m2" },
        { name: "Painel telha/branco 40mm", price: 29.50, unit: "m2" },
        { name: "3 ondas 30mm", price: 23.80, unit: "m2" },
        { name: "5 ondas 30mm", price: 22.50, unit: "m2" },
        { name: "Tape juntas 30mm", price: 24.70, unit: "m" },
        { name: "Policarbonato onda cheia", price: 30.00, unit: "m2" },
        { name: "Cumieira 3/4/5 ondas", price: 14.10, unit: "ml" },
        { name: "Rufos/ lateral 3/5 ondas", price: 10.84, unit: "ml" }
    ]}
];

let cart = [];
let currentBudgetName = "";
let currentBudgetId = null;
let savedBudgets = JSON.parse(localStorage.getItem("inox_budgets") || "[]");

function hideAllSections() {
    const sections = ['inicio', 'meus-orcamentos', 'orcamento'];
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });
}

function showInicio() {
    hideAllSections();
    document.getElementById("inicio").style.display = "flex";
}

function showCalculator() {
    hideAllSections();
    const calcSection = document.getElementById("orcamento");
    calcSection.style.display = "block";
    calcSection.scrollIntoView({ behavior: 'smooth' });
}

function showSavedBudgetsList() {
    hideAllSections();
    document.getElementById("meus-orcamentos").style.display = "block";
    document.getElementById("meus-orcamentos").scrollIntoView({ behavior: 'smooth' });
}

function init() {
    renderPriceTable();
    setupSearch();
    renderSavedBudgets();
    
    // Budget search listener
    const budgetSearchInput = document.getElementById("search-budgets-input");
    if (budgetSearchInput) {
        budgetSearchInput.addEventListener("input", (e) => {
            renderSavedBudgets(e.target.value);
        });
    }

    // Default view
    showInicio();
}
function renderPriceTable(filter = "") {
    const tableBody = document.getElementById("price-table-body");
    tableBody.innerHTML = "";

    priceData.forEach(cat => {
        const filteredItems = cat.items.filter(item => 
            item.name.toLowerCase().includes(filter.toLowerCase()) ||
            cat.category.toLowerCase().includes(filter.toLowerCase())
        );

        if (filteredItems.length > 0) {
            const catRow = document.createElement("tr");
            catRow.className = "category-row";
            catRow.innerHTML = `<td colspan="3">${cat.category}</td>`;
            tableBody.appendChild(catRow);

            filteredItems.forEach(item => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${item.name}</td>
                    <td>${item.price.toFixed(2)}€</td>
                    <td><button class="btn btn-primary" onclick="addToCart('${item.name}', ${item.price})">+</button></td>
                `;
                row.onclick = (e) => {
                    if (e.target.tagName !== 'BUTTON') {
                        addToCart(item.name, item.price);
                    }
                };
                tableBody.appendChild(row);
            });
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", (e) => {
        renderPriceTable(e.target.value);
    });
}

function addToCart(name, price) {
    const qtyInput = prompt(`Quantidade para ${name}:`, "1");
    const quantity = parseInt(qtyInput);

    if (isNaN(quantity) || quantity <= 0) {
        if (qtyInput !== null) alert("Por favor, insira uma quantidade válida.");
        return;
    }

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name, price, quantity: quantity });
    }
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartList = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total-value");
    cartList.innerHTML = "";
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.quantity}x ${item.price.toFixed(2)}€</p>
            </div>
            <div style="display:flex; align-items:center; gap: 10px;">
                <span>${(item.price * item.quantity).toFixed(2)}€</span>
                <button class="btn" style="background:transparent; color:red; padding: 5px;" onclick="removeFromCart(${index})">✕</button>
            </div>
        `;
        cartList.appendChild(div);
    });

    cartTotal.innerText = `${total.toFixed(2)}€`;

    // Auto-save progress if we are in a named budget
    if (currentBudgetId !== null) {
        saveCurrentBudget(false);
    }
}

function generateQuote() {
    if (cart.length === 0) {
        alert("Adicione itens ao orçamento primeiro!");
        return;
    }
    
    saveCurrentBudget(false);

    const modal = document.getElementById("quote-modal");
    const quoteContent = document.getElementById("quote-details");
    const date = new Date().toLocaleDateString('pt-PT');
    
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let itemsHtml = cart.map(item => `
        <tr>
            <td>${item.name}</td>
            <td style="text-align:center">${item.quantity}</td>
            <td style="text-align:right">${item.price.toFixed(2)}€</td>
            <td style="text-align:right">${(item.price * item.quantity).toFixed(2)}€</td>
        </tr>
    `).join("");

    quoteContent.innerHTML = `
        <div class="quote-header">
            <div class="company-info">
                <h2>INOX FERRO</h2>
                <p>Serralharia Dinis e Claudia</p>
                <p>Email: inoxferrodinisclaudia@gmail.com</p>
            </div>
            <div class="quote-meta" style="text-align:right">
                <h3>ORÇAMENTO: ${currentBudgetName || 'S/ Nome'}</h3>
                <p>Data: ${date}</p>
            </div>
        </div>
        
        <table class="quote-table">
            <thead>
                <tr>
                    <th>Descrição</th>
                    <th>Qtd</th>
                    <th>Preço Unit.</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                ${itemsHtml}
            </tbody>
        </table>
        
        <div style="text-align:right; margin-top: 2rem;">
            <h3>Total: ${total.toFixed(2)}€</h3>
            <p style="font-size: 0.8rem; color: #666; margin-top: 1rem;">Validade do orçamento: 30 dias. Valores com IVA incluído à taxa legal em vigor.</p>
        </div>
    `;

    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("quote-modal").style.display = "none";
}

function printQuote() {
    window.print();
}

window.onclick = function(event) {
    const modal = document.getElementById("quote-modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function startNewBudget() {
    const name = prompt("Insira o nome do orçamento:");
    if (!name) return;

    currentBudgetName = name;
    currentBudgetId = Date.now();
    cart = [];
    updateCartUI();
    showCalculator();
}

function saveCurrentBudget(notify = true) {
    if (!currentBudgetName) {
        const name = prompt("Este orçamento ainda não tem nome. Insira um nome para guardar:");
        if (!name) return;
        currentBudgetName = name;
        currentBudgetId = Date.now();
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const budgetData = {
        id: currentBudgetId,
        name: currentBudgetName,
        date: new Date().toLocaleString('pt-PT'),
        items: [...cart],
        total: total
    };

    const index = savedBudgets.findIndex(b => b.id === currentBudgetId);
    if (index !== -1) {
        savedBudgets[index] = budgetData;
    } else {
        savedBudgets.push(budgetData);
    }

    localStorage.setItem("inox_budgets", JSON.stringify(savedBudgets));
    renderSavedBudgets();
    if (notify) alert("Orçamento guardado com sucesso!");
}

function renderSavedBudgets(filter = "") {
    const listBody = document.getElementById("saved-budgets-body");
    if (!listBody) return;
    
    listBody.innerHTML = "";
    
    // Sort by date (descending)
    const sorted = [...savedBudgets]
        .filter(b => 
            b.name.toLowerCase().includes(filter.toLowerCase()) || 
            b.date.toLowerCase().includes(filter.toLowerCase())
        )
        .sort((a, b) => b.id - a.id);

    sorted.forEach(budget => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${budget.date}</td>
            <td style="font-weight:600; color:var(--primary); cursor:pointer" onclick="loadBudget(${budget.id})">${budget.name}</td>
            <td>${budget.total.toFixed(2)}€</td>
            <td>
                <button class="btn btn-primary" style="padding: 5px 15px; font-size: 0.8rem;" onclick="loadBudget(${budget.id})">Editar</button>
                <button class="btn" style="padding: 5px 15px; font-size: 0.8rem; background:rgba(239,68,68,0.1); color:#ef4444;" onclick="deleteBudget(${budget.id})">Apagar</button>
            </td>
        `;
        listBody.appendChild(row);
    });
}

function loadBudget(id) {
    const budget = savedBudgets.find(b => b.id === id);
    if (!budget) return;

    currentBudgetId = budget.id;
    currentBudgetName = budget.name;
    cart = [...budget.items];
    
    updateCartUI();
    showCalculator();
}

function deleteBudget(id) {
    if (!confirm("Tem a certeza que deseja apagar este orçamento?")) return;
    savedBudgets = savedBudgets.filter(b => b.id !== id);
    localStorage.setItem("inox_budgets", JSON.stringify(savedBudgets));
    renderSavedBudgets();
}

function handleLogin(event) {
    event.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const errorMsg = document.getElementById("login-error");

    if (user === "claudiacarvalho" && pass === "claudia2026") {
        document.getElementById("login-screen").style.display = "none";
    } else {
        errorMsg.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    init();
});
