# COMPLETE AWS EC2 BLOG DEPLOYMENT (WSL + EC2 + MongoDB) 🚀

Your project:

```txt id="8m2qpe"
blog-post/
 ├── backend/
 │    ├── server.js
 │    ├── package.json
 │    ├── models/
 │    └── routes/
 │
 ├── frontend/
 │    ├── index.html
 │    ├── style.css
 │    └── script.js
```

Goal:

```txt id="2x7mkw"
Deploy full-stack blog app on AWS EC2
using WSL Ubuntu terminal
```

---

# PART 1 — CREATE EC2 INSTANCE

---

# STEP 1 — OPEN AWS

Open:

[AWS Console](https://aws.amazon.com/console/?utm_source=chatgpt.com)

Search:

```txt id="6v1qzr"
EC2
```

---

# STEP 2 — LAUNCH INSTANCE

Click:

```txt id="5n8mqp"
Launch Instance
```

---

# STEP 3 — CONFIGURE INSTANCE

## Name

```txt id="7m2qwe"
blog-server
```

---

## OS

Choose:

```txt id="4x8mra"
Ubuntu
```

---

## Instance Type

```txt id="1v5mqp"
t2.micro
```

(Free tier)

---

# STEP 4 — CREATE KEY PAIR

Click:

```txt id="9n2qke"
Create new key pair
```

Name:

```txt id="6p8mwr"
my-blog-key
```

Type:

```txt id="2q7mxe"
.pem
```

Download file.

---

# STEP 5 — SECURITY GROUP

Allow these ports:

| Type       | Port |
| ---------- | ---- |
| SSH        | 22   |
| HTTP       | 80   |
| HTTPS      | 443  |
| Custom TCP | 5000 |

Source:

```txt id="5v1kqp"
Anywhere-IPv4
```

---

# STEP 6 — LAUNCH INSTANCE

Click:

```txt id="8m4qzr"
Launch Instance
```

---

# STEP 7 — COPY PUBLIC IP

Example:

```txt id="4n9mpe"
13.62.101.117
```

---

# PART 2 — OPEN WSL UBUNTU

---

# STEP 8 — OPEN UBUNTU

Windows search:

```txt id="7q2mwr"
Ubuntu
```

Open it.

---

# STEP 9 — FIND WINDOWS USERNAME

Run:

```bash id="1m6qke"
ls /mnt/c/Users
```

Example output:

```txt id="5x8mqp"
All Users
Public
Swarit G. Patil
```

Your username folder:

```txt id="9v3mra"
Swarit G. Patil
```

---

# STEP 10 — COPY PEM FILE TO WSL

Run:

```bash id="2w7mxe"
cp "/mnt/c/Users/Swarit G. Patil/Downloads/my-blog-key.pem" ~/
```

---

# STEP 11 — GIVE PEM PERMISSION

Run:

```bash id="6n1qzr"
chmod 400 ~/my-blog-key.pem
```

---

# PART 3 — CONNECT EC2

---

# STEP 12 — SSH CONNECT

Run:

```bash id="8p4mkw"
ssh -i ~/my-blog-key.pem ubuntu@13.62.101.117
```

First time:

```txt id="4v9mpe"
yes
```

type karo.

Connected ✅

---

# PART 4 — INSTALL SOFTWARE

---

# STEP 13 — UPDATE SERVER

Run:

```bash id="6x7mqp"
sudo apt update
```

---

# STEP 14 — INSTALL NODE + NPM

Run:

```bash id="7m4qpe"
sudo apt install nodejs npm -y
```

Check:

```bash id="2v8mwr"
node -v
npm -v
```

---

# STEP 15 — INSTALL GIT

Run:

```bash id="5n1qke"
sudo apt install git -y
```

---

# PART 5 — CLONE PROJECT

---

# STEP 16 — CLONE GITHUB REPO

Run:

```bash id="8m1qwe"
git clone https://github.com/PurvaLenekar/Blog-posts.git
```

---

# STEP 17 — GO TO BACKEND

Run:

```bash id="4v7mqp"
cd Blog-posts/backend
```

---

# STEP 18 — INSTALL DEPENDENCIES

Run:

```bash id="7n2mke"
npm install
```

---

# PART 6 — ENVIRONMENT VARIABLES

---

# STEP 19 — CREATE .env FILE

Run:

```bash id="5x9qwr"
nano .env
```

Paste:

```env id="2p4mzx"
MONGO_URI=mongodb+srv://complete-backend:t1clO0Cf45PqS3Y1@cluster0.q5hy2cq.mongodb.net/blogsDB?retryWrites=true&w=majority

PORT=5000
```

Save:

```txt id="9v1qpe"
CTRL + O
ENTER
CTRL + X
```

---

# PART 7 — FIX SERVER LISTEN

---

# STEP 20 — EDIT server.js

Run:

```bash id="6m8qwr"
nano server.js
```

Find:

```js id="1x5mqp"
app.listen(PORT, () =>
```

Replace with:

```js id="8p2qke"
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
```

Save:

```txt id="4n7mwr"
CTRL + O
ENTER
CTRL + X
```

---

# PART 8 — START BACKEND

---

# STEP 21 — RUN SERVER

Run:

```bash id="7v1qpe"
node server.js
```

Output:

```txt id="5m8qwr"
Server running on port 5000
MongoDB Connected
```

---

# STEP 22 — TEST BACKEND

Browser:

```txt id="8m2qpe"
http://13.62.101.117:5000/api/posts
```

Should show JSON.

---

# PART 9 — KEEP SERVER RUNNING

---

# STEP 23 — OPEN NEW UBUNTU TERMINAL

Search:

```txt id="2x7mkw"
Ubuntu
```

Reconnect:

```bash id="6v1qzr"
ssh -i ~/my-blog-key.pem ubuntu@13.62.101.117
```

---

# STEP 24 — INSTALL PM2

Run:

```bash id="5n8mqp"
sudo npm install pm2 -g
```

---

# STEP 25 — START PM2

Run:

```bash id="7m2qwe"
cd Blog-posts/backend
pm2 start server.js --name backend
```

Check:

```bash id="4x8mra"
pm2 list
```

Status:

```txt id="1v5mqp"
online
```

---

# STEP 26 — SAVE PM2

Run:

```bash id="9n2qke"
pm2 save
```

Then:

```bash id="6p8mwr"
pm2 startup
```

Copy generated command and run it.

---

# PART 10 — FRONTEND DEPLOY

---

# STEP 27 — INSTALL NGINX

Run:

```bash id="2q7mxe"
sudo apt install nginx -y
```

---

# STEP 28 — START NGINX

Run:

```bash id="5v1kqp"
sudo systemctl start nginx
sudo systemctl enable nginx
```

---

# STEP 29 — GO FRONTEND

Run:

```bash id="8m4qzr"
cd ~/Blog-posts/frontend
```

---

# STEP 30 — UPDATE API URL

Run:

```bash id="4n9mpe"
nano script.js
```

Replace:

```js id="7q2mwr"
const API_URL = "http://localhost:5000/api/posts";
```

with:

```js id="1m6qke"
const API_URL = "http://13.62.101.117:5000/api/posts";
```

Save:

```txt id="5x8mqp"
CTRL + O
ENTER
CTRL + X
```

---

# STEP 31 — COPY FRONTEND FILES

Run:

```bash id="9v3mra"
sudo cp * /var/www/html/
```

---

# STEP 32 — RESTART NGINX

Run:

```bash id="2w7mxe"
sudo systemctl restart nginx
```

---

# FINAL OUTPUT 🎉

## Frontend

```txt id="6n1qzr"
http://13.62.101.117
```

---

## Backend

```txt id="8p4mkw"
http://13.62.101.117:5000/api/posts
```

---

# FINAL AWS PORTS REQUIRED

| Port | Purpose     |
| ---- | ----------- |
| 22   | SSH         |
| 80   | Website     |
| 443  | HTTPS       |
| 5000 | Backend API |
