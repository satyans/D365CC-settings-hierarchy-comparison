# D365 Contact Center - Workstreams vs Queues Settings Comparison

A comprehensive web application to compare configuration settings available in Microsoft Dynamics 365 Contact Center between Workstreams and Queues.

**Built with Microsoft Fluent Design System** - Featuring authentic Microsoft UI components, animations, and design principles.

## Features

- **Interactive Comparison Table**: View all settings side-by-side with visual indicators
- **Real-time Search**: Filter settings by name, category, or description using Fluent UI search
- **Smart Filtering**: Fluent UI buttons for quick filtering
  - View all settings
  - Show only settings available in both
  - Show workstream-only settings
  - Show queue-only settings
- **Animated Statistics Cards**: Beautiful summary cards with gradient icons and hover effects
- **Responsive Design**: Fully responsive with Fluent Design principles on all devices
- **Fluent UI Components**: Authentic Microsoft design using Fluent UI Web Components
- **Smooth Animations**: Fluid transitions, reveal effects, and depth following Fluent Design
- **Professional Styling**: Microsoft's official color palette, typography (Segoe UI Variable), and elevation system

## Settings Categories Covered

1. **General**: Basic configuration like name, owner, type
2. **Routing**: Work distribution, assignment methods, rules, capacity
3. **Agent Experience**: Session templates, notifications, scripts, Smart Assist
4. **Queue Management**: Operating hours, members, groups
5. **Channel Settings**: Chat, voice, social media integration, surveys
6. **Bot Integration**: Power Virtual Agents configuration and handoff
7. **Skills**: Required skills and matching logic
8. **Analytics**: Real-time and historical reporting
9. **SLA**: Service level agreements and time management
10. **Advanced**: AI features, sentiment analysis, overflow handling

## How to Use

1. Open `index.html` in any modern web browser
2. Browse through the comparison table to see all available settings
3. Use the search box to find specific settings
4. Click filter buttons to view different subsets:
   - **All Settings**: Complete list
   - **Available in Both**: Settings configurable in both workstreams and queues
   - **Workstream Only**: Settings exclusive to workstreams
   - **Queue Only**: Settings exclusive to queues
5. Check the summary cards at the bottom for quick statistics

## Technology Stack

- **HTML5** with semantic markup
- **Microsoft Fluent UI Web Components** - Official Fluent Design components
- **CSS3** with Fluent Design System variables
  - CSS Custom Properties for Fluent colors and typography
  - CSS Grid and Flexbox for responsive layouts
  - Fluent elevation system (depth and shadows)
  - Smooth animations and transitions
- **Vanilla JavaScript** for application logic
- **Fully client-side** - No server or build process required

## Fluent Design System Features

This application implements key Fluent Design principles:

- **Light**: Neutral color palette optimized for readability
- **Depth**: Layered elevation system with authentic shadows
- **Motion**: Smooth, purposeful animations (fade, slide, scale)
- **Material**: Card-based UI with proper spacing (4px grid)
- **Typography**: Segoe UI Variable font family with proper type ramp
- **Color**: Official Microsoft Fluent color palette
- **Components**: Native Fluent UI buttons, text fields, and cards

## File Structure

```
d365-settings-comparison/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # Application logic and data
└── README.md          # This file
```

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Key Insights

### Workstream-Only Settings (28 settings)
Workstreams have exclusive access to channel-specific and customer-facing configurations:
- Channel configuration (chat widget, surveys, voice settings)
- Bot integration and handoff rules
- Session and notification templates
- Agent scripts and Smart Assist
- Authentication and language settings
- AI-powered features (sentiment analysis, auto-summarization)

### Queue-Only Settings (6 settings)
Queues focus on work organization and team management:
- Work distribution mode (Push/Pick)
- Priority levels
- Operating hours
- Group numbers
- SLA configuration
- Queue members and teams

### Common Settings (17 settings)
Both have shared routing and management capabilities:
- Assignment methods
- Capacity management
- Skills and skill matching
- Real-time and historical analytics
- Allowed presences
- Transfer rules and overflow handling

## Customization

To add or modify settings:

1. Open `script.js`
2. Edit the `settingsData` array
3. Each setting object has the following structure:
```javascript
{
    category: "Category Name",
    name: "Setting Name",
    workstream: true/false,
    queue: true/false,
    description: "Detailed description"
}
```

## Use Cases

- **Implementation Planning**: Understand configuration options before setup
- **Training**: Help team members learn the differences
- **Documentation**: Reference guide for administrators
- **Migration Planning**: Assess settings when moving between configurations
- **Comparison Analysis**: Quick lookup of feature availability

## Notes

- Data is based on standard D365 Contact Center configuration options
- Some settings may vary based on your D365 license and version
- Advanced features may require additional licenses or add-ons

## License

This is a reference tool for educational and planning purposes.
