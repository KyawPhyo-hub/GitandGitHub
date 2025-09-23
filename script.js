const tips = [
    "git init initializes a new Git repository.",
    "git clone <repo-url> copies a remote repository locally.",
    "git status shows staged and unstaged changes.",
    "Use git add . to stage parts of a file interactively.",
    "git commit --m <commitname> lets you change the last commit.",
    ];
    
    
    const tipEl = document.getElementById('tip');
    const btn = document.getElementById('tipBtn');
    
    
    btn.addEventListener('click', () => {
    const i = Math.floor(Math.random() * tips.length);
    tipEl.textContent = tips[i];
    });