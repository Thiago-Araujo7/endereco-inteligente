document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formEndereco");
  const cep = document.getElementById("cep");
  const logradouro = document.getElementById("logradouro");
  const numero = document.getElementById("numero");
  const uf = document.getElementById("uf");

  // Máscara automática do CEP
  cep.addEventListener("input", () => {
    let value = cep.value.replace(/\D/g, "");
    if (value.length > 5) {
      value = value.replace(/^(\d{5})(\d{0,3})/, "$1-$2");
    }
    cep.value = value;
  });

  // Converter UF para maiúsculo automaticamente
  uf.addEventListener("input", () => {
    uf.value = uf.value.toUpperCase();
  });

  // Validação do formulário
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validação do CEP
    const cepRegex = /^\d{5}-\d{3}$/;
    if (!cepRegex.test(cep.value)) {
      alert("CEP inválido. Use o formato 00000-000.");
      return;
    }

    // Validação do logradouro
    if (logradouro.value.trim().length < 5) {
      alert("O logradouro deve conter pelo menos 5 caracteres.");
      return;
    }

    // Validação do número
    if (!/^\d+$/.test(numero.value.trim())) {
      alert("O número deve conter apenas dígitos.");
      return;
    }

    // Validação da UF
    const ufRegex = /^[A-Z]{2}$/;
    if (!ufRegex.test(uf.value.trim())) {
      alert("UF inválido. Use apenas 2 letras maiúsculas (ex: SP, RJ).");
      return;
    }

    // Se todas as validações passarem
    alert("Endereço cadastrado com sucesso!");
    form.reset();
  });
});
