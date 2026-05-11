     const API_URL = 'http://localhost:3000';

const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const loginMessage = document.getElementById('login-message');

        try {

            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (data.auth) {

                // salva token
                localStorage.setItem('jwt-token', data.token);

                // redireciona
                window.location.href = '/grupo.html';

            } else {
                loginMessage.textContent = data.message;
            }

        } catch (error) {
            console.error(error);
            loginMessage.textContent = 'Erro no servidor';
        }
    });
}

async function verificarAcesso() {

    const token = localStorage.getItem('jwt-token');

    console.log('TOKEN SALVO:', token);

    if (!token) {
        console.log('NÃO EXISTE TOKEN');
        return;
    }

    try {

        const response = await fetch(`${API_URL}/verificar`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        console.log('STATUS:', response.status);

        const data = await response.json();

        console.log('RESPOSTA:', data);

        if (!response.ok) {

            console.log('TOKEN INVÁLIDO');

            localStorage.removeItem('jwt-token');

            // DESATIVA O REDIRECIONAMENTO
            // window.location.href = '/index.html';
        }

    } catch (error) {

        console.error('ERRO:', error);

        // window.location.href = '/index.html';
    }
}

const logoutButton = document.getElementById('logout-button');

if (logoutButton) {

    logoutButton.addEventListener('click', () => {

        localStorage.removeItem('jwt-token');

        window.location.href = '/index.html';
    });
}