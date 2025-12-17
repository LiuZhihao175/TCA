document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.querySelector('#activityTable tbody');
    
    fetch('https://cdn.jsdelivr.net/gh/ljc91122/158258Exam@main/data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            data.users.forEach(user => {
                user.activities.forEach(activity => {
                    const row = document.createElement('tr');
                    
                    const nameCell = document.createElement('td');
                    nameCell.textContent = user.name;
                    
                    const loginCell = document.createElement('td');
                    loginCell.textContent = activity.loginTime;
                    
                    const pagesCell = document.createElement('td');
                    pagesCell.textContent = activity.pagesVisited.join(', ');
                    
                    const durationCell = document.createElement('td');
                    durationCell.textContent = activity.duration;
                    
                    row.appendChild(nameCell);
                    row.appendChild(loginCell);
                    row.appendChild(pagesCell);
                    row.appendChild(durationCell);
                    
                    tableBody.appendChild(row);
                });
            });
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            const row = document.createElement('tr');
            const errorCell = document.createElement('td');
            errorCell.colSpan = 4;
            errorCell.textContent = 'Failed to load data. Please try again later.';
            errorCell.style.color = 'red';
            errorCell.style.textAlign = 'center';
            errorCell.style.padding = '20px';
            row.appendChild(errorCell);
            tableBody.appendChild(row);
        });
});