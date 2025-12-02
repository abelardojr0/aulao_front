document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#cadastro-usuario-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const senha = document.querySelector("#senha").value;

    try {
      await axios.post(`${window.API_URL}/auth/register`, {
        nome,
        email,
        senha,
      });

      alert("Usuário cadastrado!");
      window.location.href = "../index.html";
    } catch (err) {
      alert(err.response?.data?.error || "Erro ao cadastrar usuário");
    }
  });
});
