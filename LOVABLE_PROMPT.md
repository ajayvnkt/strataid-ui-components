# StrataID UI Components - Lovable.dev Development Prompt

## 🎯 Project Overview

Create a beautiful, enterprise-grade UI component library for **StrataID**, an Identity and Access Management platform. This should be inspired by **SailPoint** but with much better styling, modern design patterns, and superior user experience.

## 🏗️ Architecture Requirements

### Core Principles
- **Plug-and-Play**: Independent components that work seamlessly together
- **Enterprise-Grade**: Professional, trustworthy, and scalable design
- **Accessibility First**: WCAG 2.1 AA compliant with keyboard navigation
- **Performance Optimized**: Lightweight with lazy loading capabilities
- **Themeable**: Dark/light mode with custom color schemes
- **Type Safe**: Full TypeScript support with comprehensive type definitions

### Technology Stack
- **React 18+** with TypeScript
- **Tailwind CSS** for styling
- **Radix UI** primitives for accessibility
- **Class Variance Authority** for component variants
- **Lucide React** for icons
- **Storybook** for documentation

## 🎨 Design System

### Color Palette
```css
Primary: #3b82f6 (Blue) - Trust, security, professionalism
Secondary: #64748b (Slate) - Neutral, sophisticated
Success: #10b981 (Emerald) - Positive actions, success states
Warning: #f59e0b (Amber) - Caution, attention needed
Error: #ef4444 (Red) - Errors, destructive actions
```

### Typography
- **Font Family**: Inter (primary), JetBrains Mono (code)
- **Scale**: xs (12px) → sm (14px) → base (16px) → lg (18px) → xl (20px)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Spacing System
- **xs**: 4px, **sm**: 8px, **md**: 16px, **lg**: 24px, **xl**: 32px
- **Border Radius**: xs (2px) → sm (4px) → md (6px) → lg (8px) → xl (12px)

## 📦 Required Components

### 1. Layout Components
- **Header**: Application header with logo, navigation, user menu
- **Sidebar**: Collapsible navigation with icons and badges
- **Dashboard**: Grid-based layout with tiles and widgets
- **PageLayout**: Standard page wrapper with breadcrumbs
- **Breadcrumbs**: Navigation breadcrumb component

### 2. Form Components
- **Button**: Multiple variants (primary, secondary, outline, ghost, destructive)
- **Input**: Text input with validation states and icons
- **Select**: Dropdown selection with search
- **Checkbox**: Custom checkbox with indeterminate state
- **Radio**: Radio button groups
- **Switch**: Toggle switch component
- **Textarea**: Multi-line text input
- **FormField**: Wrapper with labels, errors, and help text

### 3. Data Display
- **Table**: Sortable, filterable data table with pagination
- **Card**: Content containers with headers, content, and footers
- **Badge**: Status indicators and labels
- **Avatar**: User avatars with fallbacks
- **Progress**: Progress bars and circular progress
- **Tooltip**: Contextual tooltips
- **Modal**: Modal dialogs with different sizes
- **Drawer**: Slide-out panels

### 4. Navigation
- **Tabs**: Tab navigation with keyboard support
- **Pagination**: Page navigation controls
- **Menu**: Dropdown menus and context menus
- **Breadcrumbs**: Navigation breadcrumbs

### 5. Feedback
- **Alert**: Alert messages with different variants
- **Toast**: Toast notifications with actions
- **Spinner**: Loading spinners and skeletons
- **Skeleton**: Loading placeholders

### 6. Authentication
- **LoginForm**: Complete login form with OIDC support
- **OIDCButton**: OIDC authentication button
- **SessionProvider**: Session management context

## 🎯 Specific Requirements

### Enterprise Features
1. **Role-Based Access Control (RBAC)**: Components should support permission-based rendering
2. **Multi-tenant Support**: Theme customization per tenant
3. **Environment Awareness**: Dev/QA/Prod environment indicators
4. **Audit Trail**: Components should support audit logging
5. **Compliance**: SOX, GDPR, HIPAA compliance considerations

