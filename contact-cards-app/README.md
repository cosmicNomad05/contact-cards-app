# Contact Cards App

A Single Page Application (SPA) built with React and Vite that lets you create and manage contact cards dynamically.

## Features

- Add contacts using a form (name, email, phone, company, city)
- Contact cards render instantly on the same page
- Remove any contact with one click
- Form validation for required fields
- Responsive layout — works on mobile and desktop

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx       # Page header
│   ├── ContactForm.jsx  # Input form for new contacts
│   ├── InputField.jsx   # Reusable input component
│   ├── UserList.jsx     # Parent container for all cards
│   ├── ContactCard.jsx  # Individual contact card
│   ├── Avatar.jsx       # Initials-based avatar
│   └── Footer.jsx       # Page footer
├── App.jsx              # Root component with state
├── main.jsx             # Entry point
└── index.css            # Tailwind import
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```