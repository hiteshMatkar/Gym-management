# 🏋️‍♂️ Gym Management System

A complete web-based system to help gym owners manage members, digital billing, diet plans, and a supplement store. Built using HTML, CSS, JavaScript, and Firebase.

---

## 📌 Features

### 👨‍💼 Admin
- Login system with authentication
- Add/Delete gym members
- Create bills with timestamp
- Upload diet plans (cutting, bulking, general)
- Add supplement product listings
- Secure dashboard redirection after login

### 🧍‍♂️ Member
- View bills by unique Member ID
- View shared diet plans
- View supplement listings (optional)
- Print receipts directly

---

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Modular)
- **Backend**: Firebase Firestore (NoSQL)
- **Authentication**: Firebase Auth
- **Hosting**: Local Live Server (or Firebase Hosting / GitHub Pages)

---

## 🔐 Firebase Firestore Structure

Gym_management-system/
│
├── Homepage.html             
├── admin-login.html            
├── Admin Dashboard.html         
├── admin-add-diet.html          
├── admin-add-member.html        
├── admin-add-supplement.html
├── admin-create-bill.html
├── admin-delete-member.html
├── member-bill-lookup.html
├── member-bill-result.html
├── supplements.html
├── diet-plan.html
│
├── Gym_management.css 
│
├── admin.js
├── member.js
├── firebase-config.js
│
└── README.md

---


## 🎥 Project Demo

🎥 [Click here to watch the demo video](https://drive.google.com/file/d/1GdmllJENTgEhRKYd_5nQvNWsZ6lCInSU/view?usp=sharing)

---

## 🔧 Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/gym-management-system.git
cd gym-management-system

2. Open in VS Code
Use Live Server to preview.

3. Firebase Setup
Create a Firebase project
Enable Firestore Database
Enable Email/Password Authentication
Replace config in firebase-config.js with your project credentials

4. Firestore Rules (Development Mode)
js
Copy
Edit
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}

🔗 Pages & Navigation

Page                    	Description
index.html	                Home page with login links
admin-login.html	        Admin login
Admin Dashboard.html	    Admin dashboard
admin-add-member.html	    Add new member
admin-create-bill.html  	Create bills
admin-delete-member.html	Remove member
admin-diet-plan.html     	Add new diet plans
diet-plan.html           	Members view shared diet plans
member-bill-search.html	    Search bills using Member ID
member-bill-result.html	    Display bill history and details


✅ Best Practices Followed
Modular JavaScript code

Firebase Firestore used securely

Responsive CSS layout

Clean UI with basic animations

Live print option for bills

GitHub repository (public)

✍️ Author
Hitesh Matkar
📧 Email me - hiteshmatkar2002@gmail.com

---

## 📃 License

This project is licensed for educational and personal use.



