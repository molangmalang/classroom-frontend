import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: "CHBE301",
        name: "Protein Thermodynamics & Folding",
        department: "CS",
        description: "An advanced look into protein folding transitions, structural stability, and the thermodynamic crisis that leads to amyloid fibril aggregation in neurodegenerative pathways.",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        code: "CS204",
        name: "Data Structures & Algos for Engineers",
        department: "CS",
        description: "Mastering foundational data logic, arrays, and memory allocation protocols. Essential for building clean pipelines and optimizing processing efficiency in modern applications.",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        code: "MATH112",
        name: "Stochastic Models & Valuation",
        department: "Math",
        description: "Exploration of continuous-time probability models, partial differential equations, and mathematical frameworks used to analyze volatile systems and institutional options pricing models.",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        code: "ENGL210",
        name: "Technical Writing & Research Storytelling",
        department: "English",
        description: "Translating complex scientific data and postgraduate research insights into compelling narratives. Focuses on clarity, impact, and structuring methodologies for academic and professional audiences.",
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        code: "CS350",
        name: "Distributed Systems & Cloud Architecture",
        department: "CS",
        description: "Analyzing infrastructure reliability and data replication protocols across distributed nodes. Prevents pipeline failures and ensures data persistence without real-time corruption.",
        createdAt: new Date().toISOString()
    },
    {
        id: 6,
        code: "MATH201",
        name: "Linear Algebra & Matrix Operations",
        department: "Math",
        description: "Core mathematical foundations covering vector spaces, eigenvalues, and multi-dimensional coordinate transformations. Heavily utilized in algorithmic modeling and data analysis pipelines.",
        createdAt: new Date().toISOString()
    },
    {
        id: 7,
        code: "ENGL105",
        name: "Introduction to Academic Discourse",
        department: "English",
        description: "Developing foundational skills in textual analysis, critical argumentation, and academic citation formats required for peer-reviewed journal contributions and research reporting.",
        createdAt: new Date().toISOString()
    }
];