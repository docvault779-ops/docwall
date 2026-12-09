# DocVault – Setup Guide for Tanav

DocVault is our college assignment portal. Students see and submit assignments on one site,
teachers manage everything on another. The code lives in a public GitHub repository, so no
GitHub account or invitation is needed to use it:

    https://github.com/docvault779-ops/docwall

This guide has four parts. Parts 1 to 3 are the real setup; Part 4 is an optional free online demo.

---

## Part 1 – Get the code (one time)

Open https://github.com/docvault779-ops/docwall in any browser.

* **Easiest:** click the green **Code** button, then **Download ZIP**, and unzip it. You get a
  `docwall` folder containing `server.py`, `Start DocVault.bat` and the `public` folder.
* **With Git** (lets you pull updates later): `git clone https://github.com/docvault779-ops/docwall.git`

---

## Part 2 – Run it on your laptop

**Windows (one click, no Part 1 needed):** open
[Install-DocVault.bat](https://github.com/docvault779-ops/docwall/blob/main/Install-DocVault.bat), click the
**download** icon at the top right of the file (next to "Raw"), then double-click the downloaded
file. A black window shows the progress: it checks for Python 3 and installs it silently if missing,
downloads DocVault, puts a **DocVault** icon on the desktop and opens the teacher portal.

* If a blue "Windows protected your PC" box appears, click **More info**, then **Run anyway**.
  It appears because the file was downloaded from the internet, not because anything is wrong.
* If Windows asks whether to allow Python through the firewall, click **Allow**, otherwise
  other laptops cannot reach the portals.
* From then on, double-click the **DocVault** icon on the desktop to start it. A black window
  stays open while the portals run; close it to stop.
* Run the installer again any time to update to the latest code. Assignments and accounts are kept.

**Mac / Linux:** you need Python 3.10 or newer (Mac: usually already there, check with
`python3 --version`; Linux: `sudo apt install python3`). Then open Terminal and run:

    cd docwall
    python3 server.py

The server prints two addresses:

    Student portal : http://localhost:8080
    Teacher portal : http://localhost:8081

The terminal also prints the **teacher access code**, which is `DV-TEACHER-2026` on a fresh
install. Open the teacher portal, choose **Create a teacher account**, enter your email, that code
and a password, and you are in. Change the code under **Settings** before students hear of it. The portal starts empty: create an assignment, then open **Student view** to see
it the way a student would.

Stop the server with Ctrl+C.

---

## Part 2b – Use a department Windows PC as the server (on 9:00 to 17:00)

DocVault does not need to run day and night. A PC that is switched on in the morning and off
in the evening works, as long as students use it on the college network during those hours.

1. On that PC, run the one-click installer from Part 2.
2. When it asks **where to store assignments**, type a folder on the big storage drive,
   for example `D:\DocVault-data`.
3. When it asks **"Is this the department server PC?"**, press Enter. DocVault then starts by
   itself every time the PC is switched on and someone signs in.
4. Click **Allow** when Windows asks about the firewall.
5. The black window shows the address for other computers, for example
   `students http://192.168.1.20:8080`. Ask IT to reserve that IP for the PC so the address
   stays the same every day, then share it with students.
6. In **Settings**, check the **Server hours** match when the PC is on (default 09:00-17:00).

Switching the PC off in the evening is safe: everything is saved as it happens, and each
morning DocVault checks the database and keeps a dated copy in the data folder's `backups`.
Set deadlines within server hours; DocVault suggests the closing time and warns otherwise.

**HTTPS (optional, needs IT).** Ask IT for a name such as `docvault.college.edu` pointing to the
PC and a certificate for it as two PEM files. Save them as `cert.pem` and `key.pem` in a `certs`
folder inside the data folder (for example `D:\DocVault-data\certs\`) and restart DocVault.
The links become `https://docvault.college.edu:8080` (students) and `:8081` (teachers); old
`http://` links redirect automatically. The README section "HTTPS on the department PC" has the
details.

---

## Part 3 – Deploy on the college server

Ask the IT department for: SSH access to a Linux server, whether you have `sudo`, that
`python3 --version` is 3.10 or newer, and two hostnames (or an IP) for the student and teacher
portals. Then:

1. Copy the code to the server:

       sudo git clone https://github.com/docvault779-ops/docwall.git /opt/docwall

2. Create the data folder (this is the only thing that needs backing up):

       sudo mkdir -p /var/lib/docwall && sudo chown www-data:www-data /var/lib/docwall

3. Optionally open `/opt/docwall/deploy/docwall.service` and set `DOCWALL_TEACHER_CODE` to a
   code of your choice (otherwise the default `DV-TEACHER-2026` is used). Then install and start it:

       sudo cp /opt/docwall/deploy/docwall.service /etc/systemd/system/
       sudo systemctl daemon-reload
       sudo systemctl enable --now docwall
       sudo systemctl status docwall

   Students can now use `http://<server-ip>:8080`, teachers `http://<server-ip>:8081`.

4. Optional, recommended: give each portal a proper address with Nginx. Edit the two
   `server_name` lines in `/opt/docwall/deploy/nginx-docwall.conf`, then:

       sudo cp /opt/docwall/deploy/nginx-docwall.conf /etc/nginx/sites-available/docwall
       sudo ln -s /etc/nginx/sites-available/docwall /etc/nginx/sites-enabled/
       sudo nginx -t && sudo systemctl reload nginx

   For HTTPS run `sudo certbot --nginx` and set `DOCWALL_SECURE_COOKIE=1` in the service file.

5. First login: open the teacher address, choose **Create a teacher account** and use the
   teacher access code (`DV-TEACHER-2026` unless you changed it in the service file; it is also
   printed by `sudo journalctl -u docwall | grep "access code"`). Then change the code and set the
   accepted email domain under **Settings**, share the new code with the other teachers, and share
   the student address with students.

Updating later, after either of us pushes a change:

    cd /opt/docwall && sudo git pull && sudo systemctl restart docwall

No sudo? Run `python3 server.py` inside `tmux` or `screen` with `DOCWALL_DATA` pointing to a
folder you own. Windows server? Install Python and double-click `Start DocVault.bat`.

---

## Part 4 – Put a prototype online for free (to show it around)

Netlify cannot run DocVault: it only serves fixed files, and DocVault is a running program with
a database and uploads. Use **Render** instead; it is free and starts the app from GitHub:

1. Open https://render.com/deploy?repo=https://github.com/docvault779-ops/docwall and sign in
   (GitHub login or email).
2. Click **Apply**. Wait a minute or two for the first deploy.
3. Open the address Render gives you (something like `https://docvault.onrender.com`).
   The front page offers **Student** and **Teacher**; teachers sign up with the access code
   `DV-TEACHER-2026` and should change it under Settings.

Only for showing the prototype: on the free plan everything is wiped whenever Render restarts
or redeploys the app, and after 15 idle minutes the first visit takes about a minute to wake up.
The college's own copy should run on the college server (Part 3), where data is kept.

---

## How people join DocVault

* **Students**: open the student portal → **Request a student account** → enter a Gmail address,
  their student ID / roll number and a password. A teacher approves the request (checking the
  ID and adding the name and class). Until then the
  student cannot sign in.
* **Teachers**: open the teacher portal → **Create a teacher account** → enter a Gmail address,
  the teacher access code and a password. The account works immediately; nobody approves it.
* While a teacher is signed in, new student requests pop up as an invite card with an **Approve** button.
* Teachers can see or change the access code, close sign-ups or change the accepted email
  domain under **Settings**.

Full details, every setting and the API are in `README.md` in the repository.
