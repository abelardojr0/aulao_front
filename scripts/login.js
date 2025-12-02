document.addEventListener("DOMContentLoaded", () => {
  const existingToken = window.getToken?.();
  if (existingToken) {
    window.location.href = "http://127.0.0.1:5500/pages/alunos.html";
    return;
  }

  const form = document.querySelector("#login-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const senha = document.querySelector("#senha").value;

    try {
      const response = await axios.post(`${window.API_URL}/auth/login`, {
        email,
        senha,
      });
      const token = response?.data?.token || response?.token;

      if (!token) {
        console.error("Token ausente na resposta de login:", response);
        alert(
          "Login realizado, porém token não foi retornado pelo servidor. Verifique o backend."
        );
        return;
      }

      localStorage.setItem("token", token);
      window.location.href = "./pages/alunos.html";
    } catch (err) {
      console.error("Erro no login:", err);
      alert(err.response?.data?.error || "Erro ao logar");
    }
  });
});
