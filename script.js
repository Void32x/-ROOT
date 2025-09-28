document.getElementById('attackForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const targetUrl = document.getElementById('targetUrl').value;
    const numRequests = document.getElementById('numRequests').value;

    fetch('/attack', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ target_url: targetUrl, num_requests: numRequests })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

document.getElementById('stopButton').addEventListener('click', function() {
    alert('Ataque parado!');
});