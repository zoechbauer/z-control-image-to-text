# Documentation Overview: z&#8209;control Image to Text App

The [docs](.) folder contains categorized guides, troubleshooting steps, and best practices for developing, building, and deploying the z&#8209;control Image to Text App using Ionic, Angular, and Capacitor.

Repository-wide instructions for AI coding assistants are in [../.github/copilot-instructions.md](../.github/copilot-instructions.md). Documentation-specific writing rules are in [../.github/instructions/copilot-documentation-instructions.md](../.github/instructions/copilot-documentation-instructions.md).

## A. Programming

- **[z-control-ionic-setup-usage.md](./z-control-ionic-setup-usage.md)**  
  Guide to using the z-control IONIC Setup app to develop new applications.

- **[coding-guidelines.md](./coding-guidelines.md)**  
  Clean code principles and best practices for naming, functions, error handling, formatting, and testing.

- **[todo-list-environment-programmer-devices.md](./todo-list-environment-programmer-devices.md)**  
  Checklist for updating environment variables and programmer device UIDs, including required steps for Firestore user mapping updates.

- **[npm-dependency-workflow.md](./npm-dependency-workflow.md)**  
  Fresh-clone setup, lockfile rules, dependency maintenance, npm audit handling, and commit/release checklists.

- **[why-use-runInInjectionContext.md](./why-use-runInInjectionContext.md)**  
  Explanation of the importance of using `runInInjectionContext` in Angular for proper dependency injection and change detection in asynchronous or external code.

- **[standalone-config.md](./standalone-config.md)**  
  Guide to using Angular's standalone components and ApplicationConfig for centralized provider management without NgModules.

- **[checklist-update-objects.md](./checklist-update-objects.md)**  
  Checklist for safely updating nested objects in Angular/TypeScript, including immutability, merging strategies, and unit testing.

- **[offline-connectivity-handling.md](./offline-connectivity-handling.md)**  
  Guide for handling offline connectivity in the app, including displaying offline-status notifications and graceful error handling when the network is unavailable.

### Github Copilot

- **[GitHub-Copilot-in-VSCode.md](./GitHub-Copilot-in-VSCode.md)**  
  Practical guidance on using GitHub Copilot in VS Code to improve development speed and productivity.

- **[github-copilot-support.md](./github-copilot-support.md)**  
  Support resources and guidance for troubleshooting GitHub Copilot usage and configuration.


### Unit Testing

Guides for setting up, running, and improving Angular unit tests with Karma and Jasmine, including practical fixes and learning resources.

- **[karma-test-runner-scrolling-fix.md](./unit-tests/karma-test-runner-scrolling-fix.md)**  
  Fixes a Karma runner issue where Jasmine results can be cut off by Ionic global styles. Includes the dedicated `test-runner.scss` override for the test context.

- **[unit-testing-tutorials.md](./unit-tests/unit-testing-tutorials.md)**  
  Curated tutorials and resources for learning Angular unit testing with Karma and Jasmine, from setup basics to best practices.

- **[jasmine-vs-vitest.md](./unit-tests/jasmine-vs-vitest.md)**  
  Compares Jasmine and Vitest for Angular projects, including features, performance, ecosystem, and when to choose each option.

- **[unit-testing-learning-roadmap.md](./unit-tests/unit-testing-learning-roadmap.md)**  
  A structured roadmap for mastering Angular unit testing, with recommended docs, courses, and hands-on practice steps.

- **[unit-testing-quick-reference.md](./unit-tests/unit-testing-quick-reference.md)**  
  A compact command reference for running and troubleshooting Angular unit tests with Karma and Jasmine.

- **[test-types-fe-be.md](./unit-tests/test-types-fe-be.md)**  
  Overview of different test types for frontend and backend, with examples and best practices for each.

### Capacitor

- **[capacitor-8-upgrade-checklist.md](./capacitor-8-upgrade-checklist.md)**  
  Step-by-step instructions for upgrading from Capacitor 7 to 8, including dependency updates, Gradle configuration, and Kotlin fixes.

- **[ionic-capacitor-splash-screens-guide.md](./ionic-capacitor-splash-screens-guide.md)**  
  This guide explains how to create and implement icons and splash screens for Ionic/Capacitor apps using the official `@capacitor/assets` tool.

### Android

- **[ANDROID_BACKUP_STRATEGY.md](./ANDROID_BACKUP_STRATEGY.md)**  
  Guide to backing up and restoring Android deployment files, with a security checklist for protecting sensitive deployment assets.

- **[clean-android-build-step-by-step.md](./clean-android-build-step-by-step.md)**  
  Summary of Android and Gradle updates for the `z-control QR Code` project, including build and testing process notes.

- **[clean-android-build-step-by-step.md](./clean-android-build-step-by-step.md)**  
  Detailed guide for performing a clean Android build, including cleaning artifacts, syncing assets, and rebuilding in Android Studio.

- **[ANDROID_PLAY_RELEASE_DEBUGGING.md](./ANDROID_PLAY_RELEASE_DEBUGGING.md)**  
  Guide for installing and diagnosing the signed Android release build on physical devices, comparing Play Store installations with local builds using Android Studio or bundletool.

- **[ANDROID_BUILD_UPDATE.md](./ANDROID_BUILD_UPDATE.md)**  
  This document summarizes the Android and Gradle updates made on 24 November 2026 on the `z-control QR Code` project, and is used as an internal reference for the build and testing process.

## B. Installation

- **[mobile-installation-guide.md](./mobile-installation-guide.md)**  
  Instructions for installing the app locally on Android devices, including prerequisites, APK building, and troubleshooting installation problems.

