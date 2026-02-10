# QA Automation – WebdriverIO + Cucumber

This project is a basic QA automation exercise built with **WebdriverIO** and **Cucumber (BDD)**.  
Its main goal is to demonstrate understanding of **test automation fundamentals**, **BDD structure**, and **project organization**, rather than advanced automation techniques.

> ⚠️ Note: I am a **Manual QA** who is currently learning test automation.  
> This project reflects a learning-oriented approach, focusing on clarity, structure, and best practices at an entry level.

---

## 🧪 Project Overview

The automated tests cover simple user interactions using **Gherkin scenarios**, executed with **WebdriverIO**.

Currently, the project includes:
- Login scenarios (valid and invalid credentials)
- Basic browser interaction and assertions
- Cucumber feature files mapped to step definitions

---

## 🗂️ Project Structure

qa-automation/
├── features/
│   ├── login.feature
│   └── step-definitions/
│       └── login.steps.js
├── .gitignore
├── README.md
├── package-lock.json
├── package.json
└── wdio.conf.js

### Description
- **features/**: Contains Gherkin `.feature` files
- **step-definitions/**: JavaScript implementations of Gherkin steps
- **wdio.conf.js**: WebdriverIO configuration
- **package.json**: Project dependencies and scripts

---

## 🚀 How to Run the Tests

### Prerequisites
- Node.js (v18+ recommended)
- Google Chrome installed

### Installation

```bash
npm install
```

### Run tests

```bash
npm test
```
---

## ✅ Scenarios Covered

The following scenarios were automated as part of this exercise:

- Successful login with valid credentials
- Login attempt with invalid credentials
- Basic user interaction flow to validate page behavior

The scenarios were selected because they are stable, high-value flows that are suitable for a basic automation exercise.

---

## 📝 Notes

I am a **Manual QA** with solid experience in test design and BDD, and I am currently learning test automation.

For this exercise, my focus was on:
- Writing clear **Gherkin scenarios**
- Correctly mapping steps to step definitions
- Structuring the project in a clean and readable way

More advanced automation techniques can be added as a next step.
