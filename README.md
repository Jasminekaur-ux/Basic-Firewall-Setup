 Basic Firewall Setup 🔐

This is a beginner-friendly **Basic Firewall Setup (Interactive Demo)** built using HTML, CSS, and vanilla JavaScript.[page:1]  
Users can toggle services like HTTP, HTTPS, SSH, and FTP between **Allow** and **Block** and instantly see the effect on a simple **Internet → Firewall → My Computer** diagram.[page:1]

🌐 Live Demo: https://jasmine-kaur-basic-firewall-setup.vercel.app/[page:1]

---

 Features

- Interactive firewall diagram showing Internet, Firewall, and My Computer.
- Toggle switches for common services:
  - HTTP
  - HTTPS
  - SSH
  - FTP
- Instant visual feedback when a rule is changed (colors and connection state).
- Live summary text explaining what traffic is allowed or blocked.
- Beginner-friendly UI to help understand basic firewall concepts.

---

 Tech Stack

- HTML – Page structure and diagram layout.
- CSS – Styling, colors, and responsive design.
- JavaScript (Vanilla) – Interactive logic for toggles and live status updates.

---

 Getting Started

Follow these steps to run the project locally:

 1. Clone the repository

bash
git clone https://github.com/Jasminekaur-ux/Basic-Firewall-Setup.git


2. Navigate into the project folder

bash
cd Basic-Firewall-Setup


3. Open the app

You can simply open index.html in your browser:

- Option 1: Double-click index.html.
- Option 2 (VS Code + Live Server):

  - Open the folder in VS Code.
  - Right-click `index.html` → Open with Live Server.

The interactive firewall demo will load in your browser.

---

How It Works

- Each service (HTTP, HTTPS, SSH, FTP) has a toggle to Allow or Block traffic.
- When you change a toggle:
  - The visual path between Internet → Firewall → My Computer updates.
  - Colors or indicators show whether that service is currently allowed or blocked.
  - A summary text explains which services can reach your computer and which are blocked.
- This helps beginners understand how firewall rules affect incoming and outgoing network traffic.

---

 Folder Structure

bash
Basic-Firewall-Setup/
├── index.html    Main page and firewall diagram
├── style.css     Styling and layout of the UI
├── script.js     Toggle logic and dynamic updates


Learning Objectives

This project is great for:

- Understanding the basic idea of firewall rules (allow vs block).
- Visualizing how services like HTTP/HTTPS/SSH/FTP pass through a firewall.
- Practicing DOM manipulation and event handling in JavaScript.

---

Future Enhancements

Some ideas you could add later:

- Separate rules for incoming vs outgoing traffic.
- Tooltip descriptions for each protocol and port.
- Preset profiles (e.g., “Paranoid Mode”, “Web Server”, “Developer Mode”).
- Simple log panel showing recent allowed/blocked connection attempts.

---

Contributing

Contributions, issues, and feature suggestions are welcome!

1. Fork the repository.
2. Create a new branch (`feature/my-improvement`).
3. Commit your changes.
4. Open a pull request describing what you changed.

---

License

This project is intended for learning and educational purposes.  
You are free to use or modify it for your personal and academic projects.
```