- **[fe-be-regression-checklist.md](./fe-be-regression-checklist.md)**  
  Use this checklist before each release to verify frontend and backend integration across the z&#8209;control Ionic Setup and z&#8209;control Translator apps. It can also serve as an example for other frontend and backend integrations.

## C. Troubleshooting

- **[mobile-problem-fixed.md](./mobile-problem-fixed.md)**  
  Documents resolved issues, such as the accordion toggle error and Gradle/Kotlin compatibility fixes for stable mobile deployment.

- **[solving-installation-problems-android.md](./solving-installation-problems-android.md)**  
  Troubleshooting guide for the "requestAccordionToggle is not a function" error in production builds, with solutions for build optimization and dependency updates.

- **[fix-invalid-source-release-21-problem.md](./fix-invalid-source-release-21-problem.md)**  
  Solution for the "invalid source release: 21" error during Android builds, with steps to force Java 17 compatibility in Gradle.

## D. Google Firebase API

- **[firebase-config-enviroment-files.md](./firebase-config-enviroment-files.md)**  
  Instructions for managing Firebase configuration using environment files to keep credentials out of source control. Includes local setup, usage, and security notes.

- **[fe-be-regression-checklist.md](./fe-be-regression-checklist.md)**  
  Release checklist for validating frontend/backend integration between setup and translator flows, including emulator startup, callable success, Firestore updates, appId contract checks, and deployment safety.

- **[local-testing-guide-secureTranslate.md](./local-testing-guide-secureTranslate.md)**  
  How to test the SecureTranslate Cloud Function locally using the Firebase Emulator Suite and dotenv for environment variables. Includes curl examples, debugging, and troubleshooting steps.

- **[firestore-staging-test-FE.md](./firestore-staging-test-FE.md)**  
  New changes of Firestore security rules and Cloud Functions should be thoroughly tested with Firebase Emulator Suite and in this staging environment (z-control-staging) before being promoted to production.

- **[anonymous-login.md](./anonymous-login.md)**  
  Guide to implementing Firebase anonymous authentication for users without requiring account registration.

## E. Google Play Store Publication

- **[Google-Play-Store-Publication-Guide.md](./upload-to-google-playstore/docs/Google-Play-Store-Publication-Guide.md)**  
  Complete step-by-step guide for publishing to Google Play Store, covering 24 steps across 6 phases from app creation through post-launch management. Includes build instructions, testing workflows, submission checklists, and troubleshooting.

  <i>Note: This document contains information from the **z-control Translator app** publication process that is used as a reference for the setup app. The setup app is used for creating new apps that will be deployed on Google Play and will follow a similar publication workflow, but with its own specific details and assets.</i>

- **[Update-Notification-Guide.md](./upload-to-google-playstore/docs/Update-Notification-Guide.md)**  
  Guide to app update notifications covering closed testing and production releases. Explains how to monitor test updates, how users get notified of new versions, automatic vs. manual updates, and optional in-app update strategies.

- **[ionic-capacitor-splash-screens-guide.md](./upload-to-google-playstore/docs/ionic-capacitor-splash-screens-guide.md)**  
  Guide to creating and implementing app icons and splash screens for Android using @capacitor/assets or manual drawable generation. Includes image specifications, tools, and troubleshooting tips.

- **[README of tool-templates folder](./upload-to-google-playstore/tool-templates/README.md)**  
  Reference templates used by the z-control Translator app that can be adapted for new apps. Open [folder](./upload-to-google-playstore/tool-templates)

## F. OCR Image To Text Documentation

- **[ocr-image-to-text-specification.md](./ocr-image-to-text-specification.md)**  
  Describes the Google Cloud Vision API and ML Kit Digital Ink Recognition used for OCR, including architecture, application logic, and cost considerations.

- **[ocr-image-flow-documentation.md](./ocr-image-flow-documentation.md)**  
  This document describes the image-to-text flow used by the **z-control Image To Text** app. The flow starts with a selected photo, compresses it for OCR, builds a Google Vision-compatible request, and sends the base64 image to the secure OCR endpoint.

- **[google-play-release-fallback-and-compat-checklist.md](./google-play-release-fallback-and-compat-checklist.md)**  
  Checklist for ensuring fallback and compatibility for Google Play releases, including optional hardening steps, Gradle and plugin version alignment, sync and clean build instructions, and verification of plugin wiring and class presence in the shipped artifact.

- **[permission-test-checklist.md](./permission-test-checklist.md)**  
  Checklist for testing saving and reading images to a public folder across Android versions and OEMs, including prioritized test matrix, per-device test steps, acceptance criteria, and helpful adb commands.

## G. Set Up a New Development Notebook

- **[setup-new-dev-notebook.md](./setup-new-notebook/setup-new-dev-notebook.md)**  
  A guide to setting up the essential development tools for running the **z&#8209;control Ionic Setup** app.

---

### How to Use This Folder

- **Programming:** Start here for code quality, upgrade, and UI asset generation guides.
- **Installation:** Use the installation guide for setting up the app on Android devices.
- **Troubleshooting:** Refer to these documents for resolving build, runtime, and deployment issues.
- **Google Firebase API:** Use the Firebase config guide to manage environment-specific settings securely.
- **Google Play Store Publication:** Use these guides for creating app assets (icons, splash screens) and the complete publication workflow.
- **OCR Image To Text Documentation:** Use these documents for understanding the OCR flow, architecture, cost considerations, and testing across Android versions and OEMs.
- **Set Up a New Development Notebook:** Use this guide to set up the required tools on a new development machine.

Each document is self-contained and addresses a specific aspect of the app's development or deployment. For further details, open the relevant markdown file in this folder.

## 📢 Note

For project-wide tools (such as backup scripts), see the `/tools` folder in the project root.
