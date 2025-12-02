document.addEventListener("DOMContentLoaded", () => {
  const token = window.getToken?.();
  if (!token) {
    window.location.href = "../index.html";
    return;
  }

  const lista = document.querySelector("#lista-alunos");

  function escapeHtml(str) {
    if (typeof str !== "string") return "" + str;
    return str.replace(/[&<>"']/g, function (m) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[m];
    });
  }

  async function carregarAlunos() {
    const token = window.getToken();

    try {
      const response = await axios.get(`${window.API_URL}/alunos`, {
        headers: {
          Authorization: token,
        },
      });

      const alunos = response.data;

      if (!lista) return;

      lista.innerHTML = alunos
        .map(
          (a) => `
          <li class="student-card">
            <div class="student-info">
              <div class="student-name">${escapeHtml(a.nome)}</div>
              <div class="student-meta"><span class="muted">${escapeHtml(
                a.email
              )}</span> · <span class="muted">${escapeHtml(
            a.turma
          )}</span></div>
            </div>
            <div class="student-right">
              <div class="student-age">${a.idade} anos</div>
            </div>
          </li>`
        )
        .join("");
    } catch (err) {
      alert(err.response?.data?.error || "Erro ao carregar alunos");
    }
  }

  if (lista) carregarAlunos();

  const logout = document.querySelector("#logout");
  if (logout) {
    logout.addEventListener("click", () => {
      localStorage.removeItem("token");
    });
  }
});
