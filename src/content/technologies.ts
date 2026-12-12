// The "Technologies & Roles I Recruit For" directory. Add, remove or rename items here.
// A group with a label shows a small heading above its badges; leave label out for a plain list.
// prettier-ignore-file

export type TechGroup = { label?: string; items: string[] };
export type TechCategory = { title: string; groups: TechGroup[] };

export const techDirectory = {
  eyebrow: "Technology Directory",
  heading: "Technologies & Roles I Recruit For",
  intro: "Search a skill or role, or open a domain to see everything it covers.",
  searchLabel: "Search technologies and roles",
  searchPlaceholder: "Search e.g. Java, Scrum Master, Snowflake",
  clearLabel: "Clear search",
  expandAll: "Expand all",
  collapseAll: "Collapse all",
  domainsLabel: "domains",
  itemsLabel: "skills & roles",
  matchesLabel: "matches",
  moreLabel: "more",
  noResults: "No technologies or roles match that search.",
};

export const techCategories: TechCategory[] = [
  {
    title: "Programming Languages",
    groups: [
      { items: ["Java", "Python", "C", "C++", "C#", "JavaScript", "TypeScript", "PHP", "Ruby", "Go", "Rust", "Scala", "Kotlin", "Swift", "R", "Perl", "MATLAB"] },
    ],
  },
  {
    title: "Frontend Development",
    groups: [
      { items: ["React.js", "Angular", "Vue.js", "Next.js", "Nuxt.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "jQuery", "SASS", "Web Components"] },
    ],
  },
  {
    title: "Backend Development",
    groups: [
      { items: ["Node.js", "Express.js", "Spring Boot", "Spring Framework", "Hibernate", "Django", "Flask", "FastAPI", "ASP.NET", "ASP.NET Core", "Laravel", "Ruby on Rails", "REST APIs", "GraphQL", "Microservices"] },
    ],
  },
  {
    title: "Java Ecosystem",
    groups: [
      { items: ["Core Java", "Advanced Java", "Java 8", "Java 11", "Java 17", "Java 21", "Spring Boot", "Spring Cloud", "Hibernate", "JPA", "Maven", "Gradle", "Kafka", "JUnit"] },
    ],
  },
  {
    title: "Microsoft Technologies",
    groups: [
      { items: ["C#", ".NET Framework", ".NET Core", "ASP.NET MVC", "ASP.NET Core", "Web API", "Entity Framework", "Azure", "SQL Server", "Power Platform", "SharePoint", "Dynamics 365"] },
    ],
  },
  {
    title: "Cloud Computing",
    groups: [
      { items: ["AWS", "Microsoft Azure", "Google Cloud Platform", "EC2", "S3", "Lambda", "IAM", "RDS", "DynamoDB", "CloudFormation", "Azure Functions", "Azure Kubernetes Service", "GKE", "Cloud Storage", "Cloud Architecture"] },
    ],
  },
  {
    title: "DevOps & Platform Engineering",
    groups: [
      { items: ["Docker", "Kubernetes", "Jenkins", "Terraform", "Ansible", "Git", "GitHub", "GitLab", "CI/CD", "OpenShift", "Helm", "ArgoCD", "Prometheus", "Grafana", "Linux", "Infrastructure as Code"] },
    ],
  },
  {
    title: "Mainframe",
    groups: [
      { items: ["COBOL", "JCL", "DB2", "CICS", "VSAM", "z/OS", "IMS", "TSO/ISPF", "Mainframe Developer", "Mainframe Systems Programmer", "Mainframe Architect"] },
    ],
  },
  {
    title: "Networking & Infrastructure",
    groups: [
      { items: ["Network Engineer", "Cisco", "CCNA", "CCNP", "CCIE", "TCP/IP", "DNS", "DHCP", "Routing", "Switching", "LAN", "WAN", "SD-WAN", "VPN", "Firewall", "Load Balancing", "Wireless Networking", "Network Security"] },
    ],
  },
  {
    title: "Agile, Scrum & Project Management",
    groups: [
      { items: ["Scrum Master", "Senior Scrum Master", "Agile Coach", "Product Owner", "Product Manager", "Project Manager", "Program Manager", "Release Train Engineer", "SAFe", "Agile", "Scrum", "Kanban", "Jira", "Confluence", "MS Project", "Rally"] },
    ],
  },
  {
    title: "UI/UX & Product Design",
    groups: [
      { label: "Roles", items: ["UI Designer", "UX Designer", "UI/UX Designer", "Product Designer", "UX Researcher", "Interaction Designer", "Visual Designer", "Web Designer", "UX Architect", "Design Lead", "Design System Designer"] },
      { label: "Tools", items: ["Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "InDesign", "InVision", "Framer", "Webflow", "Miro", "FigJam", "Axure RP", "Balsamiq", "Zeplin", "Principle", "After Effects"] },
      { label: "Specializations", items: ["Wireframing", "Prototyping", "User Research", "Usability Testing", "Design Systems", "Accessibility", "WCAG", "Responsive Design", "Information Architecture", "Journey Mapping", "Design Thinking"] },
    ],
  },
  {
    title: "Data Engineering & Analytics",
    groups: [
      { label: "Roles", items: ["Data Engineer", "Senior Data Engineer", "Data Architect", "Data Analyst", "Business Intelligence Developer", "Analytics Engineer", "SQL Developer", "Database Administrator"] },
      { label: "Technologies", items: ["SQL", "MySQL", "PostgreSQL", "Oracle", "MongoDB", "Snowflake", "Databricks", "Hadoop", "Spark", "Kafka", "Airflow", "dbt", "Informatica", "Talend", "SSIS", "ETL", "Power BI", "Tableau", "Qlik", "Looker", "Redshift", "BigQuery"] },
    ],
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    groups: [
      { label: "Roles", items: ["AI Engineer", "ML Engineer", "Data Scientist", "NLP Engineer", "Computer Vision Engineer", "Generative AI Engineer", "LLM Engineer", "MLOps Engineer"] },
      { label: "Technologies", items: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "LLM", "RAG", "Vector Databases", "Hugging Face", "OpenAI APIs", "MLOps", "Computer Vision"] },
    ],
  },
  {
    title: "Cybersecurity",
    groups: [
      { label: "Roles", items: ["Cybersecurity Analyst", "SOC Analyst", "Security Engineer", "Security Architect", "Penetration Tester", "IAM Engineer", "GRC Analyst", "Cloud Security Engineer"] },
      { label: "Technologies", items: ["SIEM", "Splunk", "Palo Alto", "CrowdStrike", "Microsoft Sentinel", "Okta", "SSO", "SAML", "IAM", "Zero Trust", "Vulnerability Management", "Endpoint Security", "DLP", "EDR", "XDR"] },
    ],
  },
  {
    title: "QA & Software Testing",
    groups: [
      { label: "Roles", items: ["QA Engineer", "QA Analyst", "SDET", "Manual Tester", "Automation Tester", "Performance Tester", "Test Architect"] },
      { label: "Technologies", items: ["Selenium", "Cypress", "Playwright", "Appium", "JMeter", "Postman", "REST Assured", "API Testing", "Performance Testing", "Regression Testing", "UAT", "TestNG", "Cucumber", "Robot Framework"] },
    ],
  },
  {
    title: "SAP & ERP",
    groups: [
      { items: ["SAP ABAP", "SAP FICO", "SAP MM", "SAP SD", "SAP HANA", "SAP S/4HANA", "SAP Basis", "SAP SuccessFactors", "SAP Ariba", "SAP EWM", "SAP PP", "SAP QM", "SAP BW", "SAP BTP", "Oracle ERP", "Oracle Fusion", "Workday", "Microsoft Dynamics 365"] },
    ],
  },
  {
    title: "Salesforce & CRM",
    groups: [
      { items: ["Salesforce Developer", "Salesforce Administrator", "Salesforce Architect", "Salesforce Consultant", "Apex", "Visualforce", "Lightning Web Components", "Sales Cloud", "Service Cloud", "Marketing Cloud", "Experience Cloud", "CRM"] },
    ],
  },
  {
    title: "ServiceNow",
    groups: [
      { items: ["ServiceNow Developer", "ServiceNow Administrator", "ServiceNow Architect", "ServiceNow Consultant", "ITSM", "ITOM", "ITBM", "HRSD", "CMDB", "Service Portal", "ServiceNow Integration"] },
    ],
  },
  {
    title: "Mobile Application Development",
    groups: [
      { items: ["Android", "iOS", "Kotlin", "Swift", "Flutter", "React Native", "Xamarin", "Ionic", "Mobile QA", "Mobile Automation"] },
    ],
  },
  {
    title: "Business Analysis & Product Management",
    groups: [
      { label: "Roles", items: ["Business Analyst", "Senior Business Analyst", "Technical Business Analyst", "Business Systems Analyst", "Systems Analyst", "Product Owner", "Product Manager", "Functional Consultant", "Solution Architect", "Enterprise Architect"] },
      { label: "Skills & Documentation", items: ["BRD", "FRD", "Requirements Gathering", "UAT", "Process Mapping", "Stakeholder Management", "Agile Documentation"] },
    ],
  },
  {
    title: "Healthcare IT",
    groups: [
      { items: ["Epic", "Cerner", "HL7", "FHIR", "EHR", "EMR", "Healthcare Data Analyst", "Healthcare Integration", "Clinical Systems", "Healthcare Interoperability"] },
    ],
  },
  {
    title: "RPA & Intelligent Automation",
    groups: [
      { items: ["UiPath", "Blue Prism", "Automation Anywhere", "Power Automate", "RPA Developer", "RPA Business Analyst", "Intelligent Automation"] },
    ],
  },
  {
    title: "Embedded Systems & Semiconductor",
    groups: [
      { items: ["Embedded C", "Embedded C++", "RTOS", "VLSI", "Verilog", "SystemVerilog", "FPGA", "Firmware", "PCB Design", "Embedded Linux", "Hardware Engineer"] },
    ],
  },
  {
    title: "Telecommunications",
    groups: [
      { items: ["5G", "4G", "LTE", "VoLTE", "RF Engineer", "Telecom Engineer", "Telecom Network Engineer", "Network Optimization", "IMS", "OSS/BSS"] },
    ],
  },
  {
    title: "Integration & Middleware",
    groups: [
      { items: ["MuleSoft", "Apigee", "IBM MQ", "TIBCO", "Boomi", "WebMethods", "Apache Kafka", "Enterprise Service Bus", "API Gateway", "Integration Architect"] },
    ],
  },
  {
    title: "Systems & Virtualization",
    groups: [
      { items: ["VMware", "vSphere", "Citrix", "Hyper-V", "Windows Server", "Linux Administration", "Active Directory", "Storage Administration", "Backup & Recovery", "Systems Administration"] },
    ],
  },
  {
    title: "Monitoring & Observability",
    groups: [
      { items: ["Splunk", "Datadog", "Dynatrace", "New Relic", "ELK Stack", "Grafana", "Prometheus", "AppDynamics", "Nagios", "OpenTelemetry"] },
    ],
  },
  {
    title: "Blockchain & Web3",
    groups: [
      { items: ["Blockchain Developer", "Solidity", "Ethereum", "Smart Contracts", "Web3", "Hyperledger"] },
    ],
  },
  {
    title: "Low-Code & No-Code",
    groups: [
      { items: ["Microsoft Power Apps", "Power Automate", "Mendix", "OutSystems", "Appian", "Pega", "Salesforce Platform"] },
    ],
  },
  {
    title: "FinTech & Banking Technology",
    groups: [
      { items: ["FinTech Engineer", "Banking Technology", "Payment Systems", "Payment Gateway", "Financial Software", "Risk Technology", "Compliance Technology", "Core Banking"] },
    ],
  },
  {
    title: "IT Support & Service Management",
    groups: [
      { items: ["IT Support Engineer", "Desktop Support Engineer", "Technical Support Engineer", "Help Desk Analyst", "Systems Administrator", "IT Operations Engineer", "IT Service Manager", "Service Desk Analyst"] },
    ],
  },
];
