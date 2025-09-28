$(document).ready(function() {
    $("#register-link").click(function(e) {
        e.preventDefault();
        $("#login-form").hide();
        $("#registration-form").show();
    });

    $("#login-link").click(function(e) {
        e.preventDefault();
        $("#registration-form").hide();
        $("#login-form").show();
    });

    $("#register").validate({
        rules: {
            name: "required",
            email: {
                required: true,
                email: true
            },
            new_password: {
                required: true,
                minlength: 5
            },
            confirm_password: {
                required: true,
                minlength: 5,
                equalTo: "#new_password"
            }
        },
        messages: {
            name: "Please enter your name",
            email: {
                required: "Please enter your email address",
                email: "Please enter a valid email address"
            },
            new_password: {
                required: "Please provide a password",
                minlength: "Your password must be at least 5 characters long"
            },
            confirm_password: {
                required: "Please provide a password",
                minlength: "Your password must be at least 5 characters long",
                equalTo: "Please enter the same password as above"
            }
        },
        submitHandler: function(form) {
            alert("Registration successful!");
            $("#registration-form").hide();
            $("#login-form").show();
        }
    });

    $("#login").validate({
        rules: {
            username: "required",
            password: "required"
        },
        messages: {
            username: "Please enter your username",
            password: "Please enter your password"
        },
        submitHandler: function(form) {
            var username = $("#username").val();
            var password = $("#password").val();

            if (username === "admin" && password === "12345") {
                $("#login-form").hide();
                $("#landing-page").show();
                $("#username-display").text(username);
            } else {
                alert("Incorrect username or password");
            }
        }
    });

    $("#logout").click(function() {
        $("#landing-page").hide();
        $("#login-form").show();
        $("#login")[0].reset(); 
    });
});

function togglePassword(fieldId) {
  const passwordField = document.getElementById(fieldId)
  const eyeIcon = passwordField.nextElementSibling

  if (passwordField.type === "password") {
    passwordField.type = "text"
    eyeIcon.classList.remove("fa-eye")
    eyeIcon.classList.add("fa-eye-slash")
  } else {
    passwordField.type = "password"
    eyeIcon.classList.remove("fa-eye-slash")
    eyeIcon.classList.add("fa-eye")
  }
}
