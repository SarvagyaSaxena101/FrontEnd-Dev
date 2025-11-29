// Q10 - Registration Form Validation (jQuery)
// - Name: not empty
// - Email: format + uniqueness check (simulated)
// - Password: min 8 characters
// - Show success message if all valid
// - Highlight invalid fields with red border using .css()

$(function () {
  const existingEmails = ['alice@example.com', 'bob@example.com']; // simulate existing users
  const $form = $('#regForm');
  const $name = $('#name');
  const $email = $('#email');
  const $password = $('#password');
  const $nameError = $('#nameError');
  const $emailError = $('#emailError');
  const $passwordError = $('#passwordError');
  const $messageArea = $('#messageArea');

  function resetFieldError($el, $errEl) {
    $el.removeClass('invalid').css('border', '');
    $errEl.text('');
  }

  function setFieldError($el, $errEl, msg) {
    $el.addClass('invalid').css('border', '2px solid red');
    $errEl.text(msg);
  }

  // Live removal of errors on input
  $name.on('input', () => resetFieldError($name, $nameError));
  $email.on('input', () => resetFieldError($email, $emailError));
  $password.on('input', () => resetFieldError($password, $passwordError));

  // Helper validators
  function validateName() {
    const v = $name.val().trim();
    if (!v) { setFieldError($name, $nameError, 'Name is required'); return false; }
    return true;
  }

  function validateEmail() {
    const v = $email.val().trim();
    const re = /^\S+@\S+\.\S+$/;
    if (!v) { setFieldError($email, $emailError, 'Email is required'); return false; }
    if (!re.test(v)) { setFieldError($email, $emailError, 'Enter a valid email'); return false; }
    if (existingEmails.includes(v.toLowerCase())) { setFieldError($email, $emailError, 'Email already registered'); return false; }
    return true;
  }

  function validatePassword() {
    const v = $password.val();
    if (!v) { setFieldError($password, $passwordError, 'Password is required'); return false; }
    if (v.length < 8) { setFieldError($password, $passwordError, 'Password must be at least 8 characters'); return false; }
    return true;
  }

  // On submit, prevent default and validate
  $form.on('submit', function (e) {
    e.preventDefault(); // block native form submission
    $messageArea.empty();

    // clear previous styles
    resetFieldError($name, $nameError);
    resetFieldError($email, $emailError);
    resetFieldError($password, $passwordError);

    const validName = validateName();
    const validEmail = validateEmail();
    const validPass = validatePassword();

    if (validName && validEmail && validPass) {
      // success
      $messageArea.html('<div class="success">Form Submitted Successfully</div>');
      // simulate adding new user
      existingEmails.push($email.val().toLowerCase());
      $form[0].reset();
    } else {
      // focus first invalid field
      if (!validName) $name.focus();
      else if (!validEmail) $email.focus();
      else if (!validPass) $password.focus();
    }
  });
});
