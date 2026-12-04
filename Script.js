// Pret derisa i gjithë dokumenti HTML të jetë ngarkuar plotësisht para se të ekzekutohet kodi
document.addEventListener("DOMContentLoaded", () => {
  
  // Lidh elementin e formularit kryesor përmes ID-së së tij
  const form = document.getElementById("auth-form");
  
  // Lidh skedën (tab) për hyrjen në llogari
  const loginTab = document.getElementById("login-tab");
  
  // Lidh skedën për regjistrimin e llogarisë së re
  const registerTab = document.getElementById("register-tab");
  
  // Lidh kontejnerin e fushës së emrit
  const nameField = document.getElementById("name-field");
  
  // Lidh inputin ku shkruhet emri i plotë
  const fullNameInput = document.getElementById("full-name");
  
  // Lidh inputin për adresën e emailit
  const emailInput = document.getElementById("email");
  
  // Lidh inputin për fjalëkalimin
  const passwordInput = document.getElementById("password");
  
  // Lidh kontejnerin e fushës për konfirmimin e fjalëkalimit
  const confirmPasswordField = document.getElementById("confirm-password-field");
  
  // Lidh inputin për konfirmimin e fjalëkalimit
  const confirmPasswordInput = document.getElementById("confirm-password");
  
  // Lidh kontejnerin e kushteve të përdorimit
  const termsField = document.getElementById("terms-field");
  
  // Lidh kutinë (checkbox) për pranimin e kushteve
  const termsInput = document.getElementById("terms");
  
  // Lidh butonin për fjalëkalimin e harruar
  const forgotButton = document.getElementById("forgot-button");
  
  // Lidh butonin që shfaq ose fsheh fjalëkalimin
  const togglePasswordButton = document.getElementById("toggle-password");
  
  // Lidh elementin e vogël të tekstit (eyebrow) sipër titullit
  const formEyebrow = document.getElementById("form-eyebrow");
  
  // Lidh titullin kryesor të formularit
  const formTitle = document.getElementById("form-title");
  
  // Lidh tekstin hyrës shpjegues të formularit
  const formIntro = document.getElementById("form-intro");
  
  // Lidh tekstin e butonit kryesor të dërgimit
  const submitLabel = document.getElementById("submit-label");
  
  // Lidh zonën e tekstit që lejon kalimin mes hyrjes dhe regjistrimit
  const switchPrompt = document.getElementById("switch-prompt");
  
  // Lidh elementin që shfaq mesazhet e përgjithshme
  const formMessage = document.getElementById("form-message");
  
  // Lidh elementin e gabimit për emrin
  const nameError = document.getElementById("name-error");
  
  // Lidh elementin e gabimit për emailin
  const emailError = document.getElementById("email-error");
  
  // Lidh elementin e gabimit për fjalëkalimin
  const passwordError = document.getElementById("password-error");
  
  // Lidh elementin e gabimit për konfirmimin e fjalëkalimit
  const confirmPasswordError = document.getElementById("confirm-password-error");
  
  // Lidh elementin e gabimit për kushtet e përdorimit
  const termsError = document.getElementById("terms-error");

  // Krijon një variabël për të mbajtur gjendjen aktuale (fillimisht vendosur në "login")
  let currentMode = "login";

  // Funksion për të shfaqur mesazhe në formular me një tip opsional (p.sh., gabim ose sukses)
  function showMessage(message, type = "") {
    formMessage.textContent = message;
    formMessage.className = "form-message";

    if (type) formMessage.classList.add(type);
  }

  // Funksion për të pastruar të gjitha gabimet dhe stilet e invaliditetit nga fushat
  function clearErrors() {
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    termsError.textContent = "";

    // Përsëritet nëpër inputet kryesore për të hequr klasat dhe atributet e gabimit
    [fullNameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    });

    termsInput.removeAttribute("aria-invalid");
  }

  // Funksion për të shfaqur një gabim specifik në një input dhe elementin e tij përkatës
  function setError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
  }

  // Funksion që ndryshon pamjen dhe rregullat e formularit sipas modalitetit (login ose register)
  function setMode(mode) {
    currentMode = mode;
    const isRegister = mode === "register";

    // Përditëson skedat aktive dhe atributet e tyre për aksesueshmëri
    loginTab.classList.toggle("is-active", !isRegister);
    registerTab.classList.toggle("is-active", isRegister);
    loginTab.setAttribute("aria-selected", String(!isRegister));
    registerTab.setAttribute("aria-selected", String(isRegister));

    // Shfaq ose fsheh fushat në bazë të faktit nëse jemi te regjistrimi apo jo
    nameField.classList.toggle("is-hidden", !isRegister);
    confirmPasswordField.classList.toggle("is-hidden", !isRegister);
    termsField.classList.toggle("is-hidden", !isRegister);
    forgotButton.classList.toggle("is-hidden", isRegister);

    // Vendos nëse fushat janë të detyrueshme (required) apo jo
    fullNameInput.required = isRegister;
    confirmPasswordInput.required = isRegister;
    termsInput.required = isRegister;
    
    // Ndryshon llojin e plotësimit automatik (autocomplete) për fjalëkalimin
    passwordInput.autocomplete = isRegister ? "new-password" : "current-password";
    confirmPasswordInput.autocomplete = "new-password";

    // Ndryshon tekstet e ndërfaqes nëse modaliteti është regjistrim ose hyrje
    if (isRegister) {
      formEyebrow.textContent = "KRIJO LLOGARINË TËNDE";
      formTitle.textContent = "Regjistrohu";
      formIntro.textContent = "Plotëso të dhënat për të krijuar llogarinë tande.";
      submitLabel.textContent = "Krijo llogari";
      switchPrompt.innerHTML =
        'Ke tashmë një llogari? <button class="text-button" type="button" data-switch="login">Hyr në llogari</button>';
    } else {
      formEyebrow.textContent = "MIRË SE U KTHEVE";
      formTitle.textContent = "Hyr në llogari";
      formIntro.textContent = "Shkruaj të dhënat për të vazhduar.";
      submitLabel.textContent = "Hyr në llogari";
      switchPrompt.innerHTML =
        'Nuk ke llogari? <button class="text-button" type="button" data-switch="register">Regjistrohu</button>';
    }

    // Pastron gabimet dhe mesazhet ekzistuese pas ndryshimit të modalitetit
    clearErrors();
    showMessage("");
  }

  // Funksion për të vërtetuar vlefshmërinë e emrit gjatë regjistrimit
  function validateName() {
    if (currentMode !== "register") return true;

    // Ndan emrin në pjesë duke hequr hapësirat boshe
    const nameParts = fullNameInput.value.trim().split(/\s+/).filter(Boolean);

    // Kontrollon nëse ka të paktën dy fjalë (emri dhe mbiemri)
    if (nameParts.length < 2) {
      setError(fullNameInput, nameError, "Shkruaj emrin dhe mbiemrin.");
      return false;
    }

    return true;
  }

  // Funksion për të vërtetuar vlefshmërinë e emailit
  function validateEmail() {
    const email = emailInput.value.trim();
    // Prokuror i rregullt (Regex) për të kontrolluar formatin e emailit
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Kontrollon nëse fusha e emailit është bosh
    if (!email) {
      setError(emailInput, emailError, "Adresa e emailit është e detyrueshme.");
      return false;
    }

    // Kontrollon nëse emaili përputhet me formatin e rregullt
    if (!pattern.test(email)) {
      setError(emailInput, emailError, "Shkruaj një adresë emaili të vlefshme.");
      return false;
    }

    emailInput.value = email;
    return true;
  }

  // Funksion për të vërtetuar fjalëkalimin
  function validatePassword() {
    // Kontrollon nëse fjalëkalimi është bosh
    if (!passwordInput.value) {
      setError(passwordInput, passwordError, "Fjalëkalimi është i detyrueshëm.");
      return false;
    }

    // Kontrollon nëse fjalëkalimi ka më pak se 8 karaktere
    if (passwordInput.value.length < 8) {
      setError(passwordInput, passwordError, "Fjalëkalimi duhet të ketë të paktën 8 karaktere.");
      return false;
    }

    return true;
  }

  // Funksion për të vërtetuar konfirmimin e fjalëkalimit
  function validateConfirmPassword() {
    if (currentMode !== "register") return true;

    // Kontrollon nëse fusha e konfirmimit është bosh
    if (!confirmPasswordInput.value) {
      setError(confirmPasswordInput, confirmPasswordError, "Konfirmo fjalëkalimin.");
      return false;
    }

    // Kontrollon nëse dy fjalëkalimet përputhen me njëri-tjetrin
    if (confirmPasswordInput.value !== passwordInput.value) {
      setError(confirmPasswordInput, confirmPasswordError, "Fjalëkalimet nuk përputhen.");
      return false;
    }

    return true;
  }

  // Funksion për të vërtetuar nëse kushtet janë pranuar
  function validateTerms() {
    if (currentMode !== "register") return true;

    // Kontrollon nëse kutia e kushteve është e zgjedhur
    if (!termsInput.checked) {
      termsError.textContent = "Duhet të pranosh kushtet e përdorimit.";
      termsInput.setAttribute("aria-invalid", "true");
      return false;
    }

    return true;
  }

  // Shton dëgjues ngjarjeje (event listener) për skedën e hyrjes
  loginTab.addEventListener("click", () => setMode("login"));
  
  // Shton dëgjues ngjarjeje për skedën e regjistrimit
  registerTab.addEventListener("click", () => setMode("register"));

  // Shton dëgjues ngjarjeje për kalimin mes modaliteteve përmes butonave brenda tekstit
  switchPrompt.addEventListener("click", (event) => {
    const button = event.target.closest("[data-switch]");
    if (button) setMode(button.dataset.switch);
  });

  // Shton dëgjues ngjarjeje për butonin e shfaqjes/fshehjes së fjalëkalimit
  togglePasswordButton.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";

    const label = isHidden ? "Fshih fjalëkalimin" : "Shfaq fjalëkalimin";
    togglePasswordButton.setAttribute("aria-label", label);
    togglePasswordButton.setAttribute("title", label);
  });

  // Shton dëgjues ngjarjeje për dërgimin (submit) e formularit
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Parandalon rifreskimin e faqes
    clearErrors();
    showMessage("");

    // Ekzekuton të gjitha funksionet e vlefshmërisë
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const areTermsValid = validateTerms();

    // Kontrollon nëse ndonjëra nga fushat ka dështuar në vlefshmëri
    if (
      !isNameValid ||
      !isEmailValid ||
      !isPasswordValid ||
      !isConfirmPasswordValid ||
      !areTermsValid
    ) {
      showMessage("Kontrollo të dhënat e shënuara dhe provo përsëri.", "error");
      form.querySelector('[aria-invalid="true"]')?.focus(); // Fokuson fushën e parë me gabim
      return;
    }

    // Shfaq mesazhin e suksesit të validimit lokal (kërkon lidhje me server për veprimin real)
    showMessage(
      currentMode === "register"
        ? "Të dhënat janë të vlefshme. Për krijimin e llogarisë duhet lidhur me server."
        : "Të dhënat janë të vlefshme. Për hyrje reale duhet verifikimi në server."
    );
  });

  // Pastron gabimet automatikisht kur përdoruesi shkruan në fushat përkatëse
  [
    [fullNameInput, nameError],
    [emailInput, emailError],
    [passwordInput, passwordError],
    [confirmPasswordInput, confirmPasswordError]
  ].forEach(([input, errorElement]) => {
    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      errorElement.textContent = "";

      // Pastron gabimin e konfirmimit të fjalëkalimit nëse ato përputhen gjatë shkrimit
      if (
        input === passwordInput &&
        confirmPasswordInput.value === passwordInput.value
      ) {
        confirmPasswordInput.classList.remove("is-invalid");
        confirmPasswordInput.removeAttribute("aria-invalid");
        confirmPasswordError.textContent = "";
      }

      showMessage("");
    });
  });

  // Pastron gabimin e kushteve sapo ndryshohet gjendja e kutisë (checkbox)
  termsInput.addEventListener("change", () => {
    termsError.textContent = "";
    termsInput.removeAttribute("aria-invalid");
    showMessage("");
  });

  // Shton ngjarjen për butonin e fjalëkalimit të harruar
  forgotButton.addEventListener("click", () => {
    clearErrors();
    const email = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Kontrollon nëse fusha e emailit është e zbrazët kur kërkohet rikuperimi
    if (!email) {
      setError(emailInput, emailError, "Shkruaj emailin për të vazhduar me rikuperimin.");
      emailInput.focus();
      return;
    }

    // Kontrollon nëse emaili është i vlefshëm
    if (!pattern.test(email)) {
      setError(emailInput, emailError, "Shkruaj një adresë emaili të vlefshme.");
      emailInput.focus();
      return;
    }

    emailInput.value = email;
    showMessage("Emaili është i vlefshëm. Për dërgimin e lidhjes së rikuperimit duhet server.");
  });

  // Vendos modalitetin fillestar të formularit si "login" kur ngarkohet faqja
  setMode("login");
});
