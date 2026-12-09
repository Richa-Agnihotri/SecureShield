SecureStrand AI
Behavioral DNA Fingerprinting for Android APK Threat Detection
<p align="center">
  <img src="docs/securestrand-banner.png" alt="SecureStrand AI Banner" width="100%">
</p><p align="center">
  <strong>Look beyond signatures. Understand application behavior.</strong>
</p><p align="center">
  An AI-assisted Android security analysis system that investigates suspicious APKs through six behavioral genome strands, multi-agent processing, and contextual threat reasoning.
</p><p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Analysis-Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/AI-Claude-8A63D2?style=flat-square" alt="Claude AI">
</p><p align="center">
  <a href="https://github.com/Richa-Agnihotri/SecureShield">Repository</a> &middot;
  <a href="#system-architecture">Architecture</a> &middot;
  <a href="#getting-started">Getting Started</a> &middot;
  <a href="#limitations">Limitations</a>
</p>Table of Contents
- Overview
- Key Features
- Six-Strand Behavioral Genome
- System Architecture
- Phantom Score
- Multi-Agent Pipeline
- Technology Stack
- Project Structure
- Getting Started
- Testing and Evaluation
- Limitations
- Future Enhancements
Overview
Traditional Android malware detection often relies on known signatures and previously identified threats. However, modified, repackaged, or unfamiliar applications can present new challenges.

SecureStrand AI explores a behavior-focused approach to Android APK threat detection.

It examines an application's internal structure, permissions, language, network indicators, execution patterns, and software lineage to identify potentially suspicious combinations of behavior.

The system combines:
- Six specialized behavioral genome strands.
- An 11-agent processing pipeline.
- Rule-based analysis and LLM-assisted reasoning.
- A weighted risk assessment called the Phantom Score.
- A security dashboard for exploring application threat profiles.
The objective is to move beyond simply identifying known threats and investigate what an application's underlying behavior may indicate.
Key Features
Feature	Description
Six-Strand Analysis	Investigates six dimensions of Android application behavior.
Multi-Agent Pipeline	Coordinates APK investigation through an 11-agent processing workflow.
Permission Analysis	Identifies potentially suspicious permission combinations.
Social Engineering Detection	Examines application text for phishing and impersonation indicators.
Network Analysis	Extracts URLs, domains, IP addresses, and suspicious communication indicators.
Temporal Analysis	Looks for delayed execution and potential time-based triggers.
Supply Chain Analysis	Examines certificates, libraries, and application similarities.
AI-Assisted Reasoning	Uses Claude for contextual interpretation of suspicious patterns.
Phantom Score	Combines strand-level assessments into an overall risk score.
Security Dashboard	Presents analysis results and threat information visually.


Six-Strand Behavioral Genome
The core of SecureStrand AI is its six-strand behavioral analysis model.

Each strand focuses on a different aspect of an Android application. Together, they provide a broader view of potentially suspicious behavior.
Strand	Name	What It Investigates
G1	Semantic Opcode Chromosome	Suspicious API call sequences and potential data theft
G2	Permission Intent Graph	Dangerous permission combinations and possible misuse
G3	Linguistic Social Engineering	Phishing language and brand impersonation
G4	Network Behavior Helix	URLs, domains, IP addresses, and network indicators
G5	Temporal Execution Rhythm	Delayed execution and time-based triggers
G6	Supply Chain Lineage	Certificates, libraries, and application repackaging indicators


Understanding Each Strand
<details>
<summary><strong>G1 — Semantic Opcode Chromosome</strong></summary>Examines API call sequences within application methods to identify potentially suspicious behavior.

For example, a sequence that reads sensitive user input and sends it over a network without an appropriate protection step may indicate possible credential theft.

The strand uses rule-based indicators and contextual LLM reasoning to examine the intent behind API sequences.
</details><details>
<summary><strong>G2 — Permission Intent Graph</strong></summary>
Investigates Android permissions and their relationships.

Instead of considering permissions individually, it looks at combinations that could indicate suspicious functionality.

For example, Accessibility Service, SMS access, and Internet access together may deserve closer investigation depending on the application's purpose.
</details><details>
<summary><strong>G3 — Linguistic Social Engineering</strong></summary>
Examines application interface text and language patterns to identify potential social engineering techniques.

It looks for indicators such as:
- Urgency-based messages.
- Credential collection prompts.
- Suspicious banking-related language.
- Brand impersonation.
- Manipulative user instructions.
</details><details>
<summary><strong>G4 — Network Behavior Helix</strong></summary>Examines network-related indicators extracted from the application.

These include:
- URLs and domains.
- IP addresses.
- Suspicious communication patterns.
- Potentially unusual network indicators.
The current approach focuses on static analysis rather than live network monitoring.
</details><details>
<summary><strong>G5 — Temporal Execution Rhythm</strong></summary>
Investigates time-related APIs and execution patterns that may indicate delayed or conditional behavior.

It looks for potential sleeper mechanisms and time-based triggers that could allow suspicious activity to remain dormant before activation.
</details><details>
<summary><strong>G6 — Supply Chain Lineage</strong></summary>
Examines application certificates, bundled libraries, and structural similarities with reference APKs.

This helps investigate possible repackaging, tampering, or suspicious similarities between applications.

Reference APK comparison depends on the availability of suitable reference data.
</details>System Architecture
SecureStrand AI combines a React-based frontend, Node.js backend orchestration, and a Python-powered analysis engine.
High-Level Workflow
              ANDROID APK INPUT
                      |
                      v
            APK EXTRACTION LAYER
                  Androguard
                      |
                      v
             FEATURE EXTRACTION
                      |
                      v
         SIX-STRAND GENOME ANALYSIS
              +--------+--------+
              |  G1  G2  G3     |
              |  G4  G5  G6     |
              +--------+--------+
                      |
                      v
            RULE-BASED ANALYSIS
                      |
                      v
           LLM-ASSISTED REASONING
                      |
                      v
             PHANTOM SCORE ENGINE
                      |
                      v
              FORENSIC ASSESSMENT
                      |
                      v
               SECURITY DASHBOARD
