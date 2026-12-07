const checkbox = document.getElementById('darkMode')

checkbox.addEventListener('change', (event) => {
    if (event.currentTarget.checked) {
        alert('checked');
    } else {
        alert('not checked');
    }
})
