// Get the form
const form = document.getElementById('sign-up__form');

// Check if input element is empty
function isEmpty(input) {
  return input.value.trim() === '' || input.value.trim() === null;
}

// Check if the email is valid
function invalidEmail(input) {
  const regex = /\S+@\S+\.\S+/;
  return !regex.test(input.value.trim());
}

// Check if the input is longer than 6 characters
function invalidPassword(input) {
  return !(input.value.length >= 6);
}

// Validate the input field passed to the function
function validateInput(input) {
  const fieldGroup = input.closest('.sign-up__field-group');
  const errorText = fieldGroup.querySelector('small');
  const errorIcon = fieldGroup.querySelector('img');

  let invalid = false;

  if (isEmpty(input)) {
    invalid = true;
  } else if (input.name === 'email' && invalidEmail(input)) {
    invalid = true;
  } else if (input.name === 'password' && invalidPassword(input)) {
    invalid = true;
  }

  if (invalid) {
    errorText.hidden = false;
    errorIcon.hidden = false;
    input.classList.add('error');
    input.ariaInvalid = true;
  } else {
    errorText.hidden = true;
    errorIcon.hidden = true;
    input.classList.remove('error');
    input.ariaInvalid = false;
  }
}

// Real time validation of an input field
function handleInput(e) {
  validateInput(e.target);
}

// Check all input fields upon submission
function handleForm(e) {
  e.preventDefault();
  const inputs = form.querySelectorAll('input');
  let formIsValid = true;

  inputs.forEach((input) => {
    const valid = validateInput(input);
    if (!valid) {
      formIsValidValid = false;
    }
  });

  if (formIsValid) {
    console.log("All valid - let's submit");
  }
}

// Add eventlistener for real time validation of data in input fields
form.addEventListener('input', handleInput);

// Add event listener for form data validation at submission
form.addEventListener('submit', handleForm);
