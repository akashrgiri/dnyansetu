
const searchData = [
    {
        "title": "BBA",
        "link": "bba.html",
        "keywords": "bba undergraduate business",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Corporate Governance and Business Ethics",
                "code": "BBA2PF01A",
                "id": "BBA2PF01A"
            },
            {
                "name": "Strategic Management",
                "code": "BBA2PF02A",
                "id": "BBA2PF02A"
            },
            {
                "name": "Business Research",
                "code": "BBA2PM01A",
                "id": "BBA2PM01A"
            },
            {
                "name": "Legal Aspects of Business",
                "code": "BBA2PM02A",
                "id": "BBA2PM02A"
            },
            {
                "name": "Organizational Change & Development",
                "code": "BAG2PE11A",
                "id": "BAG2PE11A"
            },
            {
                "name": "Security Analysis and Portfolio Management",
                "code": "BAG2PE21A",
                "id": "BAG2PE21A"
            },
            {
                "name": "Retail Management",
                "code": "BAG2PE31A",
                "id": "BAG2PE31A"
            },
            {
                "name": "Project-Based Learning - I",
                "code": "BAG2PR01A",
                "id": "BAG2PR01A"
            },
            {
                "name": "Spiritual and Cultural Heritage: Indian Experience",
                "code": "PCE2UC02A",
                "id": "PCE2UC02A"
            },
            {
                "name": "Rural Immersion",
                "code": "WPU2UC22A",
                "id": "WPU2UC22A"
            },
            {
                "name": "Research Innovation Design Entrepreneurship (RIDE)",
                "code": "WPU2UC21A",
                "id": "WPU2UC21A"
            },
            {
                "name": "Financial Management",
                "code": "BAG2PM03A",
                "id": "BAG2PM03A"
            },
            {
                "name": "Foreign Language - German",
                "code": "BAG2PM04A",
                "id": "BAG2PM04A"
            },
            {
                "name": "Organizational Behaviour",
                "code": "BAG2PM06A",
                "id": "BAG2PM06A"
            },
            {
                "name": "Production and Operations Management",
                "code": "BAG2PM07A",
                "id": "BAG2PM07A"
            },
            {
                "name": "Industrial Relations & Labour Laws",
                "code": "BAG2PE12A",
                "id": "BAG2PE12A"
            },
            {
                "name": "Business Taxation",
                "code": "BAG2PE22A",
                "id": "BAG2PE22A"
            },
            {
                "name": "Branding & Advertising",
                "code": "BAG2PE32A",
                "id": "BAG2PE32A"
            },
            {
                "name": "Project-Based Learning - II",
                "code": "BAG2PR02A",
                "id": "BAG2PR02A"
            },
            {
                "name": "Indian Constitution",
                "code": "WPU2UC01A",
                "id": "WPU2UC01A"
            },
            {
                "name": "CSR Planning and Strategies",
                "code": "BAG3PM01A",
                "id": "BAG3PM01A"
            },
            {
                "name": "Financial System, Markets and Services",
                "code": "BAG3PMO2A",
                "id": "BAG3PMO2A"
            },
            {
                "name": "Innovation and Entrepreneurship Management",
                "code": "BAG3PM03A",
                "id": "BAG3PM03A"
            },
            {
                "name": "Strategic HRM & HR Practices",
                "code": "BAG3PE13A",
                "id": "BAG3PE13A"
            },
            {
                "name": "Foreign Exchange Operations",
                "code": "BAG3PE23A",
                "id": "BAG3PE23A"
            },
            {
                "name": "Services Marketing",
                "code": "BAG3PE33A",
                "id": "BAG3PE33A"
            },
            {
                "name": "Project Based Learning - III",
                "code": "BBA3PR01A",
                "id": "BBA3PR01A"
            },
            {
                "name": "Internship",
                "code": "BBA3PR02A",
                "id": "BBA3PR02A"
            },
            {
                "name": "Managing Conflicts Peacefully: Tools and Techniques",
                "code": "PCE3UCO3A",
                "id": "PCE3UCO3A"
            },
            {
                "name": "Business Analytics",
                "code": "BAG3PM04A",
                "id": "BAG3PM04A"
            },
            {
                "name": "Business Simulation",
                "code": "BAG3PM05A",
                "id": "BAG3PM05A"
            },
            {
                "name": "E-Commerce",
                "code": "BAG3PM06A",
                "id": "BAG3PM06A"
            },
            {
                "name": "Personal Financial Planning",
                "code": "BAG3PM07A",
                "id": "BAG3PM07A"
            },
            {
                "name": "Selling & Negotiation Skills",
                "code": "BAG3PM08A",
                "id": "BAG3PM08A"
            },
            {
                "name": "Supply Chain and Logistic Management",
                "code": "BAG3PM09A",
                "id": "BAG3PM09A"
            },
            {
                "name": "International HRM",
                "code": "BAG3PE14A",
                "id": "BAG3PE14A"
            },
            {
                "name": "Financial Derivatives",
                "code": "BAG3PE24A",
                "id": "BAG3PE24A"
            },
            {
                "name": "Consumer Behaviour",
                "code": "BAG3PE34A",
                "id": "BAG3PE34A"
            },
            {
                "name": "Project-Based Learning - IV",
                "code": "BBA3PR03A",
                "id": "BBA3PR03A"
            },
            {
                "name": "National Academic Immersion",
                "code": "WPU3UC23A",
                "id": "WPU3UC23A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Business Law",
                "code": "MGU2199B",
                "id": "MGU2199B"
            },
            {
                "name": "Cost & Management Accounting",
                "code": "MGU2200B",
                "id": "MGU2200B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU3174B",
                "id": "MGU3174B"
            },
            {
                "name": "Artificial Intelligence & Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Philosophy of Science and Religion / Spirituality",
                "code": "WPC600IB",
                "id": "WPC600IB"
            },
            {
                "name": "Analysis of Financial Statement",
                "code": "MGU2207B",
                "id": "MGU2207B"
            },
            {
                "name": "Sales & Distribution Management",
                "code": "MGU2209B",
                "id": "MGU2209B"
            },
            {
                "name": "HR Practices",
                "code": "MGU2212B",
                "id": "MGU2212B"
            },
            {
                "name": "Financial Services and Markets",
                "code": "MGU2208B",
                "id": "MGU2208B"
            },
            {
                "name": "Consumer Behaviour",
                "code": "MGU2210B",
                "id": "MGU2210B"
            },
            {
                "name": "IR and Labor Laws",
                "code": "MGU2213B",
                "id": "MGU2213B"
            },
            {
                "name": "Financial Management",
                "code": "MGU1151",
                "id": "MGU1151"
            },
            {
                "name": "Advertising Management",
                "code": "MGU2211B",
                "id": "MGU2211B"
            },
            {
                "name": "Organizational Development",
                "code": "MGU2214B",
                "id": "MGU2214B"
            },
            {
                "name": "Introduction to Corporate Social Responsibility",
                "code": "MGU1152B",
                "id": "MGU1152B"
            },
            {
                "name": "Introduction to Sports Management and Sports Industry",
                "code": "MGU1153B",
                "id": "MGU1153B"
            },
            {
                "name": "Inventory Management",
                "code": "MGU1154B",
                "id": "MGU1154B"
            },
            {
                "name": "Introduction to Entrepreneurship",
                "code": "MGU1156B",
                "id": "MGU1156B"
            },
            {
                "name": "Basics of Psychology",
                "code": "MGU1157B",
                "id": "MGU1157B"
            },
            {
                "name": "Operations & Supply Chain Management",
                "code": "MGU1158B",
                "id": "MGU1158B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Vishwadharmi Dr. Vishwanath Karad's Theory of World Peace",
                "code": "WPC6002B",
                "id": "WPC6002B"
            },
            {
                "name": "Advanced Accounting and Auditing",
                "code": "MGU3266B",
                "id": "MGU3266B"
            },
            {
                "name": "Services Marketing",
                "code": "MGU3267B",
                "id": "MGU3267B"
            },
            {
                "name": "Organizational Behaviour",
                "code": "MGU3268B",
                "id": "MGU3268B"
            },
            {
                "name": "Taxation",
                "code": "MGU3269B",
                "id": "MGU3269B"
            },
            {
                "name": "Brand Management",
                "code": "MGU3270B",
                "id": "MGU3270B"
            },
            {
                "name": "Strategic HRM",
                "code": "MGU3271B",
                "id": "MGU3271B"
            },
            {
                "name": "Securities Analysis and Portfolio Management",
                "code": "MGU3272B",
                "id": "MGU3272B"
            },
            {
                "name": "Digital Marketing",
                "code": "MGU3273B",
                "id": "MGU3273B"
            },
            {
                "name": "Labor Laws",
                "code": "MGU3274B",
                "id": "MGU3274B"
            },
            {
                "name": "Social Entrepreneurship",
                "code": "MGU3275B",
                "id": "MGU3275B"
            },
            {
                "name": "Sports Organization and Administration",
                "code": "MGU3276B",
                "id": "MGU3276B"
            },
            {
                "name": "Global Logistics Management",
                "code": "MGU3277B",
                "id": "MGU3277B"
            },
            {
                "name": "Innovation Management & Entrepreneurial Finance",
                "code": "MGU3278B",
                "id": "MGU3278B"
            },
            {
                "name": "Graphic Designing",
                "code": "MGU1183B",
                "id": "MGU1183B"
            },
            {
                "name": "Data Science",
                "code": "MGU1184B",
                "id": "MGU1184B"
            },
            {
                "name": "Academic Writing",
                "code": "MGU1185B",
                "id": "MGU1185B"
            },
            {
                "name": "Indian Tradition, Culture and Heritage",
                "code": "WPC2004",
                "id": "WPC2004"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "Projects in Finance",
                "code": "MGU3353B",
                "id": "MGU3353B"
            },
            {
                "name": "Projects in Marketing",
                "code": "MGU3354B",
                "id": "MGU3354B"
            },
            {
                "name": "Projects in HRM",
                "code": "MGU3355B",
                "id": "MGU3355B"
            },
            {
                "name": "Introduction to International Finance",
                "code": "MGU2259B",
                "id": "MGU2259B"
            },
            {
                "name": "Introduction to International Marketing",
                "code": "MGU2260B",
                "id": "MGU2260B"
            },
            {
                "name": "Introduction to International HRM",
                "code": "MGU2261B",
                "id": "MGU2261B"
            },
            {
                "name": "Financial Modeling",
                "code": "MGU3356B",
                "id": "MGU3356B"
            },
            {
                "name": "Customer Relationship Management",
                "code": "MGU3263B",
                "id": "MGU3263B"
            },
            {
                "name": "HR Analytics",
                "code": "MGU3357B",
                "id": "MGU3357B"
            },
            {
                "name": "CSR Planning and Strategy",
                "code": "MGU2234B",
                "id": "MGU2234B"
            },
            {
                "name": "Sports Event Management",
                "code": "MGU3368B",
                "id": "MGU3368B"
            },
            {
                "name": "Supply Chain Risk Modeling & Management",
                "code": "MGU3358B",
                "id": "MGU3358B"
            },
            {
                "name": "Practices in Start-Ups and New Ventures",
                "code": "MGU3201B",
                "id": "MGU3201B"
            },
            {
                "name": "E-Commerce & Cyber Law",
                "code": "MGU2262B",
                "id": "MGU2262B"
            },
            {
                "name": "Strategic Management",
                "code": "MGU3359B",
                "id": "MGU3359B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA BA",
        "link": "bba_ba.html",
        "keywords": "bba business analytics data undergraduate",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Corporate Governance and Business Ethics",
                "code": "BBA2PF10A",
                "id": "BBA2PF10A"
            },
            {
                "name": "Strategic Management",
                "code": "BBA2PF11A",
                "id": "BBA2PF11A"
            },
            {
                "name": "Business Research",
                "code": "BBA2PM03A",
                "id": "BBA2PM03A"
            },
            {
                "name": "Legal Aspects of Business",
                "code": "BBA2PM04A",
                "id": "BBA2PM04A"
            },
            {
                "name": "Introduction to BA",
                "code": "BBA2PE01A",
                "id": "BBA2PE01A"
            },
            {
                "name": "Project-Based Learning - I",
                "code": "BBA2PR01A",
                "id": "BBA2PR01A"
            },
            {
                "name": "Spiritual and Cultural Heritage: Indian Experience",
                "code": "PCE2UC02A",
                "id": "PCE2UC02A"
            },
            {
                "name": "Research Innovation Design Entrepreneurship (RIDE)",
                "code": "WPU2UC22A",
                "id": "WPU2UC22A"
            },
            {
                "name": "Rural Immersion",
                "code": "WPU2UC21A",
                "id": "WPU2UC21A"
            },
            {
                "name": "Database Management System",
                "code": "BAN2PM03A",
                "id": "BAN2PM03A"
            },
            {
                "name": "Data Science and Machine Learning",
                "code": "BAN2PM04A",
                "id": "BAN2PM04A"
            },
            {
                "name": "Data Visualization Tools",
                "code": "BAN2PM05A",
                "id": "BAN2PM05A"
            },
            {
                "name": "Python Programming",
                "code": "BAN2PM06A",
                "id": "BAN2PM06A"
            },
            {
                "name": "Marketing and Retail Analytics",
                "code": "BAN2PE12A",
                "id": "BAN2PE12A"
            },
            {
                "name": "Project-Based Learning - II",
                "code": "BBA2PR02A",
                "id": "BBA2PR02A"
            },
            {
                "name": "Indian Constitution",
                "code": "WPU2UC01A",
                "id": "WPU2UC01A"
            },
            {
                "name": "Data Warehousing and Data Mining",
                "code": "BAN3PM01A",
                "id": "BAN3PM01A"
            },
            {
                "name": "R Programming",
                "code": "BAN3PM02A",
                "id": "BAN3PM02A"
            },
            {
                "name": "Big Data Analytics Lab",
                "code": "BAN3PM03A",
                "id": "BAN3PM03A"
            },
            {
                "name": "Operations and Supply Chain Analytics",
                "code": "BAN3PE13A",
                "id": "BAN3PE13A"
            },
            {
                "name": "Internship",
                "code": "BBA3PR01A",
                "id": "BBA3PR01A"
            },
            {
                "name": "Project Based Learning - III",
                "code": "BBA3PR02A",
                "id": "BBA3PR02A"
            },
            {
                "name": "Managing Conflicts Peacefully: Tools and Techniques",
                "code": "PCE3UC03A",
                "id": "PCE3UC03A"
            },
            {
                "name": "Business Simulation",
                "code": "BAN3PM04A",
                "id": "BAN3PM04A"
            },
            {
                "name": "Cloud Computing",
                "code": "BAN3PM05A",
                "id": "BAN3PM05A"
            },
            {
                "name": "Cyber Security and Cyber Law",
                "code": "BAN3PM06A",
                "id": "BAN3PM06A"
            },
            {
                "name": "Design Thinking",
                "code": "BAN3PM07A",
                "id": "BAN3PM07A"
            },
            {
                "name": "Social Media and Web Analytics",
                "code": "BAN3PM08A",
                "id": "BAN3PM08A"
            },
            {
                "name": "Finance Analytics",
                "code": "BAN3PE14A",
                "id": "BAN3PE14A"
            },
            {
                "name": "Project-Based Learning - IV",
                "code": "BBA3PR03A",
                "id": "BBA3PR03A"
            },
            {
                "name": "National Academic Immersion",
                "code": "WPU3UC23A",
                "id": "WPU3UC23A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Basics of HRM",
                "code": "MGU1149B",
                "id": "MGU1149B"
            },
            {
                "name": "Introduction to DBMS",
                "code": "MGU1150B",
                "id": "MGU1150B"
            },
            {
                "name": "Data Warehouse",
                "code": "MGU2206B",
                "id": "MGU2206B"
            },
            {
                "name": "Artificial Intelligence and Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144F",
                "id": "MGU1144F"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Community Engagement Service *",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Philosophy of Science and Religion / Spirituality",
                "code": "WPC2010B",
                "id": "WPC2010B"
            },
            {
                "name": "Introduction to Business Analytics",
                "code": "MGU1178B",
                "id": "MGU1178B"
            },
            {
                "name": "Python Programming",
                "code": "MGU2230B",
                "id": "MGU2230B"
            },
            {
                "name": "Marketing Analytics",
                "code": "MGU2231B",
                "id": "MGU2231B"
            },
            {
                "name": "Rural Marketing",
                "code": "MGU2232B",
                "id": "MGU2232B"
            },
            {
                "name": "Introduction to CSR",
                "code": "MGU1179B",
                "id": "MGU1179B"
            },
            {
                "name": "Data Visualization",
                "code": "MGU1166B",
                "id": "MGU1166B"
            },
            {
                "name": "Academic Writing",
                "code": "MGU1161B",
                "id": "MGU1161B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Scientific Studies of Mind, Matter, Spirit and Consciousness",
                "code": "WPC6002B",
                "id": "WPC6002B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU3280B",
                "id": "MGU3280B"
            },
            {
                "name": "Big Data Analytics",
                "code": "MGU3281B",
                "id": "MGU3281B"
            },
            {
                "name": "Data Analysis with R",
                "code": "MGU3282B",
                "id": "MGU3282B"
            },
            {
                "name": "Market Research",
                "code": "MGU3283B",
                "id": "MGU3283B"
            },
            {
                "name": "Social Entrepreneurship",
                "code": "MGU3275B",
                "id": "MGU3275B"
            },
            {
                "name": "Banking Finance and Insurance",
                "code": "MGU1186B",
                "id": "MGU1186B"
            },
            {
                "name": "Cloud Computing",
                "code": "MGU3284B",
                "id": "MGU3284B"
            },
            {
                "name": "Digital Marketing",
                "code": "MGU3273B",
                "id": "MGU3273B"
            },
            {
                "name": "Indian Tradition, Culture, and Heritage",
                "code": "WPC2004",
                "id": "WPC2004"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "Customer Analytics",
                "code": "MGU3360B",
                "id": "MGU3360B"
            },
            {
                "name": "HR Analytics",
                "code": "MGU3357B",
                "id": "MGU3357B"
            },
            {
                "name": "Supply Chain Analytics",
                "code": "MGU3361B",
                "id": "MGU3361B"
            },
            {
                "name": "Advertising Management",
                "code": "MGU2211B",
                "id": "MGU2211B"
            },
            {
                "name": "CSR Planning & Strategy",
                "code": "MGU2234B",
                "id": "MGU2234B"
            },
            {
                "name": "Technology Entrepreneurship",
                "code": "MGU2272B",
                "id": "MGU2272B"
            },
            {
                "name": "Strategic Management",
                "code": "MGU3359B",
                "id": "MGU3359B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA BFI",
        "link": "bba_bfi.html",
        "keywords": "bba banking finance insurance undergraduate bfi",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Corporate Governance and Business Ethics",
                "code": "BBA2PF01A",
                "id": "BBA2PF01A"
            },
            {
                "name": "Strategic Management",
                "code": "BBA2PF02A",
                "id": "BBA2PF02A"
            },
            {
                "name": "Business Research",
                "code": "BBA2PM01A",
                "id": "BBA2PM01A"
            },
            {
                "name": "Legal Aspects of Business",
                "code": "BBA2PM02A",
                "id": "BBA2PM02A"
            },
            {
                "name": "Financial Planning and Wealth Management",
                "code": "BFI2PE11A",
                "id": "BFI2PE11A"
            },
            {
                "name": "Project Based Learning - I",
                "code": "BFI2PR01A",
                "id": "BFI2PR01A"
            },
            {
                "name": "Spiritual and Cultural heritage: Indian Experience",
                "code": "PCE2UC02A",
                "id": "PCE2UC02A"
            },
            {
                "name": "Rural Immersion",
                "code": "WPU2UC21A",
                "id": "WPU2UC21A"
            },
            {
                "name": "Research Innovation Design Entrepreneurship (RIDE)",
                "code": "WPU2UC22A",
                "id": "WPU2UC22A"
            },
            {
                "name": "Financial Derivatives",
                "code": "BFI2PM03A",
                "id": "BFI2PM03A"
            },
            {
                "name": "Fintech for Capital Markets",
                "code": "BFI2PM04A",
                "id": "BFI2PM04A"
            },
            {
                "name": "Insurance and Mutual Fund",
                "code": "BFI2PM05A",
                "id": "BFI2PM05A"
            },
            {
                "name": "Marketing of Financial Services",
                "code": "BFI2PM06A",
                "id": "BFI2PM06A"
            },
            {
                "name": "Financial Econometrics Methods and Applications",
                "code": "BFI2PE12A",
                "id": "BFI2PE12A"
            },
            {
                "name": "Project Based Learning - II",
                "code": "BBA2PR01A",
                "id": "BBA2PR01A"
            },
            {
                "name": "Indian Constitution",
                "code": "WPU2UC01A",
                "id": "WPU2UC01A"
            },
            {
                "name": "Security Analysis and Portfolio Management",
                "code": "BFI3PM01A",
                "id": "BFI3PM01A"
            },
            {
                "name": "Technical Analysis",
                "code": "BFI3PM02A",
                "id": "BFI3PM02A"
            },
            {
                "name": "Treasury and Risk Management",
                "code": "BFI3PM03A",
                "id": "BFI3PM03A"
            },
            {
                "name": "Taxation for Managers",
                "code": "BFI3PE13A",
                "id": "BFI3PE13A"
            },
            {
                "name": "Internship",
                "code": "BFI3PR02A",
                "id": "BFI3PR02A"
            },
            {
                "name": "Project Based Learning - III",
                "code": "BBA3PR01A",
                "id": "BBA3PR01A"
            },
            {
                "name": "Managing Conflicts Peacefully : Tools and Techniques",
                "code": "PCE3UC03A",
                "id": "PCE3UC03A"
            },
            {
                "name": "Behavioural Finance",
                "code": "BFI3PM04A",
                "id": "BFI3PM04A"
            },
            {
                "name": "Business Analytics",
                "code": "BFI3PM05A",
                "id": "BFI3PM05A"
            },
            {
                "name": "Business Simulation",
                "code": "BFI3PM06A",
                "id": "BFI3PM06A"
            },
            {
                "name": "Financial Modeling",
                "code": "BFI3PM07A",
                "id": "BFI3PM07A"
            },
            {
                "name": "Retail Banking and Operations",
                "code": "BFI3PM08A",
                "id": "BFI3PM08A"
            },
            {
                "name": "Fixed Income Securities and Structured Finance",
                "code": "BFI3PE14A",
                "id": "BFI3PE14A"
            },
            {
                "name": "Project Based Learning - IV",
                "code": "BBA3PR03A",
                "id": "BBA3PR03A"
            },
            {
                "name": "National Academic Immersion",
                "code": "WPU3UC23A",
                "id": "WPU3UC23A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU2195B",
                "id": "MGU2195B"
            },
            {
                "name": "Financial Markets & Institutions",
                "code": "MGU2196B",
                "id": "MGU2196B"
            },
            {
                "name": "Financial Management",
                "code": "MGU2197B",
                "id": "MGU2197B"
            },
            {
                "name": "Customer Relationship Management",
                "code": "MGU2198B",
                "id": "MGU2198B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Philosophy of Science and Religion Spirituality",
                "code": "WPC600IB",
                "id": "WPC600IB"
            },
            {
                "name": "Banking Management & Regulatory Framework",
                "code": "MGU2225B",
                "id": "MGU2225B"
            },
            {
                "name": "Financial Planning & Wealth Management",
                "code": "MGU2226B",
                "id": "MGU2226B"
            },
            {
                "name": "Financial Derivatives",
                "code": "MGU2227B",
                "id": "MGU2227B"
            },
            {
                "name": "Business Law",
                "code": "MGU1167B",
                "id": "MGU1167B"
            },
            {
                "name": "Anti-Money Laundering and Know Your Customer",
                "code": "MGU2228B",
                "id": "MGU2228B"
            },
            {
                "name": "Financial Services",
                "code": "MGU2229",
                "id": "MGU2229"
            },
            {
                "name": "Data Science",
                "code": "MGU11600",
                "id": "MGU11600"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Vishwadharmi Dr. Vishwanath Karad's Theory of World Peace",
                "code": "WPC6002B",
                "id": "WPC6002B"
            },
            {
                "name": "Insurance Management & Regulatory Framework",
                "code": "MGU3285B",
                "id": "MGU3285B"
            },
            {
                "name": "Treasury & Risk Management",
                "code": "MGU3286B",
                "id": "MGU3286B"
            },
            {
                "name": "Marketing of Financial Services",
                "code": "MGU3287B",
                "id": "MGU3287B"
            },
            {
                "name": "Taxation Laws & Practices",
                "code": "MGU3288B",
                "id": "MGU3288B"
            },
            {
                "name": "Behavioral Finance",
                "code": "MGU3289B",
                "id": "MGU3289B"
            },
            {
                "name": "Security Analysis and Portfolio Management",
                "code": "MGU3290B",
                "id": "MGU3290B"
            },
            {
                "name": "Introduction to Actuarial Science",
                "code": "MGU3291B",
                "id": "MGU3291B"
            },
            {
                "name": "Internship",
                "code": "MGU2256",
                "id": "MGU2256"
            },
            {
                "name": "Insurance Claim Management",
                "code": "MGU3187B",
                "id": "MGU3187B"
            },
            {
                "name": "Retail Banking",
                "code": "MGU3186B",
                "id": "MGU3186B"
            },
            {
                "name": "Principles of Credit Management",
                "code": "MGU2265B",
                "id": "MGU2265B"
            },
            {
                "name": "Business Policy and Strategic Management",
                "code": "MGU2266B",
                "id": "MGU2266B"
            },
            {
                "name": "E-Commerce and Cyber Security",
                "code": "MGU2267B",
                "id": "MGU2267B"
            },
            {
                "name": "Academic Writing",
                "code": "MGU1161B",
                "id": "MGU1161B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA DM",
        "link": "bba_dm.html",
        "keywords": "bba digital marketing undergraduate dm",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Corporate Governance and Business Ethics",
                "code": "BBA2PF01A",
                "id": "BBA2PF01A"
            },
            {
                "name": "Strategic Management",
                "code": "BBA2PF02A",
                "id": "BBA2PF02A"
            },
            {
                "name": "Business Research",
                "code": "BBA2PM01A",
                "id": "BBA2PM01A"
            },
            {
                "name": "Legal aspects of Business",
                "code": "BBA2PM02A",
                "id": "BBA2PM02A"
            },
            {
                "name": "Digital Consumer Behaviour",
                "code": "BDM2PE11A",
                "id": "BDM2PE11A"
            },
            {
                "name": "Project Based Learning - I",
                "code": "BBA2PR01A",
                "id": "BBA2PR01A"
            },
            {
                "name": "Spiritual and Cultural Heritage: Indian Experience",
                "code": "PCE2UC02A",
                "id": "PCE2UC02A"
            },
            {
                "name": "Research Innovation Design Entrepreneurship (RIDE)",
                "code": "WPU2UC22A",
                "id": "WPU2UC22A"
            },
            {
                "name": "Rural Immersion",
                "code": "WPU2UC21A",
                "id": "WPU2UC21A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Business Law",
                "code": "MGU2199B",
                "id": "MGU2199B"
            },
            {
                "name": "Integrated Marketing Communication",
                "code": "MGU2201B",
                "id": "MGU2201B"
            },
            {
                "name": "Creative Content Writing",
                "code": "MGU2202B",
                "id": "MGU2202B"
            },
            {
                "name": "E-Commerce",
                "code": "MGU2203B",
                "id": "MGU2203B"
            },
            {
                "name": "Artificial Intelligence & Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Universal Human Values - II",
                "code": "WPC2010B",
                "id": "WPC2010B"
            },
            {
                "name": "Consumer Behavior",
                "code": "MGU2210B",
                "id": "MGU2210B"
            },
            {
                "name": "Website Design and Development",
                "code": "MGU1174B",
                "id": "MGU1174B"
            },
            {
                "name": "SEO and SEM",
                "code": "MGU1175B",
                "id": "MGU1175B"
            },
            {
                "name": "Services Marketing",
                "code": "MGU1176B",
                "id": "MGU1176B"
            },
            {
                "name": "Organizational Behavior",
                "code": "MGU2224B",
                "id": "MGU2224B"
            },
            {
                "name": "Data Visualization",
                "code": "MGU1166B",
                "id": "MGU1166B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU1177B",
                "id": "MGU1177B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Vishwadharmi Dr. Vishwanath Karad's Theory of World Peace",
                "code": "WPC6002B",
                "id": "WPC6002B"
            },
            {
                "name": "Social Media Marketing",
                "code": "MGU3292B",
                "id": "MGU3292B"
            },
            {
                "name": "Mobile and Email Marketing",
                "code": "MGU3293B",
                "id": "MGU3293B"
            },
            {
                "name": "Digital Marketing Strategy",
                "code": "MGU3294B",
                "id": "MGU3294B"
            },
            {
                "name": "Customer Relationship Management",
                "code": "MGU3295B",
                "id": "MGU3295B"
            },
            {
                "name": "HR Practices",
                "code": "MGU3296B",
                "id": "MGU3296B"
            },
            {
                "name": "Disruptive Technology",
                "code": "MGU3297B",
                "id": "MGU3297B"
            },
            {
                "name": "Data Science",
                "code": "MGU1184B",
                "id": "MGU1184B"
            },
            {
                "name": "Digital Marketing Analytical Tools",
                "code": "MGU3298B",
                "id": "MGU3298B"
            },
            {
                "name": "Indian Tradition, Culture, and Heritage",
                "code": "WPC2004B",
                "id": "WPC2004B"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "Content Marketing",
                "code": "MGU3362B",
                "id": "MGU3362B"
            },
            {
                "name": "PPC Marketing",
                "code": "MGU3363B",
                "id": "MGU3363B"
            },
            {
                "name": "Digital Media Planning",
                "code": "MGU3364B",
                "id": "MGU3364B"
            },
            {
                "name": "Brand Management",
                "code": "MGU3195B",
                "id": "MGU3195B"
            },
            {
                "name": "Organizational Development",
                "code": "MGU2214B",
                "id": "MGU2214B"
            },
            {
                "name": "Podcasting: Digital Storytelling",
                "code": "MGU1170B",
                "id": "MGU1170B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Project-Based Learning",
                "code": "MGU2268B",
                "id": "MGU2268B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA GEB",
        "link": "bba_geb.html",
        "keywords": "bba global e-business undergraduate geb",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Business Environment and Entrepreneurship Development",
                "code": "MGU2194B",
                "id": "MGU2194B"
            },
            {
                "name": "Operations & Supply Chain Management",
                "code": "MGU2192B",
                "id": "MGU2192B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU2195B",
                "id": "MGU2195B"
            },
            {
                "name": "Artificial Intelligence & Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Philosophy of Science and ReligionSpirituality",
                "code": "WPC2010B",
                "id": "WPC2010B"
            },
            {
                "name": "Business Analytics",
                "code": "MGU1162B",
                "id": "MGU1162B"
            },
            {
                "name": "Global e-Business Technology",
                "code": "MGU1163B",
                "id": "MGU1163B"
            },
            {
                "name": "Database Management System",
                "code": "MGU1164B",
                "id": "MGU1164B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1165B",
                "id": "MGU1165B"
            },
            {
                "name": "HR Practices",
                "code": "MGU2212B",
                "id": "MGU2212B"
            },
            {
                "name": "Data Visualization",
                "code": "MGU1166B",
                "id": "MGU1166B"
            },
            {
                "name": "Business Law",
                "code": "MGU1167B",
                "id": "MGU1167B"
            },
            {
                "name": "Data Science",
                "code": "MGU1168B",
                "id": "MGU1168B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Indian Ethos",
                "code": "WPC6002B",
                "id": "WPC6002B"
            },
            {
                "name": "Project Management",
                "code": "MGU3299B",
                "id": "MGU3299B"
            },
            {
                "name": "Cyber Security",
                "code": "MGU3300B",
                "id": "MGU3300B"
            },
            {
                "name": "Website Management & SEO",
                "code": "MGU3301B",
                "id": "MGU3301B"
            },
            {
                "name": "Financial Management",
                "code": "MGU3302B",
                "id": "MGU3302B"
            },
            {
                "name": "IT-Enabled Services",
                "code": "MGU2257B",
                "id": "MGU2257B"
            },
            {
                "name": "Foreign Exchange Management",
                "code": "MGU3303B",
                "id": "MGU3303B"
            },
            {
                "name": "Indian Tradition, Culture and Heritage",
                "code": "WPC2004",
                "id": "WPC2004"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "Business Ethics and Corporate e-Governance",
                "code": "MGU2274B",
                "id": "MGU2274B"
            },
            {
                "name": "e-Marketing",
                "code": "MGU3365B",
                "id": "MGU3365B"
            },
            {
                "name": "e-Retailing",
                "code": "MGU3366B",
                "id": "MGU3366B"
            },
            {
                "name": "Financial Services and Markets",
                "code": "MGU2208B",
                "id": "MGU2208B"
            },
            {
                "name": "Organizational Development",
                "code": "MGU2214B",
                "id": "MGU2214B"
            },
            {
                "name": "Podcasting: Digital Storytelling",
                "code": "MGU1170B",
                "id": "MGU1170B"
            },
            {
                "name": "Strategic Management",
                "code": "MGU3359B",
                "id": "MGU3359B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA GMEM",
        "link": "bba_gmem.html",
        "keywords": "bba global marketing event management undergraduate gmem",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "HRM & Organization Behaviour",
                "code": "MGU1148B",
                "id": "MGU1148B"
            },
            {
                "name": "Cost Accounting and Management Accounting",
                "code": "MGU2200B",
                "id": "MGU2200B"
            },
            {
                "name": "Global Brand Management",
                "code": "MGU2204B",
                "id": "MGU2204B"
            },
            {
                "name": "Artificial Intelligence and Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Neuro Linguistic Program",
                "code": "MGU2205B",
                "id": "MGU2205B"
            },
            {
                "name": "Philosophy of Science and Religion / Spirituality",
                "code": "WPC6001B",
                "id": "WPC6001B"
            },
            {
                "name": "Retail Management",
                "code": "MGU2220B",
                "id": "MGU2220B"
            },
            {
                "name": "Services Management",
                "code": "MGU2221B",
                "id": "MGU2221B"
            },
            {
                "name": "Event Coordination",
                "code": "MGU1169B",
                "id": "MGU1169B"
            },
            {
                "name": "Human Resource Practices",
                "code": "MGU2222B",
                "id": "MGU2222B"
            },
            {
                "name": "Advanced Accounting & Auditing",
                "code": "MGU2223B",
                "id": "MGU2223B"
            },
            {
                "name": "Podcasting: Digital Storytelling",
                "code": "MGU1170B",
                "id": "MGU1170B"
            },
            {
                "name": "Media Mix",
                "code": "MGU1171B",
                "id": "MGU1171B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1165B",
                "id": "MGU1165B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215",
                "id": "MGU2215"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216",
                "id": "MGU2216"
            },
            {
                "name": "National Event Participation (National Immersion Program)",
                "code": "MGU1172B",
                "id": "MGU1172B"
            },
            {
                "name": "Event Financial Management",
                "code": "MGU1173B",
                "id": "MGU1173B"
            },
            {
                "name": "Consumer Behaviour",
                "code": "MGU3307B",
                "id": "MGU3307B"
            },
            {
                "name": "Strategic Marketing",
                "code": "MGU3308B",
                "id": "MGU3308B"
            },
            {
                "name": "Public Relations & Event Commercial",
                "code": "MGU3309B",
                "id": "MGU3309B"
            },
            {
                "name": "Industrial Relations & Labor Law",
                "code": "MGU3310B",
                "id": "MGU3310B"
            },
            {
                "name": "Financial Management",
                "code": "MGU3302B",
                "id": "MGU3302B"
            },
            {
                "name": "Graphic Design",
                "code": "MGU1189B",
                "id": "MGU1189B"
            },
            {
                "name": "Research Methodology",
                "code": "MGU3280B",
                "id": "MGU3280B"
            },
            {
                "name": "Academic Writing",
                "code": "MGU1161B",
                "id": "MGU1161B"
            },
            {
                "name": "Indian Tradition, Culture, and Heritage",
                "code": "WPC2004",
                "id": "WPC2004"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "Cases/Projects in Agency Marketing",
                "code": "MGU3031B",
                "id": "MGU3031B"
            },
            {
                "name": "Client Agency Relationship",
                "code": "MGU3254B",
                "id": "MGU3254B"
            },
            {
                "name": "Event Production & Logistics",
                "code": "MGU3255B",
                "id": "MGU3255B"
            },
            {
                "name": "Organizational Development",
                "code": "MGU2214B",
                "id": "MGU2214B"
            },
            {
                "name": "Financial Services and Market",
                "code": "MGU2208B",
                "id": "MGU2208B"
            },
            {
                "name": "Basics of Psychology",
                "code": "MGU1157B",
                "id": "MGU1157B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA HR",
        "link": "bba_hr.html",
        "keywords": "bba hr human resource management undergraduate",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            }
        ]
    },
    {
        "title": "BBA IB",
        "link": "bba_ib.html",
        "keywords": "bba international business undergraduate ib",
        "courses": [
            {
                "name": "Business Mathematics",
                "code": "BBA1PF01A",
                "id": "BBA1PF01A"
            },
            {
                "name": "Financial Accounting",
                "code": "BBA1PF02A",
                "id": "BBA1PF02A"
            },
            {
                "name": "Foundations of HRM",
                "code": "BBA1PF03A",
                "id": "BBA1PF03A"
            },
            {
                "name": "Principles and Practices of Management",
                "code": "BBA1PF04A",
                "id": "BBA1PF04A"
            },
            {
                "name": "Principles of Marketing",
                "code": "BBA1PF05A",
                "id": "BBA1PF05A"
            },
            {
                "name": "Critical Thinking",
                "code": "WPU1UC05A",
                "id": "WPU1UC05A"
            },
            {
                "name": "Digital Literacy",
                "code": "WPU1UC06A",
                "id": "WPU1UC06A"
            },
            {
                "name": "Effective Communication",
                "code": "WPU1UC02A",
                "id": "WPU1UC02A"
            },
            {
                "name": "Environment and Sustainability",
                "code": "WPU1UC04A",
                "id": "WPU1UC04A"
            },
            {
                "name": "Learning to Learn",
                "code": "WPU1UC01A",
                "id": "WPU1UC01A"
            },
            {
                "name": "Yoga - I",
                "code": "YOGIUC01A",
                "id": "YOGIUC01A"
            },
            {
                "name": "Business Statistics",
                "code": "BBA1PF06A",
                "id": "BBA1PF06A"
            },
            {
                "name": "Cost and Management Accounting",
                "code": "BBA1PF07A",
                "id": "BBA1PF07A"
            },
            {
                "name": "Environmental Studies",
                "code": "BBA1PF08A",
                "id": "BBA1PF08A"
            },
            {
                "name": "Managerial Economics",
                "code": "BBAIPF09A",
                "id": "BBAIPF09A"
            },
            {
                "name": "Excel for Business",
                "code": "BBA1PM01A",
                "id": "BBA1PM01A"
            },
            {
                "name": "Digital Marketing",
                "code": "BBA1PM02A",
                "id": "BBA1PM02A"
            },
            {
                "name": "Co-creation",
                "code": "WPU1UC20A",
                "id": "WPU1UC20A"
            },
            {
                "name": "Financial Literacy",
                "code": "WPU1UC07A",
                "id": "WPU1UC07A"
            },
            {
                "name": "Indian Knowledge System",
                "code": "WPU1UC08A",
                "id": "WPU1UC08A"
            },
            {
                "name": "Foundation of Peace",
                "code": "PCE1UC01A",
                "id": "PCE1UC01A"
            },
            {
                "name": "Yoga - II",
                "code": "YOGIUC02A",
                "id": "YOGIUC02A"
            },
            {
                "name": "Management Theory and Practices",
                "code": "MGU1001B",
                "id": "MGU1001B"
            },
            {
                "name": "Business Mathematics",
                "code": "MGU1002B",
                "id": "MGU1002B"
            },
            {
                "name": "Microeconomic Analysis",
                "code": "MGU1003B",
                "id": "MGU1003B"
            },
            {
                "name": "Principles of Marketing",
                "code": "MGU1004B",
                "id": "MGU1004B"
            },
            {
                "name": "Financial Accounting",
                "code": "MGU1005B",
                "id": "MGU1005B"
            },
            {
                "name": "Business English",
                "code": "MGU1006B",
                "id": "MGU1006B"
            },
            {
                "name": "Peaceful Communication and Collaborative Human Dynamics",
                "code": "WPC2001B",
                "id": "WPC2001B"
            },
            {
                "name": "Yoga for Excellence in Life - I",
                "code": "WPC2006B",
                "id": "WPC2006B"
            },
            {
                "name": "Basics of Human Resource Management",
                "code": "MGU1007B",
                "id": "MGU1007B"
            },
            {
                "name": "Principles of Finance",
                "code": "MGU1008B",
                "id": "MGU1008B"
            },
            {
                "name": "Business Statistics",
                "code": "MGU1009B",
                "id": "MGU1009B"
            },
            {
                "name": "Macroeconomic Analysis",
                "code": "MGU1010B",
                "id": "MGU1010B"
            },
            {
                "name": "Environmental Studies",
                "code": "MGU1011B",
                "id": "MGU1011B"
            },
            {
                "name": "Data Analysis using Excel",
                "code": "MGU1012B",
                "id": "MGU1012B"
            },
            {
                "name": "Critical Reading & Writing",
                "code": "MGU1013B",
                "id": "MGU1013B"
            },
            {
                "name": "Design Thinking",
                "code": "MGU1014B",
                "id": "MGU1014B"
            },
            {
                "name": "Yoga for Excellence in Life - II",
                "code": "WPC2007B",
                "id": "WPC2007B"
            },
            {
                "name": "Business Ethics & Corporate Governance",
                "code": "MGU2190B",
                "id": "MGU2190B"
            },
            {
                "name": "Management Accounting",
                "code": "MGU2191B",
                "id": "MGU2191B"
            },
            {
                "name": "Operations & Supply Chain Management",
                "code": "MGU2192B",
                "id": "MGU2192B"
            },
            {
                "name": "Artificial Intelligence & Machine Learning for Business",
                "code": "MGU2193B",
                "id": "MGU2193B"
            },
            {
                "name": "Language I - German",
                "code": "MGU1143B",
                "id": "MGU1143B"
            },
            {
                "name": "Language I - French",
                "code": "MGU1144B",
                "id": "MGU1144B"
            },
            {
                "name": "Creative Writing",
                "code": "MGU1145B",
                "id": "MGU1145B"
            },
            {
                "name": "Music",
                "code": "MGU1146B",
                "id": "MGU1146B"
            },
            {
                "name": "Community Engagement Service*",
                "code": "MGU1147B",
                "id": "MGU1147B"
            },
            {
                "name": "Foreign Exchange Operations",
                "code": "MGU1159B",
                "id": "MGU1159B"
            },
            {
                "name": "International Marketing",
                "code": "MGU1160B",
                "id": "MGU1160B"
            },
            {
                "name": "International Economics",
                "code": "MGU1161B",
                "id": "MGU1161B"
            },
            {
                "name": "Introduction to Corporate Social Responsibility",
                "code": "MGU1152B",
                "id": "MGU1152B"
            },
            {
                "name": "Introduction to Sports Management and Sports Industry",
                "code": "MGU1153B",
                "id": "MGU1153B"
            },
            {
                "name": "Inventory Management",
                "code": "MGU1154B",
                "id": "MGU1154B"
            },
            {
                "name": "Introduction to Entrepreneurship",
                "code": "MGU1156B",
                "id": "MGU1156B"
            },
            {
                "name": "Digital Marketing",
                "code": "MGU2218B",
                "id": "MGU2218B"
            },
            {
                "name": "Financial Markets and Services",
                "code": "MGU2219B",
                "id": "MGU2219B"
            },
            {
                "name": "Language II - German",
                "code": "MGU2215B",
                "id": "MGU2215B"
            },
            {
                "name": "Language II - French",
                "code": "MGU2216B",
                "id": "MGU2216B"
            },
            {
                "name": "Export-Import Procedure",
                "code": "MGU3304B",
                "id": "MGU3304B"
            },
            {
                "name": "International Financial Management",
                "code": "MGU33305B",
                "id": "MGU33305B"
            },
            {
                "name": "Research Methodology & Cases in IB",
                "code": "MGU3306B",
                "id": "MGU3306B"
            },
            {
                "name": "Social Entrepreneurship",
                "code": "MGU3275B",
                "id": "MGU3275B"
            },
            {
                "name": "Sports Organization and Administration",
                "code": "MGU3276B",
                "id": "MGU3276B"
            },
            {
                "name": "Global Logistics Management",
                "code": "MGU3277B",
                "id": "MGU3277B"
            },
            {
                "name": "Innovation Management & Entrepreneurial Finance",
                "code": "MGU3278B",
                "id": "MGU3278B"
            },
            {
                "name": "Travel & Tourism",
                "code": "MGU1187B",
                "id": "MGU1187B"
            },
            {
                "name": "Data Science",
                "code": "MGU1184B",
                "id": "MGU1184B"
            },
            {
                "name": "Sustainable Practices in IB",
                "code": "MGU1188B",
                "id": "MGU1188B"
            },
            {
                "name": "Indian Tradition, Culture and Heritage",
                "code": "WPC2004",
                "id": "WPC2004"
            },
            {
                "name": "Internship",
                "code": "MGU2256B",
                "id": "MGU2256B"
            },
            {
                "name": "International Brand Management",
                "code": "MGU3172B",
                "id": "MGU3172B"
            },
            {
                "name": "International Agri-business Management",
                "code": "MGU2270B",
                "id": "MGU2270B"
            },
            {
                "name": "International Project Management",
                "code": "MGU3367B",
                "id": "MGU3367B"
            },
            {
                "name": "CSR Planning and Strategy",
                "code": "MGU2234B",
                "id": "MGU2234B"
            },
            {
                "name": "Sports Event Management",
                "code": "MGU3368B",
                "id": "MGU3368B"
            },
            {
                "name": "Supply Chain Risk and New Modeling Ventures & Management",
                "code": "MGU3358B",
                "id": "MGU3358B"
            },
            {
                "name": "Practices in Start-Ups and New Ventures",
                "code": "MGU3201B",
                "id": "MGU3201B"
            },
            {
                "name": "Disruptive Technology",
                "code": "MGU2271B",
                "id": "MGU2271B"
            },
            {
                "name": "Strategic Management",
                "code": "MGU3359B",
                "id": "MGU3359B"
            },
            {
                "name": "Business Simulation",
                "code": "MGU2263B",
                "id": "MGU2263B"
            },
            {
                "name": "Entrepreneurial Leadership",
                "code": "MGU4030B",
                "id": "MGU4030B"
            },
            {
                "name": "Advanced Research Methodology",
                "code": "MGU4025B",
                "id": "MGU4025B"
            },
            {
                "name": "MOOC-I (Domain Specific)",
                "code": "MGU4035B",
                "id": "MGU4035B"
            },
            {
                "name": "Research Project",
                "code": "MGU4027B",
                "id": "MGU4027B"
            },
            {
                "name": "Community Engagement",
                "code": "MGU4031B",
                "id": "MGU4031B"
            },
            {
                "name": "Research Internship with Viva Voce",
                "code": "MGU4028B",
                "id": "MGU4028B"
            },
            {
                "name": "Domain Specific MOOC-I",
                "code": "MGU4034B",
                "id": "MGU4034B"
            },
            {
                "name": "Artificial Intelligence - Implications for Strategic Business",
                "code": "MGU4029B",
                "id": "MGU4029B"
            }
        ]
    },
    {
        "title": "BBA SM",
        "link": "bba_sm.html",
        "keywords": "bba services management undergraduate sm",
        "courses": []
    },
    {
        "title": "MBA ABM",
        "link": "mba_abm.html",
        "keywords": "mba agribusiness agricultural agriculture postgraduate abm",
        "courses": []
    },
    {
        "title": "MBA BA",
        "link": "mba_ba.html",
        "keywords": "mba business analytics data postgraduate",
        "courses": []
    },
    {
        "title": "MBA BFS",
        "link": "mba_bfs.html",
        "keywords": "mba banking finance financial services postgraduate bfs",
        "courses": []
    },
    {
        "title": "MBA DM",
        "link": "mba_dm.html",
        "keywords": "mba digital marketing postgraduate dm",
        "courses": []
    },
    {
        "title": "MBA FIN",
        "link": "mba_fin.html",
        "keywords": "mba finance financial postgraduate",
        "courses": []
    },
    {
        "title": "MBA HHM",
        "link": "mba_hhm.html",
        "keywords": "mba hospital healthcare management postgraduate hhm",
        "courses": []
    },
    {
        "title": "MBA HRM",
        "link": "mba_hrm.html",
        "keywords": "mba hr human resource management postgraduate",
        "courses": []
    },
    {
        "title": "MBA IB",
        "link": "mba_ib.html",
        "keywords": "mba international business postgraduate ib",
        "courses": []
    },
    {
        "title": "MBA MKT",
        "link": "mba_mkt.html",
        "keywords": "mba marketing postgraduate",
        "courses": []
    },
    {
        "title": "MBA OSCM",
        "link": "mba_oscm.html",
        "keywords": "mba operations supply chain management postgraduate oscm",
        "courses": []
    }
];

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchContainer = document.querySelector('.search-container');
    const clearButton = document.getElementById('searchClear');

    if (!searchInput || !searchResults) return;

    // Clear Button Logic
    function toggleClearButton() {
        if (searchInput.value.trim().length > 0) {
            clearButton.classList.remove('hidden');
        } else {
            clearButton.classList.add('hidden');
        }
    }

    searchInput.addEventListener('input', toggleClearButton);
    
    if (clearButton) {
        clearButton.addEventListener('click', () => {
            searchInput.value = '';
            toggleClearButton();
            searchResults.classList.add('hidden');
            searchInput.focus();
        });
    }

    // Filter Logic
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length === 0) {
            searchResults.classList.add('hidden');
            return;
        }

        // Search in Title, Keywords, AND Courses
        const filtered = searchData.reduce((acc, item) => {
            const matchTitle = item.title.toLowerCase().includes(query);
            const matchKeywords = item.keywords.includes(query);
            
            // Match Name OR Code
            const matchedCourses = item.courses.filter(c => 
                c.name.toLowerCase().includes(query) || 
                c.code.toLowerCase().includes(query)
            );
            
            if (matchTitle || matchKeywords) {
                // If program matches, add generic program entry
                acc.push({
                    ...item,
                    displayLink: item.link,
                    displayName: item.title,
                    displaySubtitle: "Syllabus & Program Details"
                });
            }
            
            // Add entries for specific matched courses
            matchedCourses.forEach(course => {
                acc.push({
                    ...item,
                    displayLink: `${item.link}#${course.id}`,
                    displayName: `${course.name} <span class="bg-uni-red/5 text-uni-red/80 text-[10px] font-bold px-1.5 py-0.5 rounded ml-2 tracking-wider">${course.code}</span>`,
                    displaySubtitle: `Course in <span class="text-uni-red font-medium">${item.title}</span>`,
                    isCourse: true
                });
            });
            
            return acc;
        }, []);

        renderResults(filtered.slice(0, 12));
    });

    // Render Results
    function renderResults(results) {
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="px-4 py-8 text-center text-gray-500">
                    <p class="text-sm">No results found.</p>
                </div>
            `;
        } else {
            searchResults.innerHTML = results.map((item, index) => {
                // Dynamic styling for the result item
                // Requirement: soft warm-gold glow (#C5A059) and a slight horizontal slide animation
                return `
                <a href="${item.displayLink}" 
                   class="block px-4 py-3 border-b border-gray-50 last:border-0 group transition-all duration-300 hover:bg-white hover:pl-6 hover:shadow-[inset_2px_0_0_0_#c5a059] relative overflow-hidden"
                   id="result-item-${index}">
                    <!-- Hover Glow Background -->
                    <div class="absolute inset-0 bg-warm-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div class="relative z-10 flex items-center justify-between">
                        <div class="text-sm font-semibold text-gray-800 group-hover:text-uni-maroon transition-colors">
                            ${item.displayName}
                        </div>
                        ${item.isCourse ? '<span class="text-xs text-warm-gold opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">Go to row &rarr;</span>' : ''}
                    </div>
                    <div class="relative z-10 text-xs text-gray-400 mt-0.5 group-hover:text-gray-500 transition-colors">${item.displaySubtitle}</div>
                </a>
                `;
            }).join('');
        }
        
        searchResults.classList.remove('hidden');
    }

    // Close on click outside
    document.addEventListener('click', function(e) {
        if (searchContainer && !searchContainer.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });

    // Close on click INSIDE results (selecting an item)
    searchResults.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link) {
            searchResults.classList.add('hidden');
            
            // Handle same-page hash clicks (hashchange won't fire if hash is same)
            const href = link.getAttribute('href');
            if (href && href.includes('#')) {
                const targetHash = href.substring(href.indexOf('#'));
                // If we are already on this page/hash, or if the hash is just being updated
                // We want to force the highlight logic.
                // Note: If hash IS different, the browser updates it and hashchange fires.
                // But we can just run it anyway? 
                // Running it twice (once here, once on hashchange) is harmless (just restarts animation).
                // But to be cleaner, we check.
                
                if (window.location.hash === targetHash) {
                    // Force re-run logic
                    handleDeepLink();
                }
            }
        }
    });

    // Focus effects for parent container
    searchInput.addEventListener('focus', () => {
        searchContainer.classList.add('ring-2', 'ring-warm-gold/30', 'border-warm-gold');
        searchContainer.classList.remove('border-white/20');
        searchContainer.classList.add('bg-white/20'); // Slightly more opaque
    });
    
    searchInput.addEventListener('blur', () => {
        searchContainer.classList.remove('ring-2', 'ring-warm-gold/30', 'border-warm-gold');
        searchContainer.classList.add('border-white/20');
        searchContainer.classList.remove('bg-white/20');
    });
    
    // Highlight Row Logic (Deep Linking)
    function handleDeepLink() {
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            // escape special chars if needed, but IDs should be safe
            const targetRow = document.getElementById(targetId);
            
            if (targetRow) {
                // Accordion Expansion Logic
                const accordionContent = targetRow.closest('.accordion-content');
                if (accordionContent && (accordionContent.classList.contains('max-h-0') || accordionContent.classList.contains('hidden'))) {
                    const trigger = accordionContent.previousElementSibling;
                    if (trigger && trigger.onclick) {
                        trigger.click();
                    } else if (trigger) {
                        // Fallback
                         accordionContent.classList.remove('max-h-0', 'opacity-0');
                         accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
                    }
                }
    
                // Scroll & Focus
                setTimeout(() => {
                    targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    targetRow.focus({ preventScroll: true });
                }, 300);
                
                // Visual Highlight Effects
                setTimeout(() => {
                    targetRow.classList.add('relative', 'z-10');
                    targetRow.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    targetRow.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
                    targetRow.style.boxShadow = '0 0 15px rgba(197, 160, 89, 0.2)';
                    targetRow.style.transform = 'scale(1.005) translateX(5px)';
                    
                    // Cleanup
                    setTimeout(() => {
                        targetRow.style.backgroundColor = '';
                        targetRow.style.boxShadow = '';
                        targetRow.style.transform = '';
                        targetRow.style.backgroundColor = 'rgba(197, 160, 89, 0.05)';
                        setTimeout(() => {
                             targetRow.style.backgroundColor = '';
                             targetRow.classList.remove('relative', 'z-10');
                        }, 2000);
                    }, 1500);
                }, 500);
            }
        }
    }

    // Run on load
    handleDeepLink();

    // Run on hash change (same-page navigation)
    window.addEventListener('hashchange', handleDeepLink);
});
