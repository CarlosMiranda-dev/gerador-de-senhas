"use strict";

const lengthInput = document.getElementById("length"); //escolher tamanho
const generateBtn = document.getElementById("generate"); //botão de gerar a senha
const passwordOutput = document.getElementById("password"); //campo da senha

//função que gera a senha aleatória
function generatePassword(length) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?";
  let password = "";

  //gerar senha de acordo com o tamanho escolhido
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}

//evento de clicar no botão
generateBtn.addEventListener("click", function () {
  const length = parseInt(lengthInput.value);
  const password = generatePassword(length);
  passwordOutput.value = password;
});
