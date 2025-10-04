import type { Block } from 'payload'

export const AgentProfile: Block = {
  slug: 'agentProfile',
  interfaceName: 'AgentProfileBlock',
  labels: {
    singular: 'Agent Profile',
    plural: 'Agent Profile',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Meet Your Agent',
      admin: {
        description: 'Section heading',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Optional subtitle',
      },
    },
    {
      name: 'agent',
      type: 'relationship',
      relationTo: 'agents',
      hasMany: false,
      required: true,
      admin: {
        description: 'Select the agent to feature',
      },
    },
    {
      name: 'showStats',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Agent Statistics',
      admin: {
        description: 'Display years of experience, properties sold, etc.',
      },
    },
    {
      name: 'showContactButton',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Contact Button',
    },
    {
      name: 'contactButtonText',
      type: 'text',
      defaultValue: 'Contact Me',
      admin: {
        condition: (data) => data.showContactButton,
      },
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'side-by-side',
      options: [
        {
          label: 'Side by Side',
          value: 'side-by-side',
        },
        {
          label: 'Centered',
          value: 'centered',
        },
      ],
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'white',
      options: [
        {
          label: 'White',
          value: 'white',
        },
        {
          label: 'Light Gray',
          value: 'gray',
        },
        {
          label: 'Blue',
          value: 'blue',
        },
      ],
    },
  ],
}
