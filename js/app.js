const storageKey = "clientbase_records";
const form = document.querySelector("#clientForm");
const searchClient = document.querySelector("#searchClient");
const table = document.querySelector("#clientTable");

let clients = JSON.parse(localStorage.getItem(storageKey)) || [
    { id: 1, name: "Marina Alves", email: "marina@empresa.com", phone: "(44) 99991-1122", interest: "Landing Page", stage: "Proposta" },
    { id: 2, name: "Rafael Costa", email: "rafael@startup.dev", phone: "(44) 98888-2020", interest: "Sistema Web", stage: "Cliente" },
    { id: 3, name: "Bianca Souza", email: "bianca@loja.com", phone: "(44) 97777-3030", interest: "Consultoria", stage: "Lead" }
];

function save() {
    localStorage.setItem(storageKey, JSON.stringify(clients));
}

function render() {
    const term = searchClient.value.trim().toLowerCase();
    const visibleClients = clients.filter((client) => {
        return [client.name, client.email, client.interest].some((value) => value.toLowerCase().includes(term));
    });

    table.innerHTML = visibleClients.map((client) => `
        <tr>
            <td><strong>${client.name}</strong></td>
            <td>
                <span>${client.email}</span><br>
                <small class="text-muted">${client.phone}</small>
            </td>
            <td>${client.interest}</td>
            <td><span class="stage ${client.stage}">${client.stage}</span></td>
            <td class="text-end">
                <button class="action-btn" type="button" title="Editar" onclick="editClient(${client.id})"><i class="bi bi-pencil"></i></button>
                <button class="action-btn" type="button" title="Excluir" onclick="deleteClient(${client.id})"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="5" class="text-center text-muted py-4">Nenhum cadastro encontrado.</td></tr>`;

    document.querySelector("#totalClients").textContent = clients.length;
    document.querySelector("#clientStage").textContent = clients.filter((client) => client.stage === "Cliente").length;
    document.querySelector("#proposalStage").textContent = clients.filter((client) => client.stage === "Proposta").length;
}

function getFormData() {
    return {
        id: Number(document.querySelector("#clientId").value) || Date.now(),
        name: document.querySelector("#name").value.trim(),
        email: document.querySelector("#email").value.trim(),
        phone: document.querySelector("#phone").value.trim(),
        interest: document.querySelector("#interest").value,
        stage: document.querySelector("#stage").value
    };
}

function editClient(id) {
    const client = clients.find((item) => item.id === id);
    document.querySelector("#clientId").value = client.id;
    document.querySelector("#name").value = client.name;
    document.querySelector("#email").value = client.email;
    document.querySelector("#phone").value = client.phone;
    document.querySelector("#interest").value = client.interest;
    document.querySelector("#stage").value = client.stage;
    document.querySelector("#name").focus();
}

function deleteClient(id) {
    clients = clients.filter((client) => client.id !== id);
    save();
    render();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    const client = getFormData();
    const exists = clients.some((item) => item.id === client.id);
    clients = exists ? clients.map((item) => item.id === client.id ? client : item) : [client, ...clients];
    save();
    form.reset();
    form.classList.remove("was-validated");
    document.querySelector("#clientId").value = "";
    render();
});

searchClient.addEventListener("input", render);
save();
render();
