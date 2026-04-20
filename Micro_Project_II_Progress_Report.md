# MICRO PROJECT-II PROGRESS REPORT

## PROJECT TITLE: DESIGN AND DEVELOPMENT OF EMERGENCY SOS SAFETY APPLICATION

**Session:** Jan–Jun 2026  
**Semester:** B.Tech 2nd Semester  
**Branch:** Computer Science & Engineering  

---

### 1. TITLE PAGE

**PROJECT REPORT ON**  
**DESIGN AND DEVELOPMENT OF EMERGENCY SOS SAFETY APPLICATION**

**SUBMITTED BY:**  
[Student Name]  
Roll No: [Your Roll Number]  
B.Tech 2nd Semester, CSE  

**UNDER THE GUIDANCE OF:**  
[Faculty Guide Name]  
Department of Computer Science & Engineering  

[College Name/Logo]  
**Session: Jan–Jun 2026**

---

### 2. DECLARATION

I hereby declare that the micro project entitled **"Design and Development of Emergency SOS Safety Application"** is an authentic record of my own work as a requirement of Micro Project-II for the degree of B.Tech (Computer Science & Engineering) during the session Jan–Jun 2026.

This project work has been carried out under the supervision of [Faculty Guide Name]. The results and implementation details presented in this report are based on the work conducted during the first half of the semester. This report represents the transition from theoretical planning to the development of a functional frontend prototype. I have ensured that all sources of information and data used in this report have been appropriately cited and acknowledged in the references section.

**Date:** February 24, 2026  
**Place:** [City Name]

**[Student Name]**

---

### 3. ABSTRACT

In the contemporary world, personal safety has become an increasingly critical concern for various demographics, particularly students, solo travelers, and daily commuters. The "Emergency SOS Safety Application" is designed to provide a rapid, reliable, and user-friendly digital solution for individuals in distress. The primary philosophy behind this project is to minimize the "time-to-alert"—the critical window between the onset of an emergency and the notification of help.

This progress report outlines the comprehensive development stages completed during the initial phase of the project (Minor-I). The report details the transition from initial requirement analysis to the structural implementation of a functional frontend prototype. Key milestones achieved include the finalization of a robust problem statement, identification of high-risk target users, completion of UI/UX design architectures, and the implementation of core frontend features using HTML5, CSS3, and JavaScript.

A significant technical achievement documented here is the integration of the Web Geolocation API, which facilitates real-time location fetching within a controlled testing environment. The application utilizes a mobile-first responsive design strategy to ensure accessibility across a wide range of devices. This report serves as a formal documentation of the project's current status as a functioning frontend prototype, providing a clear roadmap for the upcoming backend integration, database deployment, and comprehensive system testing phases. The success of the current phase ensures that the fundamental user interface and client-side logic are ready for full-scale integration with server-side components.

---

### 4. TABLE OF CONTENTS

1. **Introduction** ........................................................................ 5
    1.1. Background of Personal Safety Apps
    1.2. Problem Identification
2. **Objective** ............................................................................ 7
    2.1. Primary Goals
    2.2. Technical Objectives
3. **Workflow** ............................................................................. 8
    3.1. General Application Architecture
    3.2. User Journey Mapping
    3.3. Trigger Logic Flow
4. **Software Requirements** ....................................................... 10
    4.1. Development Environment
    4.2. Language and Framework Specifications
5. **Progress** .............................................................................. 12
    5.1. Requirement Analysis & Target Audience
    5.2. UI/UX Design Philosophy
    5.3. Frontend Implementation Details
    5.4. Geolocation and Event Handling
    5.5. Backend Schema Planning
6. **Conclusion** ........................................................................... 15
7. **References** ........................................................................... 16

---

### 5. INTRODUCTION

#### 1.1 Background of Personal Safety Apps

The rapid advancement of mobile technology and ubiquitous internet connectivity has revolutionized how we approach personal security. In emergencies, whether medical, criminal, or accidental, the speed of communication is the most critical variable. Traditional emergency response paradigms often rely on manual dialing (e.g., dialing 100 or 911), which can be impossible in high-stress situations where a user might be physically restrained, injured, or in a state of panic. The "Emergency SOS Safety Application" is conceptualized as a "Digital Safety Companion" that bridges the gap between the moment of crisis and the arrival of assistance.

