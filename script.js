let userData = JSON.parse(localStorage.getItem("focusFlow_User")) || null;
let userTasks = JSON.parse(localStorage.getItem("myFocusTasks")) || {
    ogren: [{text: "Matematik Çöz", link: ""}],
    beslen: [{text: "Su İç", link: ""}],
    eglen: [{text: "Müzik Dinle", link: ""}]
};
let currentMode = "ogren";

window.onload = () => { 
    if (!userData) {
        document.getElementById('welcome-screen').classList.remove('hidden');
    } else {
        startApp();
    }
};

function saveUserInfo() {
    const name = document.getElementById('user-name').value;
    const grade = document.getElementById('user-grade').value;
    const weak = document.getElementById('user-weak-topics').value;
    if (name && grade) {
        userData = { name, grade, weak };
        localStorage.setItem("focusFlow_User", JSON.stringify(userData));
        document.getElementById('welcome-screen').classList.add('hidden');
        startApp();
    }
}

function startApp() {
    document.getElementById('main-app').classList.remove('hidden');
    document.getElementById('user-greeting').innerText = `Selam ${userData.name}! ${userData.grade}. Sınıf modun hazır.`;
    document.getElementById('weak-edit-input').value = userData.weak || "";
    listele();
}

function toggleWeakPanel() {
    document.getElementById('weak-panel').classList.toggle('hidden');
}

function saveWeakTopics() {
    const newWeak = document.getElementById('weak-edit-input').value;
    userData.weak = newWeak;
    localStorage.setItem("focusFlow_User", JSON.stringify(userData));
    toggleWeakPanel();
}

document.getElementById('main-trigger').addEventListener('click', function() {
    const tasks = userTasks[currentMode];
    if (tasks.length === 0) return;
    
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    const taskText = randomTask.text;
    document.getElementById('suggestion-text').innerText = taskText;

    const actionBtn = document.getElementById('action-link');
    if (randomTask.link) { 
        actionBtn.href = randomTask.link; 
        actionBtn.classList.remove('hidden'); 
    } else { 
        actionBtn.classList.add('hidden'); 
    }
});

document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelector('.active').classList.remove('active');
        this.classList.add('active');
        currentMode = this.id.replace('btn-', '');
    });
});

function toggleSettings() { document.getElementById('customize-panel').classList.toggle('hidden'); }

function gorevEkle() {
    const tInput = document.getElementById('task-input');
    const lInput = document.getElementById('link-input');
    const cat = document.getElementById('category-select').value;
    if (tInput.value.trim() !== "") {
        userTasks[cat].push({ text: tInput.value.trim(), link: lInput.value.trim() });
        localStorage.setItem("myFocusTasks", JSON.stringify(userTasks));
        tInput.value = ""; lInput.value = "";
        listele();
    }
}

function listele() {
    const display = document.getElementById('task-list-display');
    display.innerHTML = "";
    for (let cat in userTasks) {
        userTasks[cat].forEach((task, index) => {
            display.innerHTML += `<div class="task-item"><span><b>[${cat.toUpperCase()}]</b> ${task.text}</span><button class="delete-btn" onclick="sil('${cat}', ${index})">SİL</button></div>`;
        });
    }
}

function sil(kategori, index) {
    userTasks[kategori].splice(index, 1);
    localStorage.setItem("myFocusTasks", JSON.stringify(userTasks));
    listele();
}