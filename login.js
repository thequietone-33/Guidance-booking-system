if(window.location.pathname.endsWith("login.html")) {
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(event){
        event.preventDefault(); // Prevent form submission by the browser
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const errorMessage = document.getElementById('errorMessage');

        if (usernameInput.value.trim() == "Mike" && passwordInput.value.trim() == "1234") {
            window.location.href = "student_Dashboard.html";
        }
        else {
            errorMessage.textContent = "Invalid username or password. Please try again.";
        }
    });
}

else if (window.location.pathname.endsWith("guidance_Login.html")) {
    const guidanceLoginForm = document.getElementById('guidanceLoginForm');
    guidanceLoginForm.addEventListener('submit', function(event){
        event.preventDefault(); // Prevent form submission by the browser
        const GuidanceUsernameInput = document.getElementById('guidanceUsername');
        const GuidancePasswordInput = document.getElementById('guidancePassword');
        const GuidanceErrorMessage = document.getElementById('guidanceErrorMessage');

        if (GuidanceUsernameInput.value.trim() == "Brock" && GuidancePasswordInput.value.trim() == "5678") {
            window.location.href = "guidance_Dashboard.html";
        }
        else {
            GuidanceErrorMessage.textContent = "Invalid username or password. Please try again.";
        }
    });
}