How the Workflow Operates
1. APK Input: An Android application package is provided for examination.
2. Extraction: Androguard extracts relevant application information, including permissions, strings, methods, and certificates.
3. Genome Analysis: Extracted information is processed through the six G1–G6 analytical strands.
4. AI Reasoning: Rule-based indicators are supplemented with LLM-assisted contextual reasoning.
5. Risk Composition: Individual strand assessments contribute to the consolidated Phantom Score.
6. Reporting: Findings are organized into a security assessment for dashboard visualization.
Phantom Score Calculation
The Phantom Score is the consolidated risk assessment generated from the six genome strands.

Each strand contributes a weighted percentage to the final score.
Strand	Analysis	Weight
G1	Semantic Opcode	20%
G2	Permission Intent Graph	18%
G3	Linguistic Social Engineering	15%
G4	Network Behavior Helix	18%
G5	Temporal Execution Rhythm	14%
G6	Supply Chain Lineage	15%
Total		100%


The weighted score combines the individual strand assessments into one consolidated risk indicator.
Multi-Agent Processing Pipeline
Alongside the six genome strands, SecureStrand uses an 11-agent processing pipeline to coordinate different stages of application investigation.

The pipeline covers activities such as:
- APK decompilation and extraction.
- Behavioral genome generation.
- Semantic and permission analysis.
- Phishing and network investigation.
- Temporal and lineage analysis.
- AI-assisted reasoning.
- Final risk composition and forensic reporting.
The distinction: The six G1–G6 strands represent the core analytical dimensions, while the 11-agent pipeline coordinates the broader processing workflow.
Technology Stack
Layer	Technologies
Frontend	React.js, Vite, JavaScript
UI & Visualization	CSS, Lucide React
Backend	Node.js, Express.js
Analysis Engine	Python
APK Analysis	Androguard
Graph Analysis	NetworkX
AI Integration	Anthropic Claude
Data Processing	JSON, rule-based scoring


Project Components
Component	Responsibility
frontend/	React-based security dashboard
server.js	Express backend and API orchestration
apk_extractor.py	Shared APK extraction layer
g1_semantic.py	Semantic opcode analysis
g2_permission.py	Permission intent analysis
g3_linguistic_strand.py	Linguistic threat analysis
g4_network.py	Network behavior analysis
g5_temporal_strand.py	Temporal execution analysis
g6_lineage.py	Supply chain lineage analysis
strand_runner.py	Coordinates genome strand execution
sample_apks.js	Preloaded sample threat profiles


Getting Started
Follow these steps to set up the project locally.
Prerequisites
- Node.js
- npm
- Python 3
- Git
- An Anthropic API key for LLM-assisted analysis
1. Clone the Repository
git clone https://github.com/Richa-Agnihotri/SecureShield.git
cd SecureShield
2. Install Dependencies
npm install
npm install --prefix frontend
3. Install Python Dependencies
pip install -r requirements.txt
4. Configure Environment Variables
Configure your Anthropic API key through your local environment or an appropriate environment configuration file.

Never commit API keys, passwords, or other sensitive credentials to GitHub.
5. Run the Application
Start the frontend and backend using the project's configured development command:
npm run dev
The frontend development server and backend will start using their configured ports.
Note: Actual APK processing requires the backend and Python analysis services to be configured and running. The portfolio frontend may use preloaded sample profiles and simulated analysis flows.

Testing and Evaluation
The analysis pipeline can be evaluated against different categories of Android applications, including:
- Known-clean APK samples.
- Suspicious applications.
- Banking-themed phishing applications.
- Applications with unusual permission combinations.
- Applications containing potentially suspicious network indicators.
Testing should be performed in an isolated environment using APKs obtained from appropriate research sources.
Limitations
SecureStrand AI is a security analysis prototype. Its findings should be treated as investigative indicators, not definitive proof that an application is malicious.

Some capabilities rely on static heuristics and LLM-assisted reasoning rather than complete symbolic execution or runtime behavioral monitoring.

Current limitations include:
- G1 uses LLM reasoning over API call sequences rather than a complete graph neural network implementation.
- G4 focuses on static, offline network indicators rather than live DNS, WHOIS, or threat-intelligence lookups.
- G5 uses static heuristics rather than full symbolic execution.
- G6 reference comparison depends on the availability of a suitable reference APK.
- Actual APK analysis requires the backend and Python analysis services to be operational.
The portfolio frontend may display preloaded sample data and simulated analysis. This should not be confused with a live APK analysis service.
Future Enhancements
Potential areas for further development include:
- Integration with live threat-intelligence feeds.
- Enhanced static and dynamic analysis capabilities.
- More comprehensive code-flow and dependency analysis.
- Expanded malware-family fingerprint databases.
- Improved visualization of behavioral relationships.
- Cloud-based APK analysis and forensic reporting.
- More extensive evaluation against real-world APK datasets.
Project Information
SecureStrand AI — Behavioral DNA Fingerprinting for Android APK Threat Detection

Developed as a collaborative software project exploring AI-assisted mobile application security, behavioral analysis, and multi-agent systems.

Repository: Richa-Agnihotri/SecureShield
<p align="center">
  <strong>Beyond signatures. Into behavior.</strong>
  <br>
  Building a smarter approach to Android application security — one behavioral strand at a time.
</p>