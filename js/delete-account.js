(function () {
  "use strict";

  var API = "https://flexago-backend.onrender.com/api/users";
  var form = document.getElementById("deleteForm");
  if (!form) return;

  var emailInput = document.getElementById("delEmail");
  var passwordInput = document.getElementById("delPassword");
  var confirmBox = document.getElementById("delConfirm");
  var button = document.getElementById("delSubmit");
  var statusEl = document.getElementById("delStatus");

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.className = "delete-status" + (kind ? " is-" + kind : "");
  }

  async function readJson(res) {
    try { return await res.json(); } catch (e) { return {}; }
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    var email = emailInput.value.trim();
    var password = passwordInput.value;

    if (!email || !password) {
      setStatus("Enter your email and password.", "error");
      return;
    }
    if (!confirmBox.checked) {
      setStatus("Tick the box to confirm you want to delete your account.", "error");
      return;
    }

    button.disabled = true;
    setStatus("Checking your account…");

    try {
      var loginRes = await fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password })
      });
      var login = await readJson(loginRes);

      if (!loginRes.ok || !login.token) {
        setStatus(login.error || login.message || "Invalid email or password.", "error");
        return;
      }

      setStatus("Deleting your account…");

      var delRes = await fetch(API + "/me", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + login.token
        },
        body: JSON.stringify({ password: password })
      });
      var result = await readJson(delRes);

      if (!delRes.ok || !result.success) {
        setStatus(result.error || "We couldn't delete your account. Please email support@flexagoo.com.", "error");
        return;
      }

      form.reset();
      setStatus("Your account has been deleted. You have been signed out of FlexaGo.", "success");
    } catch (err) {
      setStatus("We couldn't reach FlexaGo. Check your connection and try again, or email support@flexagoo.com.", "error");
    } finally {
      passwordInput.value = "";
      button.disabled = false;
    }
  });
})();
