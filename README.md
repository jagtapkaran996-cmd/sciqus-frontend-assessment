# Sciqus Innovation Hub

## Sciqus Infotech Pvt. Ltd. - Internship Technical Assessment

Sciqus Innovation Hub is an interactive website that has been created for the purpose of Sciqus Infotech Pvt. Ltd. Internship Technical Assessment. This website showcases Frontend Development skills with the use of React.js, JavaScript, Vite, and Tailwind CSS.

The website offers a contemporary desktop and mobile interface with the help of 6 well-structured containers for assessment.

## Project Description

The project is made up of six required containers:

1. **Featured Visual Carousel:** Automatic and manually scrollable images, along with indicators, descriptions, navigation arrows, and touch support.
2. **Innovation Summary:** Editorial content container with highlights and summary data points.
3. **Solution Gallery:** Image slider component that comes with navigation options, counter, and descriptions.
4. **Engineering Standards:** Static section for presenting engineering concepts and standards.
5. **Interactive Action Center:** Explore Services and Contact Us buttons along with interactive feedback elements.
6. **Dynamic Product Slider:** Interactive slider component with automatic slideshow, play/pause, and pagination dots.

This application incorporates such design elements as a sticky header, desktop sidebar, mobile navigation drawer, and IntersectionObserver-based section navigation.

## Responsiveness

- **Desktop**: Sticky header, sidebar navigation, and 12-column layout.
- **Tablet**: Responsive header, collapsed navigation, and two-columns content.
- **Mobile**: Navigation hamburger menu, sliding navigation drawer, and one-column layout.

## Accessibility and UX

- Semantic HTML structure.
- ARIA labels and roles for the interactive components.
- Keyboard navigation for carousels.
- Visible focus indicators.
- Status announcements for screen readers.
- Motion reduction support.

## Technologies

- React 19
- JavaScript and JSX
- Tailwind CSS 4
- Vite 8
- Oxlint

## Tests and Validation

- Production build successfully performed using `npm run build` command.
- Linting of the code successfully performed using `npm run lint`, with zero warnings and zero errors.

## Project Submission

**GitHub Repository:**  
https://github.com/jagtapkaran996-cmd/sciqus-frontend-assessment

**Note:** This repository documents the completed frontend implementation. Backend and mobile application work should be documented separately only if those implementations have actually been completed.

## Mobile Application (mobile-app/)

To fulfill **Part 2: Mobile Application Design**, this repository includes a standalone **React Native (Expo SDK 58)** mobile application inside /mobile-app replicating the exact Sciqus brand palette, typography, and all six interactive containers for Android and iOS:

- **Mobile Navigation:** Sticky header with slide-out navigation drawer and compact 6-tab bottom bar.
- **Touch-Optimized Containers:** Native swipeable carousels, vector artwork, spring animations, interactive service/contact modals, and category-filtered product streams.

### Running the Mobile App Locally

```bash
cd mobile-app
npm install
npx expo start
```
