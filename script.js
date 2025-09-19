const loginFormButton = document.querySelector(".show__login");
const signFormButton = document.querySelector(".show__signup");
const loginForm = document.querySelector(".login");
const signupForm = document.querySelector(".signup");
const signupSubmit = document.querySelector(".signup-button");
const loginSubmit = document.querySelector(".form__login");

// Functions
function showForm(form) {
  const forms = [loginForm, signupForm];
  forms.forEach((el) => el.classList.remove("open"));
  form.classList.add("open");
}
function login() {
  const user = localStorage.getItem("user") || [];
  const userList = JSON.parse(user);
  const LoginFormEmail = loginForm.querySelector("#email");
  const LoginFormPassword = loginForm.querySelector("#password");
  let userName, userPassword;
  if (LoginFormEmail.value && LoginFormPassword.value) {
    userName = userList
      .map((user) => user.email)
      .filter((email) => email === LoginFormEmail.value)
      .join("");
    userPassword = userList
      .map((user) => user.password)
      .filter((password) => password === LoginFormPassword.value)
      .join("");
  }
  if (userName && userPassword) {
    location.href = "./home.html";
    LoginFormEmail.value = "";
    LoginFormPassword.value = "";
  } else {
    alert("Your Email Or Password was Wrong!!!");
  }
}
function sendData(event) {
  event.preventDefault(); // Prevents default form submission behavior

  // Get all signup inputs
  const inputs = signupForm.querySelectorAll("input");
  const formData = {};
  let isFormValid = true;

  // Validate and collect data from each input
  inputs.forEach((input) => {
    let validationCheck;
    // The switch statement determines which validation function to call based on the input name
    switch (input.name) {
      case "name":
        validationCheck = checkName(input.value);
        break;
      case "email":
        validationCheck = checkEmail(input.value);
        break;
      case "password":
        validationCheck = checkPassword(input.value);
        break;
      case "re-password":
        // Check if the re-password matches the original password
        const passwordInput = signupForm.querySelector(
          "input[name='password']"
        );
        validationCheck =
          checkPassword(input.value) && input.value === passwordInput.value;
        break;
      default:
        validationCheck = true; // Assume other inputs are valid
    }

    // Apply a class to indicate validation status
    if (!validationCheck) {
      input.classList.add("invalid");
      isFormValid = false;
    } else {
      input.classList.remove("invalid");
      formData[input.name] = input.value;
    }
  });

  // If the form is valid, proceed with storing data
  if (isFormValid) {
    addLocalStorage(formData);
    console.log("Form is valid. Data added to local storage:", formData);
    inputs.forEach((input) => (input.value = ""));
  } else {
    console.log("Invalid form. Please check the highlighted fields.");
  }
}

function addLocalStorage(data) {
  const existingUser = localStorage.getItem("user");
  let userList = [];

  if (existingUser) {
    const user = JSON.parse(existingUser);
    userList.push(...user, data);
  } else {
    userList.push(data);
  }
  localStorage.setItem("user", JSON.stringify(userList));
}

// Validation Functions
function checkName(name) {
  const regex = /^[a-zA-Z]+$/gi;
  return regex.test(name);
}

function checkEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/gi;
  return regex.test(email);
}

function checkPassword(password) {
  const regex =
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/gi;
  return regex.test(password);
}

// Event Listeners
loginFormButton.addEventListener("click", () => showForm(loginForm));
signFormButton.addEventListener("click", () => showForm(signupForm));
signupSubmit.addEventListener("click", sendData);
loginSubmit.addEventListener("click", login);
