# Modern Calendar Application

A production-ready, modern calendar application built with React, TypeScript, shadcn/ui, and Tailwind CSS.

## Features

- 📅 **Month View Calendar** - Beautiful grid-based calendar with month navigation
- ✨ **Event Management** - Create, edit, and delete events with rich details
- 🎨 **Color Coding** - Customize events with color tags
- ⏰ **Time Support** - Add start and end times to events
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🌙 **Dark Mode Ready** - Built with dark mode support (CSS variables configured)
- 🎯 **Type-Safe** - Full TypeScript implementation
- 🏗️ **Enterprise Architecture** - Modular, scalable component structure

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component primitives
- **date-fns** - Modern date utility library
- **lucide-react** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── calendar/
│   │   ├── Calendar.tsx          # Main calendar component
│   │   ├── CalendarHeader.tsx    # Month navigation header
│   │   ├── CalendarGrid.tsx      # Calendar grid with days
│   │   ├── EventDialog.tsx       # Event creation/editing dialog
│   │   └── EventList.tsx         # Sidebar event list
│   └── ui/                       # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       └── badge.tsx
├── hooks/
│   ├── useCalendar.ts            # Calendar state management
│   └── useEvents.ts              # Event state management
├── lib/
│   └── utils.ts                  # Utility functions
├── types/
│   └── calendar.ts               # TypeScript type definitions
├── App.tsx                       # Root component
├── main.tsx                      # Application entry point
└── index.css                     # Global styles and CSS variables
```

## Usage

### Creating Events

1. Click on any date in the calendar
2. Fill in the event details:
   - Title (required)
   - Description (optional)
   - Start and end times (optional)
   - Color (choose from predefined colors)
3. Click "Create" to save the event

### Editing Events

1. Click on an event in the sidebar event list
2. Modify the event details
3. Click "Update" to save changes

### Deleting Events

1. Click the delete button (trash icon) next to an event in the sidebar
2. Or click "Delete" in the event dialog

### Navigation

- Use the arrow buttons to navigate between months
- Click "Today" to jump to the current date
- Click on any date to view/create events for that day

## Customization

### Colors

The application uses CSS variables for theming. You can customize colors in `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  /* ... more variables */
}
```

### Event Colors

Event colors can be customized in `src/components/calendar/EventDialog.tsx` by modifying the `colors` array.

## Best Practices Implemented

- ✅ **Component Composition** - Reusable, composable components
- ✅ **Custom Hooks** - Separated business logic from UI
- ✅ **Type Safety** - Full TypeScript coverage
- ✅ **Accessibility** - Semantic HTML and ARIA labels
- ✅ **Performance** - Memoized calculations and optimized re-renders
- ✅ **Code Organization** - Clear separation of concerns
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Modern Patterns** - React hooks, functional components

## License

MIT
