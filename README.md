# 🌐 Veeragaththippillai Maha Vidyalayam – Official Website

The official website of **Veeragaththippillai Maha Vidyalayam, Thondaimanaru**, developed to establish the school's digital presence and make important school information easily accessible to students, parents, teachers, and the general public.

🔗 **Live Website:** https://thondaimanaru-vmv.edu.lk/

---

## 📌 Project Overview

This project was developed as part of the **TRCSL Volunteering Programme**, with the objective of providing the school with a simple, accessible, and practical digital platform.

The website consists of seven main pages designed according to the school's requirements, focusing on straightforward navigation, essential information, and a responsive user experience.

The public-facing interface prioritises simplicity rather than unnecessary features, while a separate administrative dashboard provides the tools required to manage website content.

## ✨ Key Features

### 🌍 Public Website

- Seven main pages developed according to school requirements.
- Dedicated sections for school history, school song, academics, achievements, news, and events.
- Clean and user-friendly interface.
- Responsive design for desktop, tablet, and mobile devices.
- Simple navigation for users of all backgrounds.
- Dynamic school statistics.

### ⚙️ Administrative Dashboard

A dedicated dashboard that allows authorised administrators to manage website content.

**Content Management**
- Create, edit, publish, and delete website content.
- Category-based content management for News, Events, and Achievements.
- Three different post formats:
  - **Article Posts:** Detailed news, announcements, and achievements.
  - **Poster Posts:** Image-based event posters and announcements.
  - **Social Link Posts:** Links to external social media content.

**Additional Management Features**
- Student achievement and examination results management.
- Student details, index numbers, results, and photographs.
- Image and PDF uploads using Cloudinary.
- Secure media deletion through a Cloudflare Worker.
- Dynamic school statistics management.
- Protected administrator access using Firebase Authentication.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| CSS | Styling and responsive design |
| Firebase Authentication | Administrator authentication |
| Cloud Firestore | Database and content management |
| Cloudinary | Image and PDF storage |
| Cloudflare Workers | Secure media deletion |
| Cloudflare Pages | Website hosting and deployment |
| Vite | Development and build tooling |

## 🏗️ Application Architecture

The application uses a modern frontend and cloud-based backend architecture.

- **Frontend:** React application built with Vite.
- **Authentication:** Firebase Authentication for administrator access.
- **Database:** Cloud Firestore for website content and school statistics.
- **Media Storage:** Cloudinary for image and PDF management.
- **Serverless Operations:** Cloudflare Workers for secure media deletion.
- **Hosting:** Cloudflare Pages.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AtharshaJ/school-website.git
```

### 2. Navigate to the Project Directory

```bash
cd school-website
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Configure the required Firebase, Cloudinary, and Cloudflare Worker settings according to the project's configuration.

**Important:** Do not expose Firebase service account credentials, Cloudinary API secrets, or other private credentials in the frontend or public repository.

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

### 6. Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

The website is deployed using **Cloudflare Pages** and connected to the school's official domain.

🔗 https://thondaimanaru-vmv.edu.lk/

## 🎯 Project Goals

- Establish an official digital presence for the school.
- Make school information accessible to the wider community.
- Provide a simple and convenient browsing experience.
- Enable administrators to manage website content independently.
- Develop a maintainable solution based on actual school requirements.

## 👨‍💻 Developer

**Atharsha Jeyakanthan**

Engineering Undergraduate | Computer Science & Engineering

Interested in Full-Stack Development, Software Engineering, and Technology-driven Solutions.

---

*Developed as part of the TRCSL Volunteering Programme.*
