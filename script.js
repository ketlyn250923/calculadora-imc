// Espera o HTML carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", function() {

    // Pega os elementos do HTML pelo ID
    const botaoCalcular = document.getElementById("calcular");
    const inputPeso = document.getElementById("peso");
    const inputAltura = document.getElementById("altura");
    const divResultado = document.getElementById("resultado");

    // Adiciona um "ouvinte" de clique no botão
    botaoCalcular.addEventListener("click", function() {
        
        // Converte os valores dos inputs (que são texto) para números
        const peso = parseFloat(inputPeso.value);
        const altura = parseFloat(inputAltura.value);

        // Limpa o resultado anterior
        divResultado.innerHTML = "";

        // Validação
        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            divResultado.innerHTML = "Por favor, insira valores válidos.";
            divResultado.style.color = "red";
            return; // Para a execução aqui
        }

        // Fórmula do IMC: peso / (altura * altura)
        const imc = peso / (altura * altura);
        
        // Arredonda para 2 casas decimais
        const imcFormatado = imc.toFixed(2);

        // Determina a classificação
        let classificacao = "";
        let cor = "";

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
            cor = "#f39c12"; // Laranja
        } else if (imc < 24.9) {
            classificacao = "Peso normal";
            cor = "#2ecc71"; // Verde
        } else if (imc < 29.9) {
            classificacao = "Sobrepeso";
            cor = "#f39c12"; // Laranja
        } else if (imc < 34.9) {
            classificacao = "Obesidade Grau I";
            cor = "#e74c3c"; // Vermelho
        } else if (imc < 39.9) {
            classificacao = "Obesidade Grau II";
            cor = "#e74c3c"; // Vermelho
        } else {
            classificacao = "Obesidade Grau III";
            cor = "#c0392b"; // Vermelho escuro
        }

        // Exibe o resultado no HTML
        divResultado.style.color = cor;
        divResultado.innerHTML = `Seu IMC é ${imcFormatado} (${classificacao})`;
    });
});