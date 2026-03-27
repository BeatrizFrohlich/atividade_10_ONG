const cpfsCadastrados = ["12345678900", "11111111111"];

const moradia = document.getElementById("moradia");
const campoExtra = document.getElementById("campoExtra");
const labelExtra = document.getElementById("labelExtra");

// CAMPO DINÂMICO
moradia.addEventListener("change", function () {

    if (moradia.value === "apartamento") {
        campoExtra.style.display = "block";
        labelExtra.innerText = "O local permite animais?";
    } else if (moradia.value === "casa") {
        campoExtra.style.display = "block";
        labelExtra.innerText = "O quintal é seguro?";
    } else {
        campoExtra.style.display = "none";
    }

});

document.getElementById("formulario").addEventListener("submit", function (e) {

    e.preventDefault();

    let erro = false;

    // limpar erros
    document.querySelectorAll(".erro").forEach(el => el.innerText = "");

    let nome = nomeInput.value;
    let email = emailInput.value;
    let telefone = telefoneInput.value;
    let cpf = cpfInput.value;
    let idade = idadeInput.value;
    let cidade = cidadeInput.value;
    let tipoMoradia = moradia.value;
    let quintal = quintalInput.value;
    let pet = petInput.value;
    let horas = horasInput.value;
    let motivo = motivoInput.value;
    let termo = termoInput.checked;
    let extra = document.getElementById("respostaExtra").value;

    // validações
    if (nome.length < 3) {
        erroNome.innerText = "Nome inválido";
        erro = true;
    }

    if (!email.includes("@")) {
        erroEmail.innerText = "Email inválido";
        erro = true;
    }

    if (telefone.length < 8) {
        erroTelefone.innerText = "Telefone inválido";
        erro = true;
    }

    if (!cpf) {
        erroCpf.innerText = "CPF obrigatório";
        erro = true;
    }

    if (cpfsCadastrados.includes(cpf)) {
        erroCpf.innerText = "CPF já cadastrado";
        erro = true;
    }

    if (idade < 18) {
        erroIdade.innerText = "Menor de idade";
        erro = true;
    }

    if (!cidade) {
        erroCidade.innerText = "Cidade obrigatória";
        erro = true;
    }

    if (!tipoMoradia) {
        erroMoradia.innerText = "Selecione a moradia";
        erro = true;
    }

    if (!quintal) {
        erroQuintal.innerText = "Informe o quintal";
        erro = true;
    }

    if (!pet) {
        erroPet.innerText = "Informe experiência";
        erro = true;
    }

    if (!horas || isNaN(horas)) {
        erroHoras.innerText = "Valor inválido";
        erro = true;
    }

    if (motivo.length < 10) {
        erroMotivo.innerText = "Motivo muito curto";
        erro = true;
    }

    if (!termo) {
        erroTermo.innerText = "Aceite o termo";
        erro = true;
    }

    if (tipoMoradia !== "" && extra === "") {
        erroExtra.innerText = "Responda a pergunta";
        erro = true;
    }

    if (tipoMoradia === "apartamento" && quintal === "sim") {
        erroQuintal.innerText = "Apartamento não tem quintal";
        erro = true;
    }

    if (erro) return;

    // alertas
    if (horas > 8) alert("Animal ficará muito tempo sozinho");
    if (pet === "nao") alert("ONG poderá acompanhar");
    if (extra === "nao") alert("Atenção com as condições do local");

    // resultado
    resultado.innerHTML = `
        <h3>Dados enviados:</h3>
        <p>Nome: ${nome}</p>
        <p>Email: ${email}</p>
        <p>Cidade: ${cidade}</p>
    `;
});