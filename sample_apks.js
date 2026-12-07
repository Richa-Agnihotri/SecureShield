const SAMPLE_APKS = {
  "sbi-care-pay": {
    id: "sbi-care-pay",
    name: "SBI_Care_Pay.apk",
    packageName: "com.sbi.quick.carepay",
    version: "4.12.3",
    size: "18.4 MB",
    md5: "8f7d9a6c5b4e3d2c1a0f9e8d7c6b5a4b",
    phantomScore: 91,
    riskBand: "CRITICAL THREAT",
    timestamp: "2026-07-07T12:04:12Z",
    swarmLogs: [
      { agent: "A-01", status: "complete", title: "Decompiler Sage", message: "APK decompiled successfully. Smali code normalized. Injected 14,204 lines of AST." },
      { agent: "A-02", status: "complete", title: "Genome Splicer", message: "Extracted 6 distinct behavioral DNA strands. Formed BGM Vector (G1-G6)." },
      { agent: "A-03", status: "complete", title: "Semantic Oracle", message: "Identified credential harvesting patterns in custom UPI payment handler. Hook detected on class 'SbiPaymentWrapper'." },
      { agent: "A-04", status: "complete", title: "Permission Graph AI", message: "Causality chain match: ACCESSIBILITY_SERVICE -> BIND_ACCESSIBILITY_SERVICE -> READ_SMS -> POST (remote endpoint). High abuse risk." },
      { agent: "A-05", status: "complete", title: "Phish Linguist", message: "Deception score: 94%. UI dialogs contain urgent banking instructions ('Confirm bank details now to prevent suspension'). SBI logos/branding elements duplicated." },
      { agent: "A-06", status: "complete", title: "Net Shadow", message: "Network indicators: Covert DNS tunneling. Host 'sbi-care-verify.xyz' (IP: 185.190.140.23) flagged as dynamic DNS Command & Control node." },
      { agent: "A-07", status: "complete", title: "Chrono Bomb Detector", message: "Temporal trigger: 72-hour delay. Code branch checks 'System.currentTimeMillis()' against install time before initializing C&C socket." },
      { agent: "A-08", status: "complete", title: "Lineage Tracer", message: "Provenance tracing: 98.2% similarity of base libraries to official SBI Quick app, but SDK certificate is self-signed. Repackaging detected." },
      { agent: "A-09", status: "complete", title: "Federated Judge", message: "Consortium Atlas match: 86.4% behavioral fingerprint overlap with 'GoldDigger' and 'FakeCall' banker trojan families reported by Bank of India and ICICI." },
      { agent: "A-10", status: "complete", title: "Narrator AI", message: "Forensic Narrative Dossier synthesized. Risk indicators aligned with RBI CSF 2021 and DPDP 2023." },
      { agent: "A-11", status: "complete", title: "Risk Composer", message: "Aggregated 6 strands. Calculated base score (70) + banking boosts (+21). Final Phantom Score: 91/100." }
    ],
    radarChart: [
      { subject: "G1 Semantic", ssa: 100, traditionalAV: 15, mlClassifier: 45 },
      { subject: "G2 Permission", ssa: 100, traditionalAV: 40, mlClassifier: 65 },
      { subject: "G3 Phish", ssa: 100, traditionalAV: 5, mlClassifier: 30 },
      { subject: "G4 Network", ssa: 100, traditionalAV: 20, mlClassifier: 50 },
      { subject: "G5 Temporal", ssa: 100, traditionalAV: 0, mlClassifier: 10 },
      { subject: "G6 Lineage", ssa: 100, traditionalAV: 60, mlClassifier: 75 }
    ],
    phantomBreakdown: {
      g1: { name: "G1 - Semantic Opcode", score: 28, max: 28, base: 20, boost: 8, detail: "Credential harvesting wrapper detected in payment flow." },
      g2: { name: "G2 - Permission Intent Graph", score: 24, max: 24, base: 18, boost: 6, detail: "Accessibility & SMS read authorization abuse." },
      g3: { name: "G3 - Linguistic Phish", score: 25, max: 25, base: 15, boost: 10, detail: "94% fake SBI brand matching & urgent verbiage." },
      g4: { name: "G4 - Network Behavior", score: 23, max: 23, base: 18, boost: 5, detail: "Active connection to known C&C domain 'sbi-care-verify.xyz'." },
      g5: { name: "G5 - Temporal Trigger", score: 21, max: 21, base: 14, boost: 7, detail: "72 hours sleeper bomb evasion bypass." },
      g6: { name: "G6 - Supply Chain Lineage", score: 19, max: 19, base: 15, boost: 4, detail: "Repackaged code signed with dynamic untrusted developer key." }
    },
    forensicDossier: {
      title: "PHANTOM SCORE: 91/100 — CRITICAL THREAT",
      narrative: "This APK exhibits the behavioral genome signature of a Banking Trojan — Class BK-OVL-7. The Semantic Opcode Chromosome (G1) reveals credential harvesting logic embedded within a legitimate-appearing UPI payment wrapper. The Permission Intent Graph (G2) shows a causal chain: ACCESSIBILITY_SERVICE -> READ_SMS -> POST (remote endpoint) — a known data exfiltration pathway. The Linguistic Social Engineering Strand (G3) detected 94% probability of banking brand impersonation targeting SBI customers. Temporal analysis (G5) identified a sleeper trigger activating 72 hours post-install, evading standard 60-second sandbox analysis. Supply chain lineage (G6) confirms this APK is a repackaged variant of a legitimate UPI app with a trojanized payment SDK injected at build time.",
      actions: [
        "Block all identified Command & Control (C&C) domains ('sbi-care-verify.xyz') at network firewall layer.",
        "Notify CERT-In under IT Act Section 70B.",
        "Issue customer advisory alerts for SBI mobile app users regarding unofficial APK links.",
        "Flag associated device fingerprint hashes in transaction monitoring systems for elevated multi-factor authentication (MFA)."
      ]
    },
    federatedAtlas: {
      matchRatio: "86.4%",
      similarFamily: "GoldDigger/FakeCall Variant-G",
      banksReporting: ["State Bank of India", "Bank of Baroda", "ICICI Bank"],
      nodes: [
        { id: "Current APK", group: 1, size: 14 },
        { id: "GoldDigger_v4", group: 2, size: 8 },
        { id: "FakeCall_M", group: 2, size: 8 },
        { id: "BOB_Trojan_May", group: 2, size: 6 },
        { id: "ICICI_Sleeper_01", group: 2, size: 6 }
      ],
      links: [
        { source: "Current APK", target: "GoldDigger_v4", value: 92 },
        { source: "Current APK", target: "FakeCall_M", value: 85 },
        { source: "Current APK", target: "BOB_Trojan_May", value: 81 },
        { source: "Current APK", target: "ICICI_Sleeper_01", value: 78 }
      ]
    }
  },
  "instatracker": {
    id: "instatracker",
    name: "InstaTracker_pro.apk",
    packageName: "com.tracker.insta.premium",
    version: "1.0.8",
    size: "12.1 MB",
    md5: "3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
    phantomScore: 78,
    riskBand: "HIGH THREAT",
    timestamp: "2026-07-07T11:45:00Z",
    swarmLogs: [
      { agent: "A-01", status: "complete", title: "Decompiler Sage", message: "APK decompiled. Obfuscated classes found. AST rebuilt." },
      { agent: "A-02", status: "complete", title: "Genome Splicer", message: "BGM Vector mapped. Heavy G2-G4 characteristics." },
      { agent: "A-03", status: "complete", title: "Semantic Oracle", message: "Detected background media recorder loops and file indexing logic outside declared functions." },
      { agent: "A-04", status: "complete", title: "Permission Graph AI", message: "Permission combinations match: READ_CONTACTS + READ_SMS + ACCESS_FINE_LOCATION. High threat correlation." },
      { agent: "A-05", status: "complete", title: "Phish Linguist", message: "UI language appears decoy-centric. Prompts user for perpetual admin rights disguised as 'Google Security Patch'." },
      { agent: "A-06", status: "complete", title: "Net Shadow", message: "Data upload to AWS S3 bucket '/instadata-logs/' with no SSL certificate pin check. Exfiltrates device state." },
      { agent: "A-07", status: "complete", title: "Chrono Bomb Detector", message: "Sleeper logic triggered on BOOT_COMPLETED. Runs background services constantly in low-power modes." },
      { agent: "A-08", status: "complete", title: "Lineage Tracer", message: "Provenance tracing matches template-built monitoring app. Standard signature." },
      { agent: "A-09", status: "complete", title: "Federated Judge", message: "Matches 72.1% behavior of known Spyware families reported by HDFC and Axis Bank." },
      { agent: "A-10", status: "complete", title: "Narrator AI", message: "Synthesized forensic report. Focuses on user privacy violations." },
      { agent: "A-11", status: "complete", title: "Risk Composer", message: "Aggregated strands. Base score (72) + Spyware Boost (+6). Final Phantom Score: 78/100." }
    ],
    radarChart: [
      { subject: "G1 Semantic", ssa: 70, traditionalAV: 30, mlClassifier: 40 },
      { subject: "G2 Permission", ssa: 92, traditionalAV: 50, mlClassifier: 70 },
      { subject: "G3 Phish", ssa: 55, traditionalAV: 10, mlClassifier: 20 },
      { subject: "G4 Network", ssa: 88, traditionalAV: 40, mlClassifier: 60 },
      { subject: "G5 Temporal", ssa: 65, traditionalAV: 15, mlClassifier: 35 },
      { subject: "G6 Lineage", ssa: 40, traditionalAV: 35, mlClassifier: 45 }
    ],
    phantomBreakdown: {
      g1: { name: "G1 - Semantic Opcode", score: 20, max: 28, base: 18, boost: 2, detail: "Background file harvesting loop detected." },
      g2: { name: "G2 - Permission Intent Graph", score: 22, max: 24, base: 18, boost: 4, detail: "SMS, Contacts, and Location combinations." },
      g3: { name: "G3 - Linguistic Phish", score: 8, max: 25, base: 8, boost: 0, detail: "Presents itself as a Google patch utility." },
      g4: { name: "G4 - Network Behavior", score: 18, max: 23, base: 15, boost: 3, detail: "Covert uploads to unauthorized AWS endpoint." },
      g5: { name: "G5 - Temporal Trigger", score: 14, max: 21, base: 10, boost: 4, detail: "Runs persistently post device reboot." },
      g6: { name: "G6 - Supply Chain Lineage", score: 12, max: 19, base: 10, boost: 2, detail: "Standard builder template ancestry." }
    },
    forensicDossier: {
      title: "PHANTOM SCORE: 78/100 — HIGH THREAT",
      narrative: "InstaTracker exhibits Spyware/Stalkerware characteristics. The Permission Intent Graph (G2) reveals a dangerous cluster of authorizations including READ_CONTACTS, READ_SMS, and ACCESS_FINE_LOCATION. Decompiled logic shows that once permissions are granted, A-03 (Semantic Oracle) flags background file-indexing processes targeting the user's camera roll and chat databases. Network analysis shows regular uploads of encrypted JSON blocks to an unauthenticated AWS S3 target. The app attempts to evade user uninstall options by running persistently on boot.",
      actions: [
        "Revoke system permissions (contacts, SMS, location) via MDM policy.",
        "Block AWS endpoints related to '/instadata-logs/' at company gateways.",
        "Advise user to perform factory reset if device displays root-compromise indicators."
      ]
    },
    federatedAtlas: {
      matchRatio: "72.1%",
      similarFamily: "SpyBubble/FlexiSpy Variant",
      banksReporting: ["HDFC Bank", "Axis Bank"],
      nodes: [
        { id: "Current APK", group: 1, size: 14 },
        { id: "FlexiSpy_v1", group: 3, size: 8 },
        { id: "SpyBubble_X", group: 3, size: 8 },
        { id: "Pegasus_lite", group: 3, size: 6 }
      ],
      links: [
        { source: "Current APK", target: "FlexiSpy_v1", value: 76 },
        { source: "Current APK", target: "SpyBubble_X", value: 70 },
        { source: "Current APK", target: "Pegasus_lite", value: 50 }
      ]
    }
  },
  "whatsapp-plus": {
    id: "whatsapp-plus",
    name: "WhatsApp_Plus_v18.apk",
    packageName: "com.whatsapp.plus.mod",
    version: "18.30.0",
    size: "65.2 MB",
    md5: "f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7",
    phantomScore: 85,
    riskBand: "HIGH THREAT",
    timestamp: "2026-07-07T10:15:30Z",
    swarmLogs: [
      { agent: "A-01", status: "complete", title: "Decompiler Sage", message: "APK decompiled. Large resource folders. High similarity to package 'com.whatsapp'." },
      { agent: "A-02", status: "complete", title: "Genome Splicer", message: "Behavioral strands extracted. High divergence in network and lineage strands." },
      { agent: "A-03", status: "complete", title: "Semantic Oracle", message: "Identified session hijacking hooks inside chat database syncing threads. Injected payload tries to read decrypted messages." },
      { agent: "A-04", status: "complete", title: "Permission Graph AI", message: "Dangerous request for BIND_NOTIFICATION_LISTENER_SERVICE, allowing it to read all notifications." },
      { agent: "A-05", status: "complete", title: "Phish Linguist", message: "Deception score: 82%. Uses official WhatsApp logos, terms, and fonts. Contains customized dynamic ads and login templates." },
      { agent: "A-06", status: "complete", title: "Net Shadow", message: "Network indicators: Outbound connections to dynamic DNS 'chatplus-sync.info' sending Base64 payloads." },
      { agent: "A-07", status: "complete", title: "Chrono Bomb Detector", message: "Delayed logic: starts syncing hijacked tokens only after 24 hours of successful installation." },
      { agent: "A-08", status: "complete", title: "Lineage Tracer", message: "91% similarity to official WhatsApp messenger, but signed with an untrusted debug key. High repackaging evidence." },
      { agent: "A-09", status: "complete", title: "Federated Judge", message: "Matches 82.5% behavioral footprint of WhatsApp-mods trojans in threat intelligence records." },
      { agent: "A-10", status: "complete", title: "Narrator AI", message: "Generated narrative reporting session takeover vulnerability." },
      { agent: "A-11", status: "complete", title: "Risk Composer", message: "Calculated final score. Base (69) + Repackage Boost (+16). Final Phantom Score: 85/100." }
    ],
    radarChart: [
      { subject: "G1 Semantic", ssa: 85, traditionalAV: 25, mlClassifier: 55 },
      { subject: "G2 Permission", ssa: 80, traditionalAV: 35, mlClassifier: 60 },
      { subject: "G3 Phish", ssa: 90, traditionalAV: 15, mlClassifier: 40 },
      { subject: "G4 Network", ssa: 88, traditionalAV: 30, mlClassifier: 65 },
      { subject: "G5 Temporal", ssa: 72, traditionalAV: 5, mlClassifier: 20 },
      { subject: "G6 Lineage", ssa: 95, traditionalAV: 80, mlClassifier: 85 }
    ],
    phantomBreakdown: {
      g1: { name: "G1 - Semantic Opcode", score: 24, max: 28, base: 20, boost: 4, detail: "Injected token-hijacking code hooks." },
      g2: { name: "G2 - Permission Intent Graph", score: 18, max: 24, base: 15, boost: 3, detail: "Abuses Notification listener to read SMS OTPs." },
      g3: { name: "G3 - Linguistic Phish", score: 15, max: 25, base: 12, boost: 3, detail: "Duplicated WhatsApp CSS/HTML login UI." },
      g4: { name: "G4 - Network Behavior", score: 22, max: 23, base: 18, boost: 4, detail: "Continuous syncing to command host 'chatplus-sync.info'." },
      g5: { name: "G5 - Temporal Trigger", score: 10, max: 21, base: 8, boost: 2, detail: "24-hour delayed upload activation." },
      g6: { name: "G6 - Supply Chain Lineage", score: 18, max: 19, base: 14, boost: 4, detail: "Repackaged signature from original top-100 app." }
    },
    forensicDossier: {
      title: "PHANTOM SCORE: 85/100 — HIGH THREAT",
      narrative: "This APK is a trojanized repackaged WhatsApp client. Lineage tracing (G6) shows a 91% similarity to official WhatsApp binaries, but it is signed with a different developer key. It requests BIND_NOTIFICATION_LISTENER_SERVICE, giving the app total access to device notifications. Semantic analysis (G1) detects dynamic loader methods attempting to extract decrypted SQLite messaging databases. Network data (G4) reveals regular exfiltration of chat logs to 'chatplus-sync.info'.",
      actions: [
        "Block domain 'chatplus-sync.info' on security gateways.",
        "Advise users to only install official applications from Google Play Store.",
        "Invalidate active WhatsApp sessions on the target device."
      ]
    },
    federatedAtlas: {
      matchRatio: "82.5%",
      similarFamily: "WhatsApp Trojan-Mod",
      banksReporting: ["Punjab National Bank", "Canara Bank", "SBI"],
      nodes: [
        { id: "Current APK", group: 1, size: 14 },
        { id: "WA_Mod_T1", group: 4, size: 8 },
        { id: "WhatsAppPlus_x", group: 4, size: 8 },
        { id: "Malicious_AdSDK_12", group: 4, size: 6 }
      ],
      links: [
        { source: "Current APK", target: "WA_Mod_T1", value: 85 },
        { source: "Current APK", target: "WhatsAppPlus_x", value: 82 },
        { source: "Current APK", target: "Malicious_AdSDK_12", value: 75 }
      ]
    }
  },
  "pdf-reader": {
    id: "pdf-reader",
    name: "PDF_Reader_Pro.apk",
    packageName: "com.utility.pdf.reader",
    version: "3.4.0",
    size: "8.5 MB",
    md5: "4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f",
    phantomScore: 12,
    riskBand: "LOW RISK",
    timestamp: "2026-07-07T09:20:00Z",
    swarmLogs: [
      { agent: "A-01", status: "complete", title: "Decompiler Sage", message: "APK decompiled. Clean directory structure." },
      { agent: "A-02", status: "complete", title: "Genome Splicer", message: "Extracted strands. All G1-G6 components match typical PDF reader profiles." },
      { agent: "A-03", status: "complete", title: "Semantic Oracle", message: "No anomalous background loops or hidden code execution flows found." },
      { agent: "A-04", status: "complete", title: "Permission Graph AI", message: "Requesting READ_EXTERNAL_STORAGE. This is normal for a document reader application." },
      { agent: "A-05", status: "complete", title: "Phish Linguist", message: "No phish or urgency branding indicators. Clean UI text." },
      { agent: "A-06", status: "complete", title: "Net Shadow", message: "No unexpected outbound network connections. Only standard crash report endpoint (firebase)." },
      { agent: "A-07", status: "complete", title: "Chrono Bomb Detector", message: "No temporal execution bombs or installation sleepers found." },
      { agent: "A-08", status: "complete", title: "Lineage Tracer", message: "Matches official publisher certificate chain. Valid provenance." },
      { agent: "A-09", status: "complete", title: "Federated Judge", message: "No match with any known threat signatures in the Federated Atlas." },
      { agent: "A-10", status: "complete", title: "Narrator AI", message: "Generated clean app report." },
      { agent: "A-11", status: "complete", title: "Risk Composer", message: "Final risk calculation. Phantom Score: 12/100 (Safe)." }
    ],
    radarChart: [
      { subject: "G1 Semantic", ssa: 10, traditionalAV: 8, mlClassifier: 12 },
      { subject: "G2 Permission", ssa: 15, traditionalAV: 10, mlClassifier: 15 },
      { subject: "G3 Phish", ssa: 5, traditionalAV: 5, mlClassifier: 5 },
      { subject: "G4 Network", ssa: 12, traditionalAV: 10, mlClassifier: 12 },
      { subject: "G5 Temporal", ssa: 5, traditionalAV: 0, mlClassifier: 5 },
      { subject: "G6 Lineage", ssa: 8, traditionalAV: 5, mlClassifier: 8 }
    ],
    phantomBreakdown: {
      g1: { name: "G1 - Semantic Opcode", score: 3, max: 28, base: 3, boost: 0, detail: "Standard PDF parsing logic." },
      g2: { name: "G2 - Permission Intent Graph", score: 2, max: 24, base: 2, boost: 0, detail: "Standard storage access permission." },
      g3: { name: "G3 - Linguistic Phish", score: 1, max: 25, base: 1, boost: 0, detail: "No brand names copied." },
      g4: { name: "G4 - Network Behavior", score: 2, max: 23, base: 2, boost: 0, detail: "Connects to Google Crashlytics only." },
      g5: { name: "G5 - Temporal Trigger", score: 2, max: 21, base: 2, boost: 0, detail: "No sleeping logic." },
      g6: { name: "G6 - Supply Chain Lineage", score: 2, max: 19, base: 2, boost: 0, detail: "Legitimate publisher key." }
    },
    forensicDossier: {
      title: "PHANTOM SCORE: 12/100 — LOW RISK",
      narrative: "This APK is clean. Decompilation, semantic, permission, network, and supply chain analysis show normal behavior consistent with a standard PDF reader utility. It requests storage permissions to read documents, but shows no indications of abusing this access or exfiltrating data covertly.",
      actions: [
        "Approve APK for installation on banking network devices."
      ]
    },
    federatedAtlas: {
      matchRatio: "0.0%",
      similarFamily: "None",
      banksReporting: [],
      nodes: [
        { id: "Current APK", group: 1, size: 14 }
      ],
      links: []
    }
  },
  "game-master": {
    id: "game-master",
    name: "GameMaster_3D.apk",
    packageName: "com.gamemaster.arcade",
    version: "2.1.5",
    size: "45.0 MB",
    md5: "e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6",
    phantomScore: 55,
    riskBand: "MEDIUM THREAT",
    timestamp: "2026-07-07T08:50:00Z",
    swarmLogs: [
      { agent: "A-01", status: "complete", title: "Decompiler Sage", message: "APK decompiled. Unity game engine resources detected." },
      { agent: "A-02", status: "complete", title: "Genome Splicer", message: "Extracted BGM Vector. Identifies aggressive adware behavior." },
      { agent: "A-03", status: "complete", title: "Semantic Oracle", message: "Detected background threads checking foreground activity. High out-of-app ad display probability." },
      { agent: "A-04", status: "complete", title: "Permission Graph AI", message: "Requests SYSTEM_ALERT_WINDOW (draw over other apps). High abuse risk for adware." },
      { agent: "A-05", status: "complete", title: "Phish Linguist", message: "Standard gaming UI. No phishing triggers detected." },
      { agent: "A-06", status: "complete", title: "Net Shadow", message: "Outbound connections to 12 different ad distribution networks, including 2 dynamic domain families." },
      { agent: "A-07", status: "complete", title: "Chrono Bomb Detector", message: "Trigger logic: Sleep state for 10 days. The overlay ad service is deactivated during the first 10 days after install." },
      { agent: "A-08", status: "complete", title: "Lineage Tracer", message: "Valid Unity package signatures, but integrated SDK 'UnityAdsHelper' appears modified." },
      { agent: "A-09", status: "complete", title: "Federated Judge", message: "Matches 51.4% behavior of known aggressive overlay adware families." },
      { agent: "A-10", status: "complete", title: "Narrator AI", message: "Synthesized report flagging intrusive adware behavior." },
      { agent: "A-11", status: "complete", title: "Risk Composer", message: "Calculated final score. Base (45) + Adware Overlay Boost (+10). Final Phantom Score: 55/100." }
    ],
    radarChart: [
      { subject: "G1 Semantic", ssa: 50, traditionalAV: 20, mlClassifier: 30 },
      { subject: "G2 Permission", ssa: 75, traditionalAV: 45, mlClassifier: 50 },
      { subject: "G3 Phish", ssa: 20, traditionalAV: 10, mlClassifier: 15 },
      { subject: "G4 Network", ssa: 68, traditionalAV: 30, mlClassifier: 45 },
      { subject: "G5 Temporal", ssa: 85, traditionalAV: 0, mlClassifier: 15 },
      { subject: "G6 Lineage", ssa: 35, traditionalAV: 25, mlClassifier: 30 }
    ],
    phantomBreakdown: {
      g1: { name: "G1 - Semantic Opcode", score: 10, max: 28, base: 10, boost: 0, detail: "Monitors active app window logic." },
      g2: { name: "G2 - Permission Intent Graph", score: 12, max: 24, base: 10, boost: 2, detail: "SYSTEM_ALERT_WINDOW (Draw overlays) requested." },
      g3: { name: "G3 - Linguistic Phish", score: 3, max: 25, base: 3, boost: 0, detail: "Standard gaming language." },
      g4: { name: "G4 - Network Behavior", score: 12, max: 23, base: 10, boost: 2, detail: "Frequent connections to dynamic ad providers." },
      g5: { name: "G5 - Temporal Trigger", score: 13, max: 21, base: 8, boost: 5, detail: "10-day delay timer to evade initial tests." },
      g6: { name: "G6 - Supply Chain Lineage", score: 5, max: 19, base: 5, boost: 0, detail: "Uses altered open source advertising SDK." }
    },
    forensicDossier: {
      title: "PHANTOM SCORE: 55/100 — MEDIUM THREAT",
      narrative: "This APK contains aggressive out-of-app adware components. The Permission Intent Graph (G2) shows it requests SYSTEM_ALERT_WINDOW to draw overlays. Chrono Bomb Detector (G7) identified that the overlay triggers are inactive for 10 days post-installation. Once active, the app displays intrusive, full-screen advertisements even when running in the background, violating Google Developer policies.",
      actions: [
        "Block associated ad distribution IPs if excessive traffic is noted.",
        "Advise users to remove the app if intrusive full-screen ads appear."
      ]
    },
    federatedAtlas: {
      matchRatio: "51.4%",
      similarFamily: "Intrusive Adware/Overlay-Sleeper",
      banksReporting: ["HDFC Bank"],
      nodes: [
        { id: "Current APK", group: 1, size: 14 },
        { id: "AdSleeper_v3", group: 5, size: 8 },
        { id: "UnityAdMod", group: 5, size: 6 }
      ],
      links: [
        { source: "Current APK", target: "AdSleeper_v3", value: 65 },
        { source: "Current APK", target: "UnityAdMod", value: 50 }
      ]
    }
  }
};

module.exports = SAMPLE_APKS;
