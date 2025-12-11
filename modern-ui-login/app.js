
const card = document.getElementById('card');
const nameContainer = document.getElementById('name-container');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const btnText = document.getElementById('btn-text');
const forgotPass = document.getElementById('forgot-pass');
const slider = document.getElementById('slider');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');

// --- 3D TILT EFFECT ---
document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// --- TAB SWITCHING LOGIC ---
function switchTab(tab) {
    if(tab === 'login') {
        // UI Changes
        slider.style.transform = 'translateX(0)';
        tabLogin.classList.replace('text-gray-400', 'text-white');
        tabRegister.classList.replace('text-white', 'text-gray-400');
        
        // Form Content
        nameContainer.classList.add('hidden', 'opacity-0', '-translate-y-4');
        forgotPass.classList.remove('hidden');
        
        title.innerText = "Welcome Back";
        subtitle.innerText = "Enter your credentials to access your account.";
        btnText.innerText = "Log In";
    } else {
        // UI Changes
        slider.style.transform = 'translateX(100%)';
        tabRegister.classList.replace('text-gray-400', 'text-white');
        tabLogin.classList.replace('text-white', 'text-gray-400');

        // Form Content
        nameContainer.classList.remove('hidden');
        // Small delay to allow display:block to apply before animating opacity
        setTimeout(() => {
            nameContainer.classList.remove('opacity-0', '-translate-y-4');
        }, 10);
        
        forgotPass.classList.add('hidden');
        
        title.innerText = "Create Account";
        subtitle.innerText = "Join the community today.";
        btnText.innerText = "Sign Up";
    }
}
