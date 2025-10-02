# StrataID UI Components

A beautiful, plug-and-play UI component library for the StrataID Identity and Access Management platform. Built with modern design principles, accessibility in mind, and inspired by the best enterprise UI patterns.

## 🎨 Design Philosophy

- **Enterprise-Grade**: Professional, clean, and trustworthy design
- **Accessibility First**: WCAG 2.1 AA compliant with keyboard navigation
- **Performance Optimized**: Lightweight components with lazy loading
- **Themeable**: Dark/light mode support with custom color schemes
- **Responsive**: Mobile-first design that works on all devices
- **Type Safe**: Full TypeScript support with comprehensive type definitions

## 🚀 Quick Start

```bash
npm install @strataid/ui-components
# or
yarn add @strataid/ui-components
# or
pnpm add @strataid/ui-components
```

```tsx
import { Button, Card, Input, ThemeProvider } from '@strataid/ui-components';

function App() {
  return (
    <ThemeProvider theme="light">
      <Card>
        <Input placeholder="Enter your name" />
        <Button variant="primary">Submit</Button>
      </Card>
    </ThemeProvider>
  );
}
```

## 📦 Components

### Layout Components
- `Header` - Application header with navigation
- `Sidebar` - Collapsible sidebar navigation
- `Dashboard` - Dashboard layout with tiles
- `PageLayout` - Standard page layout wrapper
- `Breadcrumbs` - Navigation breadcrumbs

### Form Components
- `Button` - Various button styles and states
- `Input` - Text input with validation
- `Select` - Dropdown selection
- `Checkbox` - Checkbox input
- `Radio` - Radio button input
- `Switch` - Toggle switch
- `Textarea` - Multi-line text input
- `FormField` - Form field wrapper with labels and errors

### Data Display
- `Table` - Data table with sorting and filtering
- `Card` - Content card container
- `Badge` - Status and category badges
- `Avatar` - User avatar display
- `Progress` - Progress indicators
- `Tooltip` - Contextual tooltips
- `Modal` - Modal dialogs
- `Drawer` - Slide-out drawer

### Navigation
- `Tabs` - Tab navigation
- `Pagination` - Page navigation
- `Menu` - Dropdown menus
- `Breadcrumbs` - Navigation breadcrumbs

### Feedback
- `Alert` - Alert messages
- `Toast` - Toast notifications
- `Spinner` - Loading spinners
- `Skeleton` - Loading placeholders

### Authentication
- `LoginForm` - Complete login form
- `OIDCButton` - OIDC authentication button
- `SessionProvider` - Session management

## 🎨 Theming

The component library supports comprehensive theming:

```tsx
import { ThemeProvider, createTheme } from '@strataid/ui-components';

const customTheme = createTheme({
  colors: {
    primary: '#3b82f6',
    secondary: '#64748b',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      {/* Your app */}
    </ThemeProvider>
  );
}
```

## 🔧 Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build components
pnpm build

# Run tests
pnpm test

# Run linting
pnpm lint

# Run type checking
pnpm type-check
```

## 📚 Documentation

- [Component API Reference](./docs/components.md)
- [Theming Guide](./docs/theming.md)
- [Accessibility Guide](./docs/accessibility.md)
- [Migration Guide](./docs/migration.md)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

## 🔗 Links

- [GitHub Repository](https://github.com/ajayvnkt/strataid-ui-components)
- [Storybook Documentation](https://strataid-ui-components.vercel.app)
- [NPM Package](https://www.npmjs.com/package/@strataid/ui-components)
