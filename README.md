# ToDoApp

Warning:

### ⚠️ This project is built with Expo.
Make sure Firebase and AsyncStorage integrations are properly configured in this project.

### ⚠️ Folder Name Notice

If you downloaded this project as a `.zip` file from GitHub, the extracted folder may be named something like:
ToDoApp-master

To avoid any issues while working with the project, please rename the folder to:
ToDoApp

# Important Note: Firebase Setup Required

To use this package properly, you need to provide your own Firebase configuration and set up Firebase integrations.

## Environment Setup

1. **Create a `.env` file** in the project root directory
2. **Copy the contents** from `.env.example` to your new `.env` file
3. **Replace the placeholder values** with your actual Firebase credentials from your Firebase Console
4. **Never commit** the `.env` file to version control (it's already in .gitignore)

Example `.env` file structure:
```
FIREBASE_API_KEY=your_actual_api_key_here
FIREBASE_AUTH_DOMAIN=your_actual_auth_domain_here
FIREBASE_PROJECT_ID=your_actual_project_id_here
FIREBASE_STORAGE_BUCKET=your_actual_storage_bucket_here
FIREBASE_MESSAGING_SENDER_ID=your_actual_messaging_sender_id_here
FIREBASE_APP_ID=your_actual_app_id_here
```

The package itself does not contain any real Firebase configuration or credentials for security reasons.

Please make sure to create your Firebase project and add your configuration before running the app


# About the Project
ToDoApp is a simple and efficient task management application developed with React Native and Expo. 

It allows users to add, organize, and manage to-do tasks with features such as date selection and persistent firebase and local storage.
# Dependencies and Setup

This project uses the following main libraries and packages as specified in package.json:

Redux Toolkit & React Redux: For efficient global state management.

- npm install @reduxjs/toolkit react-redux

React Navigation: For handling navigation between screens.
Core navigation and native dependencies:

- npm install @react-navigation/native react-native-screens react-native-safe-area-context

- npm install @react-navigation/native-stack

Firebase (auth optional): For backend services and authentication.

- npm install firebase @react-native-firebase/app @react-native-firebase/auth

AsyncStorage: For persistent local storage in React Native apps.

- npm install @react-native-async-storage/async-storage

DateTimePicker: For selecting date and time.

- npm install @react-native-community/datetimepicker

Environment Variables: For secure configuration management.

- npm install react-native-dotenv

Expo Build:

- npm install expo

Expo packages:

Included with Expo SDK:

- expo

- expo-status-bar

# Technologies and Concepts Used

React Navigation: For handling navigation between screens.

Redux: Used for global state management.

Props: For passing data between components.

Services: Dedicated files for business logic and API calls.

Firebase: Backend infrastructure for authentication and data management (optional).

Components: Reusable UI components used throughout the app.

Flexbox: For responsive layouts.

# Project Structure

/src

  /components      # Reusable UI components
  
  /navigation      # Screen navigation setup
  
  /redux           # Redux store, reducers, and actions
  
  /services        # API and business logic services
  
  /screens         # Application screens
  
  /themes          # Color and style themes

# Example Design

<img width="947" height="711" alt="Example Design" src="https://github.com/user-attachments/assets/160d259d-bc25-4879-9508-37e5c9a7d6d3" />


  
# Design
<img width="1920" height="1080" alt="Design" src="https://github.com/user-attachments/assets/3ebceb18-d248-42b2-a47d-df3f4b41d0b4" />



