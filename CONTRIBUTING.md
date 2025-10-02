# Contributing to StrataID UI Components

We welcome contributions to the StrataID UI Components library! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PNPM 8+
- Git

### Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/strataid-ui-components.git`
3. Install dependencies: `pnpm install`
4. Start development server: `pnpm dev`

## 📋 Development Workflow

### Branch Naming
- `feature/component-name` - New components or features
- `fix/issue-description` - Bug fixes
- `docs/update-description` - Documentation updates
- `refactor/component-name` - Code refactoring

### Commit Messages
Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
type(scope): description

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Pull Request Process
1. Create a feature branch from `main`
2. Make your changes
3. Add tests for new functionality
4. Update documentation if needed
5. Ensure all tests pass: `pnpm test`
6. Run linting: `pnpm lint`
7. Create a pull request with a clear description

## 🧪 Testing

### Running Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run visual tests
pnpm test:visual
```

### Writing Tests
- Write unit tests for component behavior
- Add visual regression tests for UI changes
- Include accessibility tests
- Test edge cases and error states

## 📚 Documentation

### Storybook
- Add stories for new components
- Include multiple variants and states
- Add interactive controls
- Document component props and usage

### Code Documentation
- Add JSDoc comments for public APIs
- Include usage examples
- Document complex logic
- Update README for new features

## 🎨 Design Guidelines

### Component Design
- Follow the established design system
- Maintain consistency with existing components
- Consider accessibility from the start
- Design for mobile-first responsive behavior

### Styling
- Use Tailwind CSS classes
- Follow the established color palette
- Maintain consistent spacing and typography
- Use CSS variables for theming

## ♿ Accessibility

### Requirements
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Proper ARIA labels and roles
- Color contrast compliance

### Testing
- Use automated accessibility testing tools
- Manual keyboard navigation testing
- Screen reader testing
- Color contrast validation

## 🚀 Performance

### Guidelines
- Keep bundle size minimal
- Use lazy loading for heavy components
- Optimize re-renders with React.memo
- Minimize DOM manipulations

### Monitoring
- Monitor bundle size changes
- Track component render performance
- Use React DevTools Profiler
- Set performance budgets

## 🐛 Bug Reports

### Before Reporting
1. Check existing issues
2. Try the latest version
3. Test in a clean environment

### Bug Report Template
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior.

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g. macOS, Windows, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 1.0.0]

**Additional context**
Any other relevant information.
```

## 💡 Feature Requests

### Before Requesting
1. Check existing feature requests
2. Consider if it fits the project scope
3. Think about implementation complexity

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or workarounds.

**Additional context**
Any other context about the feature request.
```

## 📝 Code Style

### TypeScript
- Use strict TypeScript configuration
- Define proper interfaces and types
- Avoid `any` type
- Use proper generics

### React
- Use functional components with hooks
- Follow React best practices
- Use proper prop types
- Implement proper error boundaries

### Styling
- Use Tailwind CSS utility classes
- Follow BEM-like naming for custom classes
- Use CSS variables for theming
- Maintain consistent spacing

## 🔄 Release Process

### Versioning
We follow [Semantic Versioning](https://semver.org/):
- `MAJOR`: Breaking changes
- `MINOR`: New features (backward compatible)
- `PATCH`: Bug fixes (backward compatible)

### Release Checklist
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Release notes prepared

## 🤝 Community

### Getting Help
- Check the documentation
- Search existing issues
- Join our Discord community
- Ask questions in discussions

### Code of Conduct
We follow the [Contributor Covenant](https://www.contributor-covenant.org/) code of conduct. Please be respectful and inclusive in all interactions.

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to StrataID UI Components! 🎉