### Identity Management Specific
1. **User Management**: User cards, role assignments, permission matrices
2. **Access Requests**: Request forms, approval workflows
3. **Certifications**: Certification campaigns and reviews
4. **Connectors**: Connector configuration forms and status indicators
5. **Policies**: Policy editors with syntax highlighting
6. **Reports**: Data visualization and reporting components

### Advanced Components Needed
1. **Permission Matrix**: Grid showing users vs permissions
2. **Role Hierarchy**: Tree view for role relationships
3. **Access Review**: Review interface for certifications
4. **Connector Status**: Real-time status indicators
5. **Policy Editor**: Code editor with validation
6. **Audit Log Viewer**: Timeline and log viewer
7. **Dashboard Widgets**: Charts, metrics, and KPIs

## 🎨 Design Inspiration

### Visual Style
- **Clean & Minimal**: Lots of white space, clear hierarchy
- **Professional**: Enterprise-grade appearance
- **Modern**: Contemporary design patterns
- **Consistent**: Unified design language
- **Accessible**: High contrast, clear typography

### Component Examples
- **Buttons**: Rounded corners, subtle shadows, smooth transitions
- **Cards**: Elevated appearance with subtle borders
- **Tables**: Clean rows, hover states, clear sorting indicators
- **Forms**: Clear labels, helpful error messages, smooth validation
- **Navigation**: Intuitive icons, clear hierarchy, active states

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Adequate touch targets (44px minimum)
- **Adaptive Layout**: Components adapt to screen size

## ♿ Accessibility Requirements

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels and roles
- **Color Contrast**: WCAG AA compliance (4.5:1 ratio)
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper HTML structure

## 🧪 Testing Requirements

- **Unit Tests**: Component behavior testing
- **Visual Tests**: Screenshot comparisons
- **Accessibility Tests**: Automated a11y testing
- **Performance Tests**: Bundle size and render performance
- **E2E Tests**: Critical user journey testing

## 📚 Documentation Requirements

- **Storybook**: Interactive component documentation
- **API Documentation**: Props, methods, and examples
- **Usage Guidelines**: Best practices and patterns
- **Migration Guide**: Upgrade instructions
- **Accessibility Guide**: A11y implementation notes

## 🚀 Implementation Priority

### Phase 1 (Core Components)
1. Button, Input, Card, Badge, Avatar
2. Header, Sidebar, Dashboard
3. Alert, Modal, Tooltip
4. Basic form components

### Phase 2 (Advanced Components)
1. Table with sorting/filtering
2. Complex form components
3. Navigation components
4. Data visualization

### Phase 3 (Enterprise Features)
1. RBAC components
2. Audit trail components
3. Multi-tenant theming
4. Advanced data components

## 💡 Special Considerations

### Performance
- **Code Splitting**: Lazy load heavy components
- **Bundle Size**: Keep initial bundle under 250KB
- **Tree Shaking**: Support for tree shaking
- **Memoization**: Optimize re-renders

### Developer Experience
- **TypeScript**: Full type safety
- **IntelliSense**: Rich IDE support
- **Hot Reload**: Fast development cycle
- **Error Boundaries**: Graceful error handling

### Production Ready
- **Error Handling**: Comprehensive error states
- **Loading States**: Skeleton screens and spinners
- **Empty States**: Helpful empty state designs
- **Offline Support**: Graceful degradation

## 🎯 Success Criteria

1. **Beautiful Design**: Visually appealing and professional
2. **Easy to Use**: Intuitive and user-friendly
3. **Highly Accessible**: WCAG 2.1 AA compliant
4. **Well Documented**: Comprehensive documentation
5. **Type Safe**: Full TypeScript support
6. **Performant**: Fast and lightweight
7. **Extensible**: Easy to customize and extend
8. **Production Ready**: Robust and reliable

## 📋 Deliverables

1. **Component Library**: Complete set of React components
2. **Storybook**: Interactive documentation
3. **TypeScript Types**: Comprehensive type definitions
4. **Tests**: Unit, visual, and accessibility tests
5. **Documentation**: Usage guides and API docs
6. **Examples**: Real-world usage examples
7. **Migration Guide**: Upgrade instructions

---

**Note**: This should be a world-class UI component library that rivals the best enterprise design systems like Material-UI, Ant Design, or Chakra UI, but specifically tailored for Identity and Access Management use cases.
