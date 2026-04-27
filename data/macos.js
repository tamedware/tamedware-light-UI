const formatData = {
"C-154c9d12-c9c3-4836-91ec-be8adab748b5": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-154c9d12-c9c3-4836-91ec-be8adab748b5",
    "name": "Helper - Dummy - Random File Generator",
    "description": "Generates random files with different extensions and random content inside the given folder on macOS.\n",
    "functions": [],
    "caller": "fun_be8adab748b5_generate_random_files()",
    "fields": [
      {
        "id": "62edc7c3-7f97-4bce-94d1-81677fa2297a",
        "label": "Folder path",
        "placeholder": "/tmp/Generated",
        "description": "The folder where random files will be created. Default is '/tmp/Generated'.",
        "value": "/tmp/Generated"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "90",
      "networknoise": "0"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans might generate random files to fill up the target folder, potentially using these files as part of a larger malicious payload or to obscure the presence of critical files.",
      "Virus (Impact: +1): Some viruses generate random files to clutter the system, potentially hiding their own malicious files among the random ones, making it harder for security software to detect or remove the infection.",
      "Worm (Impact: +1): Worms may create random files to evade detection or to facilitate further infection by introducing random noise that is hard to differentiate from legitimate system data."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): While creating random files doesn't directly establish persistence, it can contribute to the overall footprint of the malware, making it harder for security tools to clean up the infection by hiding malicious files among the generated noise.",
      "Stealth (Impact: 30% - Score: 70): This technique is moderately stealthy, as generating random files with different extensions can disguise the true purpose of the files, reducing the likelihood of detection by typical file scans.",
      "Obfuscation (Impact: 10% - Score: 80): Generating random files with random content is a strong obfuscation tactic, as it creates noise on the system that makes it difficult to pinpoint the location of the actual malicious files among the generated clutter.",
      "Host Noise (Impact: 15% - Score: 90): This behavior generates significant host activity as the malware creates numerous random files, consuming system resources and potentially causing noticeable disk activity.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates entirely on the local system by generating and manipulating files."
    ],
    "type": "helper",
    "id": "HELPER.M1.0001",
    "tags": [
      "helper",
      "dummy",
      "macos",
      "python"
    ]
  },
  "C-414c3546-51a7-4e0d-bd70-054f073a5602": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-414c3546-51a7-4e0d-bd70-054f073a5602",
    "name": "Sample - Ransomware - Tamedware.Inara",
    "description": "Iterates through files in the directory, XOR encrypts specific files, drops a ransom note, sends the key to the endpoint, saves and sets a wallpaper from base64 (macOS version).\n",
    "functions": [],
    "caller": "fun_054f073a5602_generic_ransomware()",
    "fields": [
      {
        "id": "23c44f54-b60f-450a-aa85-975599bd91cd",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "49c0f0f6-a1c3-4b26-bd54-979ab0919657",
        "label": "Wallpaper image",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "Base64-encoded wallpaper image. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "be5544e6-8cf7-421a-999a-f6af5fe07577",
        "label": "Key length",
        "placeholder": "32",
        "description": "Length of the XOR encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "698c79aa-ee21-4f1d-b7c6-47bca4c317d5",
        "label": "Directory",
        "placeholder": "/home/example",
        "description": "Target directory. Default is '/home/example'.",
        "value": "/home/example"
      },
      {
        "id": "6b001e6b-5592-49e9-9da1-fdbd256598f9",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com",
        "description": "Ransom note message. Default is 'Your files have been encrypted! Contact us for decryption. inforansomware@mail.com'.",
        "value": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com"
      },
      {
        "id": "9b29bca3-7111-4274-af8e-4d002a0392a7",
        "label": "File extensions",
        "placeholder": ".txt,.docx,.jpg",
        "description": "Comma-separated extensions to encrypt. Default is '.txt,.docx,.jpg'.",
        "value": ".txt,.docx,.jpg"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "90",
      "networknoise": "90"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): This is a classic ransomware behavior, where files are encrypted with XOR, and a ransom note (`readme.txt`) is dropped. The encryption key is sent to the attacker, and the wallpaper is changed as a ransom demand.",
      "Trojan (Impact: +1): Trojans might perform similar actions to hide the files and demand a ransom for decryption, but also possibly use the system to deliver other malicious payloads.",
      "Virus (Impact: +1): Some viruses may use XOR encryption to hide their payloads, making them difficult to detect while demanding ransom for the decryption key.",
      "Worm (Impact: +1): Worms may use encryption to lock files on the target system and across networks, often accompanied by dropping a ransom note and contacting a remote server for communication."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): XOR encryption ensures that the files cannot be easily accessed, forcing victims to pay the ransom in order to decrypt their files. The encrypted files are locked, and the ransom note ensures that the malware remains persistent.",
      "Stealth (Impact: 30% - Score: 80): XOR encryption is relatively stealthy because it’s a simple method of obfuscating the content, making it difficult for security tools to recognize encrypted files unless a pattern is recognized.",
      "Obfuscation (Impact: 10% - Score: 90): The use of XOR encryption to encrypt files provides strong obfuscation by scrambling the file contents, making it very difficult to analyze the files without the decryption key.",
      "Host Noise (Impact: 15% - Score: 90): Encrypting files in a directory, especially large numbers of them, generates significant disk activity. The process of iterating through all files, encrypting them, and writing the ransom note also produces noticeable system activity.",
      "Network Noise (Impact: 15% - Score: 90): The malware sends the encryption key to an endpoint, generating significant network traffic. This can be detected if network monitoring systems are in place to flag unusual traffic patterns or communication with a suspicious endpoint."
    ],
    "type": "sample",
    "id": "SAMPLE.M1.0001",
    "tags": [
      "sample",
      "ransomware",
      "macos",
      "python"
    ]
  },
  "C-97ecb4e9-238f-4026-99e9-27c79ebb8452": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-97ecb4e9-238f-4026-99e9-27c79ebb8452",
    "name": "Sample - Ransomware - Tamedware.Fornax",
    "description": "Iterates through files in the directory, XOR encrypts specific files, drops a ransom note, sends the key to the endpoint, saves and sets a wallpaper from base64 (macOS version).\n",
    "functions": [],
    "caller": "fun_27c79ebb8452_generic_ransomware()",
    "fields": [
      {
        "id": "6fbd2bac-40b8-44d1-aa17-cd8d7d92d670",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "4fbf4b4b-a7e7-4341-968b-4e58aea791cd",
        "label": "Wallpaper image",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "fef6fb19-5287-4268-ba4c-4b831537b2ee",
        "label": "Key length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "92b05630-9cf0-4790-bb61-4025b555c58d",
        "label": "Directory",
        "placeholder": "/home/example",
        "description": "The directory to process. Default is '/home/example'.",
        "value": "/home/example"
      },
      {
        "id": "8e07f48d-dfaf-442e-9ad6-f1577636aebc",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com",
        "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption. inforansomware@mail.com'.",
        "value": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com"
      },
      {
        "id": "ae2ead22-e071-4fc8-baac-186dc65ad2f6",
        "label": "File extensions",
        "placeholder": ".txt,.docx,.jpg",
        "description": "Comma-separated list of file extensions to encrypt. Default is '.txt,.docx,.jpg'.",
        "value": ".txt,.docx,.jpg"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "90",
      "networknoise": "90"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): This is a typical ransomware behavior, encrypting files with XOR, leaving a ransom note (`readme.txt`), sending the encryption key via a GET request to a server, and modifying the system’s wallpaper as part of the ransom demands.",
      "Trojan (Impact: +1): Trojans may also use XOR encryption to lock files and disguise their payloads while demanding a ransom for decryption. They can also exfiltrate the encryption key to the attacker.",
      "Virus (Impact: +1): Some viruses employ XOR encryption to lock files and hide malicious payloads, sending encrypted keys to an external server and displaying a ransom note on the victim’s system.",
      "Worm (Impact: +1): Worms often use XOR encryption to spread across networks, locking files on affected systems and utilizing the wallpaper change and ransom demands to prompt victims to pay the ransom."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): By encrypting files and requiring the ransom payment to obtain the decryption key, the malware ensures that it remains persistent on the system, with the victim unable to recover files without paying.",
      "Stealth (Impact: 30% - Score: 80): XOR encryption is a stealthy method to obscure the file content, preventing detection from traditional file scanners. The encryption itself is simple, but it effectively evades detection until the malware’s behavior is identified.",
      "Obfuscation (Impact: 10% - Score: 90): XOR encryption helps obfuscate the contents of the files, making it harder for security tools to analyze or restore the original data without the decryption key.",
      "Host Noise (Impact: 15% - Score: 90): Encrypting all files in a directory, especially when including subfolders, generates significant disk activity. Additionally, the creation of the ransom note and setting the wallpaper increases system activity, making the attack more noticeable.",
      "Network Noise (Impact: 15% - Score: 90): The GET request to send the encryption key to an endpoint generates notable network traffic. This traffic could be flagged by network monitoring tools as suspicious, especially if the server is not recognized or is part of the attacker's infrastructure."
    ],
    "type": "sample",
    "id": "SAMPLE.M1.0002",
    "tags": [
      "sample",
      "ransomware",
      "macos",
      "python"
    ]
  },
  "C-aae2ac85-b22b-4986-8bbb-a4b30713bf7e": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-aae2ac85-b22b-4986-8bbb-a4b30713bf7e",
    "name": "Micro - DNS Communication - DDNS Domain Connect",
    "description": "Connects to a dynamic DNS (DDNS) domain on a specified port using TCP on macOS.\n",
    "functions": [],
    "caller": "fun_a4b30713bf7e_connect_to_ddns_domain()",
    "fields": [
      {
        "id": "b5e7ea3a-1e41-4b1d-88e0-5102396be802",
        "label": "Domain",
        "placeholder": "example.ddns.net",
        "description": "The DDNS domain to connect to. Default is 'example.ddns.net'.",
        "value": "example.ddns.net"
      },
      {
        "id": "bb9e3ee4-80ff-4fd7-ae8a-0be84390234e",
        "label": "Port",
        "placeholder": "80",
        "description": "The port number to connect on. Default is '80'.",
        "value": "80"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "60",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets commonly rely on DDNS services to maintain a consistent C2 address, allowing infected machines to connect to the server even if its IP changes.",
      "Rootkit (Impact: +1): Rootkits might use DDNS domains to establish a stable backdoor connection, ensuring they can receive commands or updates regardless of changing network conditions.",
      "Trojan (Impact: +1): Trojans often leverage DDNS domains as flexible endpoints for exfiltrating data, receiving new payloads, or maintaining communication.",
      "Worm (Impact: +1): Worms may use DDNS to facilitate propagation or to reconnect to their control server after spreading."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Maintaining a connection to a DDNS domain can be part of a persistent C2 strategy, ensuring the malware remains reachable over time.",
      "Stealth (Impact: 30% - Score: 60): While connecting to a DDNS domain is not inherently suspicious, repeated connections or connections on unusual ports may raise flags.",
      "Obfuscation (Impact: 10% - Score: 80): The use of DDNS helps obscure the true location of the C2 server, complicating efforts to block or take down the server.",
      "Host Noise (Impact: 15% - Score: 40): Connecting to a domain doesn’t generate significant local activity, making it relatively low-noise on the host.",
      "Network Noise (Impact: 15% - Score: 80): Frequent or long-standing TCP connections to DDNS domains produce network traffic patterns that may be detected by monitoring systems."
    ],
    "type": "micro",
    "id": "MICRO.M1.0001",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-67c57635-5dec-4db4-8c92-f3ddd77bcda9": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-67c57635-5dec-4db4-8c92-f3ddd77bcda9",
    "name": "Micro - DNS Communication - Resolve",
    "description": "Resolves a domain name to its corresponding IP address on macOS.\n",
    "functions": [],
    "caller": "fun_f3ddd77bcda9_resolve_domain_to_ip()",
    "fields": [
      {
        "id": "42018734-bfcc-432e-bd26-45aa3deb3e25",
        "label": "Domain",
        "placeholder": "example.com",
        "description": "The domain name to resolve. Default is 'example.com'.",
        "value": "example.com"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "60",
      "hostnoise": "30",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often resolve domain names to maintain up-to-date connections to command-and-control (C2) servers.",
      "Rootkit (Impact: +1): Rootkits may resolve domain names to locate their remote servers or to fetch updates without relying on hardcoded IP addresses.",
      "Trojan (Impact: +1): Trojans frequently resolve domains for downloading additional payloads or connecting to C2 infrastructure.",
      "Worm (Impact: +1): Worms may resolve domains to find propagation instructions, fetch new malware components, or report back to a C2 server."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Resolving a domain name helps maintain long-term communication with a remote server, but it’s not a direct persistence mechanism.",
      "Stealth (Impact: 30% - Score: 80): DNS resolution is a common network activity and can be difficult to distinguish from legitimate traffic.",
      "Obfuscation (Impact: 10% - Score: 60): Malicious actors may use dynamic or changing domains, making it harder for defenders to block or track connections.",
      "Host Noise (Impact: 15% - Score: 30): Resolving a domain generates minimal local activity, as it’s primarily a network function.",
      "Network Noise (Impact: 15% - Score: 70): While resolving a domain isn’t inherently loud, the repeated resolution of suspicious domains could draw attention."
    ],
    "type": "micro",
    "id": "MICRO.M1.0002",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-7da3b4da-ce97-4b6f-9404-aa42f22ca30a": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-7da3b4da-ce97-4b6f-9404-aa42f22ca30a",
    "name": "Micro - DNS Communication - Server Connect",
    "description": "Connects to a DNS server on the specified port using a socket on macOS.\n",
    "functions": [],
    "caller": "fun_aa42f22ca30a_connect_to_dns_server()",
    "fields": [
      {
        "id": "7c3c335b-e04e-4ba8-ac1d-2c00c876444d",
        "label": "Server IP",
        "placeholder": "8.8.8.8",
        "description": "The DNS server IP address. Default is '8.8.8.8'.",
        "value": "8.8.8.8"
      },
      {
        "id": "914faf15-2ba0-4395-8d21-017e16ad3114",
        "label": "Port",
        "placeholder": "53",
        "description": "The port to connect to. Default is '53'.",
        "value": "53"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "30",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often rely on custom DNS queries or non-standard ports to communicate with command-and-control (C2) servers or resolve dynamic domains.",
      "Rootkit (Impact: +1): Rootkits may establish direct connections to DNS servers using sockets to fetch updated C2 addresses or download payloads without relying on traditional DNS resolution methods.",
      "Trojan (Impact: +1): Trojans frequently connect to DNS servers on specific ports to resolve C2 domains, ensuring their communications remain accessible.",
      "Worm (Impact: +1): Worms may connect to DNS servers to resolve domains for further propagation or to receive instructions from their handlers."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Connecting to a DNS server can support persistent communication, although it doesn’t establish persistence on its own.",
      "Stealth (Impact: 30% - Score: 70): While connecting to a DNS server is typically considered normal, using a non-standard port or socket-based methods might raise suspicion.",
      "Obfuscation (Impact: 10% - Score: 60): The use of custom DNS servers or unique ports can obscure the intent of the connection, making it harder to detect malicious activity.",
      "Host Noise (Impact: 15% - Score: 30): This action generates minimal local activity, as it primarily involves network operations.",
      "Network Noise (Impact: 15% - Score: 80): Connecting to a DNS server using sockets can produce notable network traffic, especially if done repeatedly or from unusual ports."
    ],
    "type": "micro",
    "id": "MICRO.M1.0003",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-bd164102-0509-49f5-8667-0c2c18921780": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-bd164102-0509-49f5-8667-0c2c18921780",
    "name": "Micro - FTP Communication - Send File",
    "description": "Sends a file to an FTP server on macOS.\n",
    "functions": [],
    "caller": "fun_0c2c18921780_send_file_to_ftp_server()",
    "fields": [
      {
        "id": "85e13433-737b-4efc-a779-e2ee9ff9d1f0",
        "label": "Server",
        "placeholder": "localhost",
        "description": "FTP server address. Default is 'localhost'.",
        "value": "localhost"
      },
      {
        "id": "849903be-3ab0-4d5b-a588-09895bf1564a",
        "label": "Username",
        "placeholder": "anonymous",
        "description": "FTP username. Default is 'anonymous'.",
        "value": "anonymous"
      },
      {
        "id": "3a80609a-5aea-4f7c-9e4c-b5b4386bb8e7",
        "label": "Password",
        "placeholder": "password",
        "description": "FTP password. Default is 'password'.",
        "value": "password"
      },
      {
        "id": "490fb7de-b38e-44f7-b28b-3b37d2d2f70e",
        "label": "File path",
        "placeholder": "file.txt",
        "description": "Local file path to send. Default is 'file.txt'.",
        "value": "file.txt"
      },
      {
        "id": "207be620-5c97-48a3-9e1a-ec0fc5d3e7d3",
        "label": "Remote path",
        "placeholder": "file.txt",
        "description": "Remote path on the FTP server. Default is 'file.txt'.",
        "value": "file.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often use FTP to exfiltrate stolen data, upload payloads, or transfer commands.",
      "Ransomware (Impact: +1): Ransomware operators may send files to an FTP server, such as encryption keys or logs, for later use.",
      "Rootkit (Impact: +1): Rootkits might send files to an FTP server as part of their communication with their controllers, ensuring data or updates are delivered.",
      "Spyware (Impact: +1): Spyware commonly uses FTP to transfer captured data, credentials, or screenshots to a remote server.",
      "Trojan (Impact: +1): Trojans frequently rely on FTP transfers to upload stolen files or retrieve further instructions."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Sending files via FTP supports ongoing malicious activity, although it doesn’t directly establish persistence.",
      "Stealth (Impact: 30% - Score: 60): FTP transfers are relatively common in some environments, but frequent or unusual file uploads may draw attention.",
      "Obfuscation (Impact: 10% - Score: 70): FTP transfers may be encrypted, encoded, or hidden within benign-looking files, making detection harder.",
      "Host Noise (Impact: 15% - Score: 50): Sending a file generates system activity that could be detected by endpoint monitoring tools.",
      "Network Noise (Impact: 15% - Score: 90): FTP transfers produce outbound traffic that might trigger alerts if the destination or transfer pattern is suspicious."
    ],
    "type": "micro",
    "id": "MICRO.M1.0004",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-af39b0bf-85d9-4c2d-87ca-0eb0aaf3738b": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-af39b0bf-85d9-4c2d-87ca-0eb0aaf3738b",
    "name": "Micro - HTTP Communication - Open URL",
    "description": "Connects to a given URL and retrieves the response on macOS.\n",
    "functions": [],
    "caller": "fun_0eb0aaf3738b_http_connect()",
    "fields": [
      {
        "id": "c53f374b-c4a2-4cae-a7e5-9bb71cb9d79b",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The URL to connect to. Default is 'http://example.com'.",
        "value": "http://example.com"
      },
      {
        "id": "e9064060-1862-47ff-b204-2680f48c62da",
        "label": "Timeout",
        "placeholder": "10",
        "description": "Timeout in seconds. Default is '10'.",
        "value": "10"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "30",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets frequently connect to URLs to retrieve commands or updates from their command-and-control servers.",
      "Rootkit (Impact: +1): Rootkits might contact URLs to download additional payloads, receive configuration updates, or transmit system information.",
      "Spyware (Impact: +1): Spyware may connect to URLs to send collected data or receive instructions on which information to gather.",
      "Trojan (Impact: +1): Trojans commonly connect to remote URLs to download further malware, receive commands, or initiate exfiltration of data."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): While connecting to a URL supports ongoing operations, it does not directly establish persistence.",
      "Stealth (Impact: 30% - Score: 70): Connecting to a URL can appear as normal network traffic, though repeated connections to suspicious domains may raise flags.",
      "Obfuscation (Impact: 10% - Score: 60): The requested URL or the response might be obfuscated, making it harder to recognize malicious intent.",
      "Host Noise (Impact: 15% - Score: 30): The action generates minimal local activity and is often not noisy on the host itself.",
      "Network Noise (Impact: 15% - Score: 70): Connecting to a URL produces outbound traffic, which could be detected if the destination or pattern is suspicious."
    ],
    "type": "micro",
    "id": "MICRO.M1.0005",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-3575049b-d75d-4b16-b5ff-3bdbcd4add3f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-3575049b-d75d-4b16-b5ff-3bdbcd4add3f",
    "name": "Micro - HTTP Communication - Download URL",
    "description": "Downloads the content from a given URL and saves it to a file on macOS.\n",
    "functions": [],
    "caller": "fun_3bdbcd4add3f_http_download()",
    "fields": [
      {
        "id": "5858213c-a959-4343-870a-7d17725ae55b",
        "label": "URL",
        "placeholder": "http://example.com/file.txt",
        "description": "The URL to download from. Default is 'http://example.com/file.txt'.",
        "value": "http://example.com/file.txt"
      },
      {
        "id": "0ff43518-c9e2-465c-8027-b4bc5f50f526",
        "label": "File path",
        "placeholder": "downloaded.txt",
        "description": "The local file path to save the downloaded content. Default is 'downloaded.txt'.",
        "value": "downloaded.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often download files from their C2 servers to update malware components or fetch new instructions.",
      "Ransomware (Impact: +1): Ransomware frequently downloads encryption keys or additional binaries required to complete its attack.",
      "Rootkit (Impact: +1): Rootkits may download specialized components or configuration files to maintain stealth and functionality.",
      "Spyware (Impact: +1): Spyware might retrieve updated data collection modules or new command lists.",
      "Trojan (Impact: +1): Trojans regularly download secondary payloads, new configurations, or additional tools to escalate attacks.",
      "Virus (Impact: +1): Some viruses rely on downloading files to spread or to carry out more complex payloads.",
      "Worm (Impact: +1): Worms may download files to help propagate or to exploit new vulnerabilities."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Downloading files from a URL can enable further malicious actions that help maintain control, though it’s not a persistence mechanism by itself.",
      "Stealth (Impact: 30% - Score: 60): While downloading a file may not immediately appear suspicious, frequent or unauthorized file downloads can raise red flags.",
      "Obfuscation (Impact: 10% - Score: 70): The downloaded content or URL may be obfuscated, making detection harder.",
      "Host Noise (Impact: 15% - Score: 40): This action generates moderate local activity, as it involves both network and filesystem operations.",
      "Network Noise (Impact: 15% - Score: 80): The download creates outbound traffic that may be detected by network monitoring systems, especially if the URL is known to be malicious."
    ],
    "type": "micro",
    "id": "MICRO.M1.0006",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-1827f481-1d43-484e-abdd-8d22343cb0c4": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-1827f481-1d43-484e-abdd-8d22343cb0c4",
    "name": "Micro - HTTP Communication - Send Request",
    "description": "Sends an HTTP GET request to a given URL and retrieves the response on macOS.\n",
    "functions": [],
    "caller": "fun_8d22343cb0c4_http_get()",
    "fields": [
      {
        "id": "2c7f4b25-d90e-4e96-892e-412e41ef1479",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The URL to send the GET request to. Default is 'http://example.com'.",
        "value": "http://example.com"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "30",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets frequently send HTTP GET requests to command-and-control (C2) servers to retrieve instructions or payloads.",
      "Rootkit (Impact: +1): Rootkits might issue GET requests to download updated modules or transmit information without leaving obvious local traces.",
      "Spyware (Impact: +1): Spyware could send GET requests to fetch new configuration files or data collection rules.",
      "Trojan (Impact: +1): Trojans often rely on GET requests to pull additional payloads, fetch updates, or initiate data exfiltration."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Sending a GET request does not establish persistence but can facilitate continued communication and operations.",
      "Stealth (Impact: 30% - Score: 70): An HTTP GET request can blend in with normal network traffic, making it less suspicious on its own.",
      "Obfuscation (Impact: 10% - Score: 60): The URL or the content fetched might be obfuscated to evade detection by intrusion detection systems.",
      "Host Noise (Impact: 15% - Score: 30): This action produces minimal local activity, as it primarily involves a network call.",
      "Network Noise (Impact: 15% - Score: 70): GET requests create outbound traffic, which can be flagged if they follow a suspicious pattern or access known malicious URLs."
    ],
    "type": "micro",
    "id": "MICRO.M1.0007",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-1dfeaeaa-4b45-4613-b656-e4ba312bce84": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-1dfeaeaa-4b45-4613-b656-e4ba312bce84",
    "name": "Micro - HTTP Communication - Send Data",
    "description": "Sends an HTTP request (POST or PUT) with data to a given URL on macOS.\n",
    "functions": [],
    "caller": "fun_e4ba312bce84_http_send()",
    "fields": [
      {
        "id": "2238879f-c39f-49ce-aca4-90292712543b",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The URL to send the request to. Default is 'http://example.com'.",
        "value": "http://example.com"
      },
      {
        "id": "43a89b72-13c1-4bb8-8e7f-b759d30eeb45",
        "label": "Data",
        "placeholder": "{'default_key': 'default_value'}",
        "description": "The JSON data to send. Default is '{'default_key': 'default_value'}'.",
        "value": "{'default_key': 'default_value'}"
      },
      {
        "id": "4289541f-5f10-4953-b73a-2678933e694c",
        "label": "Method",
        "placeholder": "POST",
        "description": "HTTP method to use ('POST' or 'PUT'). Default is 'POST'.",
        "value": "POST"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "50",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Malware using POST/PUT requests can indicate command-and-control (C2) communication, commonly found in botnets for sending status updates, receiving commands, or exfiltrating data.",
      "Keylogger (Impact: +1): If the transmitted data includes keystrokes, login credentials, or user activity logs, this suggests keylogger behavior.",
      "Spyware (Impact: +1): Sending potentially sensitive user or system information to an external server is a core behavior of spyware.",
      "Trojan (Impact: +1): Many trojans use HTTP-based communication to send stolen data, receive commands, or download additional malicious payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): If the malware continues to send data at regular intervals, it suggests some level of persistence in maintaining its connection.",
      "Stealth (Impact: 30% - Score: 50): While HTTP communication blends into normal traffic, security solutions can still flag unusual or suspicious activity.",
      "Obfuscation (Impact: 10% - Score: 50): The data may be encrypted, encoded, or hidden within normal-looking requests to evade detection.",
      "Host Noise (Impact: 15% - Score: 40): Some level of system activity is required to prepare and send the data, which could be noticeable.",
      "Network Noise (Impact: 15% - Score: 70): Since data is being transmitted externally, network monitoring solutions can detect anomalies, especially if communication is frequent or directed at suspicious domains."
    ],
    "type": "micro",
    "id": "MICRO.M1.0008",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-4d83ae3f-9378-4c7e-ad28-f8d0d9b670f3": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-4d83ae3f-9378-4c7e-ad28-f8d0d9b670f3",
    "name": "Micro - HTTP Communication - Start Server",
    "description": "Starts an HTTP server in a separate thread on macOS.\n",
    "functions": [],
    "caller": "fun_f8d0d9b670f3_http_server()",
    "fields": [
      {
        "id": "fb52e7b8-770d-49ea-97d6-71f93933fbc4",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to bind the server. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "2eb5cd8d-f036-4771-87ea-cfa3231fdc13",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the server. Default is '8080'.",
        "value": "8080"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "50",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Running an HTTP server could be part of a botnet’s C2 infrastructure, allowing infected machines to receive commands.",
      "Rootkit (Impact: +1): If the server operates stealthily and provides deep system access, it aligns with rootkit behavior.",
      "Trojan (Impact: +1): A trojan could use an embedded HTTP server to enable remote access or data exfiltration.",
      "Worm (Impact: +1): Worms sometimes set up local servers to spread malicious payloads to other devices on a network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): If the server starts automatically and remains running in the background, it suggests persistence.",
      "Stealth (Impact: 30% - Score: 60): Running in a separate thread makes the server harder to detect, especially if it masquerades as a legitimate process.",
      "Obfuscation (Impact: 10% - Score: 50): The server may use techniques to disguise its presence, such as binding to non-standard ports or encrypting traffic.",
      "Host Noise (Impact: 15% - Score: 50): Creating a new thread and handling requests generates system activity, potentially detectable by behavior-based monitoring.",
      "Network Noise (Impact: 15% - Score: 70): An open HTTP server generates traffic, making it detectable in network analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0009",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-128ae1b4-c766-4125-a1bc-448cae18caa3": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-128ae1b4-c766-4125-a1bc-448cae18caa3",
    "name": "Micro - ICMP Communication - Echo Request",
    "description": "Sends an ICMP echo request (ping) to a given host on macOS.\n",
    "functions": [],
    "caller": "fun_448cae18caa3_send_icmp_echo()",
    "fields": [
      {
        "id": "4a324cc6-1235-4e74-98b9-78b935a0eae0",
        "label": "Host",
        "placeholder": "8.8.8.8",
        "description": "The host to ping. Default is '8.8.8.8'.",
        "value": "8.8.8.8"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "50",
      "obfuscation": "30",
      "hostnoise": "20",
      "networknoise": "60"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Many botnets use ICMP pings to check network connectivity or detect active bots in their infrastructure.",
      "Spyware (Impact: +1): If pings are used to map networks or check if a victim's machine is online, this aligns with spyware behavior.",
      "Trojan (Impact: +1): Some trojans use pings for reconnaissance or to verify command-and-control server availability.",
      "Worm (Impact: +1): Worms often use ICMP pings to find new targets on a network before spreading."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): If pings are repeated at intervals, this may indicate persistence.",
      "Stealth (Impact: 30% - Score: 50): ICMP traffic is common, making it a somewhat stealthy method for reconnaissance.",
      "Obfuscation (Impact: 10% - Score: 30): Some malware may use random timing or encryption to hide its pings.",
      "Host Noise (Impact: 15% - Score: 20): A single ping is low-impact on the system, but frequent pings could be noticed.",
      "Network Noise (Impact: 15% - Score: 60): While ICMP is a standard protocol, frequent or unexpected pings may be detected by network monitoring tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0010",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-df3085ef-1998-430c-9426-2f418661ab0b": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-df3085ef-1998-430c-9426-2f418661ab0b",
    "name": "Micro - ICMP Communication - Generate Traffic",
    "description": "Generates ICMP traffic by sending multiple echo requests (ping) to a given host on macOS.\n",
    "functions": [],
    "caller": "fun_2f418661ab0b_generate_icmp_traffic()",
    "fields": [
      {
        "id": "2671f577-17d8-4890-97eb-65aa39849ce3",
        "label": "Host",
        "placeholder": "8.8.8.8",
        "description": "The host to ping. Default is '8.8.8.8'.",
        "value": "8.8.8.8"
      },
      {
        "id": "7cc7deac-0c2c-4e34-90c0-5786617744d7",
        "label": "Count",
        "placeholder": "4",
        "description": "Number of ICMP echo requests to send. Default is '4'.",
        "value": "4"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "40",
      "obfuscation": "40",
      "hostnoise": "30",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Continuous ICMP echo requests can indicate botnet-like behavior, often used for detecting active bots or maintaining connectivity with a C2 server.",
      "Spyware (Impact: +1): If the ICMP traffic is used to map networks or check target availability, this is characteristic of spyware.",
      "Trojan (Impact: +1): Trojans may use ICMP requests for network reconnaissance before executing malicious activities.",
      "Worm (Impact: +1): Worms often scan networks using ICMP to find vulnerable hosts for propagation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): If the pings are sent repeatedly at intervals, this suggests some level of persistence.",
      "Stealth (Impact: 30% - Score: 40): While ICMP traffic is common, excessive echo requests can be flagged as suspicious by network security tools.",
      "Obfuscation (Impact: 10% - Score: 40): Some malware may use randomized intervals or spoofed requests to evade detection.",
      "Host Noise (Impact: 15% - Score: 30): Multiple pings generate system activity, but it’s relatively low-impact.",
      "Network Noise (Impact: 15% - Score: 80): Continuous ICMP traffic is highly detectable and could trigger intrusion detection systems (IDS) or firewalls."
    ],
    "type": "micro",
    "id": "MICRO.M1.0011",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-af1a7d10-3a95-4951-9e5d-87d049618172": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-af1a7d10-3a95-4951-9e5d-87d049618172",
    "name": "Micro - Interprocess Communication - Create Pipe",
    "description": "Creates an interprocess communication (IPC) pipe on macOS.\n",
    "functions": [],
    "caller": "fun_87d049618172_create_pipe()",
    "fields": [
      {
        "id": "fa1aa110-2083-4d7e-a87c-648f4b918d37",
        "label": "Number of pipes",
        "placeholder": "1",
        "description": "Number of pipes to create. Default is '1'.",
        "value": "1"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "30",
      "networknoise": "10"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): IPC pipes can be used by rootkits to stealthily communicate between malicious components running with different privileges or hidden processes.",
      "Trojan (Impact: +1): Trojans may use IPC pipes for covert communication between their different modules or injected processes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): IPC pipes are often used for maintaining communication between malware components, potentially aiding persistence.",
      "Stealth (Impact: 30% - Score: 60): Since IPC communication occurs internally within the OS, it can be difficult to detect without behavior analysis.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may use named pipes with misleading names to avoid detection.",
      "Host Noise (Impact: 15% - Score: 30): Creating an IPC pipe doesn’t generate significant system activity, but monitoring tools can detect it.",
      "Network Noise (Impact: 15% - Score: 10): IPC pipes do not generate network traffic, making them a purely local behavior."
    ],
    "type": "micro",
    "id": "MICRO.M1.0012",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-751541ca-03c0-40db-bfa6-f957d92a9c9f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-751541ca-03c0-40db-bfa6-f957d92a9c9f",
    "name": "Micro - SMTP Communication - Request",
    "description": "Sends an email using an SMTP server on macOS.\n",
    "functions": [],
    "caller": "fun_f957d92a9c9f_smtp_request()",
    "fields": [
      {
        "id": "b806520a-138f-4657-a493-8a969b91f43b",
        "label": "Server",
        "placeholder": "smtp.example.com",
        "description": "SMTP server address. Default is 'smtp.example.com'.",
        "value": "smtp.example.com"
      },
      {
        "id": "5648beb0-3787-4bcc-9ed6-be59c2080e1e",
        "label": "Port",
        "placeholder": "587",
        "description": "SMTP server port. Default is '587'.",
        "value": "587"
      },
      {
        "id": "e72ef2f1-e973-4228-9c49-262035a7d696",
        "label": "Sender",
        "placeholder": "sender@example.com",
        "description": "Email sender address. Default is 'sender@example.com'.",
        "value": "sender@example.com"
      },
      {
        "id": "37668584-1a4d-4d33-aca7-60cc58c421f5",
        "label": "Recipient",
        "placeholder": "recipient@example.com",
        "description": "Email recipient address. Default is 'recipient@example.com'.",
        "value": "recipient@example.com"
      },
      {
        "id": "37b254fd-6076-49c3-af69-f42ca61b4bb3",
        "label": "Subject",
        "placeholder": "Test Email",
        "description": "Email subject. Default is 'Test Email'.",
        "value": "Test Email"
      },
      {
        "id": "85a69b4e-09e6-43a8-86fb-60a0fba76c10",
        "label": "Body",
        "placeholder": "This is a test email.",
        "description": "Email body content. Default is 'This is a test email.'.",
        "value": "This is a test email."
      },
      {
        "id": "e7f8ad52-8253-4600-8e98-217f31ad74dd",
        "label": "Username",
        "placeholder": "user",
        "description": "SMTP username. Default is 'user'.",
        "value": "user"
      },
      {
        "id": "26a785df-2c05-4541-9085-bf25d570967c",
        "label": "Password",
        "placeholder": "pass",
        "description": "SMTP password. Default is 'pass'.",
        "value": "pass"
      }
    ],
    "category": {
      "adware": "1",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "50",
      "obfuscation": "40",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Adware (Impact: +1): Some adware sends unsolicited emails as part of spam campaigns or advertising fraud.",
      "Botnet (Impact: +1): Sending emails via SMTP is a common function in botnet-controlled spam operations or phishing campaigns.",
      "Spyware (Impact: +1): If the email contains stolen information, such as credentials or keylogged data, it aligns with spyware activity.",
      "Trojan (Impact: +1): A trojan may send malicious emails to propagate itself or deliver phishing attacks.",
      "Virus (Impact: +1): Certain viruses spread by emailing copies of themselves to contacts from the infected system.",
      "Worm (Impact: +1): Worms often use SMTP to spread by sending malicious attachments or links to other potential targets."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): If the malware sends emails repeatedly, it may have mechanisms to sustain its activity.",
      "Stealth (Impact: 30% - Score: 50): Sending emails may blend into normal email traffic, but excessive or unusual behavior can trigger alerts.",
      "Obfuscation (Impact: 10% - Score: 40): Malware may use obfuscation techniques like spoofing sender addresses, encrypting payloads, or using compromised SMTP accounts.",
      "Host Noise (Impact: 15% - Score: 40): The process of composing and sending emails generates noticeable activity on the infected system.",
      "Network Noise (Impact: 15% - Score: 80): SMTP traffic is highly detectable, especially if large volumes of unsolicited emails are being sent."
    ],
    "type": "micro",
    "id": "MICRO.M1.0013",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-feb6ab34-2f1e-4ebd-90ee-115300067188": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-feb6ab34-2f1e-4ebd-90ee-115300067188",
    "name": "Micro - Socket Communication - Create UDP Socket",
    "description": "Creates a UDP socket and binds it to the specified host and port on macOS.\n",
    "functions": [],
    "caller": "fun_115300067188_create_udp_socket()",
    "fields": [
      {
        "id": "e4d38a4f-7708-4eeb-85a4-8ce10058e912",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to bind the UDP socket. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "6ecdc752-f027-4521-b91e-e92d5665fe7a",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the UDP socket. Default is '8080'.",
        "value": "8080"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "50",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): UDP sockets are commonly used in botnets for command-and-control (C2) communication, particularly in fast-flux networks or DDoS attacks.",
      "Rootkit (Impact: +1): Some rootkits create UDP sockets to establish covert backdoors, allowing communication while avoiding detection.",
      "Trojan (Impact: +1): A trojan may use a bound UDP socket for receiving remote commands, sending data, or acting as a backdoor.",
      "Worm (Impact: +1): Worms often use UDP sockets to propagate across networks, scanning for open ports and vulnerable hosts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): If the malware continuously binds to a UDP port, it suggests an attempt to maintain persistent access.",
      "Stealth (Impact: 30% - Score: 50): UDP communication can be harder to detect than TCP since it does not establish direct connections, but anomalous traffic can still be flagged.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may disguise UDP traffic within legitimate protocols or encrypt payloads to avoid detection.",
      "Host Noise (Impact: 15% - Score: 40): Creating and binding a socket generates some system activity, though not as much as active data transmission.",
      "Network Noise (Impact: 15% - Score: 70): UDP traffic can be highly suspicious, especially if used for beaconing, scanning, or C2 communication, making it more likely to be detected."
    ],
    "type": "micro",
    "id": "MICRO.M1.0015",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-b0a59577-aac6-4f48-a7fc-a590dd4aa170": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-b0a59577-aac6-4f48-a7fc-a590dd4aa170",
    "name": "Micro - Socket Communication - Create TCP Socket",
    "description": "Creates a TCP socket and binds it to the specified host and port on macOS.\n",
    "functions": [],
    "caller": "fun_a590dd4aa170_create_tcp_socket()",
    "fields": [
      {
        "id": "59fc2a8c-3de8-40ca-b983-eaa5daa869f5",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to bind the TCP socket. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "8d1f9632-0b83-4528-956b-f40557581677",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the TCP socket. Default is '8080'.",
        "value": "8080"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "50",
      "obfuscation": "50",
      "hostnoise": "50",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): A TCP socket bound to a specific host and port is often used in botnet communication, allowing infected machines to receive commands from a C2 server.",
      "Rootkit (Impact: +1): Some rootkits use bound TCP sockets to establish backdoor access, enabling covert communication with an attacker.",
      "Trojan (Impact: +1): Trojans frequently bind TCP sockets to create a listening service that attackers can exploit for remote control.",
      "Worm (Impact: +1): Worms may create TCP sockets to facilitate spreading across networks, scanning for vulnerable hosts, or launching attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): If the malware continuously binds to a TCP port, it suggests a persistent backdoor or listening service.",
      "Stealth (Impact: 30% - Score: 50): While bound TCP sockets can be stealthy if using common ports (e.g., HTTP, HTTPS), unusual bindings can be flagged as suspicious.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may attempt to disguise its socket as a legitimate service or use encryption to hide its intent.",
      "Host Noise (Impact: 15% - Score: 50): The process of creating and binding a socket generates system activity, potentially noticeable by security tools.",
      "Network Noise (Impact: 15% - Score: 70): A bound TCP socket may generate detectable traffic, especially if it listens for incoming connections from external sources."
    ],
    "type": "micro",
    "id": "MICRO.M1.0016",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-985321e1-6bc5-4836-afd1-dc1bab583050": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-985321e1-6bc5-4836-afd1-dc1bab583050",
    "name": "Micro - Socket Communication - Get Socket Status",
    "description": "Checks the status of a socket by attempting to connect on macOS.\n",
    "functions": [],
    "caller": "fun_dc1bab583050_get_socket_status()",
    "fields": [
      {
        "id": "5b895fe0-dcb6-46fe-9fbd-a9a373fef815",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to connect to. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "8dd2e7cd-91c1-4488-8f8b-b8b528ab5a8b",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port to connect to. Default is '8080'.",
        "value": "8080"
      },
      {
        "id": "340bfe4a-8b1c-452b-9b5f-d428d625e5da",
        "label": "Socket type",
        "placeholder": "TCP",
        "description": "Type of socket ('TCP' or 'UDP'). Default is 'TCP'.",
        "value": "TCP"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "30",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Malware-controlled bots may check socket connectivity to ensure a connection with their command-and-control (C2) server is available.",
      "Spyware (Impact: +1): Some spyware may probe specific sockets to check for active services that can be exploited or used for exfiltration.",
      "Trojan (Impact: +1): Trojans often test socket connections before attempting to communicate with external servers or download additional payloads.",
      "Worm (Impact: +1): Worms may use socket status checks to scan for open ports on other machines as part of their propagation strategy."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): While not directly a persistence mechanism, repeated socket checks may be used to maintain connectivity with an external server.",
      "Stealth (Impact: 30% - Score: 60): Simple socket checks blend into normal network activity, making them less suspicious.",
      "Obfuscation (Impact: 10% - Score: 50): Some malware may disguise socket probes as legitimate network activity to avoid detection.",
      "Host Noise (Impact: 15% - Score: 30): Performing socket checks generates minimal system activity.",
      "Network Noise (Impact: 15% - Score: 70): Repeated socket status checks can be detected by intrusion detection systems (IDS) if they are performed on unusual ports or at high frequencies."
    ],
    "type": "micro",
    "id": "MICRO.M1.0017",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-98d810d7-5f59-44e5-baad-89155767665f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-98d810d7-5f59-44e5-baad-89155767665f",
    "name": "Micro - Socket Communication - Send TCP Data",
    "description": "Sends data to a specified TCP server on macOS.\n",
    "functions": [],
    "caller": "fun_89155767665f_send_tcp_data()",
    "fields": [
      {
        "id": "629d5e94-08ec-4879-ad54-43b358e0fb37",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The TCP server host. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "efd152a8-a188-41da-baea-050612d6d2a7",
        "label": "Port",
        "placeholder": "8080",
        "description": "The TCP server port. Default is '8080'.",
        "value": "8080"
      },
      {
        "id": "a2ccd876-003e-4435-962a-e4222dde64fd",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to send. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "50",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Sending data to a TCP server is a common behavior in botnets, which use TCP-based C2 channels for exfiltrating information or receiving commands.",
      "Keylogger (Impact: +1): If the data being sent includes keystrokes or user credentials, this aligns with keylogger activity.",
      "Spyware (Impact: +1): Sending sensitive information over a TCP connection can indicate spyware attempting to exfiltrate data.",
      "Trojan (Impact: +1): Trojans may send stolen data or register infected machines with a remote server for future exploitation.",
      "Worm (Impact: +1): Some worms use TCP connections to propagate by transferring malicious payloads to new hosts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): If the malware continuously sends data to a TCP server, it suggests an ongoing communication channel, possibly for persistent access.",
      "Stealth (Impact: 30% - Score: 50): Depending on how the data is transmitted (e.g., encrypted, hidden within normal traffic), this activity may be somewhat stealthy.",
      "Obfuscation (Impact: 10% - Score: 50): Data may be encoded or disguised within seemingly harmless packets to avoid detection.",
      "Host Noise (Impact: 15% - Score: 40): Sending data generates system activity that could be noticeable if performed frequently.",
      "Network Noise (Impact: 15% - Score: 80): Outgoing TCP traffic is highly detectable, particularly if large volumes of data are being transmitted or if communication occurs on non-standard ports."
    ],
    "type": "micro",
    "id": "MICRO.M1.0018",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-bd10cfed-3556-4dd9-abd2-1f8abfc04986": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-bd10cfed-3556-4dd9-abd2-1f8abfc04986",
    "name": "Micro - Socket Communication - Send UDP Data",
    "description": "Sends data to a specified UDP server on macOS.\n",
    "functions": [],
    "caller": "fun_1f8abfc04986_send_udp_data()",
    "fields": [
      {
        "id": "0f68301b-573e-4088-b928-78a64f148ed4",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The UDP server host. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "b0e10787-62f2-40ec-9474-d0691ad80495",
        "label": "Port",
        "placeholder": "8080",
        "description": "The UDP server port. Default is '8080'.",
        "value": "8080"
      },
      {
        "id": "16cb376c-3c8f-4608-a891-6b034d4efc67",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to send. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "30",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): UDP communication is commonly used in botnets for command-and-control (C2) messaging due to its speed and ability to bypass certain firewall rules.",
      "Spyware (Impact: +1): If the data contains sensitive information, the behavior aligns with spyware exfiltrating user data to a remote server.",
      "Trojan (Impact: +1): A trojan may send system information, exfiltrated data, or network beaconing packets over UDP to evade detection.",
      "Worm (Impact: +1): Worms may use UDP to spread by scanning for vulnerable hosts or sending malicious payloads over the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): If the malware regularly sends UDP packets, it suggests an ongoing communication mechanism.",
      "Stealth (Impact: 30% - Score: 60): UDP packets do not establish persistent connections, making them harder to track than TCP traffic.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may encrypt or encode UDP payloads to evade detection by security tools.",
      "Host Noise (Impact: 15% - Score: 30): Sending UDP data generates less system activity compared to persistent TCP connections.",
      "Network Noise (Impact: 15% - Score: 80): Large amounts of UDP traffic, particularly to unusual or external servers, can trigger alerts in network monitoring systems."
    ],
    "type": "micro",
    "id": "MICRO.M1.0019",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-94abecae-ed8b-47ad-8e27-698a60e0797f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-94abecae-ed8b-47ad-8e27-698a60e0797f",
    "name": "Micro - Socket Communication - Start TCP Server",
    "description": "Starts a TCP server that listens for client connections on macOS.\n",
    "functions": [],
    "caller": "fun_698a60e0797f_tcp_server()",
    "fields": [
      {
        "id": "9c8a1efa-b328-4213-8c0d-c21d9e341b25",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to bind the server. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "ca9b7da8-7732-473d-8d74-166c5ad63d52",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to listen on. Default is '8080'.",
        "value": "8080"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "50",
      "obfuscation": "50",
      "hostnoise": "50",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): A TCP server can act as a command-and-control (C2) node, allowing remote attackers to issue commands to infected machines.",
      "Rootkit (Impact: +1): Rootkits may start a TCP server to provide stealthy remote access for attackers with elevated privileges.",
      "Trojan (Impact: +1): Trojans frequently establish TCP backdoors to enable attackers to interact with the compromised machine.",
      "Worm (Impact: +1): Worms may open a TCP server to propagate by accepting malicious payloads or scanning for vulnerable hosts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): If the TCP server remains running in the background, it suggests an effort to maintain long-term access.",
      "Stealth (Impact: 30% - Score: 50): If the server binds to a common port (e.g., HTTP or HTTPS), it may evade detection, but security monitoring can still detect unusual behavior.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may disguise the server as a legitimate service or use encryption to hide its purpose.",
      "Host Noise (Impact: 15% - Score: 50): Running a TCP server requires system resources, making it moderately detectable.",
      "Network Noise (Impact: 15% - Score: 70): Listening for incoming connections generates network activity, especially if the server interacts with remote clients."
    ],
    "type": "micro",
    "id": "MICRO.M1.0020",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-848612b6-3d03-4a2b-bfe8-451748325f5a": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "network",
    "uuid": "C-848612b6-3d03-4a2b-bfe8-451748325f5a",
    "name": "Micro - Socket Communication - Start UDP Server",
    "description": "Starts a UDP server that listens for client requests on macOS.\n",
    "functions": [],
    "caller": "fun_451748325f5a_udp_server()",
    "fields": [
      {
        "id": "d34b7d73-1c02-4589-ad2c-ef08fcb85e44",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The host to bind the UDP server. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "476596f6-88c4-4820-8edf-badb93b26ca5",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to listen on. Default is '8080'.",
        "value": "8080"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "70"
    },
    "categorydetails": [
      "Botnet (Impact: +1): A UDP server can function as part of a botnet’s command-and-control (C2) infrastructure, receiving instructions from an attacker.",
      "Rootkit (Impact: +1): Rootkits may use UDP servers to create covert communication channels for remote access.",
      "Trojan (Impact: +1): Trojans sometimes establish UDP-based backdoors, allowing attackers to send malicious commands.",
      "Worm (Impact: +1): Worms may start a UDP server to spread by scanning for and infecting other vulnerable hosts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): If the UDP server remains active, it indicates an effort to maintain control over the infected system.",
      "Stealth (Impact: 30% - Score: 60): UDP-based servers are more difficult to detect than TCP servers, as UDP does not establish direct connections.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may disguise the server to appear as a legitimate service or encrypt communications to evade detection.",
      "Host Noise (Impact: 15% - Score: 40): Running a UDP server generates system activity, but less than a TCP server since it only listens for requests.",
      "Network Noise (Impact: 15% - Score: 70): UDP traffic is highly detectable, especially if it’s frequent or directed toward known malicious hosts."
    ],
    "type": "micro",
    "id": "MICRO.M1.0021",
    "tags": [
      "micro",
      "communication",
      "macos",
      "python"
    ]
  },
  "C-792bdaae-97ea-47f5-9c66-aa98fe5e23ef": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-792bdaae-97ea-47f5-9c66-aa98fe5e23ef",
    "name": "Micro - Crypto Algorithm - XOR Algorithm (Encrypt)",
    "description": "Encrypts data using the XOR algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_aa98fe5e23ef_xor_encrypt()",
    "fields": [
      {
        "id": "682a6eeb-b88c-4064-8382-b5adb5b97ce2",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to encrypt. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      },
      {
        "id": "b0bc4080-363c-4cf0-8834-c17ac0abfb76",
        "label": "Key",
        "placeholder": "key",
        "description": "The encryption key. Default is 'key'.",
        "value": "key"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "30",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): XOR encryption is commonly used by botnets to obfuscate communication with a command-and-control (C2) server.",
      "Keylogger (Impact: +1): Some keyloggers use XOR to encrypt captured keystrokes before exfiltrating them, making detection harder.",
      "Ransomware (Impact: +1): While strong encryption algorithms are often preferred, some ransomware variants use XOR encryption for lightweight file obfuscation.",
      "Spyware (Impact: +1): Spyware may encrypt stolen data using XOR before transmitting it to an attacker to evade detection.",
      "Trojan (Impact: +1): XOR is frequently used in trojans to obfuscate payloads, making static analysis more difficult."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): XOR encryption alone does not indicate persistence, but it may be part of a larger malware routine.",
      "Stealth (Impact: 30% - Score: 70): XOR encryption is simple yet effective at evading signature-based detection due to its variability.",
      "Obfuscation (Impact: 10% - Score: 80): The primary reason malware uses XOR is to obfuscate data, making reverse engineering more challenging.",
      "Host Noise (Impact: 15% - Score: 30): XOR operations are lightweight and do not generate noticeable system activity.",
      "Network Noise (Impact: 15% - Score: 40): If XOR is used for communication, the encrypted data may still be detectable, but not as obvious as plaintext traffic."
    ],
    "type": "micro",
    "id": "MICRO.M1.0022",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-aa6bc8bb-b419-49b6-a038-ec4c21bf2802": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-aa6bc8bb-b419-49b6-a038-ec4c21bf2802",
    "name": "Micro - Crypto Algorithm - XOR Algorithm (Decrypt)",
    "description": "Decrypts data using the XOR algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_ec4c21bf2802_xor_decrypt()",
    "fields": [
      {
        "id": "6818b7a0-6fcf-4d23-9ea6-ea5e0c6b3e91",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The hex-encoded XOR encrypted data. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      },
      {
        "id": "96edec46-4f39-44a2-88f8-4a4d06e0e357",
        "label": "Key",
        "placeholder": "key",
        "description": "The decryption key. Default is 'key'.",
        "value": "key"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "30",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): XOR decryption is commonly used in botnet communications to decode received commands from a C2 server.",
      "Keylogger (Impact: +1): Keyloggers often use XOR decryption to process captured keystrokes before sending them to an attacker.",
      "Ransomware (Impact: +1): Some ransomware families use XOR decryption to restore previously encrypted files under certain conditions (e.g., when a ransom is paid).",
      "Spyware (Impact: +1): Spyware may decrypt stored or transmitted data, ensuring stolen information remains hidden from detection.",
      "Trojan (Impact: +1): Many trojans use XOR to decrypt embedded payloads or execute downloaded malicious code dynamically."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): XOR decryption itself does not indicate persistence, but it is often used as part of malware operations.",
      "Stealth (Impact: 30% - Score: 70): XOR decryption allows malware to hide payloads from static analysis, making it stealthier.",
      "Obfuscation (Impact: 10% - Score: 80): Malware often uses XOR to obfuscate malicious code, configuration files, or network communication.",
      "Host Noise (Impact: 15% - Score: 30): XOR decryption operations are lightweight and typically do not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 40): If XOR is used in network transmissions, decrypted traffic may still be detectable by behavioral analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0023",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-82d63354-698b-4aee-a3ca-346cd69c5de2": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-82d63354-698b-4aee-a3ca-346cd69c5de2",
    "name": "Micro - Crypto Constant - Create Constant",
    "description": "Defines constants used for cryptographic operations on macOS.\n",
    "functions": [],
    "caller": "fun_346cd69c5de2_crypto_constants()",
    "fields": [
      {
        "id": "ecd7360c-1149-48b0-8400-e2250bcd5e78",
        "label": "Additional constant",
        "placeholder": "0x42",
        "description": "An additional constant value. Default is '0x42'.",
        "value": "0x42"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often define cryptographic constants for securing C2 communication and encrypting payloads.",
      "Ransomware (Impact: +1): Ransomware uses cryptographic constants to establish encryption keys and algorithms for encrypting victims' files.",
      "Spyware (Impact: +1): Spyware may define cryptographic constants to encrypt exfiltrated data before transmission.",
      "Trojan (Impact: +1): Trojans frequently use encryption to hide payloads, making cryptographic constants a key component of their execution."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Defining cryptographic constants alone does not indicate persistence, but it may be part of a larger malware routine.",
      "Stealth (Impact: 30% - Score: 60): Defining constants is a passive action, making it difficult to detect directly without analyzing how they are used.",
      "Obfuscation (Impact: 10% - Score: 70): Malware authors often disguise or obfuscate cryptographic constants to evade detection and signature-based analysis.",
      "Host Noise (Impact: 15% - Score: 20): Defining constants generates minimal system activity.",
      "Network Noise (Impact: 15% - Score: 30): If used in encryption for network communication, cryptographic constants may contribute to stealthy transmissions."
    ],
    "type": "micro",
    "id": "MICRO.M1.0024",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-e3fb3234-e152-425c-a437-7c979621e64a": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-e3fb3234-e152-425c-a437-7c979621e64a",
    "name": "Micro - Encrypt Data - RC4",
    "description": "Encrypts a given string using the RC4 algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_7c979621e64a_rc4_encrypt()",
    "fields": [
      {
        "id": "0c120566-c2a8-422c-bea2-2481c80b4c22",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to encrypt. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      },
      {
        "id": "30c415c9-1557-444a-a14c-a3c2ea9b54ff",
        "label": "Key",
        "placeholder": "default_key_123456",
        "description": "The encryption key. Default is 'default_key_123456'.",
        "value": "default_key_123456"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "30",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): RC4 encryption is commonly used in botnets to secure command-and-control (C2) traffic and hide communication between infected machines and attackers.",
      "Keylogger (Impact: +1): Many keyloggers encrypt captured keystrokes using RC4 before exfiltrating them to evade detection.",
      "Ransomware (Impact: +1): Some ransomware families use RC4 for lightweight encryption of files or ransom notes.",
      "Spyware (Impact: +1): Spyware may use RC4 encryption to hide exfiltrated data, making it harder to detect via network traffic analysis.",
      "Trojan (Impact: +1): Trojans frequently use RC4 to encrypt payloads, configuration files, or downloaded malicious components."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): RC4 encryption itself does not provide persistence but is often used as part of a larger malware framework.",
      "Stealth (Impact: 30% - Score: 70): Using encryption helps malware hide its activities from security tools and forensic analysis.",
      "Obfuscation (Impact: 10% - Score: 80): RC4 encryption is frequently used for obfuscation, making reverse engineering more difficult.",
      "Host Noise (Impact: 15% - Score: 30): Encrypting a string is a lightweight operation that does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 40): If the encrypted string is transmitted over the network, it may still be detectable by behavioral analysis tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0025",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-f1077f04-ff7b-4339-bb6f-6bc0083c1f07": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-f1077f04-ff7b-4339-bb6f-6bc0083c1f07",
    "name": "Micro - Pseudo-random Sequence - Rand",
    "description": "Generates a pseudo-random sequence using Python's built-in random module on macOS.\n",
    "functions": [],
    "caller": "fun_6bc0083c1f07_generate_random_sequence()",
    "fields": [
      {
        "id": "1405ae8e-7f9c-45b3-9d15-c2d04963214d",
        "label": "Length",
        "placeholder": "10",
        "description": "The length of the sequence to generate. Default is '10'.",
        "value": "10"
      },
      {
        "id": "c72cf55a-445e-40bd-92f8-4c77a41b58fb",
        "label": "Seed",
        "placeholder": "1234",
        "description": "The seed value for randomness. Default is '1234'.",
        "value": "1234"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "20",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets use pseudo-random number generators (PRNGs) for domain generation algorithms (DGA) to create dynamic C2 domains.",
      "Trojan (Impact: +1): A trojan may use PRNGs for generating encryption keys, randomizing execution patterns, or creating obfuscated command sequences."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Generating a pseudo-random sequence alone does not indicate persistence but may contribute to evasion techniques.",
      "Stealth (Impact: 30% - Score: 60): PRNG usage is common in both benign and malicious applications, making it difficult to flag as suspicious.",
      "Obfuscation (Impact: 10% - Score: 50): Malware may use PRNGs to generate unique encryption keys or randomized filenames, making detection harder.",
      "Host Noise (Impact: 15% - Score: 20): The computation is lightweight and does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 10): PRNG generation does not inherently involve network activity, unless used for domain generation or encryption."
    ],
    "type": "micro",
    "id": "MICRO.M1.0027",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-136f1bd7-ea22-493e-a489-b816fa7b8e63": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-136f1bd7-ea22-493e-a489-b816fa7b8e63",
    "name": "Micro - Cryptography Hash - MD5",
    "description": "Hashes a given string using the MD5 algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_b816fa7b8e63_md5_hash()",
    "fields": [
      {
        "id": "132c7ac7-ca22-49f1-ad8c-3ecec22eb424",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to hash. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use MD5 hashing to verify downloaded payloads or obfuscate data sent to a command-and-control (C2) server.",
      "Ransomware (Impact: +1): Some ransomware uses MD5 to track encrypted files or verify integrity before encryption.",
      "Spyware (Impact: +1): Spyware may hash collected data before exfiltrating it, making it less detectable by security tools.",
      "Trojan (Impact: +1): Trojans frequently use MD5 hashing to obfuscate configuration files, evade detection, or store malware signatures."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Hashing alone does not indicate persistence, but it can be part of a malware's larger operation.",
      "Stealth (Impact: 30% - Score: 70): Using hashing helps malware obfuscate stored information and avoid detection by security tools.",
      "Obfuscation (Impact: 10% - Score: 60): MD5 can be used to hide malware-related data, such as configuration settings, file names, or network communication.",
      "Host Noise (Impact: 15% - Score: 20): Computing an MD5 hash is a lightweight operation and does not generate noticeable system activity.",
      "Network Noise (Impact: 15% - Score: 30): If the hashed data is transmitted over a network, it could still be detected by behavioral analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0028",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-ae8819f7-d5fc-404c-8430-00d9e6af5c1f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-ae8819f7-d5fc-404c-8430-00d9e6af5c1f",
    "name": "Micro - Cryptography Hash - SHA1",
    "description": "Hashes a given string using the SHA-1 algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_00d9e6af5c1f_sha1_hash()",
    "fields": [
      {
        "id": "2e480883-1122-47dd-b256-a45366c21454",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to hash. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use SHA-1 hashing to verify payload integrity or encode communication between infected devices and a command-and-control (C2) server.",
      "Ransomware (Impact: +1): Some ransomware uses SHA-1 to track encrypted files, verify ransom payments, or hash encryption keys.",
      "Spyware (Impact: +1): Spyware may hash collected data before exfiltration, making it harder to detect via network monitoring tools.",
      "Trojan (Impact: +1): Trojans often hash configuration files, payloads, or stored credentials to evade signature-based detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Hashing itself does not indicate persistence, but it is often part of malware routines that involve encryption or integrity checks.",
      "Stealth (Impact: 30% - Score: 70): Using SHA-1 helps malware disguise sensitive data, making it more difficult to analyze in a static scan.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may hash filenames, registry keys, or internal strings to prevent easy detection.",
      "Host Noise (Impact: 15% - Score: 20): The computational cost of SHA-1 hashing is low, resulting in minimal system impact.",
      "Network Noise (Impact: 15% - Score: 30): If hashed data is transmitted, it could still be flagged by security monitoring tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0029",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-f7345ef5-a16c-4488-acf4-cc5a54767936": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-f7345ef5-a16c-4488-acf4-cc5a54767936",
    "name": "Micro - Cryptography Hash - SHA224",
    "description": "Hashes a given string using the SHA-224 algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_cc5a54767936_sha224_hash()",
    "fields": [
      {
        "id": "2c814d67-614e-42a8-a732-a9fafbc0d333",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to hash. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): SHA-224 may be used by botnets to hash and verify malware payloads or encode C2 communications.",
      "Ransomware (Impact: +1): Some ransomware variants use SHA-224 for tracking encrypted files, hashing keys, or verifying file integrity.",
      "Spyware (Impact: +1): Spyware may hash sensitive data before exfiltrating it, making it more difficult for security tools to detect the stolen information.",
      "Trojan (Impact: +1): Trojans may use SHA-224 to hash malware components, disguise their presence, or validate downloaded payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Hashing alone does not indicate persistence but is often used in malware execution.",
      "Stealth (Impact: 30% - Score: 70): Using SHA-224 increases stealth by preventing easy signature-based detection of important strings.",
      "Obfuscation (Impact: 10% - Score: 80): Malware authors frequently use SHA-224 to obscure command-and-control messages, filenames, or configurations.",
      "Host Noise (Impact: 15% - Score: 20): Computing a SHA-224 hash is lightweight and does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If hashed data is transmitted over the network, it could still be detected via behavioral analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0030",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-74a81188-ac2d-4be4-9989-caf21ee5f8a6": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-74a81188-ac2d-4be4-9989-caf21ee5f8a6",
    "name": "Micro - Cryptography Hash - SHA256",
    "description": "Hashes a given string using the SHA-256 algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_caf21ee5f8a6_sha256_hash()",
    "fields": [
      {
        "id": "1bf400e3-d9c4-42df-96c5-4b11d70181db",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to hash. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): SHA-256 is commonly used by botnets for hashing payloads, verifying integrity, or encoding command-and-control (C2) communication.",
      "Ransomware (Impact: +1): Many ransomware families use SHA-256 to hash encryption keys, track encrypted files, or validate ransom payments.",
      "Spyware (Impact: +1): Spyware may hash collected user data before exfiltrating it to avoid detection by security solutions.",
      "Trojan (Impact: +1): Trojans often use SHA-256 to obfuscate configuration files, encrypt command messages, or hash stolen credentials."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Hashing itself does not indicate persistence, but it is often used within malware components.",
      "Stealth (Impact: 30% - Score: 70): SHA-256 allows malware to avoid signature-based detection by hashing key information.",
      "Obfuscation (Impact: 10% - Score: 80): Malware authors frequently use SHA-256 to obscure command-and-control communications, file names, or internal configurations.",
      "Host Noise (Impact: 15% - Score: 20): Computing SHA-256 hashes is computationally lightweight and does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If hashed data is transmitted over the network, it could still be detected by behavioral analysis tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0031",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-13ed7a31-2e78-4290-847a-4cc60714ae0f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-13ed7a31-2e78-4290-847a-4cc60714ae0f",
    "name": "Micro - Encryption Key - Generate Key",
    "description": "Generates a random encryption key of a specified length on macOS.\n",
    "functions": [],
    "caller": "fun_4cc60714ae0f_generate_encryption_key()",
    "fields": [
      {
        "id": "bcee9479-5f2b-4049-9651-69ae73c57674",
        "label": "Length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "30",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may generate encryption keys dynamically to secure communication between infected machines and command-and-control (C2) servers.",
      "Ransomware (Impact: +1): Ransomware often generates random encryption keys to encrypt files on the victim’s system, ensuring each infection has a unique key.",
      "Spyware (Impact: +1): Spyware may generate encryption keys to secure exfiltrated data, making it harder for security tools to analyze.",
      "Trojan (Impact: +1): Trojans often generate encryption keys to secure payloads, hide malicious configurations, or encrypt stolen credentials."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Generating encryption keys may be part of a malware’s persistence mechanism if used in encrypted storage or C2 communication.",
      "Stealth (Impact: 30% - Score: 70): Encryption key generation is a common and legitimate action, making it difficult to detect malicious intent.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may generate dynamic encryption keys to evade static detection and analysis.",
      "Host Noise (Impact: 15% - Score: 30): Generating an encryption key is a lightweight operation that does not significantly impact system performance.",
      "Network Noise (Impact: 15% - Score: 30): If the generated key is transmitted, it may still be detected via network traffic analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0032",
    "tags": [
      "micro",
      "cryptography",
      "macos",
      "python"
    ]
  },
  "C-dbfb6d15-e280-47cc-963f-abee3c61ff61": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-dbfb6d15-e280-47cc-963f-abee3c61ff61",
    "name": "Micro - Compress Data - Zlib Algorithm",
    "description": "Compresses a given string using the zlib compression algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_abee3c61ff61_compress_zlib()",
    "fields": [
      {
        "id": "7504cde2-f11d-4498-a4e5-cec25343e3e6",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to compress. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use zlib compression to reduce the size of payloads or encrypt data exchanged with a command-and-control (C2) server.",
      "Ransomware (Impact: +1): Some ransomware families use zlib compression before encrypting files to maximize efficiency.",
      "Spyware (Impact: +1): Spyware may compress exfiltrated data to minimize network traffic and evade detection.",
      "Trojan (Impact: +1): Many trojans use compression to obfuscate payloads or reduce file sizes before transmission."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Compression itself does not indicate persistence, but it is often used in malware execution.",
      "Stealth (Impact: 30% - Score: 70): Compressed data is harder to analyze, making detection of malicious payloads more difficult.",
      "Obfuscation (Impact: 10% - Score: 80): Malware often compresses data to evade signature-based detection and hinder forensic analysis.",
      "Host Noise (Impact: 15% - Score: 20): Compression is computationally lightweight and does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If compressed data is transmitted over a network, it may still be detected through behavioral analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0033",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-d0bb44f7-7723-4b0f-b5b5-64e12061a6fd": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-d0bb44f7-7723-4b0f-b5b5-64e12061a6fd",
    "name": "Micro - Compress Data - Gzip Algorithm",
    "description": "Compresses a given string using the gzip compression algorithm on macOS.\n",
    "functions": [],
    "caller": "fun_64e12061a6fd_compress_gzip()",
    "fields": [
      {
        "id": "6ef8cb55-7bf4-4fa0-b124-49f86d6940c8",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to compress. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use gzip compression to reduce payload sizes and obfuscate malicious commands exchanged with a command-and-control (C2) server.",
      "Ransomware (Impact: +1): Some ransomware families use gzip compression to optimize encrypted file storage or compress ransom notes.",
      "Spyware (Impact: +1): Spyware may compress stolen data before exfiltrating it to make detection harder.",
      "Trojan (Impact: +1): Many trojans compress their payloads with gzip to evade detection and reduce file size for stealthier execution."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Compression does not directly indicate persistence but may be part of malware’s storage or transmission methods.",
      "Stealth (Impact: 30% - Score: 70): Gzip compression helps malware avoid detection by reducing file signatures and disguising malicious content.",
      "Obfuscation (Impact: 10% - Score: 80): Malware often compresses payloads or configuration files with gzip to bypass signature-based detection.",
      "Host Noise (Impact: 15% - Score: 20): Compression operations are lightweight and do not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If compressed data is transmitted over a network, security tools may still detect unusual traffic patterns."
    ],
    "type": "micro",
    "id": "MICRO.M1.0034",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-4a2ed9b1-e505-4e70-9c1b-303c61515eba": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-4a2ed9b1-e505-4e70-9c1b-303c61515eba",
    "name": "Micro - Decompress Data - Zlib Algorithm",
    "description": "Decompresses a given zlib-compressed string in base64 format on macOS.\n",
    "functions": [],
    "caller": "fun_303c61515eba_decompress_zlib()",
    "fields": [
      {
        "id": "50928c3c-2edb-4210-84b9-77bb8ac12737",
        "label": "Compressed data",
        "placeholder": "eJzT0yMAAGTvBe8=",
        "description": "The base64-encoded zlib compressed data. Default is 'eJzT0yMAAGTvBe8='.",
        "value": "eJzT0yMAAGTvBe8="
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may decompress zlib-compressed data to retrieve C2 commands or unpack malicious payloads.",
      "Ransomware (Impact: +1): Some ransomware uses zlib decompression to extract encrypted payloads or configuration settings.",
      "Spyware (Impact: +1): Spyware may decompress stolen data before processing or exfiltrating it, making analysis harder.",
      "Trojan (Impact: +1): Trojans frequently use zlib decompression to unpack obfuscated code before execution."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Decompression itself does not indicate persistence but is often used in malware execution.",
      "Stealth (Impact: 30% - Score: 70): Compressed and decompressed data may help malware evade signature-based detection.",
      "Obfuscation (Impact: 10% - Score: 80): Many malware families use zlib compression to obscure payloads and configurations from static analysis.",
      "Host Noise (Impact: 15% - Score: 20): Decompression is computationally lightweight and does not generate much system activity.",
      "Network Noise (Impact: 15% - Score: 30): If decompressed data is sent over a network, it may still be flagged by behavioral analysis."
    ],
    "type": "micro",
    "id": "MICRO.M1.0035",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-a7f50073-345b-473f-ac41-0a8296471db3": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-a7f50073-345b-473f-ac41-0a8296471db3",
    "name": "Micro - Decompress Data - Gzip Algorithm",
    "description": "Decompresses a given gzip-compressed string in base64 format on macOS.\n",
    "functions": [],
    "caller": "fun_0a8296471db3_decompress_gzip()",
    "fields": [
      {
        "id": "65be7c9f-8aab-4946-a3d1-ed0b7fc3f0d5",
        "label": "Compressed data",
        "placeholder": "H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA",
        "description": "The base64-encoded gzip compressed data. Default is 'H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA'.",
        "value": "H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use gzip compression combined with base64 encoding to obfuscate command-and-control (C2) communication and payloads.",
      "Ransomware (Impact: +1): Some ransomware decompresses encrypted payloads or ransom instructions encoded in gzip and base64 format.",
      "Spyware (Impact: +1): Spyware may decode and decompress stolen data before processing or exfiltrating it to evade detection.",
      "Trojan (Impact: +1): Trojans frequently use gzip compression with base64 encoding to hide malicious configurations, scripts, or executable payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Decompression does not indicate persistence but is often part of malware unpacking routines.",
      "Stealth (Impact: 30% - Score: 70): Base64-encoded gzip-compressed data makes it harder for security tools to detect malicious payloads.",
      "Obfuscation (Impact: 10% - Score: 80): Malware often combines gzip compression with base64 encoding to evade signature-based detection and static analysis.",
      "Host Noise (Impact: 15% - Score: 20): Decompressing a string is a lightweight operation that does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If the decompressed data is transmitted, it may still be flagged by network security tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0036",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-943fa71d-9dd2-4afb-9d99-cd1ba16fc236": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-943fa71d-9dd2-4afb-9d99-cd1ba16fc236",
    "name": "Micro - Encode Data - Base64",
    "description": "Encodes a given string into base64 format on macOS.\n",
    "functions": [],
    "caller": "fun_cd1ba16fc236_encode_base64()",
    "fields": [
      {
        "id": "d233d2f6-24ce-49e8-a18a-a50082f9dce9",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to encode. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "10",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets frequently use base64 encoding to obfuscate C2 communications, API keys, or payloads, making them harder to detect.",
      "Ransomware (Impact: +1): Some ransomware families encode encryption keys or ransom notes in base64 to evade signature-based detection.",
      "Spyware (Impact: +1): Spyware may encode exfiltrated data using base64 before sending it to a remote server to bypass security tools.",
      "Trojan (Impact: +1): Many trojans use base64 encoding to hide malicious payloads, scripts, or configuration files, making them less recognizable in plaintext."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Base64 encoding alone does not indicate persistence, but it may be part of a malware’s obfuscation strategy.",
      "Stealth (Impact: 30% - Score: 80): Encoding data in base64 makes it harder for security tools to detect malicious content in scripts, payloads, and network traffic.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding is a common obfuscation technique used to hide commands, credentials, or malicious scripts from static analysis tools.",
      "Host Noise (Impact: 15% - Score: 10): Encoding a string is a lightweight operation with minimal system impact.",
      "Network Noise (Impact: 15% - Score: 30): If base64-encoded data is transmitted, it may still be detected by network security solutions that analyze traffic behavior."
    ],
    "type": "micro",
    "id": "MICRO.M1.0037",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-8adb0cf5-b168-4204-a750-215261678a5e": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-8adb0cf5-b168-4204-a750-215261678a5e",
    "name": "Micro - Decode Data - Base64",
    "description": "Decodes a given base64-encoded string on macOS.\n",
    "functions": [],
    "caller": "fun_215261678a5e_decode_base64()",
    "fields": [
      {
        "id": "6bd58d67-88a3-4852-87e0-e1db223ec564",
        "label": "Encoded data",
        "placeholder": "SGVsbG8sIFdvcmxkIQ==",
        "description": "The base64 encoded string. Default is 'SGVsbG8sIFdvcmxkIQ=='.",
        "value": "SGVsbG8sIFdvcmxkIQ=="
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "10",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often decode base64-encoded C2 commands, API keys, or payloads sent from a remote server.",
      "Ransomware (Impact: +1): Some ransomware families use base64 decoding to retrieve encryption keys, ransom notes, or configuration files.",
      "Spyware (Impact: +1): Spyware may decode exfiltrated data received from keyloggers or other modules before further processing.",
      "Trojan (Impact: +1): Trojans frequently decode base64-encoded payloads to execute malicious scripts or dynamically load additional modules."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Base64 decoding alone does not indicate persistence, but it may be part of a malware execution routine.",
      "Stealth (Impact: 30% - Score: 80): Malware often encodes payloads in base64 to evade signature-based detection, making decoding a stealthy operation.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding is a widely used obfuscation method in malware to conceal scripts, commands, or network transmissions.",
      "Host Noise (Impact: 15% - Score: 10): Decoding base64 strings is a low-resource operation that does not generate significant system activity.",
      "Network Noise (Impact: 15% - Score: 30): If base64-decoded data is transmitted over a network, it may still be detectable by network security solutions."
    ],
    "type": "micro",
    "id": "MICRO.M1.0038",
    "tags": [
      "micro",
      "data",
      "macos",
      "python"
    ]
  },
  "C-d5b824cb-94d8-48ff-95ae-bf24de36f203": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-d5b824cb-94d8-48ff-95ae-bf24de36f203",
    "name": "Micro - Alter File Extension - Alter File Extension",
    "description": "Alters the file extension of a given file name on macOS.\n",
    "functions": [],
    "caller": "fun_bf24de36f203_alter_file_extension()",
    "fields": [
      {
        "id": "92334237-fa73-434b-9c06-aaa89d41c370",
        "label": "File name",
        "placeholder": "document.txt",
        "description": "The original file name. Default is 'document.txt'.",
        "value": "document.txt"
      },
      {
        "id": "5ac6c24a-bad4-40a9-9503-2fbe67374818",
        "label": "New extension",
        "placeholder": "pdf",
        "description": "The new extension to apply. Default is 'pdf'.",
        "value": "pdf"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "20",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets modify file extensions to disguise malicious payloads or evade detection.",
      "Ransomware (Impact: +1): Ransomware commonly alters file extensions after encrypting files to indicate they are locked and to prevent users from opening them.",
      "Spyware (Impact: +1): Spyware may rename files to disguise stolen data or mask the presence of logs containing user activity.",
      "Trojan (Impact: +1): Trojans frequently change file extensions to hide their true nature, such as renaming executables as documents or images.",
      "Virus (Impact: +1): Some viruses modify file extensions to propagate, tricking users into executing infected files."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Changing file extensions may help malware maintain access by disguising or reinfecting files.",
      "Stealth (Impact: 30% - Score: 80): Altering file extensions is a simple yet effective method for evading security tools and deceiving users.",
      "Obfuscation (Impact: 10% - Score: 90): Malware frequently changes file extensions to bypass antivirus detection or trick users into executing malicious files.",
      "Host Noise (Impact: 15% - Score: 20): The operation itself is not resource-intensive but can have a significant impact on system integrity.",
      "Network Noise (Impact: 15% - Score: 30): If altered files are transmitted over a network, this behavior may be flagged by security solutions."
    ],
    "type": "micro",
    "id": "MICRO.M1.0039",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-74099f80-0540-4ca0-878d-cf6e8a96c499": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-74099f80-0540-4ca0-878d-cf6e8a96c499",
    "name": "Micro - Copy File - Copy File",
    "description": "Copies a file from a source path to a destination path on macOS.\n",
    "functions": [],
    "caller": "fun_cf6e8a96c499_copy_file()",
    "fields": [
      {
        "id": "0b1ffda7-dbc0-4d14-aecf-4a32f6a68654",
        "label": "Source file",
        "placeholder": "source.txt",
        "description": "The path of the source file. Default is 'source.txt'.",
        "value": "source.txt"
      },
      {
        "id": "5df86681-49da-45ef-8e76-84f5d2f7a2e1",
        "label": "Destination file",
        "placeholder": "destination.txt",
        "description": "The path of the destination file. Default is 'destination.txt'.",
        "value": "destination.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets copy files to specific locations for persistence or execution.",
      "Ransomware (Impact: +1): Ransomware may copy itself or encrypted versions of files to backup locations before deletion.",
      "Spyware (Impact: +1): Spyware may copy logs or stolen information to temporary directories before exfiltrating them.",
      "Trojan (Impact: +1): Trojans often drop secondary payloads by copying files to execution-critical directories.",
      "Virus (Impact: +1): Viruses commonly replicate themselves by copying infected files to different locations.",
      "Worm (Impact: +1): Worms spread by copying themselves to network shares, USB devices, or system directories."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Copying files may indicate an attempt to persist on the system by placing malicious files in startup locations.",
      "Stealth (Impact: 30% - Score: 70): The operation may go unnoticed unless security tools monitor file system activity.",
      "Obfuscation (Impact: 10% - Score: 60): Malware may rename or disguise copied files to blend with legitimate system files.",
      "Host Noise (Impact: 15% - Score: 50): Copying files generates system activity that may be detected by endpoint security solutions.",
      "Network Noise (Impact: 15% - Score: 30): If files are copied to network locations, security tools may flag this behavior as suspicious."
    ],
    "type": "micro",
    "id": "MICRO.M1.0040",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-977e06cc-33ef-4bb0-a953-7a28a5a169de": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-977e06cc-33ef-4bb0-a953-7a28a5a169de",
    "name": "Micro - Create Directory - Create Directory",
    "description": "Creates a new directory at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_7a28a5a169de_create_directory()",
    "fields": [
      {
        "id": "93903490-a0f4-4f8e-b388-bc3fcf30aaf0",
        "label": "Directory path",
        "placeholder": "new_directory",
        "description": "The path of the new directory. Default is 'new_directory'.",
        "value": "new_directory"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets create directories to store downloaded payloads, logs, or exfiltrated data.",
      "Ransomware (Impact: +1): Ransomware may create directories to stage encrypted files or store ransom notes.",
      "Spyware (Impact: +1): Spyware may create hidden directories to store captured keystrokes, screenshots, or stolen credentials.",
      "Trojan (Impact: +1): Trojans frequently create directories to drop secondary payloads or configuration files.",
      "Virus (Impact: +1): Viruses may create directories to store infected files or execute malicious scripts.",
      "Worm (Impact: +1): Worms often create directories to store copies of themselves or spread across network shares."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Creating directories is a common persistence tactic, often used for storing configuration files or malware payloads.",
      "Stealth (Impact: 30% - Score: 70): If hidden or named after system directories, this behavior can be stealthy.",
      "Obfuscation (Impact: 10% - Score: 60): Malware may create directories in unusual locations or use deceptive names to blend in.",
      "Host Noise (Impact: 15% - Score: 40): Directory creation generates file system activity that may be detected by monitoring tools.",
      "Network Noise (Impact: 15% - Score: 20): If the directory is created on a network share or cloud storage, it could trigger security alerts."
    ],
    "type": "micro",
    "id": "MICRO.M1.0041",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-0c69c1d3-fa15-4ebe-8d34-b2cd4707622f": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-0c69c1d3-fa15-4ebe-8d34-b2cd4707622f",
    "name": "Micro - Create File - Create File",
    "description": "Creates a new file at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_b2cd4707622f_create_file()",
    "fields": [
      {
        "id": "75ffa4e0-6c67-47ab-bab1-c734d9f3c135",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the new file. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may create files to store logs, receive commands, or execute scripts for persistence.",
      "Ransomware (Impact: +1): Ransomware often creates files to store ransom notes or encryption keys.",
      "Spyware (Impact: +1): Spyware may create log files to store captured keystrokes, screenshots, or other stolen data.",
      "Trojan (Impact: +1): Trojans commonly create files as part of their payload execution, such as storing malicious scripts.",
      "Virus (Impact: +1): Viruses spread by creating infected files and dropping malicious executables.",
      "Worm (Impact: +1): Worms may create files to replicate and spread across systems or network shares."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Creating a file can indicate persistence if the file is used for auto-execution or configuration storage.",
      "Stealth (Impact: 30% - Score: 70): If named after legitimate system files or hidden, this behavior may be difficult to detect.",
      "Obfuscation (Impact: 10% - Score: 60): Malware often disguises created files with deceptive names or file extensions.",
      "Host Noise (Impact: 15% - Score: 50): Writing files to disk generates file system activity, which can be monitored by security tools.",
      "Network Noise (Impact: 15% - Score: 30): If the file is created on a network share, it may trigger security alerts."
    ],
    "type": "micro",
    "id": "MICRO.M1.0042",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-c9ade998-b69d-4d72-804b-ef7eaba4e324": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-c9ade998-b69d-4d72-804b-ef7eaba4e324",
    "name": "Micro - Delete Directory - Delete Directory",
    "description": "Deletes a directory at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_ef7eaba4e324_delete_directory()",
    "fields": [
      {
        "id": "96458a4a-7dd4-4d35-aeca-1dedbb5f6ffe",
        "label": "Directory",
        "placeholder": "new_directory",
        "description": "The path of the directory to delete. Default is 'new_directory'.",
        "value": "new_directory"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets delete directories to remove logs, evidence, or temporary files after execution.",
      "Ransomware (Impact: +1): Ransomware may delete directories to remove system restore points or encrypted files.",
      "Rootkit (Impact: +1): Rootkits often delete directories containing forensic evidence or logs to evade detection.",
      "Spyware (Impact: +1): Spyware may delete directories to erase captured keystroke logs or screenshots after exfiltration.",
      "Trojan (Impact: +1): Trojans sometimes delete directories after executing payloads to clean up traces of their activity.",
      "Virus (Impact: +1): Some viruses delete critical system directories to render a machine unusable or disrupt operations.",
      "Worm (Impact: +1): Worms may delete directories after spreading to ensure persistence and avoid detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Deleting directories can be part of a persistence strategy, removing traces of prior activity.",
      "Stealth (Impact: 30% - Score: 80): Malware often deletes directories to cover its tracks and prevent forensic analysis.",
      "Obfuscation (Impact: 10% - Score: 70): Some malware deletes directories in a delayed or staggered manner to avoid detection.",
      "Host Noise (Impact: 15% - Score: 50): Deleting directories generates system activity, which can be monitored by security tools.",
      "Network Noise (Impact: 15% - Score: 20): If the directory is deleted on a network share, it may trigger security alerts but has minimal impact otherwise."
    ],
    "type": "micro",
    "id": "MICRO.M1.0043",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-aa8d6d2f-eace-4799-ab90-b6706591eabb": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-aa8d6d2f-eace-4799-ab90-b6706591eabb",
    "name": "Micro - Delete File - Delete File",
    "description": "Deletes a file at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_b6706591eabb_delete_file()",
    "fields": [
      {
        "id": "e2c9ab08-a013-40ec-a0d0-811db0d3f7cc",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to delete. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets delete files to erase logs, payloads, or evidence of activity.",
      "Ransomware (Impact: +1): Ransomware may delete the original unencrypted files after encrypting them, preventing recovery.",
      "Rootkit (Impact: +1): Rootkits often delete forensic evidence, such as security logs, to evade detection.",
      "Spyware (Impact: +1): Spyware may delete files containing exfiltrated data after transmission to hide its activity.",
      "Trojan (Impact: +1): Trojans may delete temporary files or malicious scripts after execution to avoid detection.",
      "Virus (Impact: +1): Viruses can delete system or user files as part of a destructive payload.",
      "Worm (Impact: +1): Worms may delete files to clean up after spreading or disable security measures."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Deleting files can be part of a persistence mechanism to remove forensic traces or logs.",
      "Stealth (Impact: 30% - Score: 80): Malware often deletes files after execution to cover its tracks and evade security tools.",
      "Obfuscation (Impact: 10% - Score: 70): Some malware may delay or stagger file deletions to avoid detection.",
      "Host Noise (Impact: 15% - Score: 50): File deletion generates system activity, which may be monitored by security tools.",
      "Network Noise (Impact: 15% - Score: 20): If files are deleted from a network share, it may raise alerts but has minimal impact otherwise."
    ],
    "type": "micro",
    "id": "MICRO.M1.0044",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-dafcc6bd-df79-49ad-95b5-870154d47064": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-dafcc6bd-df79-49ad-95b5-870154d47064",
    "name": "Micro - Get File Attributes - Get File Attributes",
    "description": "Retrieves the attributes of a file at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_870154d47064_get_file_attributes()",
    "fields": [
      {
        "id": "4623df40-a3fd-4155-a626-aad344d2381f",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "30",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets retrieve file attributes to check for specific system files before deploying payloads or executing commands.",
      "Rootkit (Impact: +1): Rootkits may inspect file attributes to determine which security tools or logs to manipulate or hide.",
      "Spyware (Impact: +1): Spyware may retrieve file attributes to locate sensitive user files for exfiltration.",
      "Trojan (Impact: +1): Trojans may check file attributes to determine if a system is suitable for infection or to evade detection by security software."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Retrieving file attributes alone does not indicate persistence, but it may be part of a larger malware execution process.",
      "Stealth (Impact: 30% - Score: 80): This operation is relatively stealthy as it does not modify the file system.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may use attribute checks to evade detection by identifying security-related files or sandboxes.",
      "Host Noise (Impact: 15% - Score: 30): Checking file attributes generates minimal system activity.",
      "Network Noise (Impact: 15% - Score: 10): This behavior does not generate network traffic unless the attributes are transmitted elsewhere."
    ],
    "type": "micro",
    "id": "MICRO.M1.0045",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-d49d98a6-59a7-4207-882c-9028d4ede5d4": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-d49d98a6-59a7-4207-882c-9028d4ede5d4",
    "name": "Micro - Set File Attributes- Set File Attributes",
    "description": "Sets the file attributes for the specified file on macOS.\n",
    "functions": [],
    "caller": "fun_9028d4ede5d4_set_file_attributes()",
    "fields": [
      {
        "id": "1d6fac96-e976-4bc6-a3fc-297280394e0e",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      },
      {
        "id": "6a078f98-5654-4c59-8fc7-c23d5b7a6134",
        "label": "Read only",
        "placeholder": "False",
        "description": "Set to 'True' for read-only, 'False' for writable. Default is 'False'.",
        "value": "False"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets modify file attributes to disguise malicious files or prevent their deletion.",
      "Ransomware (Impact: +1): Ransomware may set file attributes (e.g., hidden or system) to make it harder to recover encrypted files.",
      "Rootkit (Impact: +1): Rootkits often modify file attributes to hide their presence, making malicious files invisible to security tools.",
      "Spyware (Impact: +1): Spyware may alter file attributes to keep logs of stolen data hidden from the user.",
      "Trojan (Impact: +1): Trojans may change file attributes to avoid detection, making them appear as legitimate system files.",
      "Virus (Impact: +1): Some viruses modify file attributes to mark infected files or make them harder to delete."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Setting file attributes may be used to maintain persistence by making malicious files harder to remove.",
      "Stealth (Impact: 30% - Score: 80): Hidden, system, or read-only attributes can prevent security tools and users from noticing or deleting files.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may change file attributes to evade detection and forensic analysis.",
      "Host Noise (Impact: 15% - Score: 40): Modifying file attributes generates system activity but is not always flagged as suspicious.",
      "Network Noise (Impact: 15% - Score: 20): If attribute changes are applied to shared or remote files, network monitoring tools may detect it."
    ],
    "type": "micro",
    "id": "MICRO.M1.0046",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-3871bf1a-ccc7-4778-9890-74088a85598b": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-3871bf1a-ccc7-4778-9890-74088a85598b",
    "name": "Micro - Move File - Move File",
    "description": "Moves a file from a source path to a destination path on macOS.\n",
    "functions": [],
    "caller": "fun_74088a85598b_move_file()",
    "fields": [
      {
        "id": "92dfe63f-deba-4294-9be9-a3f8ab40d8e7",
        "label": "Source file",
        "placeholder": "source.txt",
        "description": "The path of the source file. Default is 'source.txt'.",
        "value": "source.txt"
      },
      {
        "id": "5a9dcb45-f0bd-437a-883d-a0b99e664466",
        "label": "Destination file",
        "placeholder": "destination.txt",
        "description": "The path of the destination file. Default is 'destination.txt'.",
        "value": "destination.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may move files to specific directories for execution, persistence, or data exfiltration.",
      "Ransomware (Impact: +1): Ransomware may move files before encrypting them to make decryption harder or to avoid detection.",
      "Rootkit (Impact: +1): Rootkits may move critical system files to different locations to evade detection or gain deeper access.",
      "Spyware (Impact: +1): Spyware may relocate stolen data before exfiltration to hide it from monitoring tools.",
      "Trojan (Impact: +1): Trojans frequently move payloads to disguise malicious files in legitimate system directories.",
      "Virus (Impact: +1): Viruses may move infected files to protected directories to make them harder to remove.",
      "Worm (Impact: +1): Worms may move copies of themselves to different locations as part of their replication process."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Moving files may indicate persistence if the malware relocates itself to startup folders or system directories.",
      "Stealth (Impact: 30% - Score: 70): Malware may move files to legitimate-looking locations to avoid detection.",
      "Obfuscation (Impact: 10% - Score: 70): Changing file locations can help malware evade signature-based detection and security tools.",
      "Host Noise (Impact: 15% - Score: 50): Moving files generates system activity that can be monitored by security software.",
      "Network Noise (Impact: 15% - Score: 30): If files are moved to a network location or shared drive, it may trigger security alerts."
    ],
    "type": "micro",
    "id": "MICRO.M1.0047",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-c2d6aedc-b5af-48d7-9102-127fc123351d": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-c2d6aedc-b5af-48d7-9102-127fc123351d",
    "name": "Micro - Read File - Read File",
    "description": "Reads the content of a file at the specified path on macOS.\n",
    "functions": [],
    "caller": "fun_127fc123351d_read_file()",
    "fields": [
      {
        "id": "1d070978-6ab7-4beb-858e-0b5d1cc2c794",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to read. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "1",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "40",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may read configuration files, command logs, or payloads before execution.",
      "Keylogger (Impact: +1): Keyloggers may read stored logs of captured keystrokes before exfiltrating them.",
      "Ransomware (Impact: +1): Ransomware may scan files before encryption, verifying that they are valid targets.",
      "Rootkit (Impact: +1): Rootkits often read system files or logs to determine security tool activity.",
      "Spyware (Impact: +1): Spyware may read documents, browser history, or credential files to steal sensitive data.",
      "Trojan (Impact: +1): Trojans may read files to extract system information or execute secondary payloads.",
      "Virus (Impact: +1): Some viruses read files to locate new targets for infection or to inject malicious code."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Reading files alone does not provide persistence, but it may be part of an ongoing malware operation.",
      "Stealth (Impact: 30% - Score: 80): Reading files is a low-profile operation that may evade detection unless monitored closely.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may read files in a way that avoids raising security alerts, such as using indirect access methods.",
      "Host Noise (Impact: 15% - Score: 40): Reading files generates system activity that security tools may log, especially for sensitive files.",
      "Network Noise (Impact: 15% - Score: 30): If the file contents are exfiltrated, network security solutions may detect suspicious activity."
    ],
    "type": "micro",
    "id": "MICRO.M1.0048",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-21b113c7-8456-41ee-a6e9-5908515ccd81": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-21b113c7-8456-41ee-a6e9-5908515ccd81",
    "name": "Micro - Writes File - Writes File",
    "description": "Writes content to a file at the specified path on macOS.\n",
    "functions": [],
    "caller": "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq()",
    "fields": [
      {
        "id": "0cadd7b4-c4f3-4736-be32-2cea44ec6f03",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to write. Default is 'new_file.txt'.",
        "value": "new_file.txt"
      },
      {
        "id": "e70527f3-8258-4e1e-8847-5437a2f7ddb6",
        "label": "Content",
        "placeholder": "Hello, World!",
        "description": "The content to write into the file. Default is 'Hello, World!'.",
        "value": "Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets write configuration files, logs, or payloads to maintain operations.",
      "Ransomware (Impact: +1): Ransomware writes encrypted file versions, ransom notes, and logs of affected files.",
      "Rootkit (Impact: +1): Rootkits may write files to modify system logs, hide evidence, or establish persistence.",
      "Spyware (Impact: +1): Spyware may store keystrokes, screenshots, or other collected data before exfiltrating it.",
      "Trojan (Impact: +1): Trojans often drop malicious scripts, executables, or configuration files to ensure execution.",
      "Virus (Impact: +1): Viruses spread by writing infected versions of files to disk.",
      "Worm (Impact: +1): Worms replicate by writing copies of themselves to new locations or network shares."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Writing files can indicate an attempt to maintain presence on the system.",
      "Stealth (Impact: 30% - Score: 70): Malware may write hidden or system-protected files to avoid detection.",
      "Obfuscation (Impact: 10% - Score: 70): Malware often disguises written files with misleading names or extensions.",
      "Host Noise (Impact: 15% - Score: 50): Writing files generates system activity that can be detected by security tools.",
      "Network Noise (Impact: 15% - Score: 30): If the written file is later transmitted over a network, it may be flagged by security monitoring."
    ],
    "type": "micro",
    "id": "MICRO.M1.0049",
    "tags": [
      "micro",
      "file system",
      "macos",
      "python"
    ]
  },
  "C-17a5f8e3-d304-453a-b6dc-4020ddade791": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-17a5f8e3-d304-453a-b6dc-4020ddade791",
    "name": "Micro - Mouse - Mouse Click",
    "description": "Simulates a mouse click on macOS.\n",
    "functions": [],
    "caller": "fun_4020ddade791_simulate_mouse_click()",
    "fields": [
      {
        "id": "0ba6444c-85d9-4fee-a643-2a1c216567d1",
        "label": "Button",
        "placeholder": "left",
        "description": "The mouse button to click ('left' or 'right'). Default is 'left'.",
        "value": "left"
      }
    ],
    "category": {
      "adware": "1",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "20"
    },
    "categorydetails": [
      "Adware (Impact: +1): Some adware automates mouse clicks to generate fraudulent ad revenue by interacting with hidden advertisements.",
      "Botnet (Impact: +1): Botnets may use simulated clicks for automated tasks, such as spreading malware through phishing pages.",
      "Rootkit (Impact: +1): Rootkits may simulate clicks to manipulate system settings, disable security tools, or automate malicious actions.",
      "Spyware (Impact: +1): Spyware may simulate mouse clicks to interact with login forms, steal credentials, or bypass security prompts.",
      "Trojan (Impact: +1): Trojans may use synthetic clicks to install additional payloads, confirm prompts, or execute commands stealthily."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Malware may use simulated mouse clicks to maintain control over the system by confirming security bypasses or triggering scheduled tasks.",
      "Stealth (Impact: 30% - Score: 80): Mouse clicks happen at a low level and can mimic user interactions, making them harder to detect.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may disguise simulated clicks as part of a legitimate UI automation process.",
      "Host Noise (Impact: 15% - Score: 60): Simulating clicks generates noticeable system interactions, such as UI focus changes.",
      "Network Noise (Impact: 15% - Score: 20): This action does not directly involve network activity unless combined with web interactions."
    ],
    "type": "micro",
    "id": "MICRO.M1.0051",
    "tags": [
      "micro",
      "hardware",
      "macos",
      "python"
    ]
  },
  "C-6dc1a852-d0f0-4036-9ca0-c6179931f766": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-6dc1a852-d0f0-4036-9ca0-c6179931f766",
    "name": "Micro - Allocate Memory - Allocate Memory",
    "description": "Allocates a specified amount of memory on macOS.\n",
    "functions": [],
    "caller": "fun_c6179931f766_allocate_memory()",
    "fields": [
      {
        "id": "5eca589b-8e67-4937-be8f-f3e226bae233",
        "label": "Size",
        "placeholder": "1024",
        "description": "The size of memory to allocate in bytes. Default is '1024'.",
        "value": "1024"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets allocate memory dynamically to store and execute malicious payloads without writing to disk.",
      "Rootkit (Impact: +1): Rootkits may allocate memory to inject themselves into system processes or manipulate system calls.",
      "Trojan (Impact: +1): Trojans often use memory allocation to load hidden payloads into memory, avoiding file-based detection.",
      "Virus (Impact: +1): Some viruses allocate memory for self-replication, storing copies of their code dynamically."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Memory allocation itself does not indicate persistence but can be used for in-memory execution of malware.",
      "Stealth (Impact: 30% - Score: 70): Malware that operates in memory is harder to detect since it avoids writing to disk.",
      "Obfuscation (Impact: 10% - Score: 70): Memory allocation can be used for obfuscated execution techniques, such as process hollowing or reflective DLL loading.",
      "Host Noise (Impact: 15% - Score: 50): Large or frequent memory allocations can increase system activity and may be flagged by security tools.",
      "Network Noise (Impact: 15% - Score: 10): Memory allocation does not directly involve network activity unless used for storing network-related payloads."
    ],
    "type": "micro",
    "id": "MICRO.M1.0052",
    "tags": [
      "micro",
      "memory",
      "macos",
      "python"
    ]
  },
  "C-640911e4-3e3c-400e-a5b4-5a9b0e304c47": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-640911e4-3e3c-400e-a5b4-5a9b0e304c47",
    "name": "Micro - Memory Protection - Change Memory Protection",
    "description": "Changes memory protection settings on macOS (simulated).\n",
    "functions": [],
    "caller": "fun_5a9b0e304c47_change_memory_protection()",
    "fields": [
      {
        "id": "e5fbb831-2eff-4555-8e27-0302f9303ffb",
        "label": "Size",
        "placeholder": "1024",
        "description": "The size of the memory block. Default is '1024'.",
        "value": "1024"
      },
      {
        "id": "5263ae2e-2d3a-4faa-a652-e960d1bc2baa",
        "label": "Access type",
        "placeholder": "write",
        "description": "The access type ('read', 'write'). Default is 'write'.",
        "value": "write"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets use mmap to modify memory protection, allowing for stealthy in-memory execution of payloads without writing to disk.",
      "Rootkit (Impact: +1): Rootkits often alter memory protection settings to hide malicious code within system processes or kernel space.",
      "Trojan (Impact: +1): Trojans may change memory protections to execute malicious shellcode or inject payloads into legitimate processes.",
      "Virus (Impact: +1): Some viruses modify memory protection to inject and execute malicious code, allowing self-replication or stealthy infections."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Modifying memory protection can enable persistence by allowing malware to execute arbitrary code in trusted processes.",
      "Stealth (Impact: 30% - Score: 80): Changing memory protection is a common technique to bypass antivirus and runtime monitoring tools.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may use mmap to execute payloads dynamically, preventing detection by static analysis.",
      "Host Noise (Impact: 15% - Score: 60): This behavior can trigger alerts in behavior-based security solutions, especially if used for code injection.",
      "Network Noise (Impact: 15% - Score: 10): This action does not directly involve network activity unless combined with other techniques like payload downloading."
    ],
    "type": "micro",
    "id": "MICRO.M1.0053",
    "tags": [
      "micro",
      "memory",
      "macos",
      "python"
    ]
  },
  "C-b08f9327-ad26-4418-83ed-ee7d5d3e10f3": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-b08f9327-ad26-4418-83ed-ee7d5d3e10f3",
    "name": "Micro - Free Memory - Free Memory",
    "description": "Frees allocated memory by deleting the reference on macOS.\n",
    "functions": [],
    "caller": "fun_ee7d5d3e10f3_free_memory()",
    "fields": [
      {
        "id": "825aeb65-5102-4ad3-8d3c-957119fdd348",
        "label": "Memory object",
        "placeholder": "allocated_memory",
        "description": "The memory object reference name (string for simulation). Default is 'allocated_memory'.",
        "value": "allocated_memory"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets free memory dynamically to clean up traces after executing malicious commands.",
      "Rootkit (Impact: +1): Rootkits may deallocate memory after injecting payloads to reduce forensic artifacts.",
      "Trojan (Impact: +1): Trojans often free memory after executing payloads to avoid detection by security tools.",
      "Virus (Impact: +1): Some viruses deallocate memory to remove temporary execution artifacts and evade behavioral analysis."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Freeing memory itself does not indicate persistence but can be used to evade detection.",
      "Stealth (Impact: 30% - Score: 80): Malware may delete memory references to cover its tracks and prevent forensic analysis.",
      "Obfuscation (Impact: 10% - Score: 70): Some malware removes allocated memory to avoid leaving traces in process memory.",
      "Host Noise (Impact: 15% - Score: 40): While freeing memory is a normal operation, excessive or suspicious patterns may raise alerts.",
      "Network Noise (Impact: 15% - Score: 10): This action does not involve network activity unless combined with data exfiltration techniques."
    ],
    "type": "micro",
    "id": "MICRO.M1.0054",
    "tags": [
      "micro",
      "memory",
      "macos",
      "python"
    ]
  },
  "C-5fae43ff-3daf-467d-8970-6d89d15dade7": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-5fae43ff-3daf-467d-8970-6d89d15dade7",
    "name": "Micro - Heap Spray - Heap Spray",
    "description": "Simulates heap spraying by allocating multiple large memory blocks on macOS.\n",
    "functions": [],
    "caller": "fun_6d89d15dade7_heap_spray()",
    "fields": [
      {
        "id": "0b7897f8-669a-4132-b02f-45d3bd89562a",
        "label": "Size",
        "placeholder": "1024",
        "description": "The size of each memory block in bytes. Default is '1024'.",
        "value": "1024"
      },
      {
        "id": "b9afdb49-376c-4d1d-89a5-a44849e6d32a",
        "label": "Repetitions",
        "placeholder": "10",
        "description": "Number of times to allocate the block. Default is '10'.",
        "value": "10"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "0",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets use heap spraying to exploit vulnerabilities in web browsers or applications for remote execution.",
      "Rootkit (Impact: +1): Rootkits may leverage heap spraying techniques to bypass security mechanisms and gain deeper system access.",
      "Trojan (Impact: +1): Trojans often use heap spraying to execute shellcode in vulnerable applications, enabling remote control.",
      "Virus (Impact: +1): Certain viruses exploit heap spraying to gain execution privileges or inject malicious code into legitimate processes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Heap spraying alone does not guarantee persistence but may be used in exploit chains that establish persistence.",
      "Stealth (Impact: 30% - Score: 80): Modern heap spraying techniques use obfuscation to bypass security mechanisms like ASLR (Address Space Layout Randomization).",
      "Obfuscation (Impact: 10% - Score: 90): Heap spraying heavily relies on obfuscation to execute arbitrary code without being flagged by security tools.",
      "Host Noise (Impact: 15% - Score: 70): Large memory allocations can cause performance issues or trigger security alerts in behavior-based monitoring.",
      "Network Noise (Impact: 15% - Score: 20): Heap spraying itself does not generate network activity unless used in conjunction with remote exploits."
    ],
    "type": "micro",
    "id": "MICRO.M1.0055",
    "tags": [
      "micro",
      "memory",
      "macos",
      "python"
    ]
  },
  "C-1dee5054-9f43-483a-99c7-f7d45d589988": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-1dee5054-9f43-483a-99c7-f7d45d589988",
    "name": "Micro - Create Process - Create Process",
    "description": "Creates a new process and executes a command on macOS.\n",
    "functions": [],
    "caller": "fun_f7d45d589988_create_process()",
    "fields": [
      {
        "id": "763083c5-095f-4cd8-96b2-6944250cc7e5",
        "label": "Command",
        "placeholder": "echo Hello, World!",
        "description": "The command to execute. Default is 'echo Hello, World!'.",
        "value": "echo Hello, World!"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets frequently create new processes to execute payloads, run scripts, or establish persistence.",
      "Ransomware (Impact: +1): Ransomware often spawns new processes to encrypt files, delete backups, or display ransom notes.",
      "Rootkit (Impact: +1): Rootkits may create processes to manipulate system internals, disable security tools, or execute hidden commands.",
      "Spyware (Impact: +1): Spyware may launch processes to capture keystrokes, screenshots, or perform reconnaissance.",
      "Trojan (Impact: +1): Trojans commonly create processes to execute malicious commands, install additional malware, or maintain remote access.",
      "Virus (Impact: +1): Viruses may spawn processes to infect new files, execute payloads, or evade detection.",
      "Worm (Impact: +1): Worms frequently create new processes to replicate, scan networks, and spread to other machines."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Creating processes is a key persistence mechanism used by malware to run on system startup or at regular intervals.",
      "Stealth (Impact: 30% - Score: 80): Malware may disguise created processes to resemble legitimate system applications, making detection difficult.",
      "Obfuscation (Impact: 10% - Score: 80): Attackers often use process injection, hollowing, or command obfuscation to hide execution.",
      "Host Noise (Impact: 15% - Score: 70): Spawning new processes generates system activity, which can be monitored by security tools.",
      "Network Noise (Impact: 15% - Score: 40): If the executed command involves downloading files or communicating with a remote server, it may generate network traffic that security tools can detect."
    ],
    "type": "micro",
    "id": "MICRO.M1.0056",
    "tags": [
      "micro",
      "processs",
      "macos",
      "python"
    ]
  },
  "C-de6547f9-e60a-4d5c-8f01-b19f83b7ec61": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-de6547f9-e60a-4d5c-8f01-b19f83b7ec61",
    "name": "Micro - Terminate Process - Terminate Process",
    "description": "Terminates a process with the given process ID (PID) on macOS.\n",
    "functions": [],
    "caller": "fun_b19f83b7ec61_terminate_process()",
    "fields": [
      {
        "id": "1e2c8b83-34f8-499a-8b60-4a19babb0eda",
        "label": "PID",
        "placeholder": "0",
        "description": "The process ID to terminate. Default is '0'.",
        "value": "0"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets terminate security-related processes to disable defenses before executing malicious payloads.",
      "Ransomware (Impact: +1): Ransomware often terminates backup, database, and security processes to prevent recovery.",
      "Rootkit (Impact: +1): Rootkits may terminate processes that monitor system integrity or security logs to avoid detection.",
      "Spyware (Impact: +1): Spyware may kill processes that interfere with data collection, such as task managers or security tools.",
      "Trojan (Impact: +1): Trojans often terminate competing malware or security applications to maintain control.",
      "Virus (Impact: +1): Some viruses kill system processes to disrupt normal functionality or to prevent detection.",
      "Worm (Impact: +1): Worms may terminate security tools to spread more effectively across a network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Killing security or monitoring processes can help malware persist by avoiding detection.",
      "Stealth (Impact: 30% - Score: 80): Malware may use process termination in a stealthy way, such as delaying execution or killing processes gradually.",
      "Obfuscation (Impact: 10% - Score: 70): Some malware disguises process termination as a system or software update to evade detection.",
      "Host Noise (Impact: 15% - Score: 60): Terminating processes generates system activity, which may be flagged by behavior-based security tools.",
      "Network Noise (Impact: 15% - Score: 20): This action does not inherently generate network traffic unless used in conjunction with remote execution."
    ],
    "type": "micro",
    "id": "MICRO.M1.0057",
    "tags": [
      "micro",
      "processs",
      "macos",
      "python"
    ]
  },
  "C-4f942b7d-51ff-41cb-9bb4-8fbb62f76349": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-4f942b7d-51ff-41cb-9bb4-8fbb62f76349",
    "name": "Micro - Create Thread - Create Thread",
    "description": "Creates multiple threads to execute a sample function on macOS.\n",
    "functions": [],
    "caller": "fun_8fbb62f76349_create_thread()",
    "fields": [
      {
        "id": "d0989095-d7f6-4775-a9d3-423dd04684e5",
        "label": "Number of threads",
        "placeholder": "1",
        "description": "Number of threads to create. Default is '1'.",
        "value": "1"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "1",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "70",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets create multiple threads to execute tasks like scanning, spamming, or DDoS attacks.",
      "Cryptominer (Impact: +1): Cryptomining malware uses multiple threads to maximize CPU or GPU usage for mining cryptocurrency.",
      "Ransomware (Impact: +1): Ransomware may use multiple threads to encrypt files faster and disrupt system functionality.",
      "Rootkit (Impact: +1): Rootkits may create multiple threads to monitor processes, hide activity, or maintain stealth.",
      "Trojan (Impact: +1): Trojans can use multi-threading to execute malicious tasks concurrently, such as downloading additional payloads while exfiltrating data.",
      "Virus (Impact: +1): Some viruses use multiple threads to infect files, replicate faster, or evade detection.",
      "Worm (Impact: +1): Worms may create threads for network scanning, spreading, and executing payloads across systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Multi-threading may be used to maintain persistence by continuously running background processes.",
      "Stealth (Impact: 30% - Score: 70): Threads can execute in the background, making it harder to detect malicious activity.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may use obfuscated multi-threaded execution to make detection more difficult.",
      "Host Noise (Impact: 15% - Score: 70): Multiple threads increase CPU usage and system activity, potentially triggering security alerts.",
      "Network Noise (Impact: 15% - Score: 30): If multi-threading is used for scanning, botnet communication, or data exfiltration, it may generate network activity."
    ],
    "type": "micro",
    "id": "MICRO.M1.0058",
    "tags": [
      "micro",
      "processs",
      "macos",
      "python"
    ]
  },
  "C-f0da2fd4-2b2a-4d35-81e8-5d3c0ed869b1": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-f0da2fd4-2b2a-4d35-81e8-5d3c0ed869b1",
    "name": "Micro - Create Mutex - Process",
    "description": "Creates a mutex (lock) object for synchronizing threads on macOS.\n",
    "functions": [],
    "caller": "fun_5d3c0ed869b1_create_mutex()",
    "fields": [
      {
        "id": "e3d948e8-7f74-4ce0-af74-f489a2f0c1e1",
        "label": "Mutex name",
        "placeholder": "default_mutex",
        "description": "The name of the mutex (for simulation purposes). Default is 'default_mutex'.",
        "value": "default_mutex"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "1",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "0",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets use mutexes to ensure only one instance of the malware runs on an infected machine.",
      "Cryptominer (Impact: +1): Cryptomining malware may use mutexes to control resource usage and prevent multiple mining instances from competing.",
      "Ransomware (Impact: +1): Ransomware may create mutexes to avoid re-encrypting files or conflicting with other infections.",
      "Rootkit (Impact: +1): Rootkits may use mutexes to manage stealth operations, such as hooking system calls or hiding processes.",
      "Trojan (Impact: +1): Trojans often use mutexes to coordinate execution threads and prevent duplicate infections.",
      "Virus (Impact: +1): Some viruses create mutexes to track infected systems and prevent multiple instances from interfering with each other.",
      "Worm (Impact: +1): Worms may use mutexes to control spreading mechanisms and avoid reinfecting the same system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Mutexes help maintain stability in malware execution and can be used for persistence mechanisms.",
      "Stealth (Impact: 30% - Score: 80): Mutexes operate at a low level, making them hard to detect without behavioral analysis.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may use obfuscated mutex names to evade detection and avoid pattern-based security rules.",
      "Host Noise (Impact: 15% - Score: 50): Mutex creation generates system activity but is often considered normal behavior in legitimate applications.",
      "Network Noise (Impact: 15% - Score: 20): Mutex creation does not inherently generate network traffic unless combined with botnet C2 operations or data exfiltration."
    ],
    "type": "micro",
    "id": "MICRO.M1.0059",
    "tags": [
      "micro",
      "processs",
      "macos",
      "python"
    ]
  },
  "C-8b22e49b-4a13-4741-a114-1cc8a1448f6d": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-8b22e49b-4a13-4741-a114-1cc8a1448f6d",
    "name": "Micro - Environment Variable - Set Variable",
    "description": "Sets an environment variable on macOS.\n",
    "functions": [],
    "caller": "fun_1cc8a1448f6d_set_env_variable()",
    "fields": [
      {
        "id": "47657167-d37a-4830-b5af-c99ef9815c31",
        "label": "Name",
        "placeholder": "MY_VAR",
        "description": "The name of the environment variable. Default is 'MY_VAR'.",
        "value": "MY_VAR"
      },
      {
        "id": "a10f9804-5e8c-4160-bff6-40afbc58cb0d",
        "label": "Value",
        "placeholder": "default_value",
        "description": "The value of the environment variable. Default is 'default_value'.",
        "value": "default_value"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Some botnets set environment variables to store configuration data, proxy settings, or malware execution flags.",
      "Ransomware (Impact: +1): Ransomware may modify environment variables to disable security features or track encryption status.",
      "Rootkit (Impact: +1): Rootkits can set environment variables to manipulate system behavior or evade detection.",
      "Spyware (Impact: +1): Spyware may use environment variables to store stolen credentials or track execution context.",
      "Trojan (Impact: +1): Trojans frequently modify environment variables to alter system behavior or control malware execution.",
      "Virus (Impact: +1): Some viruses use environment variables to persist on a system, affecting how programs execute.",
      "Worm (Impact: +1): Worms may use environment variables to track infected hosts or manage spreading logic."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Malware can use environment variables to maintain execution state, store configuration, or manipulate system behavior.",
      "Stealth (Impact: 30% - Score: 80): Changes to environment variables are not always monitored by security tools, making them a stealthy persistence method.",
      "Obfuscation (Impact: 10% - Score: 80): Malware can use encoded or misleading variable names to evade detection.",
      "Host Noise (Impact: 15% - Score: 40): Modifying environment variables generates minimal system activity.",
      "Network Noise (Impact: 15% - Score: 20): Environment variables themselves do not generate network traffic unless they are used in network-related configuration changes."
    ],
    "type": "micro",
    "id": "MICRO.M1.0060",
    "tags": [
      "micro",
      "operating system",
      "macos",
      "python"
    ]
  },
  "C-90a2486f-8065-4200-96fa-78e08a23aabb": {
    "active": "yes",
    "platform": "macos",
    "reliability": "low",
    "version": "1.0.0",
    "active": "yes",
    "noise": "host",
    "uuid": "C-90a2486f-8065-4200-96fa-78e08a23aabb",
    "name": "Micro - Wallpaper - Set Wallpaper",
    "description": "Decodes a base64 image, saves it to a file, and sets it as the wallpaper on macOS.\n",
    "functions": [],
    "caller": "fun_78e08a23aabb_set_wallpaper_from_base64()",
    "fields": [
      {
        "id": "7e5df747-c12b-4e25-ad44-1d67fb601227",
        "label": "Image (base64)",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The base64-encoded image. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      }
    ],
    "category": {
      "adware": "1",
      "botnet": "1",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "1",
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "30"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may change wallpapers to display promotional images or unwanted advertisements.",
      "Botnet (Impact: +1): Some botnets use wallpaper changes as a signal to infected users or as part of psychological tactics in an attack.",
      "Ransomware (Impact: +1): Many ransomware families modify the wallpaper to display ransom notes or warnings.",
      "Rootkit (Impact: +1): Rootkits may alter wallpapers as part of system manipulation techniques or to indicate system compromise.",
      "Spyware (Impact: +1): Spyware may change the wallpaper to inform users that they are being watched or to trick them into clicking on fake warnings.",
      "Trojan (Impact: +1): Some trojans modify wallpapers as part of a hoax attack, political defacement, or social engineering campaign.",
      "Virus (Impact: +1): Certain viruses change wallpapers to show warning messages or spread fear among victims."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Modifying the wallpaper via saved files and registry edits can help malware maintain a persistent visual impact.",
      "Stealth (Impact: 30% - Score: 70): The action itself may not be immediately suspicious unless the user notices the wallpaper change unexpectedly.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may store images in base64 format to avoid file-based detection before writing to disk.",
      "Host Noise (Impact: 15% - Score: 60): Saving an image and modifying system settings generate noticeable activity on the system.",
      "Network Noise (Impact: 15% - Score: 30): If the image is downloaded from a remote source, it may be detected by network monitoring tools."
    ],
    "type": "micro",
    "id": "MICRO.M1.0068",
    "tags": [
      "micro",
      "operating system",
      "macos",
      "python"
    ]
  }
};