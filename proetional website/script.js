function saveToFile() {
  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields!");
    return;
  }

  let now = new Date();
  let timestamp = now.toLocaleString();

  let data = `--- Contact Form Data ---\nTime: ${timestamp}\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n`;

  let blob = new Blob([data], { type: 'text/plain' });

  let link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'contact-data.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert("Your message has been saved as a file!");
}
