import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'gloriapresscottgp805@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Fernando, I am reaching out to you because...',

    oldPortfolio: 'https://github.com/ckstck'
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/ckstck' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/fernando-interiano-1590493b7/' }
];

export const MY_STACK = {
    'Languages & Frontend': [
        {
            name: 'C#',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
        },
        {
            name: 'JavaScript',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        },
        {
            name: 'TypeScript',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
        },
        {
            name: 'React',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        },
        {
            name: 'Angular',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
        },
        {
            name: 'HTML5',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        },
        {
            name: 'CSS3',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        },
    ],

    '.NET & Backend': [
        {
            name: '.NET',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg',
        },
        {
            name: '.NET Core',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        },
        {
            name: 'ASP.NET Core',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        },
        {
            name: 'RESTful APIs',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg',
        },
        {
            name: 'Entity Framework',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        },
        {
            name: 'Razor',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg',
        },
    ],

    'Databases & Search': [
        {
            name: 'SQL Server',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
        },
        {
            name: 'MySQL',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
        },
        {
            name: 'MongoDB',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
        },
        {
            name: 'Cosmos DB',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
        },
        {
            name: 'T-SQL',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
        },
    ],

    'Cloud, DevOps & QA': [
        {
            name: 'Azure',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
        },
        {
            name: 'Azure DevOps',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
        },
        {
            name: 'Docker',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
        },
        {
            name: 'Kubernetes',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
        },
        {
            name: 'Git',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        },
        {
            name: 'xUnit / NUnit',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Marketplace Reporting Tools',
        slug: 'marketplace-reporting-tools',
        year: 2024,
        description: `
            Built and improved internal reporting tools for e-commerce marketplace analytics and retail operations.
            The work focused on making Amazon, Walmart, and retail media data easier for business teams to collect,
            review, and use in day-to-day reporting.
            <br/><br/>
            Focus Areas:<br/>
            <ul>
                <li>Developed C# and ASP.NET Core services for reporting and analytics workflows</li>
                <li>Integrated third-party marketplace APIs and normalized incoming data</li>
                <li>Improved MySQL queries, joins, indexes, and data validation checks</li>
                <li>Updated Razor and JavaScript interfaces for clearer internal workflows</li>
            </ul>
        `,
        role: `
            Senior Full Stack Developer at CleverIT Group<br/>
            Worked with stakeholders and engineering teams to refine requirements, plan features, support releases,
            review code, debug production issues, and improve delivery through CI/CD and UAT support.
        `,
        techStack: [
            'C#',
            '.NET Core',
            'ASP.NET Core',
            'Razor',
            'JavaScript',
            'MySQL',
            'RESTful APIs',
            'OAuth',
            'JWT',
        ],
        thumbnail: '/projects/thumbnail/1.jpg',
        longThumbnail: '/projects/long/1.jpg',
        images: [
            '/projects/images/1_1.png',
            '/projects/images/1_2.png',
        ],
    },
    {
        title: 'Healthcare SaaS Workflows',
        slug: 'healthcare-saas-workflows',
        techStack: [
            'C#',
            '.NET Core',
            'ASP.NET Core',
            'React',
            'Angular',
            'SQL Server',
            'Azure DevOps',
        ],
        thumbnail: '/projects/thumbnail/2.png',
        longThumbnail: '/projects/long/2.png',
        images: [
            '/projects/images/2_1.png',
            '/projects/images/2_2.webp',
            '/projects/images/2_3.png',
        ],
        year: 2022,
        description: `
            Delivered healthcare SaaS features for secure provider and patient workflows. The work balanced backend
            reliability, data integrity, frontend usability, and release support in a regulated product environment.
            <br/><br/>
            Focus Areas:<br/>
            <ul>
                <li>Designed and maintained ASP.NET Core Web API services</li>
                <li>Built SQL Server and T-SQL workflows with transaction handling and query tuning</li>
                <li>Modernized React, Angular, TypeScript, HTML, and CSS user flows</li>
                <li>Supported UAT, production validation, automated deployments, and regression testing</li>
            </ul>
        `,
        role: `Senior Software Engineer<br/>
            Collaborated with product, QA, compliance, and engineering teams to refine requirements, estimate work,
            deliver platform enhancements, review code, mentor developers, and improve test coverage with xUnit,
            NUnit, and integration tests.`,
    },
    {
        title: 'SaaS Admin and Reporting Features',
        slug: 'saas-admin-reporting-tools',
        techStack: [
            'C#',
            '.NET Core',
            'ASP.NET Core',
            'Razor',
            'JavaScript',
            'SQL Server',
            'MySQL',
        ],
        thumbnail: '/projects/thumbnail/3.webp',
        longThumbnail: '/projects/long/3.webp',
        images: [
            '/projects/images/3_1.png',
            '/projects/images/3_2.webp',
            '/projects/images/3_3.png',
        ],
        year: 2021,
        description: `
            Built customer-facing SaaS features and internal admin/reporting screens used to support product operations.
            The work was practical full-stack engineering: API changes, database updates, UI improvements, testing,
            debugging, and release support.
            <br/><br/>
            Focus Areas:<br/>
            <ul>
                <li>Built and maintained RESTful API endpoints with Entity Framework and LINQ</li>
                <li>Improved Razor views, JavaScript behavior, and HTML/CSS layouts</li>
                <li>Optimized SQL Server and MySQL queries for reporting screens</li>
                <li>Added MSTest/xUnit and integration tests for safer releases</li>
            </ul>
        `,
        role: `Software Engineer<br/>
            Worked with senior engineers, product managers, and QA to clarify requirements, identify dependencies,
            ship incremental improvements, participate in peer reviews, and support releases through Git and CI/CD
            workflows.`,
    },
    {
        title: 'Azure Cloud Application Support',
        slug: 'azure-cloud-application-features',
        techStack: [
            'C#',
            '.NET Core',
            'ASP.NET Core',
            'Azure',
            'REST APIs',
            'SQL Server',
            'React',
            'Angular',
        ],
        thumbnail: '/projects/thumbnail/4.png',
        longThumbnail: '/projects/long/4.png',
        images: [
            '/projects/images/4_1.svg',
            '/projects/images/4_2.webp',
            '/projects/images/4_3.png',
        ],
        year: 2019,
        description: `
            Contributed to cloud-hosted application features, internal tooling, and customer solution workflows on Azure.
            The work included backend updates, secure API patterns, frontend changes, documentation, testing, and
            production support under senior engineering guidance.
            <br/><br/>
            Focus Areas:<br/>
            <ul>
                <li>Implemented C#, .NET Core, and ASP.NET Core backend updates</li>
                <li>Worked with Azure-hosted services, REST APIs, and SQL Server data access</li>
                <li>Updated Razor, React, Angular, TypeScript, JavaScript, HTML, and CSS features</li>
                <li>Supported debugging, CI/CD validation, release readiness, and documentation</li>
            </ul>
        `,
        role: `Software Engineer<br/>
            Worked with engineers, program managers, and QA stakeholders during requirement clarification, design
            reviews, Agile ceremonies, testing, release readiness checks, and production support.`,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Senior Full Stack Developer',
        company: 'CleverIT Group',
        duration: 'Jul 2024 - Present',
    },
    {
        title: 'Senior Software Engineer',
        company: 'Axxess',
        duration: 'Jan 2022 - Jun 2024',
    },
    {
        title: 'Software Engineer',
        company: 'G2',
        duration: 'Jan 2021 - Dec 2021',
    },
    {
        title: 'Software Engineer',
        company: 'Microsoft',
        duration: 'Jun 2019 - Dec 2020',
    },
];

export const MY_EDUCATION = [
    {
        degree: "Bachelor's Degree, Computer Science",
        school: 'University of Texas at Austin',
        duration: '2015 - 2019',
        location: 'Austin, Texas',
    },
];
