# 🚀 Career Gateway - Placement Management Portal

A comprehensive, full-stack placement portal designed to streamline the on-campus recruitment process for both students and faculty.

## 🌟 Key Features

### For Students:
* **Secure Registration & Profile Creation:** Students can create personalized accounts and maintain detailed academic and personal profiles.
* **Job Application:** Apply for on-campus placement opportunities posted by faculty, with automatic eligibility checks.
* **Placement Notice Board:** A centralized location for all important placement-related announcements and updates.

### For Faculty/Admins:
* **Job Posting:** Easily post new job openings for companies visiting campus.
* **Student Profile Review:** Access and review detailed profiles of all registered students.
* **Eligibility & Placement Tracking:** Tools to manage application status, check student eligibility against job criteria, and mark students as placed.
* **Automated Email Communication:** Automatic email notifications are sent to students upon meeting eligibility criteria or being successfully placed.

## 💻 Technology Stack

* **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS/ES6+)
* **Backend & Database:** Google **Firebase** (Firestore, Authentication, Hosting)

## 🛠️ Setup and Installation

Follow these steps to get a local copy of the project up and running.

### Prerequisites

* A web browser (Chrome, Firefox, etc.)
* A Firebase Project and Configuration details (API Key, Auth Domain, etc.)

### Steps

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/YourUsername/Career-Gateway-Placement-Portal.git](https://github.com/YourUsername/Career-Gateway-Placement-Portal.git)
    cd Career-Gateway-Placement-Portal
    ```

2.  **Configure Firebase:**
    * Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    * Get your project's configuration object.
    * Update the configuration in the relevant JavaScript file (e.g., `js/firebaseConfig.js` or directly in a core script file) within the project structure.

    > **Note:** Ensure you have enabled **Firebase Authentication** (Email/Password) and **Firestore Database** in the Firebase Console. You'll also need to configure any necessary **Cloud Functions** or **Email Service** (like SendGrid or similar via Cloud Functions) for the automated mail feature.

3.  **Run Locally (Development):**
    You can open the main `index.html` file directly in your browser or use a simple local server extension (like Live Server in VS Code) for easier development.

4.  **Deployment:**
    The project is designed for deployment on **Firebase Hosting**.

    ```bash
    # Install Firebase CLI if you haven't already
    npm install -g firebase-tools
    # Log in to Firebase
    firebase login
    # Initialize the project (select Hosting and link it to your project)
    firebase init
    # Deploy
    firebase deploy
    ```

## 🤝 Contribution

Contributions are welcome! Feel free to open an issue or submit a pull request for improvements, bug fixes, or new features.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 👤 Contact

**[sanikachavan30]** - [sanikachavan559@gmail.com]
