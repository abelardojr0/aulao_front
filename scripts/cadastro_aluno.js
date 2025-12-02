document.addEventListener("DOMContentLoaded", () => {
  const token = window.getToken?.();
  if (!token) {
    window.location.href = "../index.html";
    return;
  }

  const form = document.querySelector("#cadastro-aluno-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const turma = document.querySelector("#turma").value;
    const idade = document.querySelector("#idade").value;

    const token = window.getToken();

    try {
      await axios.post(
        `${window.API_URL}/alunos`,
        { nome, email, turma, idade },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert("Aluno cadastrado!");
      window.location.href = "alunos.html";
    } catch (err) {
      alert(err.response?.data?.error || "Erro ao cadastrar aluno");
    }
  });
});