Personal safety applications have evolved from simple "panic buttons" to sophisticated systems capable of real-time monitoring. However, many current solutions are platform-dependent (iOS or Android only) or require expensive proprietary hardware. Our project focuses on a web-based, highly responsive application that offers the flexibility of a website with the functionality of a native app. This approach ensures that any user with a smartphone and a browser can access life-saving features without the friction of downloading large app packages during an emergency.

#### 1.2 Problem Identification

During the initial research phase, a significant problem was identified: most people carry smartphones, yet they lack a streamlined method to broadcast their precise location to multiple trusted contacts simultaneously. Manual location sharing via messaging apps is too slow and requires too many interactions with the device. Furthermore, students and commuters often find themselves in unfamiliar territories where they cannot provide a verbal description of their surroundings to emergency services.

The core problem we are solving is the "Contact-Response Delay." By centralizing emergency triggers into a single, prominent interface, we eliminate the need for navigating complex menus. This project addresses the fundamental human need for a dependable safety tool that is accessible, free to use, and technically robust.

---

### 6. OBJECTIVE

#### 2.1 Primary Goals

The overarching goal of this project is to design and develop a robust, high-performance Emergency SOS application that simplifies the process of seeking help during critical situations. We aim to create a system that functions as a reliable fail-safe for users.

#### 2.2 Technical Objectives

The specific technical objectives achieved during this progress period include:

1. **Developing an Intuitive User Interface:** Creating a design that is clean, professional, and easy to navigate. The objective was to use high-contrast colors and large touch targets to ensure the app is usable even when a user's hands are shaking or in low-light environments.
2. **Implementing One-Tap Emergency Trigger:** Ensuring that the primary function—the SOS alert—is the most reachable element of the application. This involves optimizing the DOM structure for speed.
3. **Real-Time Geolocation Integration:** Utilizing the GPS capabilities of modern devices to fetch latitude and longitude coordinates with high precision.
4. **Responsive Design Architecture:** Implementing a CSS framework that adapts to various screen sizes, from small-screen budget smartphones to high-resolution tablets.
5. **Data Persistence Planning:** Designing the initial schema for a NoSQL database (MongoDB) to handle thousands of users and their associated emergency contacts securely.

---

### 7. WORKFLOW

#### 3.1 General Application Architecture

The workflow of the "Emergency SOS Safety Application" is designed to be linear, minimizing cognitive load for the user. The architecture follows the Client-Server model, although current progress is primarily focused on the Client-side (Frontend) capabilities.

#### 3.2 User Journey Mapping

The user journey begins with the **Registration Phase**. In this stage, the user provides their name, phone number, and importantly, adds their "Circle of Trust"—a list of emergency contacts. These contacts are stored in the application state and will eventually be fetched from the database.

Once registered, the user enters the **Monitoring State (Dashboard)**. The dashboard is the idle state of the application where the user has a visual overview of their safety status. From here, they can update contacts, view their location on a map, or access history logs.

#### 3.3 Trigger Logic Flow

The most complex part of the workflow is the **Activation Phase**. When the user taps the SOS button, the following sequential logic is executed:

1. **State Transition:** The UI immediately changes to an "Active SOS" state to give the user visual feedback.
2. **Location Acquisition:** An asynchronous call is made to the `navigator.geolocation` object. The success callback fetches the current `position.coords` object.
3. **Alert Construction:** A string is formatted containing the user's name, the nature of the emergency, and a pre-generated Google Maps URL (e.g., `https://www.google.com/maps?q=lat,lng`).
4. **Notification Dispatch (Prototype):** Currently, the prototype displays the generated alert on a "Success" screen. In the final version, this string will be sent to the backend via an API POST request to be dispatched via SMS/Push notifications.

---

### 8. SOFTWARE REQUIREMENTS

To ensure a successful development cycle and optimal performance, the following technical requirements were established and adhered to during the implementation phase:

#### 4.1 Development Environment

* **Operating System:** Windows 10/11 with Node.js environment.
* **Integrated Development Environment (IDE):** Visual Studio Code, chosen for its extensive extension ecosystem and integrated terminal support.
* **Version Control:** Git, with remote repositories managed on GitHub for collaborative development and historical tracking of code changes.

#### 4.2 Language and Framework Specifications

