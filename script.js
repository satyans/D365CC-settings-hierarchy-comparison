// D365 Contact Center Settings Data
const settingsData = [
    // General Settings
    {
        category: "General",
        name: "Name",
        channel: true,
        workstream: true,
        queue: true,
        description: "Unique identifier for the channel, workstream, or queue",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "General",
        name: "Owner",
        channel: true,
        workstream: true,
        queue: true,
        description: "User or team who owns and manages the configuration",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "General",
        name: "Type/Category",
        channel: true,
        workstream: true,
        queue: true,
        description: "Defines the type or category (e.g., Messaging, Voice, Records)",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "General",
        name: "Description",
        channel: true,
        workstream: true,
        queue: true,
        description: "Descriptive text to explain the purpose and usage",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "General",
        name: "Language",
        channel: true,
        workstream: true,
        queue: false,
        description: "Default language for customer interactions",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-multilingual-agents"
    },

    // Routing Settings
    {
        category: "Routing",
        name: "Work Distribution Mode",
        channel: false,
        workstream: false,
        queue: true,
        description: "Push, Pick, or Custom work distribution method for queue items",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },
    {
        category: "Routing",
        name: "Assignment Method",
        channel: false,
        workstream: true,
        queue: true,
        description: "Highest capacity, round robin, or custom assignment logic",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/set-up-voice-agents-to-use-intents"
    },
    {
        category: "Routing",
        name: "Default Queue",
        channel: false,
        workstream: true,
        queue: false,
        description: "Queue to which conversations are routed by default",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "Routing",
        name: "Priority",
        channel: false,
        workstream: false,
        queue: true,
        description: "Priority level for queue items (1-100)",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },
    {
        category: "Routing",
        name: "Routing Rules",
        channel: false,
        workstream: true,
        queue: false,
        description: "Conditional routing logic to direct conversations to appropriate queues",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "Routing",
        name: "Capacity",
        channel: false,
        workstream: true,
        queue: true,
        description: "Work item capacity settings for agents handling this work type",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/wfm-configure-capacity-planning"
    },
    {
        category: "Routing",
        name: "Auto-close after inactivity",
        channel: false,
        workstream: true,
        queue: false,
        description: "Automatically close conversations after specified inactive period",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "Routing",
        name: "Allowed Presences",
        channel: false,
        workstream: true,
        queue: true,
        description: "Define which agent presence states can receive work items",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/set-up-voice-agents-to-use-intents"
    },
    {
        category: "Routing",
        name: "Overflow Condition",
        channel: false,
        workstream: true,
        queue: true,
        description: "Define behavior when capacity limits are exceeded",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },

    // Agent Experience
    {
        category: "Agent Experience",
        name: "Session Templates",
        channel: false,
        workstream: true,
        queue: false,
        description: "Define the session structure, tabs, and layout for agents",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "Agent Experience",
        name: "Notification Templates",
        channel: false,
        workstream: true,
        queue: false,
        description: "Configure notification appearance, sound, and behavior",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "Agent Experience",
        name: "Agent Scripts",
        channel: false,
        workstream: true,
        queue: false,
        description: "Guided scripts to help agents during conversations",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "Agent Experience",
        name: "Smart Assist",
        channel: false,
        workstream: true,
        queue: false,
        description: "AI-powered suggestions and recommendations for agents",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-copilot-features"
    },
    {
        category: "Agent Experience",
        name: "Context Variables",
        channel: false,
        workstream: true,
        queue: false,
        description: "Define context data passed from channel to agent sessions",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },

    // Queue Management
    {
        category: "Queue Management",
        name: "Group Number",
        channel: false,
        workstream: false,
        queue: true,
        description: "Organize queues into logical groups for better management",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },
    {
        category: "Queue Management",
        name: "Operating Hours",
        channel: false,
        workstream: false,
        queue: true,
        description: "Define queue availability schedule and working hours",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/wfm-configure-capacity-planning"
    },
    {
        category: "Queue Management",
        name: "Queue Members",
        channel: false,
        workstream: false,
        queue: true,
        description: "Users and teams assigned to handle queue items",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },
    {
        category: "Queue Management",
        name: "Default Assignment",
        channel: false,
        workstream: false,
        queue: true,
        description: "Auto-assign items to specific agents or teams",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },

    // Channel Settings
    {
        category: "Channel Settings",
        name: "Channel Type",
        channel: true,
        workstream: false,
        queue: false,
        description: "Defines the channel type (Chat, Voice, SMS, Facebook, etc.)",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Chat Widget Configuration",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure chat widget appearance, colors, and branding",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Pre-chat Survey",
        channel: true,
        workstream: true,
        queue: false,
        description: "Collect customer information before conversation starts",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-surveys"
    },
    {
        category: "Channel Settings",
        name: "Post-conversation Survey",
        channel: false,
        workstream: true,
        queue: false,
        description: "Gather feedback after conversation ends",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-surveys"
    },
    {
        category: "Channel Settings",
        name: "Authentication Settings",
        channel: true,
        workstream: true,
        queue: false,
        description: "Configure customer authentication methods (OAuth, JWT, etc.)",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "File Attachments",
        channel: true,
        workstream: false,
        queue: false,
        description: "Enable/disable and configure file sharing capabilities",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Voice Phone Numbers",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure phone numbers for voice channel",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-teams-phone-in-voice-channel"
    },
    {
        category: "Channel Settings",
        name: "IVR Configuration",
        channel: true,
        workstream: false,
        queue: false,
        description: "Interactive Voice Response menu and routing setup",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/bot-scenario-configure"
    },
    {
        category: "Channel Settings",
        name: "SMS Phone Numbers",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure phone numbers for SMS messaging",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Social Media Accounts",
        channel: true,
        workstream: false,
        queue: false,
        description: "Connect Facebook, Twitter, WhatsApp, Instagram accounts",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Social Media Auto-response",
        channel: true,
        workstream: false,
        queue: false,
        description: "Automatic responses for social media interactions",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Custom Messaging Endpoint",
        channel: true,
        workstream: false,
        queue: false,
        description: "API endpoint for custom channel integration",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Operating Hours (Channel)",
        channel: true,
        workstream: false,
        queue: false,
        description: "Define when the channel is available for customers",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/wfm-configure-capacity-planning"
    },
    {
        category: "Channel Settings",
        name: "Automated Messages",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure welcome, wait time, and offline messages",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Proactive Chat",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure proactive chat triggers and rules",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "Channel Settings",
        name: "Co-browse Settings",
        channel: true,
        workstream: false,
        queue: false,
        description: "Enable and configure co-browsing capabilities",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Screen Sharing",
        channel: true,
        workstream: false,
        queue: false,
        description: "Enable screen sharing for support sessions",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/provision-channels"
    },
    {
        category: "Channel Settings",
        name: "Video Call Settings",
        channel: true,
        workstream: false,
        queue: false,
        description: "Configure video calling capabilities",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-teams-phone-in-voice-channel"
    },

    // Bot Integration
    {
        category: "Bot Integration",
        name: "Bot Configuration",
        channel: false,
        workstream: true,
        queue: false,
        description: "Connect and configure Power Virtual Agents or Azure Bot",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/bot-scenario-configure"
    },
    {
        category: "Bot Integration",
        name: "Bot Handoff Rules",
        channel: false,
        workstream: true,
        queue: false,
        description: "Define rules for transferring from bot to human agent",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/transfer-to-agents"
    },
    {
        category: "Bot Integration",
        name: "Bot Escalation Triggers",
        channel: false,
        workstream: true,
        queue: false,
        description: "Conditions that trigger escalation to human agents",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/bot-scenario-configure"
    },

    // Skills and Proficiency
    {
        category: "Skills",
        name: "Required Skills",
        channel: false,
        workstream: true,
        queue: true,
        description: "Skills needed for agents to handle work items",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-multilingual-agents"
    },
    {
        category: "Skills",
        name: "Skill Matching",
        channel: false,
        workstream: true,
        queue: true,
        description: "Exact match or closest match routing logic",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-multilingual-agents"
    },
    {
        category: "Skills",
        name: "Proficiency Level",
        channel: false,
        workstream: false,
        queue: true,
        description: "Required proficiency level for queue members",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-multilingual-agents"
    },

    // Analytics and Monitoring
    {
        category: "Analytics",
        name: "Real-time Analytics",
        channel: true,
        workstream: true,
        queue: true,
        description: "Monitor live metrics, KPIs, and performance",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/use/agent-insights"
    },
    {
        category: "Analytics",
        name: "Historical Analytics",
        channel: true,
        workstream: true,
        queue: true,
        description: "View historical performance data and trends",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/use/bot-intent-historical"
    },
    {
        category: "Analytics",
        name: "Conversation Insights",
        channel: false,
        workstream: true,
        queue: false,
        description: "AI-powered conversation analytics and sentiment analysis",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-copilot-features"
    },
    {
        category: "Analytics",
        name: "Channel Analytics",
        channel: true,
        workstream: false,
        queue: false,
        description: "Channel-specific usage and performance metrics",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/use/bot-intent-historical"
    },
    {
        category: "Analytics",
        name: "Agent Performance Reports",
        channel: false,
        workstream: false,
        queue: true,
        description: "Track individual and team agent performance",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/use/agent-insights"
    },

    // SLA and Time Management
    {
        category: "SLA",
        name: "SLA (Service Level Agreement)",
        channel: false,
        workstream: false,
        queue: true,
        description: "Define response and resolution time targets for queue",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "SLA",
        name: "First Response Time SLA",
        channel: false,
        workstream: true,
        queue: true,
        description: "Target time for first agent response",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "SLA",
        name: "Wait Time Threshold",
        channel: false,
        workstream: true,
        queue: true,
        description: "Maximum acceptable customer wait time",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "SLA",
        name: "SLA Warning Notifications",
        channel: false,
        workstream: false,
        queue: true,
        description: "Alert supervisors when SLA breach is imminent",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },

    // Advanced Features
    {
        category: "Advanced",
        name: "Work Classification",
        channel: false,
        workstream: true,
        queue: false,
        description: "Machine learning-based conversation categorization",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-copilot-features"
    },
    {
        category: "Advanced",
        name: "Sentiment Analysis",
        channel: false,
        workstream: true,
        queue: false,
        description: "Real-time customer sentiment monitoring and tracking",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-copilot-features"
    },
    {
        category: "Advanced",
        name: "Auto-summarization",
        channel: false,
        workstream: true,
        queue: false,
        description: "AI-generated conversation summaries for agent notes",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-copilot-features"
    },
    {
        category: "Advanced",
        name: "Record Routing",
        channel: false,
        workstream: true,
        queue: true,
        description: "Route Dataverse entity records to appropriate agents",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/manage-customer-intent-agent"
    },
    {
        category: "Advanced",
        name: "Overflow Handling",
        channel: false,
        workstream: true,
        queue: true,
        description: "Define behavior when capacity limits are exceeded",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-proactive-engagement"
    },
    {
        category: "Advanced",
        name: "Transfer Rules",
        channel: false,
        workstream: true,
        queue: true,
        description: "Configure transfer and escalation options between queues",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/transfer-to-agents"
    },
    {
        category: "Advanced",
        name: "Callback Options",
        channel: true,
        workstream: true,
        queue: false,
        description: "Enable customer callback requests for voice channel",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-teams-phone-in-voice-channel"
    },
    {
        category: "Advanced",
        name: "Recording & Transcription",
        channel: true,
        workstream: false,
        queue: false,
        description: "Enable call recording and automatic transcription",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-teams-phone-in-voice-channel"
    },
    {
        category: "Advanced",
        name: "Masking Rules",
        channel: true,
        workstream: true,
        queue: false,
        description: "Configure data masking for sensitive information (PCI, PII)",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center"
    },
    {
        category: "Advanced",
        name: "Consult & Conference",
        channel: false,
        workstream: true,
        queue: false,
        description: "Enable agent consultation and conference capabilities",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/use/voice-channel-agent-experience"
    },
    {
        category: "Advanced",
        name: "Intelligent Routing",
        channel: false,
        workstream: true,
        queue: false,
        description: "AI-powered routing based on agent performance and customer intent",
        docUrl: "https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/set-up-voice-agents-to-use-intents"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('tableBody');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentFilter = 'all';
    let currentSearch = '';

    // Render table with animations
    function renderTable() {
        tableBody.innerHTML = '';

        let filteredData = settingsData.filter(setting => {
            // Apply filter
            if (currentFilter === 'all-three' && (!setting.channel || !setting.workstream || !setting.queue)) {
                return false;
            }
            if (currentFilter === 'channel-only' && (!setting.channel || setting.workstream || setting.queue)) {
                return false;
            }
            if (currentFilter === 'workstream-only' && (!setting.workstream || setting.channel || setting.queue)) {
                return false;
            }
            if (currentFilter === 'queue-only' && (!setting.queue || setting.channel || setting.workstream)) {
                return false;
            }

            // Apply search
            if (currentSearch) {
                const searchLower = currentSearch.toLowerCase();
                return (
                    setting.category.toLowerCase().includes(searchLower) ||
                    setting.name.toLowerCase().includes(searchLower) ||
                    setting.description.toLowerCase().includes(searchLower)
                );
            }

            return true;
        });

        filteredData.forEach((setting, index) => {
            const row = document.createElement('tr');

            // Add staggered animation
            row.style.animation = `fadeIn 0.3s ease-out ${index * 0.02}s backwards`;

            row.innerHTML = `
                <td class="category-cell">${setting.category}</td>
                <td class="setting-name">${setting.name}</td>
                <td class="center-align">
                    ${setting.channel ? '<span class="check-mark">✓</span>' : '<span class="cross-mark">✗</span>'}
                </td>
                <td class="center-align">
                    ${setting.workstream ? '<span class="check-mark">✓</span>' : '<span class="cross-mark">✗</span>'}
                </td>
                <td class="center-align">
                    ${setting.queue ? '<span class="check-mark">✓</span>' : '<span class="cross-mark">✗</span>'}
                </td>
                <td class="description">${setting.description}</td>
            `;

            tableBody.appendChild(row);
        });

        updateSummary();
    }

    // Update summary statistics
    function updateSummary() {
        const total = settingsData.length;
        const allThree = settingsData.filter(s => s.channel && s.workstream && s.queue).length;
        const channelOnly = settingsData.filter(s => s.channel && !s.workstream && !s.queue).length;
        const workstreamOnly = settingsData.filter(s => !s.channel && s.workstream && !s.queue).length;
        const queueOnly = settingsData.filter(s => !s.channel && !s.workstream && s.queue).length;

        document.getElementById('totalSettings').textContent = total;
        document.getElementById('allThreeSettings').textContent = allThree;
        document.getElementById('channelOnly').textContent = channelOnly;
        document.getElementById('workstreamOnly').textContent = workstreamOnly;
        document.getElementById('queueOnly').textContent = queueOnly;
    }

    // Search functionality - works with Fluent UI text field
    searchInput.addEventListener('input', function(e) {
        currentSearch = e.target.value;
        renderTable();
    });

    // Filter functionality - works with Fluent UI buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.appearance = 'stealth';
            });
            this.classList.add('active');
            this.appearance = 'primary';

            // Apply filter
            currentFilter = this.dataset.filter;
            renderTable();
        });
    });

    // Initial render
    renderTable();
});
