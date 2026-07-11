const API_URL = 'http://localhost:8080/api/passwords';

document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('password-form');
    const generateBtn = document.getElementById('generate-btn');
    const passwordInput = document.getElementById('password');

    // 1. Load data from DB immediately
    loadPasswords();

    // 2. Password Generator Logic
    generateBtn.addEventListener('click', () => {
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
        let generatedPassword = "";
        for (let i = 0; i < 16; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            generatedPassword += charset.charAt(randomIndex);
        }

        // Put the password in the input field and show it
        passwordInput.value = generatedPassword;
        passwordInput.type = "text";

        console.log("Password generated: " + generatedPassword);
    });

    // 3. Save Logic (The "Glue" to your Spring Boot Backend)
    passwordForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const entry = {
            website: document.getElementById('website').value,
            username: document.getElementById('username').value,
            password: passwordInput.value
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(entry)
            });

            if (response.ok) {
                alert("Saved to MySQL!");
                passwordForm.reset();
                passwordInput.type = "password"; // Hide the next one by default
                loadPasswords(); // Refresh the table
            } else {
                alert("Backend is there, but it rejected the data. Check your Java console.");
            }
        } catch (err) {
            console.error("Connection failed. Is Spring Boot running?", err);
            alert("Could not connect to the backend server.");
        }
    });
});

// 4. Fetch and Display function
async function loadPasswords() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const tableBody = document.getElementById('password-table-body');
        tableBody.innerHTML = data.map(item => `
            <tr>
                <td>${item.website}</td>
                <td>${item.username}</td>
                <td><code>${item.password}</code></td>
                <td><button onclick="deleteEntry(${item.id})" class="delete-btn">Delete</button></td>
            </tr>
        `).join('');
    } catch (err) {
        console.log("Table refresh failed:", err);
    }
}

// 5. Delete function
async function deleteEntry(id) {
    if(confirm("Delete this entry?")) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        loadPasswords();
    }
}