* **HTML5 (HyperText Markup Language):** Used for structuring the application. Semantic elements like `<header>`, `<main>`, `<section>`, and `<button>` were used to ensure accessibility and SEO readiness.
* **CSS3 (Cascading Style Sheets):** Employed for the visual layer. We utilized modern CSS properties such as `backdrop-filter` for glassmorphism effects and `flexbox` for centering the SOS button. Responsive design was achieved through media queries targeting typical smartphone widths (360px to 480px).
* **JavaScript (ES6+):** The engine of the application. We utilized Arrow functions, Templates literals, and the Fetch API. JavaScript handles the logic for switching between "Safe" and "Emergency" states.
* **React.js (Frontend Library):** Although the structure is HTML/CSS, the application is organized using React components to ensure modularity and ease of maintenance.
* **React Router Dom:** Used for single-page application (SPA) navigation, allowing for smooth transitions between pages without reloading.

---

### 9. PROGRESS

The progress made during the Jan–Jun 2026 session has been systematic, moving from conceptualization to a functional prototype. The following detailed milestones have been successfully completed:

#### 5.1 Requirement Analysis & Target Audience

Extensive research was conducted to identify the core needs of our target users—students and daily commuters. We found that users prioritize simplicity over features. Consequently, we removed non-essential features like "chatting" or "social sharing" to focus purely on safety alerts. The target audience was narrowed down to individuals who travel alone during late hours or use public transport in metropolitan areas.

#### 5.2 UI/UX Design Philosophy

The UI design was completed with a "Panic-Resistant" philosophy. This means:

* **Minimalist Color Palette:** Using Deep Red (#FF0000) for Danger and Emerald Green (#50C878) for Safety.
* **Prominent Button:** The SOS button is circular, centered, and spans at least 40% of the screen width to ensure it cannot be missed.
* **Navigation:** A bottom navigation bar was implemented for easy thumb access on mobile devices.
The designs were mocked up and then translated into high-quality HTML and CSS code.

#### 5.3 Frontend Implementation Details

All primary pages of the prototype are now functional:

* **Home Page:** Displays the user's status and the emergency trigger.
* **Login/Register Pages:** Fully stylized with validation logic for email and phone numbers.
* **Emergency Contact Page:** A dynamic list where users can input names and numbers.
* **Dashboard Layout:** A responsive sidebar and main content area for managing account settings.
The implementation uses custom CSS for a premium, glass-morphic feel that makes the app look state-of-the-art.

#### 5.4 Geolocation and Event Handling

The "Alert Mechanism" is the core achievement of this phase. We have successfully implemented a JavaScript handler for the SOS button. When clicked, it correctly requests permission from the user to access location data. Upon approval, it fetches precise latitude and longitude coordinates. This data is currently logged to the console and displayed on a "Success" page to demonstrate the proof of concept. The template for the alert message (e.g., "EMERGENCY: [User] needs help at [Location]") has been finalized.

#### 5.5 Backend Schema Planning

While the current work is a frontend prototype, we have completed the planning for the backend. We have designed the data schemas for **User Profiles** (Name, Email, Password, Home Address) and **Contact Lists** (Name, Phone, Priority Level). This planning ensures that the transition to the full-stack phase will be seamless.

---

### 10. CONCLUSION

The "Emergency SOS Safety Application" project has reached its first major milestone on schedule. As of February 24, 2026, we have successfully developed a fully functional frontend prototype. This prototype effectively demonstrates the user flow from registration to the triggering of a geolocation-based emergency alert.

The progress achieved so far confirms that a web-based approach is viable and highly effective for emergency services. We have validated the core technical assumption—that modern browser APIs can provide accurate location data sufficient for emergency response. The UI/UX is polished, professional, and optimized for mobile users.

It is important to note that while the application currently operates as a standalone frontend unit, the groundwork for backend integration is complete. The next phase of development will focus on live database integration, SMS API implementation (such as Twilio), and end-to-end encryption of user data. This progress report serves as a testament to the successful completion of the "Design and Implementation" phase of the B.Tech 2nd Semester Micro Project-II.

---

### 11. REFERENCES

1. *MDN Web Docs: Using the Geolocation API.* [Online]. Available: <https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API> (Accessed: Feb 2026).
2. *React Documentation: Thinking in React.* [Online]. Available: <https://react.dev/learn/thinking-in-react>.
3. *W3Schools: Responsive Web Design - Introduction.* [Online]. Available: <https://www.w3schools.com/css/css_rwd_intro.asp>.
4. *Department of CSE: Guidelines for Micro Project-II, Session 2026.* [Internal Document].
5. *Stack Overflow: Asynchronous Javascript and Fetching Coordinates.* [Online].
6. *Google Fonts API: Inter and Roboto Typography.* [Online].

---
**End of Progress Report**
