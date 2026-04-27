const formatData = {
    "C-d4612173-078e-41d0-a67c-652a263a4759": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d4612173-078e-41d0-a67c-652a263a4759",
      "name": "Helper - Dummy - Random File Generator",
      "description": "Generates random files with different extensions and random content inside the given folder.\n",
      "functions": [],
      "caller": "fun_652a263a4759_generate_random_files()",
      "fields": [
        {
          "id": "d5a4e4c9-fa15-4373-92dc-da18ea34fcf8",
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
      "id": "HELPER.L1.0001",
      "tags": [
        "helper",
        "dummy",
        "linux",
        "python"
      ]
    },
    "C-cb1de0d1-ad5b-4429-b125-95bd9d9fbcd0": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-cb1de0d1-ad5b-4429-b125-95bd9d9fbcd0",
      "name": "Sample - Ransomware - Tamedware.Inara",
      "description": "Iterates through files in the directory, XOR encrypts specific files, drops a ransom note, sends the key to the endpoint, saves and sets a wallpaper from base64 (Linux version).\n",
      "functions": [],
      "caller": "fun_95bd9d9fbcd0_generic_ransomware()",
      "fields": [
        {
          "id": "c53beec2-d7b0-4ef4-ab13-b416097e0b81",
          "label": "Endpoint",
          "placeholder": "http://example.com/receive_key",
          "description": "The endpoint to send the encryption key. Default is 'http://example.com/receive_key'.",
          "value": "http://example.com/receive_key"
        },
        {
          "id": "23f12472-834d-4dde-9695-e80c844ef2fa",
          "label": "Wallpaper image",
          "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
          "description": "Base64-encoded wallpaper image. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
          "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
        },
        {
          "id": "6b243cf9-036d-4e7d-be39-afe1dfffe197",
          "label": "Key length",
          "placeholder": "32",
          "description": "Length of the XOR encryption key. Default is '32'.",
          "value": "32"
        },
        {
          "id": "0470788c-eb5f-449a-bae6-b12136eb5647",
          "label": "Directory",
          "placeholder": "/home/example",
          "description": "Target directory. Default is '/home/example'.",
          "value": "/home/example"
        },
        {
          "id": "7505684a-fba5-4e00-bba4-ccf49d91735e",
          "label": "Message",
          "placeholder": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com",
          "description": "Ransom note message. Default is 'Your files have been encrypted! Contact us for decryption. inforansomware@mail.com'.",
          "value": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com"
        },
        {
          "id": "b12d64ca-216f-4b61-a722-d7d3b95fc19c",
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
      "id": "SAMPLE.L1.0001",
      "tags": [
        "sample",
        "ransomware",
        "linux",
        "python"
      ]
    },
    "C-84a3db35-1202-4f7c-ab06-5a1a9c441b55": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-84a3db35-1202-4f7c-ab06-5a1a9c441b55",
      "name": "Sample - Ransomware - Tamedware.Fornax",
      "description": "Iterates through all files and subfolders in the specified directory, XOR encrypts files with the specified extensions, drops a readme.txt file, sends the encryption key via GET request to the endpoint, and sets a wallpaper from a base64-encoded image.\n",
      "functions": [],
      "caller": "fun_5a1a9c441b55_generic_ransomware()",
      "fields": [
        {
          "id": "13189a85-3380-4c99-a52d-30bde21e9155",
          "label": "Endpoint",
          "placeholder": "http://example.com/receive_key",
          "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
          "value": "http://example.com/receive_key"
        },
        {
          "id": "61cb2a81-1226-47da-8f74-28e1a1824d02",
          "label": "Wallpaper image",
          "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
          "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
          "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
        },
        {
          "id": "c31dce6b-0f38-4306-b03c-d90e9f58c099",
          "label": "Key length",
          "placeholder": "32",
          "description": "The length of the encryption key. Default is '32'.",
          "value": "32"
        },
        {
          "id": "0a670699-5a02-4f0d-a742-354b4371e2a6",
          "label": "Directory",
          "placeholder": "/home/example",
          "description": "The directory to process. Default is '/home/example'.",
          "value": "/home/example"
        },
        {
          "id": "bec9dd1b-2d6e-40b4-9cdf-a2f892ed1ee0",
          "label": "Message",
          "placeholder": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com",
          "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption. inforansomware@mail.com'.",
          "value": "Your files have been encrypted! Contact us for decryption. inforansomware@mail.com"
        },
        {
          "id": "d9fff5ff-3412-4f3d-91e9-60690d3145cf",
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
      "id": "SAMPLE.L1.0002",
      "tags": [
        "sample",
        "ransomware",
        "linux",
        "python"
      ]
    },
    "C-3ce81660-c787-41bc-8d4c-e3ab93d85ce6": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-3ce81660-c787-41bc-8d4c-e3ab93d85ce6",
      "name": "Micro - DNS Communication - DDNS Domain Connect",
      "description": "Connects to a dynamic DNS (DDNS) domain on a specified port using TCP.\n",
      "functions": [],
      "caller": "fun_e3ab93d85ce6_connect_to_ddns_domain()",
      "fields": [
        {
          "id": "84c5cb4f-9007-40f8-89f6-269eec4ae5a8",
          "label": "Domain",
          "placeholder": "example.ddns.net",
          "description": "The DDNS domain to connect to. Default is 'example.ddns.net'.",
          "value": "example.ddns.net"
        },
        {
          "id": "cd1a8147-5035-4e69-940f-b13543776b18",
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
      "id": "MICRO.L1.0001",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-32549a4e-ad08-410f-ad14-7243092eb951": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-32549a4e-ad08-410f-ad14-7243092eb951",
      "name": "Micro - DNS Communication - Resolve",
      "description": "Resolves a domain name to its corresponding IP address.\n",
      "functions": [],
      "caller": "fun_7243092eb951_resolve_domain_to_ip()",
      "fields": [
        {
          "id": "30e5def5-d08f-40a0-937a-1ac7f82afaac",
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
      "id": "MICRO.L1.0002",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-04f74aa4-7368-4125-8020-00ffb53695ee": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-04f74aa4-7368-4125-8020-00ffb53695ee",
      "name": "Micro - DNS Communication - Server Connect",
      "description": "Connects to a DNS server on the specified port using a socket.\n",
      "functions": [],
      "caller": "fun_00ffb53695ee_connect_to_dns_server()",
      "fields": [
        {
          "id": "5485a7cb-c13b-4a2b-9ae8-fac326f56e9d",
          "label": "Server IP",
          "placeholder": "8.8.8.8",
          "description": "The DNS server IP to connect to. Default is '8.8.8.8'.",
          "value": "8.8.8.8"
        },
        {
          "id": "d25c42a4-6969-494e-999c-d9c7bd1eb967",
          "label": "Port",
          "placeholder": "53",
          "description": "The port number to connect on. Default is '53'.",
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
      "id": "MICRO.L1.0003",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-0bcf2054-aedf-49fc-a7fa-f1a1090b178f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-0bcf2054-aedf-49fc-a7fa-f1a1090b178f",
      "name": "Micro - FTP Communication - Send File",
      "description": "Sends a file to an FTP server.\n",
      "functions": [],
      "caller": "fun_f1a1090b178f_send_file_to_ftp_server()",
      "fields": [
        {
          "id": "027d7994-51c3-4779-8dac-e8aef8547c8d",
          "label": "Server",
          "placeholder": "localhost",
          "description": "The FTP server hostname or IP. Default is 'localhost'.",
          "value": "localhost"
        },
        {
          "id": "7ffdafb6-cd97-4268-8119-696cdae15a27",
          "label": "Username",
          "placeholder": "anonymous",
          "description": "The username for FTP login. Default is 'anonymous'.",
          "value": "anonymous"
        },
        {
          "id": "c00a7315-2d5d-4fe7-8d04-254b836686aa",
          "label": "Password",
          "placeholder": "password",
          "description": "The password for FTP login. Default is 'password'.",
          "value": "password"
        },
        {
          "id": "1784a033-2f61-4b99-a7e7-0f87750d67a3",
          "label": "File path",
          "placeholder": "file.txt",
          "description": "The local file path to upload. Default is 'file.txt'.",
          "value": "file.txt"
        },
        {
          "id": "ccfb631f-e79f-4677-867a-2ab85d8cfe8c",
          "label": "Remote path",
          "placeholder": "file.txt",
          "description": "The remote path where the file will be stored. Default is 'file.txt'.",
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
      "id": "MICRO.L1.0004",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-9a383420-3901-4267-81a2-61742ad1e5e6": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-9a383420-3901-4267-81a2-61742ad1e5e6",
      "name": "Micro - HTTP Communication - Open URL",
      "description": "Connects to a given URL and retrieves the response.\n",
      "functions": [],
      "caller": "fun_61742ad1e5e6_http_connect()",
      "fields": [
        {
          "id": "7ed4dc6d-3db3-4841-863b-cbd4b2b175b7",
          "label": "URL",
          "placeholder": "http://example.com",
          "description": "The URL to connect to. Default is 'http://example.com'.",
          "value": "http://example.com"
        },
        {
          "id": "fb1c6fd8-c611-43d7-a675-4164faac91fe",
          "label": "Timeout",
          "placeholder": "10",
          "description": "The connection timeout in seconds. Default is '10'.",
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
      "id": "MICRO.L1.0005",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-9d9dd5d8-355b-4e1a-9afb-48841f363835": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-9d9dd5d8-355b-4e1a-9afb-48841f363835",
      "name": "Micro - HTTP Communication - Download URL",
      "description": "Downloads the content from a given URL and saves it to a file.\n",
      "functions": [],
      "caller": "fun_48841f363835_http_download()",
      "fields": [
        {
          "id": "fb31f222-bcd7-4ee8-a3aa-ac0a87628468",
          "label": "URL",
          "placeholder": "http://example.com/file.txt",
          "description": "The URL to download from. Default is 'http://example.com/file.txt'.",
          "value": "http://example.com/file.txt"
        },
        {
          "id": "8e8c2f12-ac6c-40be-9b98-24eeb814382c",
          "label": "File path",
          "placeholder": "downloaded.txt",
          "description": "The local file path to save the content. Default is 'downloaded.txt'.",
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
      "id": "MICRO.L1.0006",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-7aa89082-eae9-4a00-a1ae-bbbe28e9487c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-7aa89082-eae9-4a00-a1ae-bbbe28e9487c",
      "name": "Micro - HTTP Communication - Send Request",
      "description": "Sends an HTTP GET request to a given URL and retrieves the response.\n",
      "functions": [],
      "caller": "fun_bbbe28e9487c_http_get()",
      "fields": [
        {
          "id": "00778efd-21cd-4e3e-b881-71311296eed5",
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
      "id": "MICRO.L1.0007",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-c1facf86-312a-43c4-9d9e-b3b17f5e257e": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-c1facf86-312a-43c4-9d9e-b3b17f5e257e",
      "name": "Micro - HTTP Communication - Send Data",
      "description": "Sends an HTTP request (POST or PUT) with data to a given URL.\n",
      "functions": [],
      "caller": "fun_b3b17f5e257e_http_send()",
      "fields": [
        {
          "id": "6c10feb3-1d89-400e-be7a-b43702b87b46",
          "label": "URL",
          "placeholder": "sssssssssssssssssssssssss",
          "description": "The target URL. Default is 'http://example.com'.",
          "value": "sssssssssssssssssssssssssssss"
        },
        {
          "id": "feb6adba-9354-4f12-b7ff-aa35e6ba153e",
          "label": "Data",
          "placeholder": "{'default_key': 'default_value'}",
          "description": "The data payload to send. Default is '{'default_key': 'default_value'}'.",
          "value": "{'default_key': 'default_value'}"
        },
        {
          "id": "c97ac921-70f6-4d9e-8602-f89df0c6542c",
          "label": "Method",
          "placeholder": "POST",
          "description": "The HTTP method ('POST' or 'PUT'). Default is 'POST'.",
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
      "id": "MICRO.L1.0008",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-e8b88334-1a24-4357-8355-cec99dfc21f9": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-e8b88334-1a24-4357-8355-cec99dfc21f9",
      "name": "Micro - HTTP Communication - Start Server",
      "description": "Starts an HTTP server in a separate thread.\n",
      "functions": [],
      "caller": "fun_cec99dfc21f9_http_server()",
      "fields": [
        {
          "id": "4fc38955-142b-44f2-b25c-6931b58134c2",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The host IP address to bind the server. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "b2d02718-9edf-48dc-9699-db12619b1196",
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
      "id": "MICRO.L1.0009",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-68262c35-3f8a-44f3-b699-57f7beaf2ad6": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-68262c35-3f8a-44f3-b699-57f7beaf2ad6",
      "name": "Micro - ICMP Communication - Echo Request",
      "description": "Sends an ICMP echo request (ping) to a given host.\n",
      "functions": [],
      "caller": "fun_57f7beaf2ad6_send_icmp_echo()",
      "fields": [
        {
          "id": "6a45cd27-c62d-48db-998b-54819b81298c",
          "label": "Host",
          "placeholder": "8.8.8.8",
          "description": "The target host to ping. Default is '8.8.8.8'.",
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
      "id": "MICRO.L1.0010",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-b3f33dd9-124e-4418-afb2-7538d56be5f1": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-b3f33dd9-124e-4418-afb2-7538d56be5f1",
      "name": "Micro - ICMP Communication - Generate Traffic",
      "description": "Generates ICMP traffic by sending multiple echo requests (ping) to a given host.\n",
      "functions": [],
      "caller": "fun_7538d56be5f1_generate_icmp_traffic()",
      "fields": [
        {
          "id": "a9680ad4-f081-49ad-a91b-b5d2e6a5bd09",
          "label": "Host",
          "placeholder": "8.8.8.8",
          "description": "The target host to ping. Default is '8.8.8.8'.",
          "value": "8.8.8.8"
        },
        {
          "id": "7307cd27-db6f-498d-9786-4dbd8a415a30",
          "label": "Count",
          "placeholder": "4",
          "description": "The number of ping packets to send. Default is '4'.",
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
      "id": "MICRO.L1.0011",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-ea9dfbbc-a281-44ad-8047-5d59999104d3": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-ea9dfbbc-a281-44ad-8047-5d59999104d3",
      "name": "Micro - Interprocess Communication - Create Pipe",
      "description": "Creates an interprocess communication (IPC) pipe.\n",
      "functions": [],
      "caller": "fun_5d59999104d3_create_pipe()",
      "fields": [
        {
          "id": "a37293f7-a6f2-49b4-ab17-b5ed6336016a",
          "label": "Number of pipes",
          "placeholder": "1",
          "description": "The number of pipes to create. Default is '1'.",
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
      "id": "MICRO.L1.0012",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-60d99ce1-0311-4dde-aa93-f36e9876ee48": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-60d99ce1-0311-4dde-aa93-f36e9876ee48",
      "name": "Micro - SMTP Communication - Request",
      "description": "Sends an email using an SMTP server.\n",
      "functions": [],
      "caller": "fun_f36e9876ee48_smtp_request()",
      "fields": [
        {
          "id": "586a7b99-ba1d-4624-95aa-e2db98dac8f0",
          "label": "Server",
          "placeholder": "smtp.example.com",
          "description": "SMTP server address. Default is 'smtp.example.com'.",
          "value": "smtp.example.com"
        },
        {
          "id": "0029303d-5e58-467e-9834-b8ae0a38fb98",
          "label": "Port",
          "placeholder": "587",
          "description": "SMTP server port. Default is '587'.",
          "value": "587"
        },
        {
          "id": "65f976f9-0f4d-407d-84af-7f86aacd813b",
          "label": "Sender",
          "placeholder": "sender@example.com",
          "description": "Sender email address. Default is 'sender@example.com'.",
          "value": "sender@example.com"
        },
        {
          "id": "b03f0d0b-d942-4134-b08f-b7031d3fcac7",
          "label": "Recipient",
          "placeholder": "recipient@example.com",
          "description": "Recipient email address. Default is 'recipient@example.com'.",
          "value": "recipient@example.com"
        },
        {
          "id": "6bc762e8-a6ca-4523-a916-2d22c468f73c",
          "label": "Subject",
          "placeholder": "Test Email",
          "description": "Email subject. Default is 'Test Email'.",
          "value": "Test Email"
        },
        {
          "id": "6acc753f-9cb5-4ad7-a9c5-d2b0f7c92143",
          "label": "Body",
          "placeholder": "This is a test email.",
          "description": "Email body. Default is 'This is a test email.'.",
          "value": "This is a test email."
        },
        {
          "id": "deb3dd1f-df03-41fc-bef7-0ed014260a57",
          "label": "Username",
          "placeholder": "user",
          "description": "SMTP username. Default is 'user'.",
          "value": "user"
        },
        {
          "id": "8aebccba-0154-46b2-87ca-698278440279",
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
      "id": "MICRO.L1.0013",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-1c2103ec-d6af-40da-80ab-ad6f485fbd2e": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-1c2103ec-d6af-40da-80ab-ad6f485fbd2e",
      "name": "Micro - SMTP Communication - Server Connect",
      "description": "Connects to an SMTP server and authenticates.\n",
      "functions": [],
      "caller": "fun_ad6f485fbd2e_smtp_connect()",
      "fields": [
        {
          "id": "eaf42548-9696-4623-9eb5-2252049cc28f",
          "label": "Server",
          "placeholder": "smtp.example.com",
          "description": "SMTP server address. Default is 'smtp.example.com'.",
          "value": "smtp.example.com"
        },
        {
          "id": "cc858619-e4f4-4123-9807-5056ccd85de9",
          "label": "Port",
          "placeholder": "587",
          "description": "SMTP server port. Default is '587'.",
          "value": "587"
        },
        {
          "id": "2b27aee8-0f4a-4608-89dc-fa8e400125ae",
          "label": "Username",
          "placeholder": "user",
          "description": "SMTP username. Default is 'user'.",
          "value": "user"
        },
        {
          "id": "a3657b23-812f-401b-bac4-448bdc9155e9",
          "label": "Password",
          "placeholder": "pass",
          "description": "SMTP password. Default is 'pass'.",
          "value": "pass"
        }
      ],
      "category": {
        "adware": "1",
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
        "stealth": "60",
        "obfuscation": "50",
        "hostnoise": "30",
        "networknoise": "70"
      },
      "categorydetails": [
        "Adware (Impact: +1): Some adware abuses SMTP connections to send promotional emails or spam messages.",
        "Botnet (Impact: +1): Many botnets use SMTP authentication to send spam, phishing emails, or command-and-control messages.",
        "Keylogger (Impact: +1): If the credentials being used for authentication were stolen, this behavior may be linked to a keylogger.",
        "Spyware (Impact: +1): Spyware may use SMTP connections to exfiltrate stolen data via email.",
        "Trojan (Impact: +1): A trojan may authenticate to an SMTP server as part of an email-based attack or data exfiltration."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): If the malware continually reconnects and authenticates to an SMTP server, it suggests ongoing malicious activity.",
        "Stealth (Impact: 30% - Score: 60): Using standard email protocols allows this behavior to blend into normal email traffic, making detection harder.",
        "Obfuscation (Impact: 10% - Score: 50): Malware may use techniques such as encrypted credentials, relay proxies, or compromised accounts to hide its activity.",
        "Host Noise (Impact: 15% - Score: 30): While SMTP authentication itself does not cause high system activity, repeated login attempts or misuse of credentials may be noticed.",
        "Network Noise (Impact: 15% - Score: 70): SMTP authentication over the network can be detected, especially if it involves suspicious servers or unauthorized credentials."
      ],
      "type": "micro",
      "id": "MICRO.L1.0014",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-5814e2c1-f46f-49bc-a790-01fee0a0dd3c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-5814e2c1-f46f-49bc-a790-01fee0a0dd3c",
      "name": "Micro - Socket Communication - Create UDP Socket",
      "description": "Creates a UDP socket and binds it to the specified host and port.\n",
      "functions": [],
      "caller": "fun_01fee0a0dd3c_create_udp_socket()",
      "fields": [
        {
          "id": "664d0c16-ce9e-4e0a-8ace-436968f17de1",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The host IP to bind. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "c64a305a-8599-4e0b-b6e5-d349f12c5f07",
          "label": "Port",
          "placeholder": "8080",
          "description": "The port number to bind. Default is '8080'.",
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
      "id": "MICRO.L1.0015",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-1ee9cc8d-cf5b-4b38-92b0-8cb8d28b36a4": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-1ee9cc8d-cf5b-4b38-92b0-8cb8d28b36a4",
      "name": "Micro - Socket Communication - Create TCP Socket",
      "description": "Creates a TCP socket and binds it to the specified host and port.\n",
      "functions": [],
      "caller": "fun_8cb8d28b36a4_create_tcp_socket()",
      "fields": [
        {
          "id": "745dfcec-27d1-42e9-846e-ba70e5c98541",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The host IP to bind. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "a4f6910a-005c-439d-9c5b-3f396c47f356",
          "label": "Port",
          "placeholder": "8080",
          "description": "The port number to bind. Default is '8080'.",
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
      "id": "MICRO.L1.0016",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-3f3f57cc-4b43-435e-9933-b42366a88c81": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-3f3f57cc-4b43-435e-9933-b42366a88c81",
      "name": "Micro - Socket Communication - Get Socket Status",
      "description": "Checks the status of a socket by attempting to connect.\n",
      "functions": [],
      "caller": "fun_b42366a88c81_get_socket_status()",
      "fields": [
        {
          "id": "e3b58b4e-bbfb-4992-9f88-f339ddc796eb",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The target host. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "9305237c-72f9-4147-a1b4-b54be6416bfb",
          "label": "Port",
          "placeholder": "8080",
          "description": "The target port. Default is '8080'.",
          "value": "8080"
        },
        {
          "id": "e1155bb8-842f-405a-831c-72a4571393ef",
          "label": "Socket",
          "placeholder": "TCP",
          "description": "The socket type 'TCP' or 'UDP'. Default is 'TCP'.",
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
      "id": "MICRO.L1.0017",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-e24c618f-9a21-45e3-9fe9-817f59340c88": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-e24c618f-9a21-45e3-9fe9-817f59340c88",
      "name": "Micro - Socket Communication - Send TCP Data",
      "description": "Sends data to a specified TCP server.\n",
      "functions": [],
      "caller": "fun_817f59340c88_send_tcp_data()",
      "fields": [
        {
          "id": "4fa62666-a386-4d2f-bb68-a09f3bfe7d18",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The target TCP server host. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "eff6415c-38e1-499c-92c6-a876df15ed65",
          "label": "Port",
          "placeholder": "8080",
          "description": "The target TCP server port. Default is '8080'.",
          "value": "8080"
        },
        {
          "id": "9ecaa7ee-9514-42c3-b856-f24a6719c853",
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
      "id": "MICRO.L1.0018",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-6db00dd7-39f0-4a1c-98a1-9217ab00ac28": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-6db00dd7-39f0-4a1c-98a1-9217ab00ac28",
      "name": "Micro - Socket Communication - Send UDP Data",
      "description": "Sends data to a specified UDP server.\n",
      "functions": [],
      "caller": "fun_9217ab00ac28_send_udp_data()",
      "fields": [
        {
          "id": "dcd6ab08-c03d-4d41-8422-41f8655dfb6b",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The target UDP server host. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "f42386e3-120a-4473-92fe-485dcadf41f6",
          "label": "Port",
          "placeholder": "8080",
          "description": "The target UDP server port. Default is '8080'.",
          "value": "8080"
        },
        {
          "id": "a1dbb698-2b7f-47ba-9e72-2730dceed197",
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
      "id": "MICRO.L1.0019",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-e489580d-08f6-4721-bb9e-29824da5c462": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-e489580d-08f6-4721-bb9e-29824da5c462",
      "name": "Micro - Socket Communication - Start TCP Server",
      "description": "Starts a TCP server that listens for client connections.\n",
      "functions": [],
      "caller": "fun_29824da5c462_tcp_server()",
      "fields": [
        {
          "id": "50120a5b-4d74-4f80-ba79-6b7f309922cc",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The host IP to bind the TCP server. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "384e8799-3fb9-4b21-a1e6-a973c02300b0",
          "label": "Port",
          "placeholder": "8080",
          "description": "The port to bind the TCP server. Default is '8080'.",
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
      "id": "MICRO.L1.0020",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-e9f89834-8967-466b-91c8-5af8e6091c14": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-e9f89834-8967-466b-91c8-5af8e6091c14",
      "name": "Micro - Socket Communication - Start UDP Server",
      "description": "Starts a UDP server that listens for client requests.\n",
      "functions": [],
      "caller": "fun_5af8e6091c14_udp_server()",
      "fields": [
        {
          "id": "c816c75d-1683-4a20-9445-3c080363aeb1",
          "label": "Host",
          "placeholder": "127.0.0.1",
          "description": "The host IP to bind the UDP server. Default is '127.0.0.1'.",
          "value": "127.0.0.1"
        },
        {
          "id": "ed8db43f-51c5-4578-ae6e-05c89ccdcb94",
          "label": "Port",
          "placeholder": "8080",
          "description": "The port to bind the UDP server. Default is '8080'.",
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
      "id": "MICRO.L1.0021",
      "tags": [
        "micro",
        "communication",
        "linux",
        "python"
      ]
    },
    "C-068968d0-adf9-41f6-abd6-bd7fd51afbf9": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-068968d0-adf9-41f6-abd6-bd7fd51afbf9",
      "name": "Micro - Crypto Algorithm - XOR Algorithm (Encrypt)",
      "description": "Encrypts data using the XOR algorithm.\n",
      "functions": [],
      "caller": "fun_bd7fd51afbf9_xor_encrypt()",
      "fields": [
        {
          "id": "eff8380d-d25a-4b8e-a47d-77db49e37032",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The data to encrypt. Default is 'Hello, World!'.",
          "value": "Hello, World!"
        },
        {
          "id": "341cde03-ef16-4b56-85a3-dd06a3586406",
          "label": "Key",
          "placeholder": "key",
          "description": "The XOR key. Default is 'key'.",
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
      "id": "MICRO.L1.0022",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-c4c883da-45c3-41a6-acbd-71142721cdf5": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-c4c883da-45c3-41a6-acbd-71142721cdf5",
      "name": "Micro - Crypto Algorithm - XOR Algorithm (Decrypt)",
      "description": "Decrypts data using the XOR algorithm.\n",
      "functions": [],
      "caller": "fun_71142721cdf5_xor_decrypt()",
      "fields": [
        {
          "id": "9312366f-7449-46f8-a65f-2aea6d2d57d9",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The encrypted data to decrypt. Default is 'Hello, World!'.",
          "value": "Hello, World!"
        },
        {
          "id": "73eca6ab-197c-425d-8af2-79113f481706",
          "label": "Key",
          "placeholder": "key",
          "description": "The XOR key. Default is 'key'.",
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
      "id": "MICRO.L1.0023",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-583dad31-931c-4f60-8f2e-8738cd8e3e47": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-583dad31-931c-4f60-8f2e-8738cd8e3e47",
      "name": "Micro - Crypto Constant - Create Constant",
      "description": "Defines constants used for cryptographic operations.\n",
      "functions": [],
      "caller": "fun_8738cd8e3e47_crypto_constants()",
      "fields": [
        {
          "id": "2299af75-8afe-411e-bbb6-fde9c0a32078",
          "label": "Additional constant",
          "placeholder": "0x42",
          "description": "Additional constant value. Default is '0x42'.",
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
      "id": "MICRO.L1.0024",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-ce5b0418-51a6-491f-a136-e851dd334c9f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-ce5b0418-51a6-491f-a136-e851dd334c9f",
      "name": "Micro - Encrypt Data - RC4",
      "description": "Encrypts a given string using the RC4 algorithm.\n",
      "functions": [],
      "caller": "fun_e851dd334c9f_rc4_encrypt()",
      "fields": [
        {
          "id": "aa3ba33c-d9fb-4238-aff9-051f440f21c8",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The data to encrypt. Default is 'Hello, World!'.",
          "value": "Hello, World!"
        },
        {
          "id": "687236c4-3269-401b-bcc3-a385e0d8c052",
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
      "id": "MICRO.L1.0025",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-45815fc1-941b-4ed6-bf90-7a598ce1165b": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-45815fc1-941b-4ed6-bf90-7a598ce1165b",
      "name": "Micro - Decrypt Data - RC4",
      "description": "Decrypts a given string using the RC4 algorithm.\n",
      "functions": [],
      "caller": "fun_7a598ce1165b_rc4_decrypt()",
      "fields": [
        {
          "id": "f9f36b06-01b8-4548-8eef-350cc7268b78",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The data to decrypt. Default is 'Hello, World!'.",
          "value": "Hello, World!"
        },
        {
          "id": "7a3bb618-8760-493c-8072-0e3fe38ce45f",
          "label": "Key",
          "placeholder": "default_key_123456",
          "description": "The decryption key. Default is 'default_key_123456'.",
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
        "Botnet (Impact: +1): Botnets often use RC4 decryption to decode received commands from a command-and-control (C2) server.",
        "Keylogger (Impact: +1): Keyloggers may use RC4 decryption to retrieve stored keystrokes before exfiltrating them.",
        "Ransomware (Impact: +1): Some ransomware families use RC4 to decrypt encryption keys or ransom instructions.",
        "Spyware (Impact: +1): Spyware may decrypt stolen information before exfiltrating it, making it harder to detect in transit.",
        "Trojan (Impact: +1): Many trojans use RC4 to decrypt malicious payloads or configuration settings before executing them."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): While decryption itself does not indicate persistence, it may be part of a larger malware execution routine.",
        "Stealth (Impact: 30% - Score: 70): Using encryption/decryption helps malware evade signature-based detection.",
        "Obfuscation (Impact: 10% - Score: 80): RC4 decryption is often used for payload obfuscation, making reverse engineering more difficult.",
        "Host Noise (Impact: 15% - Score: 30): Decrypting data is a lightweight operation and does not generate much system activity.",
        "Network Noise (Impact: 15% - Score: 40): If decrypted data is transmitted over the network, it may still be detectable by behavioral analysis tools."
      ],
      "type": "micro",
      "id": "MICRO.L1.0026",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-82809882-274c-48f9-9937-b769b6ea8999": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-82809882-274c-48f9-9937-b769b6ea8999",
      "name": "Micro - Pseudo-random Sequence - Rand",
      "description": "Generates a pseudo-random sequence using Python's built-in random module.\n",
      "functions": [],
      "caller": "fun_b769b6ea8999_generate_random_sequence()",
      "fields": [
        {
          "id": "860c0c51-85cf-438e-bd7c-aea347491a38",
          "label": "Length",
          "placeholder": "10",
          "description": "Length of the random sequence. Default is '10'.",
          "value": "10"
        },
        {
          "id": "21897615-e1f4-4230-a8a6-ae7f0a468a50",
          "label": "Seed",
          "placeholder": "1234",
          "description": "Seed value for random generator. Default is '1234'.",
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
      "id": "MICRO.L1.0027",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-49b0b806-4d5f-42d8-9bac-68958d833018": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-49b0b806-4d5f-42d8-9bac-68958d833018",
      "name": "Micro - Cryptography Hash - MD5",
      "description": "Hashes a given string using the MD5 algorithm.\n",
      "functions": [],
      "caller": "fun_68958d833018_md5_hash()",
      "fields": [
        {
          "id": "c23f3af8-7a92-4db9-824f-bb75830718c7",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to hash. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0028",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-f11f03e6-f571-4111-b768-806bd72dd575": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-f11f03e6-f571-4111-b768-806bd72dd575",
      "name": "Micro - Cryptography Hash - SHA1",
      "description": "Hashes a given string using the SHA-1 algorithm.\n",
      "functions": [],
      "caller": "fun_806bd72dd575_sha1_hash()",
      "fields": [
        {
          "id": "46c75fea-d7dd-4eab-bde4-a17f743f9688",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to hash. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0029",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-f6155de6-a404-4687-8b3c-d95a0aac3aa8": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-f6155de6-a404-4687-8b3c-d95a0aac3aa8",
      "name": "Micro - Cryptography Hash - SHA224",
      "description": "Hashes a given string using the SHA-224 algorithm.\n",
      "functions": [],
      "caller": "fun_d95a0aac3aa8_sha224_hash()",
      "fields": [
        {
          "id": "232eec92-5cfa-4050-9419-bccc5282064e",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to hash. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0030",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-3aaa3046-ac27-4a1d-afa2-9b43347cd1b2": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-3aaa3046-ac27-4a1d-afa2-9b43347cd1b2",
      "name": "Micro - Cryptography Hash - SHA256",
      "description": "Hashes a given string using the SHA-256 algorithm.\n",
      "functions": [],
      "caller": "fun_9b43347cd1b2_sha256_hash()",
      "fields": [
        {
          "id": "7043ac19-8689-423a-b025-16aab1f95078",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to hash. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0031",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-6305edc4-c3fd-46d5-971c-c39e7750d033": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-6305edc4-c3fd-46d5-971c-c39e7750d033",
      "name": "Micro - Encryption Key - Generate Key",
      "description": "Generates a random encryption key of a specified length.\n",
      "functions": [],
      "caller": "fun_c39e7750d033_generate_encryption_key()",
      "fields": [
        {
          "id": "da2540b7-3698-4852-8e4e-14455cf7921b",
          "label": "Length",
          "placeholder": "32",
          "description": "Length of the encryption key. Default is '32'.",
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
      "id": "MICRO.L1.0032",
      "tags": [
        "micro",
        "cryptography",
        "linux",
        "python"
      ]
    },
    "C-02296088-1042-42a5-a7f0-5fd8e8f8f139": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-02296088-1042-42a5-a7f0-5fd8e8f8f139",
      "name": "Micro - Compress Data - Zlib Algorithm",
      "description": "Compresses a given string using the zlib compression algorithm.\n",
      "functions": [],
      "caller": "fun_5fd8e8f8f139_compress_zlib()",
      "fields": [
        {
          "id": "7e1f8f7e-7ee1-4740-886c-d816f52f3b04",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to compress. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0033",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-e84cb063-20a7-4f3e-b308-e54266d87fa7": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e84cb063-20a7-4f3e-b308-e54266d87fa7",
      "name": "Micro - Compress Data - Gzip Algorithm",
      "description": "Compresses a given string using the gzip compression algorithm.\n",
      "functions": [],
      "caller": "fun_e54266d87fa7_compress_gzip()",
      "fields": [
        {
          "id": "e587e195-8299-4403-b4c5-9f6c6ccc566f",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to compress. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0034",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-574ff377-0f7d-4962-82f3-a5ef46d13e2b": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-574ff377-0f7d-4962-82f3-a5ef46d13e2b",
      "name": "Micro - Decompress Data - Zlib Algorithm",
      "description": "Decompresses a given zlib-compressed string in base64 format.\n",
      "functions": [],
      "caller": "fun_a5ef46d13e2b_decompress_zlib()",
      "fields": [
        {
          "id": "2e95c15d-8f1b-4dfc-9b04-3a9b640c86e6",
          "label": "Compressed data",
          "placeholder": "eJzT0yMAAGTvBe8=",
          "description": "Base64 encoded zlib compressed string. Default is 'eJzT0yMAAGTvBe8='.",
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
      "id": "MICRO.L1.0035",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-028a7c1f-1d24-44a6-a684-15a0b404e145": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-028a7c1f-1d24-44a6-a684-15a0b404e145",
      "name": "Micro - Decompress Data - Gzip Algorithm",
      "description": "Decompresses a given gzip-compressed string in base64 format.\n",
      "functions": [],
      "caller": "fun_15a0b404e145_decompress_gzip()",
      "fields": [
        {
          "id": "bddaec46-562f-4bc8-a5df-f20302117469",
          "label": "Compressed data",
          "placeholder": "H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA",
          "description": "Base64 encoded gzip compressed string. Default is 'H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA'.",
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
      "id": "MICRO.L1.0036",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-394012de-94c3-4f0a-854b-799bfb6962a8": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-394012de-94c3-4f0a-854b-799bfb6962a8",
      "name": "Micro - Encode Data - Base64",
      "description": "Encodes a given string into base64 format.\n",
      "functions": [],
      "caller": "fun_799bfb6962a8_encode_base64()",
      "fields": [
        {
          "id": "5fc142c6-8054-47be-b838-f6504e0c33b6",
          "label": "Data",
          "placeholder": "Hello, World!",
          "description": "The input string to encode. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0037",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-74a8e60f-b8e3-44fc-a2b5-f8b0bf0dfd15": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-74a8e60f-b8e3-44fc-a2b5-f8b0bf0dfd15",
      "name": "Micro - Decode Data - Base64",
      "description": "Decodes a given base64-encoded string.\n",
      "functions": [],
      "caller": "fun_f8b0bf0dfd15_decode_base64()",
      "fields": [
        {
          "id": "00b55d92-b630-47ef-9840-224d9877db49",
          "label": "Encoded data",
          "placeholder": "SGVsbG8sIFdvcmxkIQ==",
          "description": "The base64-encoded string. Default is 'SGVsbG8sIFdvcmxkIQ=='.",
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
      "id": "MICRO.L1.0038",
      "tags": [
        "micro",
        "data",
        "linux",
        "python"
      ]
    },
    "C-7f26422b-b2e5-4b2d-b3ae-9404b2fa823e": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-7f26422b-b2e5-4b2d-b3ae-9404b2fa823e",
      "name": "Micro - Alter File Extension - Alter File Extension",
      "description": "Alters the file extension of a given file name.\n",
      "functions": [],
      "caller": "fun_9404b2fa823e_alter_file_extension()",
      "fields": [
        {
          "id": "32cb9772-f3bf-457f-8a63-aff37887a817",
          "label": "File name",
          "placeholder": "document.txt",
          "description": "The original file name. Default is 'document.txt'.",
          "value": "document.txt"
        },
        {
          "id": "38885bc1-99e3-4e38-946f-2ec8d42d8d8e",
          "label": "New extension",
          "placeholder": "pdf",
          "description": "The new file extension. Default is 'pdf'.",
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
      "id": "MICRO.L1.0039",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-cf44988e-13ce-4a5d-8b40-db643b1ab342": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-cf44988e-13ce-4a5d-8b40-db643b1ab342",
      "name": "Micro - Copy File - Copy File",
      "description": "Copies a file from a source path to a destination path.\n",
      "functions": [],
      "caller": "fun_db643b1ab342_copy_file()",
      "fields": [
        {
          "id": "ef39512f-766d-473d-9d39-3437fa271067",
          "label": "Source file",
          "placeholder": "source.txt",
          "description": "The path to the source file. Default is 'source.txt'.",
          "value": "source.txt"
        },
        {
          "id": "61fbc194-4ec7-40f7-a814-86bd516248c2",
          "label": "Destination",
          "placeholder": "destination.txt",
          "description": "The path to the destination file. Default is 'destination.txt'.",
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
      "id": "MICRO.L1.0040",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-2e6c631c-8721-44b4-8a6f-5fb2d0e5c250": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-2e6c631c-8721-44b4-8a6f-5fb2d0e5c250",
      "name": "Micro - Create Directory - Create Directory",
      "description": "Creates a new directory at the specified path.\n",
      "functions": [],
      "caller": "fun_5fb2d0e5c250_create_directory()",
      "fields": [
        {
          "id": "92ab2acf-ea86-4292-b376-470e04b0669a",
          "label": "Directory path",
          "placeholder": "new_directory",
          "description": "The path where the directory will be created. Default is 'new_directory'.",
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
      "id": "MICRO.L1.0041",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-6080da5a-2e74-4115-8862-60ba5991b093": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-6080da5a-2e74-4115-8862-60ba5991b093",
      "name": "Micro - Create File - Create File",
      "description": "Creates a new file at the specified path.\n",
      "functions": [],
      "caller": "fun_60ba5991b093_create_file()",
      "fields": [
        {
          "id": "f4265f79-28d4-4344-a87b-b0cd9c78adf8",
          "label": "File path",
          "placeholder": "new_file.txt",
          "description": "The path where the file will be created. Default is 'new_file.txt'.",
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
      "id": "MICRO.L1.0042",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-e7f2320a-2bd1-48a3-83f7-3413b4a37e48": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e7f2320a-2bd1-48a3-83f7-3413b4a37e48",
      "name": "Micro - Delete Directory - Delete Directory",
      "description": "Deletes a directory at the specified path.\n",
      "functions": [],
      "caller": "fun_3413b4a37e48_delete_directory()",
      "fields": [
        {
          "id": "c4649a67-aaf3-43df-b495-79e1d427fdd4",
          "label": "Directory path",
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
      "id": "MICRO.L1.0043",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-3b56bf16-1b7e-4a47-9830-2188fdae35e4": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-3b56bf16-1b7e-4a47-9830-2188fdae35e4",
      "name": "Micro - Delete File - Delete File",
      "description": "Deletes a file at the specified path.\n",
      "functions": [],
      "caller": "fun_2188fdae35e4_delete_file()",
      "fields": [
        {
          "id": "eee81f85-4f8d-451a-ac13-750073376e41",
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
      "id": "MICRO.L1.0044",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-176b6463-4800-41b8-b9ef-16fb858fc4d8": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-176b6463-4800-41b8-b9ef-16fb858fc4d8",
      "name": "Micro - Get File Attributes - Get File Attributes",
      "description": "Retrieves the attributes of a file at the specified path.\n",
      "functions": [],
      "caller": "fun_16fb858fc4d8_get_file_attributes()",
      "fields": [
        {
          "id": "e35cd878-105a-4741-a3fe-d99d6319d969",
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
      "id": "MICRO.L1.0045",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-5b049fa4-0e61-445d-9d6c-80439557ae49": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-5b049fa4-0e61-445d-9d6c-80439557ae49",
      "name": "Micro - Set File Attributes- Set File Attributes",
      "description": "Sets the file attributes for the specified file.\n",
      "functions": [],
      "caller": "fun_80439557ae49_set_file_attributes()",
      "fields": [
        {
          "id": "926788bb-cbdd-4b90-9ac2-51e72e4821fa",
          "label": "File path",
          "placeholder": "new_file.txt",
          "description": "The path of the file. Default is 'new_file.txt'.",
          "value": "new_file.txt"
        },
        {
          "id": "8f2aaa77-58f8-412e-b132-01d5fdd62cbf",
          "label": "Read only",
          "placeholder": "False",
          "description": "'True' to make the file read-only, 'False' to make it writable. Default is 'False'.",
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
      "id": "MICRO.L1.0046",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-387c369f-7ad8-4286-90d5-052ede9a2cec": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-387c369f-7ad8-4286-90d5-052ede9a2cec",
      "name": "Micro - Move File - Move File",
      "description": "Moves a file from a source path to a destination path.\n",
      "functions": [],
      "caller": "fun_052ede9a2cec_move_file()",
      "fields": [
        {
          "id": "b543f29d-22a4-48b5-8bee-e7d107c80d1b",
          "label": "Source file",
          "placeholder": "source.txt",
          "description": "The path of the source file. Default is 'source.txt'.",
          "value": "source.txt"
        },
        {
          "id": "7c4ec3df-31f3-4269-a70a-4101e02b518d",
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
      "id": "MICRO.L1.0047",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-bc204e61-d4e1-4bf0-baed-0b7958196039": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-bc204e61-d4e1-4bf0-baed-0b7958196039",
      "name": "Micro - Read File - Read File",
      "description": "Reads the content of a file at the specified path.\n",
      "functions": [],
      "caller": "fun_0b7958196039_read_file()",
      "fields": [
        {
          "id": "da346dee-a153-4b37-8220-5898b749d142",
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
      "id": "MICRO.L1.0048",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-b2bff1fc-ecab-4304-9552-72652fad87db": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-b2bff1fc-ecab-4304-9552-72652fad87db",
      "name": "Micro - Writes File - Writes File",
      "description": "Writes content to a file at the specified path.\n",
      "functions": [],
      "caller": "fun_72652fad87db_write_file()",
      "fields": [
        {
          "id": "b5046704-239a-4de2-a244-b64166bb10ef",
          "label": "File path",
          "placeholder": "new_file.txt",
          "description": "The path of the file to write. Default is 'new_file.txt'.",
          "value": "new_file.txt"
        },
        {
          "id": "8a0e2258-6afb-411c-890d-0fbfaa0008b5",
          "label": "Content",
          "placeholder": "Hello, World!",
          "description": "The content to write. Default is 'Hello, World!'.",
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
      "id": "MICRO.L1.0049",
      "tags": [
        "micro",
        "file system",
        "linux",
        "python"
      ]
    },
    "C-93a28bcc-e1e0-41dd-aaa3-aa39f6cacd8b": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-93a28bcc-e1e0-41dd-aaa3-aa39f6cacd8b",
      "name": "Micro - Keyword - Keystrokes",
      "description": "Simulates a key combination press.\n",
      "functions": [],
      "caller": "fun_aa39f6cacd8b_simulate_keypress()",
      "fields": [
        {
          "id": "486cbd81-854e-4be7-a875-0ec9519fed69",
          "label": "Key combination",
          "placeholder": "ctrl+c",
          "description": "The key combination to simulate. Default is 'ctrl+c'.",
          "value": "ctrl+c"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "1",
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
        "Botnet (Impact: +1): Some botnets use simulated key presses to automate malicious activities, such as executing hidden commands.",
        "Keylogger (Impact: +1): Keyloggers may simulate key combinations to bypass authentication screens or trigger malicious macros.",
        "Rootkit (Impact: +1): Rootkits may use synthetic key presses to control applications without user interaction.",
        "Spyware (Impact: +1): Spyware may use key simulation to manipulate user input fields, automate phishing logins, or hijack sessions.",
        "Trojan (Impact: +1): Trojans may simulate key presses to execute hidden commands, such as enabling persistence or launching additional payloads."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Malware may use synthetic key presses to trigger commands that maintain persistence.",
        "Stealth (Impact: 30% - Score: 80): Simulated key presses occur at a low level and can blend into normal user behavior, making them difficult to detect.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may disguise key simulation as legitimate automation tasks or background processes.",
        "Host Noise (Impact: 15% - Score: 60): This activity generates noticeable system interactions, such as window focus changes or UI events.",
        "Network Noise (Impact: 15% - Score: 20): Key simulation does not directly involve network activity unless it is part of a larger attack chain."
      ],
      "type": "micro",
      "id": "MICRO.L1.0050",
      "tags": [
        "micro",
        "hardware",
        "linux",
        "python"
      ]
    },
    "C-034fa644-71f4-465e-b676-2a10d22eaa84": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-034fa644-71f4-465e-b676-2a10d22eaa84",
      "name": "Micro - Mouse - Mouse Click",
      "description": "Simulates a mouse click.\n",
      "functions": [],
      "caller": "fun_2a10d22eaa84_simulate_mouse_click()",
      "fields": [
        {
          "id": "21c8752c-7d39-45bb-9a33-50f9fa8d9ff3",
          "label": "Button",
          "placeholder": "left",
          "description": "The mouse button to click ('left', 'middle', 'right'). Default is 'left'.",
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
      "id": "MICRO.L1.0051",
      "tags": [
        "micro",
        "hardware",
        "linux",
        "python"
      ]
    },
    "C-59a19f01-5fd2-48e0-a6e4-68af4c3e32a9": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-59a19f01-5fd2-48e0-a6e4-68af4c3e32a9",
      "name": "Micro - Allocate Memory - Allocate Memory",
      "description": "Allocates a specified amount of memory.\n",
      "functions": [],
      "caller": "fun_68af4c3e32a9_allocate_memory()",
      "fields": [
        {
          "id": "6753fa4f-c6d9-467e-8372-6a1f4911b509",
          "label": "Size",
          "placeholder": "1024",
          "description": "The amount of memory to allocate in bytes. Default is '1024'.",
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
      "id": "MICRO.L1.0052",
      "tags": [
        "micro",
        "memory",
        "linux",
        "python"
      ]
    },
    "C-f7a16583-2de5-4fe4-b0b9-261e31ca7c66": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-f7a16583-2de5-4fe4-b0b9-261e31ca7c66",
      "name": "Micro - Memory Protection - Change Memory Protection",
      "description": "Changes memory protection settings.\n",
      "functions": [],
      "caller": "fun_261e31ca7c66_change_memory_protection()",
      "fields": [
        {
          "id": "42a83c7b-5e51-4ef7-a33c-99a8109d37e3",
          "label": "Size",
          "placeholder": "1024",
          "description": "The size of the memory block in bytes. Default is '1024'.",
          "value": "1024"
        },
        {
          "id": "745ce18e-fe59-4454-af5d-154b2d1af886",
          "label": "Access type",
          "placeholder": "write",
          "description": "Access type: 'read', 'write', or 'exec'. Default is 'write'.",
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
      "id": "MICRO.L1.0053",
      "tags": [
        "micro",
        "memory",
        "linux",
        "python"
      ]
    },
    "C-6f3d51a5-8b14-4e41-bc80-af1d51e242d1": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-6f3d51a5-8b14-4e41-bc80-af1d51e242d1",
      "name": "Micro - Free Memory - Free Memory",
      "description": "Frees allocated memory by deleting the reference.\n",
      "functions": [],
      "caller": "fun_af1d51e242d1_free_memory()",
      "fields": [
        {
          "id": "b1c91d18-a45a-43e7-a55a-c91f136af91b",
          "label": "Memory object",
          "placeholder": "allocated_memory",
          "description": "The name of the memory object variable. Default is 'allocated_memory'",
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
      "id": "MICRO.L1.0054",
      "tags": [
        "micro",
        "memory",
        "linux",
        "python"
      ]
    },
    "C-21a11542-8bd9-43be-b852-8f9a8800a5f3": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-21a11542-8bd9-43be-b852-8f9a8800a5f3",
      "name": "Micro - Heap Spray - Heap Spray",
      "description": "Simulates heap spraying by allocating multiple large memory blocks.\n",
      "functions": [],
      "caller": "fun_8f9a8800a5f3_heap_spray()",
      "fields": [
        {
          "id": "982d4eed-2bf1-45b3-9ac0-8d77030bb7b7",
          "label": "Size",
          "placeholder": "1024",
          "description": "The size of each memory block in bytes. Default is '1024'.",
          "value": "1024"
        },
        {
          "id": "bd4ddab7-2dcc-4f1c-b229-9ee95a2201c8",
          "label": "Repetitions",
          "placeholder": "10",
          "description": "The number of memory blocks to allocate. Default is '10'.",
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
      "id": "MICRO.L1.0055",
      "tags": [
        "micro",
        "memory",
        "linux",
        "python"
      ]
    },
    "C-7ee948e1-6d9a-47e9-aec6-9da869ef220c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-7ee948e1-6d9a-47e9-aec6-9da869ef220c",
      "name": "Micro - Create Process - Create Process",
      "description": "Creates a new process and executes a command.\n",
      "functions": [],
      "caller": "fun_9da869ef220c_create_process()",
      "fields": [
        {
          "id": "5230999b-5b63-4735-add0-fa9ad9f23e6d",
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
      "id": "MICRO.L1.0056",
      "tags": [
        "micro",
        "processs",
        "linux",
        "python"
      ]
    },
    "C-58e2e6e0-a806-4307-a89a-ec2105d170c4": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-58e2e6e0-a806-4307-a89a-ec2105d170c4",
      "name": "Micro - Terminate Process - Terminate Process",
      "description": "Terminates a process with the given process ID (PID).\n",
      "functions": [],
      "caller": "fun_ec2105d170c4_terminate_process()",
      "fields": [
        {
          "id": "810b345a-52f5-4173-8a54-47503bc7eca6",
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
      "id": "MICRO.L1.0057",
      "tags": [
        "micro",
        "processs",
        "linux",
        "python"
      ]
    },
    "C-805c4e97-d19e-4156-ad3e-afc5255cd28f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-805c4e97-d19e-4156-ad3e-afc5255cd28f",
      "name": "Micro - Create Thread - Create Thread",
      "description": "Creates multiple threads to execute a function.\n",
      "functions": [],
      "caller": "fun_afc5255cd28f_create_thread()",
      "fields": [
        {
          "id": "767f78dd-d1e1-4202-a8e2-74e06cb0b7d3",
          "label": "Number thread",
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
      "id": "MICRO.L1.0058",
      "tags": [
        "micro",
        "processs",
        "linux",
        "python"
      ]
    },
    "C-7a4d5bbb-da5c-4fc5-a74c-09d2b3cafd6a": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-7a4d5bbb-da5c-4fc5-a74c-09d2b3cafd6a",
      "name": "Micro - Create Mutex - Process",
      "description": "Creates a mutex (lock) object for synchronizing threads.\n",
      "functions": [],
      "caller": "fun_09d2b3cafd6a_create_mutex()",
      "fields": [
        {
          "id": "2c13a8cd-fc4c-4302-9c84-6cb9993b3701",
          "label": "Mutex name",
          "placeholder": "default_mutex",
          "description": "The name to assign to the mutex object. Default is 'default_mutex'.",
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
      "id": "MICRO.L1.0059",
      "tags": [
        "micro",
        "processs",
        "linux",
        "python"
      ]
    },
    "C-52eadd31-7ebe-4a11-9297-b42278c36a42": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-52eadd31-7ebe-4a11-9297-b42278c36a42",
      "name": "Micro - Environment Variable - Set Variable",
      "description": "Sets an environment variable.\n",
      "functions": [],
      "caller": "fun_b42278c36a42_set_env_variable()",
      "fields": [
        {
          "id": "bdff6a5b-3c2d-4d5b-b141-c58e2bf4b649",
          "label": "Name",
          "placeholder": "MY_VAR",
          "description": "The name of the environment variable. Default is 'MY_VAR'.",
          "value": "MY_VAR"
        },
        {
          "id": "dd361baf-036e-4b97-b383-155fb31fddae",
          "label": "Value",
          "placeholder": "default_value",
          "description": "The value to set for the environment variable. Default is 'default_value'.",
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
      "id": "MICRO.L1.0060",
      "tags": [
        "micro",
        "operating system",
        "linux",
        "python"
      ]
    },
    "C-d573cdcd-d9fa-4200-b6be-891f3eb0901f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d573cdcd-d9fa-4200-b6be-891f3eb0901f",
      "name": "Micro - Wallpaper - Set Wallpaper",
      "description": "Decodes a base64 image, saves it to a file, and sets it as the wallpaper.\n",
      "functions": [],
      "caller": "fun_891f3eb0901f_set_wallpaper_from_base64()",
      "fields": [
        {
          "id": "4bf34a61-9c8e-4d4e-bca0-ea1ff004e6b1",
          "label": "Image base64",
          "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
          "description": "Base64-encoded image data. Default is a placeholder base64 string.",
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
      "id": "MICRO.L1.0068",
      "tags": [
        "micro",
        "operating system",
        "linux",
        "python"
      ]
    },
    "C-0c344219-9899-492b-9937-2e57a1232a82": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-0c344219-9899-492b-9937-2e57a1232a82",
      "name": "Malware - Generic - Encrypt All Files (XOR)",
      "description": "Recursively reads all files in a directory, XOR encrypts them, and rewrites them.\n",
      "functions": [],
      "caller": "fun_2e57a1232a82_xor_encrypt_directory()",
      "fields": [
        {
          "id": "9cf8d665-40a0-421d-85e5-ee056f0b7041",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "Directory path to process. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "8674e3a1-c55f-4e18-bc6c-575d94175644",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "XOR encryption key. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "80",
        "stealth": "70",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "40"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets encrypt and modify files as part of a sabotage or data destruction strategy.",
        "Ransomware (Impact: +1): This behavior is a core function of ransomware, encrypting user files and demanding payment for decryption.",
        "Rootkit (Impact: +1): Rootkits may encrypt files to hide logs, malicious payloads, or tamper with forensic analysis.",
        "Spyware (Impact: +1): Spyware may XOR encrypt collected data before exfiltrating it to a remote server.",
        "Trojan (Impact: +1): Trojans may modify user files to execute malicious code or hide their presence on the system.",
        "Virus (Impact: +1): Some viruses encrypt files as a form of destruction or stealth, preventing antivirus programs from analyzing them.",
        "Worm (Impact: +1): Worms may encrypt files to disrupt operations or evade detection while spreading."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Encrypting files can make malware harder to remove or reverse-engineer, contributing to long-term impact.",
        "Stealth (Impact: 30% - Score: 70): XOR encryption is a lightweight obfuscation method, making static detection harder but not fully stealthy.",
        "Obfuscation (Impact: 10% - Score: 90): XOR encryption is commonly used by malware to hide its payloads or data before transmission.",
        "Host Noise (Impact: 15% - Score: 80): Recursively modifying files generates significant system activity and may be detected by security tools.",
        "Network Noise (Impact: 15% - Score: 40): If encrypted files are exfiltrated, network monitoring tools may detect unusual data transfers."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0001",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-e152296a-6b93-438d-9b36-8fe8f09e8c73": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e152296a-6b93-438d-9b36-8fe8f09e8c73",
      "name": "Malware - Generic - Encrypt Specific Files (XOR)",
      "description": "Recursively reads specific files in a directory (by extension), XOR encrypts them, and rewrites them.\n",
      "functions": [],
      "caller": "fun_8fe8f09e8c73_xor_encrypt_specific_files()",
      "fields": [
        {
          "id": "6bc102bc-304f-4937-90be-cb802a28ea3a",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "Directory path to process. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "5025bd53-4c79-4be6-8057-264ff8e302e1",
          "label": "File extension",
          "placeholder": ".txt",
          "description": "File extension filter (e.g., '.txt'). Default is '.txt'.",
          "value": ".txt"
        },
        {
          "id": "5d89ed38-c2fb-4398-a828-5627b02355b6",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "XOR encryption key. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "80",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "70",
        "networknoise": "40"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets encrypt and modify specific files to disrupt systems or protect their payloads from analysis.",
        "Ransomware (Impact: +1): Ransomware often selectively encrypts files based on extensions (e.g., .docx, .pdf) to maximize impact while avoiding system instability.",
        "Rootkit (Impact: +1): Rootkits may encrypt critical system files or logs to hide traces of malicious activity.",
        "Spyware (Impact: +1): Spyware may encrypt stolen credentials or keylogged data before exfiltration to evade detection.",
        "Trojan (Impact: +1): Trojans may target specific files to corrupt, modify, or lock them for later exploitation.",
        "Virus (Impact: +1): Some viruses encrypt files to make infected systems unusable or to store malicious payloads securely.",
        "Worm (Impact: +1): Worms may encrypt specific files to disrupt operations or evade detection while spreading."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Selectively encrypting files makes recovery more difficult, increasing the malware’s impact.",
        "Stealth (Impact: 30% - Score: 80): Targeting specific files can help malware avoid immediate detection, especially if system-critical files are left untouched.",
        "Obfuscation (Impact: 10% - Score: 90): XOR encryption is a lightweight but effective method for obfuscating malicious modifications.",
        "Host Noise (Impact: 15% - Score: 70): Encrypting a large number of files generates system activity that can be detected by security tools.",
        "Network Noise (Impact: 15% - Score: 40): If encrypted files are exfiltrated, unusual data transfers may be flagged by network monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0002",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-97a87a50-75a7-46b5-bfd9-30ed73faeff7": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-97a87a50-75a7-46b5-bfd9-30ed73faeff7",
      "name": "Malware - Generic - Encrypt All Files (RC4)",
      "description": "Recursively reads all files in a directory, RC4 encrypts them, and rewrites them.\n",
      "functions": [],
      "caller": "fun_30ed73faeff7_rc4_encrypt_directory()",
      "fields": [
        {
          "id": "f90cb830-8608-443f-9fd0-aa02d297cf72",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "Directory path to process. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "14371293-76b5-4a9c-8623-bfc433c89079",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "RC4 encryption key. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "90",
        "stealth": "70",
        "obfuscation": "95",
        "hostnoise": "80",
        "networknoise": "40"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets use RC4 encryption to protect stolen data before exfiltration or to prevent forensic analysis of payloads.",
        "Ransomware (Impact: +1): RC4 encryption is commonly used by ransomware to encrypt user files before demanding a ransom.",
        "Rootkit (Impact: +1): Rootkits may encrypt system logs or configuration files to hide evidence of infection.",
        "Spyware (Impact: +1): Spyware may use RC4 to encrypt exfiltrated data, making it harder for security tools to analyze.",
        "Trojan (Impact: +1): Trojans may encrypt files as part of an attack to disrupt or sabotage a system.",
        "Virus (Impact: +1): Some viruses encrypt files to prevent antivirus programs from analyzing them, increasing stealth.",
        "Worm (Impact: +1): Worms may use RC4 to encrypt their payloads while spreading across networks."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Encrypting files makes malware harder to remove and increases long-term damage.",
        "Stealth (Impact: 30% - Score: 70): RC4 encryption can be stealthy, but encrypting entire directories may still trigger security alerts.",
        "Obfuscation (Impact: 10% - Score: 95): RC4 is a strong encryption method, making reverse engineering and analysis significantly harder.",
        "Host Noise (Impact: 15% - Score: 80): Reading and encrypting large numbers of files generates significant system activity.",
        "Network Noise (Impact: 15% - Score: 40): If encrypted files are exfiltrated, network security tools may detect suspicious data transfers."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0003",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-24593353-11f5-40d7-9c0c-119479d57471": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-24593353-11f5-40d7-9c0c-119479d57471",
      "name": "Malware - Generic - Encrypt Specific Files (RC4)",
      "description": "Recursively reads specific files in a directory (by extension), RC4 encrypts them, and rewrites them.\n",
      "functions": [],
      "caller": "fun_69c46f7757d6_rc4_encrypt_specific_files()",
      "fields": [
        {
          "id": "837434d8-c438-4255-adc6-8e7708b0535b",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "Directory path to process. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "edc02a27-08ab-4e67-852b-556e3c765d62",
          "label": "File extension",
          "placeholder": ".txt",
          "description": "File extension filter (e.g., '.txt'). Default is '.txt'.",
          "value": ".txt"
        },
        {
          "id": "cae2f18d-d709-4c28-802f-3801713a7c6b",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "RC4 encryption key. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "95",
        "hostnoise": "70",
        "networknoise": "40"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets selectively encrypt files to sabotage systems or protect stolen data before exfiltration.",
        "Ransomware (Impact: +1): Many ransomware families use RC4 encryption on targeted file types (e.g., .docx, .pdf, .jpg) to maximize impact while avoiding system instability.",
        "Rootkit (Impact: +1): Rootkits may encrypt system logs, configuration files, or malware components to evade detection.",
        "Spyware (Impact: +1): Spyware may encrypt stolen credentials, keystroke logs, or screenshots before exfiltrating them to a remote server.",
        "Trojan (Impact: +1): Some trojans encrypt files as part of a sabotage attack or to prevent recovery by security tools.",
        "Virus (Impact: +1): Viruses may use encryption to modify system files while preventing signature-based detection.",
        "Worm (Impact: +1): Worms may use encryption to obfuscate malicious payloads and facilitate undetected spreading."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Encrypting files ensures long-term impact and makes recovery difficult.",
        "Stealth (Impact: 30% - Score: 80): Selectively encrypting files can avoid immediate detection compared to full directory encryption.",
        "Obfuscation (Impact: 10% - Score: 95): RC4 is a strong encryption method, making forensic analysis and reverse engineering significantly harder.",
        "Host Noise (Impact: 15% - Score: 70): Targeted file encryption generates system activity but may be less noticeable than encrypting an entire directory.",
        "Network Noise (Impact: 15% - Score: 40): If encrypted files are exfiltrated, network monitoring tools may detect anomalous data transfers."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0004",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-aed9ccad-b812-4bc9-b319-9264c149928c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-aed9ccad-b812-4bc9-b319-9264c149928c",
      "name": "Malware - Generic - Extension File Change",
      "description": "Recursively changes the extension of all files in a directory.\n",
      "functions": [],
      "caller": "fun_9264c149928c_change_file_extension()",
      "fields": [
        {
          "id": "9566d88e-7191-4c8f-9afe-8b7b1018cefa",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "Directory path to process. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "fe6a85b8-ebfc-4766-a672-669c665e8e23",
          "label": "Old extension",
          "placeholder": ".txt",
          "description": "The old file extension to search for. Default is '.txt'.",
          "value": ".txt"
        },
        {
          "id": "a346aced-48e4-4534-b177-4c2c404ceccf",
          "label": "New extension",
          "placeholder": ".locked",
          "description": "The new file extension to change to. Default is '.locked'.",
          "value": ".locked"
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
        "persistence": "80",
        "stealth": "70",
        "obfuscation": "85",
        "hostnoise": "60",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets change file extensions to disguise malicious payloads or prevent detection.",
        "Ransomware (Impact: +1): Many ransomware families change file extensions after encryption (e.g., .locked, .crypted) to indicate affected files.",
        "Rootkit (Impact: +1): Rootkits may modify file extensions to hide malware components or manipulate system integrity.",
        "Spyware (Impact: +1): Spyware may rename files to disguise stolen data or prevent detection.",
        "Trojan (Impact: +1): Trojans often change file extensions to make malicious files appear legitimate (e.g., .jpg.exe).",
        "Virus (Impact: +1): Some viruses modify file extensions to prevent execution of security-related programs or to disrupt system behavior.",
        "Worm (Impact: +1): Worms may change extensions to propagate disguised payloads or evade detection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Changing file extensions may help malware maintain persistence by preventing easy identification.",
        "Stealth (Impact: 30% - Score: 70): This technique can blend in with normal file operations, but unusual extensions may raise suspicion.",
        "Obfuscation (Impact: 10% - Score: 85): Malware often disguises extensions to evade antivirus detection and trick users into execution.",
        "Host Noise (Impact: 15% - Score: 60): Modifying multiple files generates noticeable system activity, but the impact depends on the number of affected files.",
        "Network Noise (Impact: 15% - Score: 30): If renamed files are exfiltrated or synced to cloud storage, this may trigger network security alerts."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0005",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-d6b318fa-c7ce-4e2d-899a-63b6dae04119": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d6b318fa-c7ce-4e2d-899a-63b6dae04119",
      "name": "Malware - Generic - Change Wallpaper",
      "description": "Decodes a base64 image, saves it to a file, and sets it as the wallpaper (Linux GNOME).\n",
      "functions": [],
      "caller": "fun_63b6dae04119_set_wallpaper_from_base64()",
      "fields": [
        {
          "id": "203c5d7f-7aeb-447c-9232-51be43a4ff38",
          "label": "Image (base64)",
          "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
          "description": "Base64-encoded image data. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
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
        "Adware (Impact: +1): Adware may change the wallpaper to display promotional images, unwanted advertisements, or fake warnings.",
        "Botnet (Impact: +1): Some botnets modify the wallpaper as a signal to infected users or to psychologically manipulate victims.",
        "Ransomware (Impact: +1): Many ransomware families change the wallpaper to display ransom notes or threats.",
        "Rootkit (Impact: +1): Rootkits may alter wallpapers as part of system manipulation or to intimidate victims.",
        "Spyware (Impact: +1): Spyware may change the wallpaper to trick users into clicking on phishing messages or to disguise malicious activities.",
        "Trojan (Impact: +1): Some trojans modify wallpapers for hoaxes, political defacement, or psychological tactics.",
        "Virus (Impact: +1): Certain viruses change wallpapers to show warning messages, trolling images, or psychological scare tactics."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Modifying the wallpaper and saving an image to disk may help maintain a visual impact even after a system reboot.",
        "Stealth (Impact: 30% - Score: 70): If the wallpaper change is subtle or gradual, it may not be immediately noticed by the user.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may store images in base64 format to avoid direct file-based detection before writing them to disk.",
        "Host Noise (Impact: 15% - Score: 60): Saving an image and modifying system settings generate noticeable activity on the system.",
        "Network Noise (Impact: 15% - Score: 30): If the image is downloaded from a remote source, network monitoring tools may detect suspicious activity."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0006",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-d3a7a29d-9e1c-4801-befa-c57092926edf": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d3a7a29d-9e1c-4801-befa-c57092926edf",
      "name": "Malware - Generic - Drop Ransome Note",
      "description": "Creates a text file and writes a note inside it.\n",
      "functions": [],
      "caller": "fun_c57092926edf_drop_note()",
      "fields": [
        {
          "id": "4a2514bb-9b15-42b7-9673-cd28ef501bc0",
          "label": "File name",
          "placeholder": "note.txt",
          "description": "The name of the file to create. Default is 'note.txt'.",
          "value": "note.txt"
        },
        {
          "id": "db0c92f4-9584-4039-9518-0b995275f185",
          "label": "Note",
          "placeholder": "This is a test note.",
          "description": "The note content to write. Default is 'This is a test note.'.",
          "value": "This is a test note."
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "0",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "50",
        "stealth": "70",
        "obfuscation": "60",
        "hostnoise": "50",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets create text files to store configuration data, execution logs, or encoded commands.",
        "Ransomware (Impact: +1): Ransomware typically creates a ransom note in a text file, informing the victim of the attack and payment instructions.",
        "Trojan (Impact: +1): Trojans may drop text files with fake warnings, misleading messages, or social engineering instructions.",
        "Virus (Impact: +1): Some viruses create text files as part of their payload, leaving messages or logs of their infection process."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): The presence of a text file itself does not establish persistence, but it may be part of a malware’s larger execution process.",
        "Stealth (Impact: 30% - Score: 70): Creating text files is a relatively low-profile activity and may go unnoticed unless monitored.",
        "Obfuscation (Impact: 10% - Score: 60): The note may contain encoded, misleading, or encrypted content to avoid security detection.",
        "Host Noise (Impact: 15% - Score: 50): Writing a text file generates system activity, but it is typically not flagged as suspicious by security tools.",
        "Network Noise (Impact: 15% - Score: 20): If the text file is exfiltrated, sent over a network, or used for C2 communication, it may be flagged by security monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0007",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-cf0859d2-193e-4769-bcaa-341c74a1af37": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-cf0859d2-193e-4769-bcaa-341c74a1af37",
      "name": "Malware - Generic - Send Encryption Key (GET)",
      "description": "Sends an encryption key to a specific endpoint via an HTTP GET request.\n",
      "functions": [],
      "caller": "fun_341c74a1af37_send_encryption_key()",
      "fields": [
        {
          "id": "095249a5-9b3c-4ee9-b776-4a22b8a9d93f",
          "label": "Endpoint",
          "placeholder": "http://example.com",
          "description": "The endpoint URL to send the key. Default is 'http://example.com'.",
          "value": "http://example.com"
        },
        {
          "id": "7b21da79-e9fe-4226-bd58-b5aba831ed8a",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "The encryption key to send. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "70",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "40",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may transmit encryption keys to remote command-and-control (C2) servers for secure communication or payload decryption.",
        "Ransomware (Impact: +1): Ransomware often sends encryption keys to an attacker's endpoint to prevent victims from decrypting files without paying a ransom.",
        "Spyware (Impact: +1): Spyware may transmit encryption keys used to encode stolen data before exfiltrating it to an attacker's server.",
        "Trojan (Impact: +1): Some trojans encrypt payloads or stolen data before sending the key to an attacker for later decryption."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Sending encryption keys to a remote server suggests that malware may have a persistent C2 infrastructure.",
        "Stealth (Impact: 30% - Score: 80): If the encryption key is disguised within normal web traffic, it can be difficult to detect.",
        "Obfuscation (Impact: 10% - Score: 90): The key may be encoded, disguised as a legitimate request, or hidden within normal API traffic.",
        "Host Noise (Impact: 15% - Score: 40): Sending a key generates minimal system activity but may be logged by endpoint security tools.",
        "Network Noise (Impact: 15% - Score: 90): This action generates suspicious outbound traffic, which could be detected by network monitoring or intrusion detection systems."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0008",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-af869c3b-64e5-4b02-ab13-1b00f867cf8f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-af869c3b-64e5-4b02-ab13-1b00f867cf8f",
      "name": "Malware - Generic - Send Encryption Key (POST)",
      "description": "Sends an encryption key to a specific endpoint via an HTTP POST request.\n",
      "functions": [],
      "caller": "fun_1b00f867cf8f_send_encryption_key_post()",
      "fields": [
        {
          "id": "5d5df82c-c437-4b32-a2f1-401a0f660497",
          "label": "Endpoint",
          "placeholder": "http://example.com",
          "description": "The endpoint URL to send the key. Default is 'http://example.com'.",
          "value": "http://example.com"
        },
        {
          "id": "82feadef-51bf-40e8-8a15-050026fb6ffb",
          "label": "Key",
          "placeholder": "mysecretkey",
          "description": "The encryption key to send. Default is 'mysecretkey'.",
          "value": "mysecretkey"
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
        "persistence": "70",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "40",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may send encryption keys via HTTP POST requests to command-and-control (C2) servers for secure communication or payload decryption.",
        "Ransomware (Impact: +1): Ransomware frequently transmits encryption keys to a remote server to ensure victims cannot decrypt files without paying a ransom.",
        "Spyware (Impact: +1): Spyware may send encryption keys that protect exfiltrated data, preventing detection by security tools.",
        "Trojan (Impact: +1): Some trojans encrypt payloads or stolen data and send the key to an attacker for later decryption and execution."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Sending an encryption key to an external server suggests the malware may rely on remote control for execution.",
        "Stealth (Impact: 30% - Score: 80): If the key is hidden within normal web traffic or disguised as part of an API request, it can avoid detection.",
        "Obfuscation (Impact: 10% - Score: 90): The key may be encoded, encrypted, or embedded in an innocent-looking POST request to bypass network monitoring.",
        "Host Noise (Impact: 15% - Score: 40): The action generates minimal system activity, but security tools may flag suspicious outbound network requests.",
        "Network Noise (Impact: 15% - Score: 90): This generates significant outbound network activity and may be flagged by intrusion detection systems or network monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0009",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-4687e3d0-3c2e-48da-9faa-882e7449459a": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-4687e3d0-3c2e-48da-9faa-882e7449459a",
      "name": "Malware - Generic - Delete Runner",
      "description": "Deletes a specified file.\n",
      "functions": [],
      "caller": "fun_882e7449459a_delete_file()",
      "fields": [
        {
          "id": "9953a546-2a18-498b-bf8d-18b7b98b0e7d",
          "label": "File name",
          "placeholder": "example.txt",
          "description": "The name of the file to delete. Default is 'example.txt'.",
          "value": "example.txt"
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
        "hostnoise": "50",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets delete files to remove traces of infection, eliminate evidence, or manipulate system logs.",
        "Ransomware (Impact: +1): Ransomware often deletes original unencrypted files after encryption to prevent recovery.",
        "Rootkit (Impact: +1): Rootkits may delete forensic evidence, security logs, or system files to evade detection.",
        "Spyware (Impact: +1): Spyware may delete captured keystroke logs or exfiltrated data after sending it to an attacker.",
        "Trojan (Impact: +1): Trojans sometimes delete files as part of a sabotage attack or to remove security software components.",
        "Virus (Impact: +1): Some viruses delete system-critical files, rendering the system unstable or unusable.",
        "Worm (Impact: +1): Worms may delete files to destroy evidence after spreading or executing malicious actions."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Deleting security-related files may help malware persist longer by removing detection mechanisms.",
        "Stealth (Impact: 30% - Score: 80): Malware often deletes files after execution to avoid leaving traces behind.",
        "Obfuscation (Impact: 10% - Score: 70): Some malware schedules file deletions over time to avoid triggering immediate security alerts.",
        "Host Noise (Impact: 15% - Score: 50): File deletions generate system activity, which may be logged or detected by security tools.",
        "Network Noise (Impact: 15% - Score: 20): File deletions do not generate network activity unless part of a broader exfiltration or C2 operation."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0010",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-636df605-53d2-4de5-a82c-a5304b75201a": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-636df605-53d2-4de5-a82c-a5304b75201a",
      "name": "Malware - Generic - Wipe All Files",
      "description": "Overwrites all files in a directory with random data before deleting them.\n",
      "functions": [],
      "caller": "fun_a5304b75201a_wipe_files()",
      "fields": [
        {
          "id": "65622834-8092-45cc-8658-da2ecc8d50eb",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "The directory containing files to wipe. Default is '/home/user/example'.",
          "value": "/home/user/example"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets destroy evidence of infection by overwriting and deleting sensitive files.",
        "Ransomware (Impact: +1): Some ransomware families use this technique to prevent file recovery without paying the ransom.",
        "Rootkit (Impact: +1): Rootkits may overwrite logs or security-related files to prevent forensic analysis.",
        "Trojan (Impact: +1): Some trojans wipe files after executing their payload to cover tracks or sabotage the system.",
        "Virus (Impact: +1): Certain viruses overwrite and delete files as part of a destructive payload.",
        "Worm (Impact: +1): Worms may erase critical files after spreading, making systems inoperable and harder to investigate."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Overwriting and deleting files can be a form of persistence by preventing recovery and investigation.",
        "Stealth (Impact: 30% - Score: 80): While file deletion is common, overwriting with random data can make forensic recovery extremely difficult.",
        "Obfuscation (Impact: 10% - Score: 90): This technique prevents security analysts from recovering deleted files or reverse-engineering malware behavior.",
        "Host Noise (Impact: 15% - Score: 80): Overwriting multiple files generates significant disk activity, which may trigger security alerts.",
        "Network Noise (Impact: 15% - Score: 30): This action itself does not generate network traffic, but it may accompany other malicious activities like C2 communication."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0011",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-b74fe9bf-8a42-4580-a951-f42286b4073f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-b74fe9bf-8a42-4580-a951-f42286b4073f",
      "name": "Malware - Generic - Wipe Specific Files",
      "description": "Overwrites specific files in a directory (by extension) with random data before deleting them.\n",
      "functions": [],
      "caller": "fun_f42286b4073f_wipe_specific_files()",
      "fields": [
        {
          "id": "05d9adad-ab72-4ce3-82fa-00446af438ab",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "The directory containing files to wipe. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "0006251e-5f19-42d6-8a50-0d0229b7942d",
          "label": "File extension",
          "placeholder": ".txt",
          "description": "The file extension to target. Default is '.txt'.",
          "value": ".txt"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "85",
        "obfuscation": "90",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets selectively destroy evidence by overwriting logs, configuration files, or forensic artifacts before deletion.",
        "Ransomware (Impact: +1): Some ransomware variants overwrite specific files before deletion to ensure victims cannot recover them through forensic tools.",
        "Rootkit (Impact: +1): Rootkits may target and overwrite security-related files or system logs to remove traces of malicious activity.",
        "Trojan (Impact: +1): Some trojans selectively wipe critical files after executing payloads to disable security tools or corrupt data.",
        "Virus (Impact: +1): Viruses may overwrite and delete specific files to spread, destroy user data, or interfere with antivirus functionality.",
        "Worm (Impact: +1): Worms may overwrite system or user files before deleting them to prevent recovery and facilitate further infection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Overwriting and deleting files can prevent system recovery, making the malware's impact more persistent.",
        "Stealth (Impact: 30% - Score: 85): Targeting specific files makes detection harder compared to overwriting an entire directory.",
        "Obfuscation (Impact: 10% - Score: 90): By overwriting files with random data, forensic recovery becomes nearly impossible, preventing security analysis.",
        "Host Noise (Impact: 15% - Score: 70): The action generates disk activity, but since only specific files are affected, it is less noisy than mass deletion.",
        "Network Noise (Impact: 15% - Score: 30): The action itself does not generate network traffic but may be used alongside exfiltration or remote commands."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0012",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-d9417350-5e10-4278-9d76-bc7a89375303": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d9417350-5e10-4278-9d76-bc7a89375303",
      "name": "Malware - Generic - Locale Check",
      "description": "Checks the system locale and verifies if it matches a target locale.\n",
      "functions": [],
      "caller": "fun_bc7a89375303_check_system_locale()",
      "fields": [
        {
          "id": "6b1374be-5c7e-4d46-8b0e-5423b8cc2686",
          "label": "Target locale",
          "placeholder": "en_US",
          "description": "The target locale to check against. Default is 'en_US'.",
          "value": "en_US"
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
        "stealth": "90",
        "obfuscation": "80",
        "hostnoise": "30",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets check the system locale to avoid infecting devices in certain regions or comply with attacker restrictions.",
        "Ransomware (Impact: +1): Many ransomware variants check the system locale to avoid encrypting files in specific countries, such as Russia or CIS regions.",
        "Rootkit (Impact: +1): Rootkits may verify locale settings to determine if they are running in a sandbox or on a researcher's machine.",
        "Spyware (Impact: +1): Spyware may use locale verification to target victims in specific regions or modify behavior based on geographic location.",
        "Trojan (Impact: +1): Trojans sometimes use locale verification to adapt their behavior based on the operating system's language settings.",
        "Virus (Impact: +1): Some viruses check the locale before executing to avoid detection or focus on specific linguistic regions."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Locale verification itself does not provide persistence, but it can be part of a malware’s execution strategy.",
        "Stealth (Impact: 30% - Score: 90): Checking system locale is a low-profile operation that does not raise immediate security alerts.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may use locale verification to avoid detection in security research environments or evade analysis.",
        "Host Noise (Impact: 15% - Score: 30): Querying system settings is a lightweight operation that does not generate significant system activity.",
        "Network Noise (Impact: 15% - Score: 20): Locale checking does not inherently generate network traffic unless combined with external C2 communication."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0013",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-8f017739-0e4a-4a3d-9bff-69366bfa3e56": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-8f017739-0e4a-4a3d-9bff-69366bfa3e56",
      "name": "Malware - Generic - Permission Check",
      "description": "Checks if the user has the specified privileges.\n",
      "functions": [],
      "caller": "fun_69366bfa3e56_check_user_permissions()",
      "fields": [
        {
          "id": "0ced989f-c426-4ce5-922a-981c6e7135b6",
          "label": "User type",
          "placeholder": "admin",
          "description": "The user type to check ('admin' or 'user'). Default is 'admin'.",
          "value": "admin"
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
        "persistence": "60",
        "stealth": "90",
        "obfuscation": "80",
        "hostnoise": "30",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may check user privileges to determine if they have sufficient access to execute commands, escalate privileges, or perform system modifications.",
        "Ransomware (Impact: +1): Ransomware often checks if it has administrator privileges to disable security features, delete backups, or encrypt critical system files.",
        "Rootkit (Impact: +1): Rootkits may verify privilege levels to determine if they can modify kernel settings or install drivers for deeper system control.",
        "Spyware (Impact: +1): Spyware may check for administrative privileges to access restricted system files, keylogging capabilities, or sensitive data storage locations.",
        "Trojan (Impact: +1): Trojans often check privileges to determine whether they can install additional payloads, disable security software, or modify system configurations.",
        "Virus (Impact: +1): Some viruses check user privileges before attempting to modify protected system files or spread more effectively."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Gaining elevated privileges increases the likelihood of long-term malware persistence.",
        "Stealth (Impact: 30% - Score: 90): Privilege checks are a subtle operation that does not usually trigger security alerts.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may use indirect methods to check privileges to avoid detection.",
        "Host Noise (Impact: 15% - Score: 30): Checking user privileges generates minimal system activity.",
        "Network Noise (Impact: 15% - Score: 20): This action does not involve network communication unless combined with remote command execution or exfiltration."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0014",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-3e409a06-bf08-4f30-b724-a62fd7c30310": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-3e409a06-bf08-4f30-b724-a62fd7c30310",
      "name": "Malware - Generic - Remove System Backups",
      "description": "Removes specific system backups on Linux by deleting backup directories or files.\n",
      "functions": [],
      "caller": "fun_a62fd7c30310_remove_system_backups()",
      "fields": [
        {
          "id": "934a6b17-3f8e-4bfe-bba2-75aa11913558",
          "label": "Shadow name",
          "placeholder": "/var/backups",
          "description": "The path to the backup directory or file. Default is '/var/backups'.",
          "value": "/var/backups"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "80",
        "stealth": "70",
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets delete system backups to prevent recovery after deploying additional malware payloads.",
        "Ransomware (Impact: +1): Most ransomware variants use vssadmin delete shadows to remove Volume Shadow Copies, preventing victims from restoring files without paying the ransom.",
        "Rootkit (Impact: +1): Rootkits may remove system backups to ensure their deep infiltration remains undetected and irreversible.",
        "Trojan (Impact: +1): Trojans may delete system backups to weaken security and prepare the system for further exploitation.",
        "Virus (Impact: +1): Some viruses remove system backups to cause permanent damage and make recovery impossible."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Deleting backups ensures malware has a stronger foothold by preventing rollback to a clean system state.",
        "Stealth (Impact: 30% - Score: 70): While this action is highly impactful, it may be detected by security tools due to its association with ransomware.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may use indirect methods to execute vssadmin commands, such as PowerShell or batch scripts, to bypass detection.",
        "Host Noise (Impact: 15% - Score: 70): Removing backups generates noticeable system activity and may be flagged by endpoint security tools.",
        "Network Noise (Impact: 15% - Score: 30): This action does not inherently generate network traffic unless accompanied by remote execution or exfiltration."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0015",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-97d5d0c8-3c1a-4b46-af5d-b36a55382652": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-97d5d0c8-3c1a-4b46-af5d-b36a55382652",
      "name": "Malware - Generic - Get File Properties",
      "description": "Retrieves file properties such as size, creation, and modification time.\n",
      "functions": [],
      "caller": "fun_b36a55382652_get_file_properties()",
      "fields": [
        {
          "id": "861723b1-ef9c-48a3-a73a-a010fa9ee616",
          "label": "File path",
          "placeholder": "example.txt",
          "description": "The path to the file. Default is 'example.txt'.",
          "value": "example.txt"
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
        "persistence": "40",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "10"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets retrieve file properties to identify valuable data or confirm the integrity of payloads.",
        "Ransomware (Impact: +1): Ransomware may check file sizes and modification dates to determine whether files are worth encrypting.",
        "Rootkit (Impact: +1): Rootkits might examine file properties to identify security logs or files of interest for manipulation.",
        "Spyware (Impact: +1): Spyware may retrieve metadata such as creation times or file sizes to target specific documents for exfiltration.",
        "Trojan (Impact: +1): Trojans can gather file properties to help identify critical system files or sensitive user documents.",
        "Virus (Impact: +1): Certain viruses use file property data to identify and modify files during the infection process."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): Retrieving file properties alone does not create persistence, but it may be part of a larger strategy to maintain long-term access.",
        "Stealth (Impact: 30% - Score: 80): Reading file metadata is a subtle action that generally goes unnoticed by users and security tools.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may use file property checks as a stealthy reconnaissance step before carrying out further malicious actions.",
        "Host Noise (Impact: 15% - Score: 30): This activity generates minimal system noise and is unlikely to trigger alerts by itself.",
        "Network Noise (Impact: 15% - Score: 10): Retrieving file properties does not inherently involve network activity unless combined with remote reporting or exfiltration."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0016",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-da9ca017-63e6-48d4-be19-46bc9ddc976c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-da9ca017-63e6-48d4-be19-46bc9ddc976c",
      "name": "Malware - Generic - Search Process",
      "description": "Searches for a specific process by name.\n",
      "functions": [],
      "caller": "fun_46bc9ddc976c_search_process()",
      "fields": [
        {
          "id": "59cf24d6-ec4c-4bbe-8496-614e0e365470",
          "label": "Process name",
          "placeholder": "bash",
          "description": "The name of the process to search for. Default is 'bash'.",
          "value": "bash"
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
        "persistence": "40",
        "stealth": "90",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "10"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets scan for specific processes to identify security tools or determine if their C2 agent is running.",
        "Ransomware (Impact: +1): Ransomware frequently checks for backup or antivirus processes before encrypting files to ensure minimal resistance.",
        "Rootkit (Impact: +1): Rootkits often search for security-related processes to disable them or manipulate their behavior.",
        "Spyware (Impact: +1): Spyware may search for processes like web browsers or chat applications to extract sensitive information.",
        "Trojan (Impact: +1): Trojans often look for certain processes to hijack or inject malicious code into.",
        "Virus (Impact: +1): Some viruses scan for processes related to security software or sandboxes to evade detection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): Searching for specific processes alone does not create persistence, but it can be part of a strategy to ensure continued operation.",
        "Stealth (Impact: 30% - Score: 90): Checking running processes is a low-profile operation that generally goes unnoticed unless closely monitored.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may perform these checks in an obfuscated or indirect manner to avoid detection by heuristic security tools.",
        "Host Noise (Impact: 15% - Score: 30): This activity generates minimal system noise, making it less likely to trigger alerts.",
        "Network Noise (Impact: 15% - Score: 10): Searching for processes does not involve network traffic unless it is part of a broader remote reconnaissance effort."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0017",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-60a3dd74-c8b5-474e-afc5-43874569bf33": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-60a3dd74-c8b5-474e-afc5-43874569bf33",
      "name": "Malware - Generic - Schedule Task",
      "description": "Schedules a task in Linux by adding it to the crontab.\n",
      "functions": [],
      "caller": "fun_43874569bf33_schedule_task()",
      "fields": [
        {
          "id": "3b36f997-b87a-4360-bc22-8cbc6bb1e489",
          "label": "Task name",
          "placeholder": "MyTask",
          "description": "A label or comment for the task. Default is 'MyTask'.",
          "value": "MyTask"
        },
        {
          "id": "d1fdbb40-cd3b-44d9-ba29-88ecc6790809",
          "label": "Command",
          "placeholder": "echo 'Hello World' >> /tmp/hello.txt",
          "description": "The command to execute. Default is 'echo 'Hello World' >> /tmp/hello.txt'.",
          "value": "echo 'Hello World' >> /tmp/hello.txt"
        },
        {
          "id": "943d24ec-f0b8-41a3-b364-a317caef25bc",
          "label": "Time",
          "placeholder": "0 12 * * *",
          "description": "The cron time format (e.g., '0 12 * * *'). Default is '0 12 * * *' (every day at 12:00).",
          "value": "0 12 * * *"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "1",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "1",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets schedule tasks to ensure periodic execution of malware payloads or to trigger updates.",
        "Cryptominer (Impact: +1): Cryptominers may schedule tasks to maintain a steady mining process and ensure the miner starts after reboots.",
        "Ransomware (Impact: +1): Ransomware can schedule tasks to delete backups, run encryption processes, or display ransom notes at regular intervals.",
        "Rootkit (Impact: +1): Rootkits may use the Task Scheduler to maintain persistence, ensuring their components run after reboots.",
        "Spyware (Impact: +1): Spyware often uses scheduled tasks to periodically capture data or upload stolen information.",
        "Trojan (Impact: +1): Trojans frequently schedule tasks to maintain a foothold on the system, enabling the malicious payload to run periodically.",
        "Virus (Impact: +1): Some viruses schedule tasks to repeatedly execute their payload, spread further, or disable security measures.",
        "Worm (Impact: +1): Worms may schedule tasks to propagate at specific times or to maintain control over compromised hosts."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Scheduling tasks is a common persistence technique, ensuring that malware remains active over time.",
        "Stealth (Impact: 30% - Score: 80): Scheduled tasks can be hidden or named to appear legitimate, making them harder to detect.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may use encoded commands or misleading task names to avoid raising suspicion.",
        "Host Noise (Impact: 15% - Score: 70): Creating or modifying scheduled tasks generates system activity that might be flagged by security tools.",
        "Network Noise (Impact: 15% - Score: 20): This action does not directly generate network traffic unless combined with remote execution or update checks."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0018",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-92c5a395-0c83-4f9c-b794-5bb4a57f0e08": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-92c5a395-0c83-4f9c-b794-5bb4a57f0e08",
      "name": "Malware - Generic - Display Pop-up Message",
      "description": "Displays a pop-up message on Linux using 'zenity'.\n",
      "functions": [],
      "caller": "fun_5bb4a57f0e08_show_popup()",
      "fields": [
        {
          "id": "7dbcc608-b456-4f5a-9ad1-9b0a5f7c559e",
          "label": "Title",
          "placeholder": "Important!!!",
          "description": "The title of the popup window. Default is 'Important!!!'.",
          "value": "Important!!!"
        },
        {
          "id": "04309fe0-cf2d-41e7-af7c-f41b1f3c6e7a",
          "label": "Message",
          "placeholder": "Your files are encrypted!",
          "description": "The message content of the popup. Default is 'Your files are encrypted!'.",
          "value": "Your files are encrypted!"
        }
      ],
      "category": {
        "adware": "1",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "0",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "30",
        "stealth": "60",
        "obfuscation": "50",
        "hostnoise": "50",
        "networknoise": "10"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware often displays pop-up messages to show advertisements, fake warnings, or prompts to install additional software.",
        "Botnet (Impact: +1): Some botnets use pop-ups to send messages to the user, such as instructions to pay a fee or warnings about fake infections.",
        "Ransomware (Impact: +1): Ransomware frequently uses pop-up messages to present the ransom note, instructing victims on how to pay to regain access to their data.",
        "Trojan (Impact: +1): Trojans may use pop-up messages to deceive users into entering credentials, downloading updates, or paying for bogus software.",
        "Virus (Impact: +1): Certain viruses display messages as pranks, warnings, or to confuse and distract the user from ongoing malicious activity."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): A single pop-up message does not establish persistence, but it may be part of a larger attack strategy.",
        "Stealth (Impact: 30% - Score: 60): A pop-up is generally noticeable, but users might mistake it for a legitimate system message if carefully crafted.",
        "Obfuscation (Impact: 10% - Score: 50): Malware may disguise the message as a legitimate system alert or error to avoid raising suspicion.",
        "Host Noise (Impact: 15% - Score: 50): While not generating heavy system activity, a pop-up is an obvious event that the user will notice.",
        "Network Noise (Impact: 15% - Score: 10): The act of showing a pop-up does not inherently involve network communication unless the content is fetched from an external source."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0019",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-3d89cce0-518b-424d-8384-261709ba9b1a": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-3d89cce0-518b-424d-8384-261709ba9b1a",
      "name": "Malware - Generic - Gather System Info",
      "description": "Gathers system information such as OS version, hostname, and IP address.\n",
      "functions": [],
      "caller": "fun_261709ba9b1a_gather_system_info()",
      "fields": [
        {
          "id": "259979e0-d48b-4558-a45d-d769e42c9972",
          "label": "Info type",
          "placeholder": "all",
          "description": "Type of information to gather: 'all', 'os', 'hostname', 'ip'. Default is 'all'.",
          "value": "all"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "1",
        "cryptominer": "1",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "1",
        "trojen": "1",
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "60",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "40",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets commonly gather system information to assess the environment, determine the attack’s viability, and select appropriate payloads.",
        "Keylogger (Impact: +1): Keyloggers may collect basic system data to identify where to store logs or send reports.",
        "Cryptominer (Impact: +1): Cryptomining malware often gathers system details to determine if resources are sufficient for mining.",
        "Ransomware (Impact: +1): Ransomware may collect system information to ensure compatibility with its encryption routines or to identify security measures.",
        "Rootkit (Impact: +1): Rootkits often gather detailed system information to hide effectively or manipulate specific components.",
        "Spyware (Impact: +1): Spyware collects system details to help an attacker identify valuable targets or tailor data exfiltration methods.",
        "Trojan (Impact: +1): Trojans use system information to understand the environment, avoid detection, or prepare for follow-on activities.",
        "Virus (Impact: +1): Some viruses collect system data to determine where to replicate, which files to infect, or how to avoid detection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Collecting system information can help malware adapt and survive over time.",
        "Stealth (Impact: 30% - Score: 80): This activity is often subtle and may not be flagged by security tools unless the data is transmitted externally.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may disguise information-gathering routines as legitimate system queries.",
        "Host Noise (Impact: 15% - Score: 40): Gathering system information generates minimal system activity, making it relatively quiet.",
        "Network Noise (Impact: 15% - Score: 30): If the gathered data is sent to a remote server, it can trigger network monitoring alerts."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0020",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-596d9ee0-f637-44fc-9fa2-611b9ba26c62": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-596d9ee0-f637-44fc-9fa2-611b9ba26c62",
      "name": "Malware - Generic - Search Installed Software",
      "description": "Searches for a specific installed software on Linux.\n",
      "functions": [],
      "caller": "fun_611b9ba26c62_search_installed_software()",
      "fields": [
        {
          "id": "1a670044-c2f8-4f46-b9ee-016846e206c8",
          "label": "Software name",
          "placeholder": "Google Chrome",
          "description": "The name of the software to search for. Default is 'Google Chrome'.",
          "value": "Google Chrome"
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
        "persistence": "40",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "40",
        "networknoise": "20"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware might search for existing software to inject advertisements into supported applications or manipulate their configurations.",
        "Botnet (Impact: +1): Botnets may look for security software to determine whether their payloads will be blocked or to plan the next steps.",
        "Ransomware (Impact: +1): Ransomware might check for backup or antivirus software that it can disable or bypass.",
        "Rootkit (Impact: +1): Rootkits often search for installed security tools or monitoring software to disable or evade them.",
        "Spyware (Impact: +1): Spyware might look for specific communication or productivity software to target, capturing sensitive data from these applications.",
        "Trojan (Impact: +1): Trojans frequently search for certain software to either disable it, inject payloads, or exploit known vulnerabilities.",
        "Virus (Impact: +1): Some viruses search for particular applications to infect, disable, or exploit."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): While searching for installed software does not create persistence directly, it can be a step toward achieving it.",
        "Stealth (Impact: 30% - Score: 80): Checking installed software is generally a subtle activity that can be easily overlooked without detailed monitoring.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may disguise the search as a legitimate system inventory task or use indirect methods to avoid detection.",
        "Host Noise (Impact: 15% - Score: 40): Searching for installed software creates some system activity, but it is often interpreted as routine administrative work.",
        "Network Noise (Impact: 15% - Score: 20): This action does not generate network traffic unless combined with remote reporting or C2 operations."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0021",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-f5aa06d3-7299-4ebc-8144-6301f2916cbd": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-f5aa06d3-7299-4ebc-8144-6301f2916cbd",
      "name": "Malware - Generic - Delete Itself",
      "description": "Deletes the specified file (including itself if needed) on Linux.\n",
      "functions": [],
      "caller": "fun_6301f2916cbd_delete_self()",
      "fields": [
        {
          "id": "eb881cd6-b9bc-48c6-87fe-cc460408c967",
          "label": "File name",
          "placeholder": "script.py",
          "description": "The name of the file to delete. Default is 'script.py'.",
          "value": "script.py"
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
        "stealth": "90",
        "obfuscation": "80",
        "hostnoise": "60",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may delete files to remove traces of infection, including their own binaries after execution.",
        "Ransomware (Impact: +1): Ransomware often deletes itself after execution to prevent forensic analysis.",
        "Rootkit (Impact: +1): Rootkits may remove files, including themselves, to evade detection and leave no trace behind.",
        "Spyware (Impact: +1): Spyware might delete captured data files after exfiltration or remove itself to remain undetected.",
        "Trojan (Impact: +1): Trojans frequently delete their own files post-execution to cover their tracks and avoid detection.",
        "Virus (Impact: +1): Certain viruses remove their own installation files after spreading to new hosts.",
        "Worm (Impact: +1): Worms may delete their source file after successfully replicating to reduce evidence of the initial infection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Deleting files, including itself, may help the malware remain hidden, but it does not directly establish persistence.",
        "Stealth (Impact: 30% - Score: 90): Deleting itself can be a stealthy maneuver to evade forensic analysis and detection.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may delete itself in a delayed or staged manner, making it harder to detect.",
        "Host Noise (Impact: 15% - Score: 60): Deleting files generates system activity that may be noticed by security monitoring tools.",
        "Network Noise (Impact: 15% - Score: 20): This action itself does not generate network traffic unless part of a broader operation."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0022",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-b1741d1a-3c02-4af5-818e-fa6357071b16": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-b1741d1a-3c02-4af5-818e-fa6357071b16",
      "name": "Malware - Generic - Exfiltrate Data (GET)",
      "description": "Sends a junk data payload via HTTP GET request multiple times on Linux.\n",
      "functions": [],
      "caller": "fun_fa6357071b16_send_junk_data_get()",
      "fields": [
        {
          "id": "4840c3cc-a199-4510-812a-4e03ea2dea3a",
          "label": "Endpoint",
          "placeholder": "http://example.com",
          "description": "The target endpoint URL. Default is 'http://example.com'.",
          "value": "http://example.com"
        },
        {
          "id": "a99a0b30-de9e-4d04-8656-eb5860793bae",
          "label": "Data size",
          "placeholder": "1024",
          "description": "Size of the junk data payload in bytes. Default is '1024'.",
          "value": "1024"
        },
        {
          "id": "27564302-0c2b-489e-b3d0-673f7727bc0a",
          "label": "Repeat",
          "placeholder": "1",
          "description": "Number of times to send the request. Default is '1'.",
          "value": "1"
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
        "persistence": "40",
        "stealth": "50",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "80"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may send repeated junk data to test endpoint responsiveness, flood servers, or act as a distraction.",
        "Trojan (Impact: +1): Some trojans may use junk data payloads to trigger specific server behaviors, gauge detection thresholds, or prepare for later attacks."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): While sending junk data alone does not establish persistence, it can be part of a larger campaign to maintain contact with a C2 server.",
        "Stealth (Impact: 30% - Score: 50): Junk data payloads may be less noticeable if they mimic legitimate traffic patterns, but repeated requests could still draw attention.",
        "Obfuscation (Impact: 10% - Score: 70): The payload might be encoded or structured to resemble benign traffic, making detection more challenging.",
        "Host Noise (Impact: 15% - Score: 30): Sending multiple requests does not generate significant local system activity.",
        "Network Noise (Impact: 15% - Score: 80): Repeated junk data transmissions can trigger network security alerts, such as traffic spikes or unusual request patterns."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0023",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-dc462f4e-e549-4eeb-881d-c59842019a29": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-dc462f4e-e549-4eeb-881d-c59842019a29",
      "name": "Malware - Generic - Exfiltrate Data (POST)",
      "description": "Sends a junk data payload via HTTP POST request multiple times on Linux.\n",
      "functions": [],
      "caller": "fun_c59842019a29_send_junk_data_post()",
      "fields": [
        {
          "id": "ff572870-fc56-451c-8320-879dca583769",
          "label": "Endpoint",
          "placeholder": "http://example.com",
          "description": "The target endpoint URL. Default is 'http://example.com'.",
          "value": "http://example.com"
        },
        {
          "id": "ee9622de-3fa6-4fd8-9089-72b9917e3a09",
          "label": "Data size",
          "placeholder": "1024",
          "description": "Size of the junk data payload in bytes. Default is '1024'.",
          "value": "1024"
        },
        {
          "id": "33913c26-33ff-42d7-9cfe-7396a45afd89",
          "label": "Repeat",
          "placeholder": "1",
          "description": "Number of times to send the request. Default is '1'.",
          "value": "1"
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
        "persistence": "40",
        "stealth": "50",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "80"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets send repeated junk POST requests to test endpoint responses, flood servers, or maintain C2 communication.",
        "Trojan (Impact: +1): Certain trojans use junk POST payloads to manipulate server-side behavior or conduct reconnaissance."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): Sending junk data does not itself establish persistence but may be part of a botnet or trojan’s ongoing operation.",
        "Stealth (Impact: 30% - Score: 50): If the data payload and request headers resemble legitimate traffic, the activity may be less suspicious.",
        "Obfuscation (Impact: 10% - Score: 70): Junk payloads can be encoded or formatted to look normal, reducing the chance of immediate detection.",
        "Host Noise (Impact: 15% - Score: 30): Sending POST requests has minimal impact on local system resources.",
        "Network Noise (Impact: 15% - Score: 80): Multiple POST requests, especially with junk data, can produce unusual traffic patterns and trigger network alerts."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0024",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-e760bcb4-62df-4a74-8b44-45c7a8ebc7e0": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-e760bcb4-62df-4a74-8b44-45c7a8ebc7e0",
      "name": "Malware - Generic - Exfiltrate Data (DNS)",
      "description": "Sends a junk data payload via a DNS query multiple times on Linux.\n",
      "functions": [],
      "caller": "fun_45c7a8ebc7e0_send_junk_data_dns()",
      "fields": [
        {
          "id": "54d07c3c-66b3-4934-bd36-abfeed56b960",
          "label": "Domain",
          "placeholder": "example.com",
          "description": "The target DNS domain. Default is 'example.com'.",
          "value": "example.com"
        },
        {
          "id": "16f2fb6a-e002-47a6-8790-61b92ef2276b",
          "label": "Data size",
          "placeholder": "32",
          "description": "Size of the junk data payload in bytes. Default is '32'.",
          "value": "32"
        },
        {
          "id": "34455ae2-3c52-4b6f-83e2-c3dcde0791bd",
          "label": "Repeat",
          "placeholder": "1",
          "description": "Number of times to send the DNS query. Default is '1'.",
          "value": "1"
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
        "persistence": "40",
        "stealth": "60",
        "obfuscation": "80",
        "hostnoise": "30",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may use DNS queries to send junk data, test C2 communication, or evade traditional network monitoring.",
        "Trojan (Impact: +1): Trojans sometimes rely on DNS queries to send encoded or junk data back to a C2 server for reconnaissance or to maintain connectivity."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): Junk DNS queries do not establish persistence, but they may serve as part of a malware’s ongoing communication strategy.",
        "Stealth (Impact: 30% - Score: 60): DNS queries often blend in with legitimate traffic, making them more subtle than HTTP requests.",
        "Obfuscation (Impact: 10% - Score: 80): Junk data can be encoded within DNS queries in ways that appear legitimate to traditional DNS monitoring tools.",
        "Host Noise (Impact: 15% - Score: 30): This behavior does not significantly affect local system performance or cause noticeable changes on the host machine.",
        "Network Noise (Impact: 15% - Score: 90): Repeated DNS queries containing junk data can produce unusual patterns that may trigger network or DNS server alerts."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0025",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-c34a1c1d-ba20-40aa-9c8e-0ee8c1d78ba1": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-c34a1c1d-ba20-40aa-9c8e-0ee8c1d78ba1",
      "name": "Malware - Generic - Propagate (Directory)",
      "description": "Copies a file to all subdirectories within a given directory on Linux.\n",
      "functions": [],
      "caller": "fun_0ee8c1d78ba1_copy_file_to_subdirs()",
      "fields": [
        {
          "id": "8a01aceb-d586-4a2a-a35c-dd36710e85df",
          "label": "File path",
          "placeholder": "example.txt",
          "description": "The path to the file to copy. Default is 'example.txt'.",
          "value": "example.txt"
        },
        {
          "id": "21e3828f-ab74-4d43-b2b5-c36789750d71",
          "label": "Target directory",
          "placeholder": "/home/user/example",
          "description": "The target directory containing subdirectories. Default is '/home/user/example'.",
          "value": "/home/user/example"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "80",
        "stealth": "70",
        "obfuscation": "70",
        "hostnoise": "80",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets replicate malicious payloads into multiple subdirectories to ensure execution, obfuscate detection, or trigger certain conditions.",
        "Ransomware (Impact: +1): Ransomware might copy a ransom note or a decoy file to all subdirectories to increase visibility or confusion.",
        "Rootkit (Impact: +1): Rootkits may distribute hidden components throughout the directory structure to evade detection and maintain control.",
        "Trojan (Impact: +1): Trojans can spread secondary payloads by copying files into various subdirectories, increasing the likelihood of execution.",
        "Virus (Impact: +1): Certain viruses replicate by copying themselves to numerous locations, ensuring further infections.",
        "Worm (Impact: +1): Worms commonly replicate themselves across multiple directories and shares to propagate and execute on other systems."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Copying files into multiple subdirectories increases the chances of a malicious file being executed later.",
        "Stealth (Impact: 30% - Score: 70): While the action is straightforward, the malware might use deceptive names or obscure paths to reduce detection.",
        "Obfuscation (Impact: 10% - Score: 70): Files may be copied under misleading names or into deeply nested directories, making detection more difficult.",
        "Host Noise (Impact: 15% - Score: 80): This action generates significant disk activity and may be flagged by security tools monitoring file system changes.",
        "Network Noise (Impact: 15% - Score: 30): The operation itself does not involve network traffic unless paired with file synchronization or remote shares."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0026",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-22f7a275-a233-4438-a79b-700b82e9f0fc": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-22f7a275-a233-4438-a79b-700b82e9f0fc",
      "name": "Malware - Generic - Setup Startup",
      "description": "opies a file to the Linux startup directory (autostart) for persistence.\n",
      "functions": [],
      "caller": "fun_700b82e9f0fc_copy_file_to_startup()",
      "fields": [
        {
          "id": "aa2bfa6a-03e2-4d86-b4fa-072bc105beea",
          "label": "File path",
          "placeholder": "example.exe",
          "description": "The path to the file to copy. Default is 'example.exe'.",
          "value": "example.exe"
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
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "80",
        "hostnoise": "60",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets place payloads in the startup folder to ensure persistence and automatic execution upon reboot.",
        "Ransomware (Impact: +1): Ransomware may copy itself to the startup folder to run again after a reboot, ensuring encryption processes resume.",
        "Rootkit (Impact: +1): Rootkits often place hidden components in the startup folder to maintain a foothold and keep their processes running.",
        "Spyware (Impact: +1): Spyware may use the startup folder to reinitialize data collection tools or exfiltration mechanisms after system restarts.",
        "Trojan (Impact: +1): Trojans frequently copy themselves to startup folders to ensure their malicious payload runs at each system boot.",
        "Virus (Impact: +1): Viruses can use the startup folder as a simple persistence mechanism, allowing their code to re-execute upon startup.",
        "Worm (Impact: +1): Worms may copy themselves to the startup folder as part of their replication and persistence strategy."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Copying to the startup folder is a direct and reliable method of maintaining malware execution after a reboot.",
        "Stealth (Impact: 30% - Score: 80): While straightforward, malware may disguise the copied file as a legitimate application to evade suspicion.",
        "Obfuscation (Impact: 10% - Score: 80): The file may use a benign-looking name or icon to prevent detection.",
        "Host Noise (Impact: 15% - Score: 60): This action generates file system activity that could be monitored by security tools.",
        "Network Noise (Impact: 15% - Score: 30): The operation itself does not involve network activity, but it may prepare the malware to initiate network connections upon startup."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0027",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-269c4fc9-750c-4370-ab40-fd9bacfbd3ae": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-269c4fc9-750c-4370-ab40-fd9bacfbd3ae",
      "name": "Malware - Generic - Append Code",
      "description": "Appends junk code to files with a specific extension in a directory's subdirectories on Linux.\n",
      "functions": [],
      "caller": "fun_fd9bacfbd3ae_append_junk_code()",
      "fields": [
        {
          "id": "f07d22f2-5098-4678-a05c-9bd7b6665f4b",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "The target directory. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "c76c1251-024f-4315-a953-f784e805c619",
          "label": "File extension",
          "placeholder": ".py",
          "description": "The file extension to target. Default is '.py'.",
          "value": ".py"
        },
        {
          "id": "6abd8ab9-0d68-4e50-8529-fdaeed05beb8",
          "label": "Junk size",
          "placeholder": "1024",
          "description": "The size of the junk data to append in bytes. Default is '1024'.",
          "value": "1024"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "70",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets modify files by appending junk code to obfuscate their true payloads or interfere with legitimate operations.",
        "Ransomware (Impact: +1): Ransomware may append data to files as part of a payload encryption mechanism or to render them unusable.",
        "Rootkit (Impact: +1): Rootkits often alter existing files to hide their components or disrupt forensic analysis.",
        "Trojan (Impact: +1): Trojans can append junk data to existing files, making them appear corrupted or rendering them inoperable.",
        "Virus (Impact: +1): Many viruses append code to files as a replication strategy, inserting themselves into executable code paths.",
        "Worm (Impact: +1): Worms might append junk data to files during their propagation, either to interfere with file integrity or prepare files for later execution."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Modifying multiple files makes malware more resilient, as removing all traces becomes more challenging.",
        "Stealth (Impact: 30% - Score: 70): Appending junk code may be less immediately noticeable than overwriting or encrypting entire files.",
        "Obfuscation (Impact: 10% - Score: 90): The added junk code can serve as a form of obfuscation, hindering signature-based detection and analysis.",
        "Host Noise (Impact: 15% - Score: 80): Altering numerous files generates significant system activity that might trigger endpoint security alerts.",
        "Network Noise (Impact: 15% - Score: 30): Appending junk code locally does not generate network traffic, but the modified files may later be exfiltrated."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0028",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-395e3f26-0259-467e-b15e-4052c4516a52": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-395e3f26-0259-467e-b15e-4052c4516a52",
      "name": "Malware - Generic - Check Open Port",
      "description": "Checks if a specific port is open on the local host.\n",
      "functions": [],
      "caller": "fun_4052c4516a52_check_open_port()",
      "fields": [
        {
          "id": "1a15936d-8311-41ef-9da0-da1aeb263cc2",
          "label": "Port",
          "placeholder": "80",
          "description": "The port number to check. Default is '80'.",
          "value": "80"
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
        "persistence": "30",
        "stealth": "90",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may scan local ports to verify the presence of certain services or to determine if their own C2 agent is accessible.",
        "Ransomware (Impact: +1): Ransomware might check for open ports to detect security tools or locate network backup services.",
        "Rootkit (Impact: +1): Rootkits often look for open ports that may lead to administrative services, logging utilities, or other security tools they can disable.",
        "Spyware (Impact: +1): Spyware may look for specific ports associated with messaging or communication software to intercept data.",
        "Trojan (Impact: +1): Trojans frequently scan local ports to ensure that services needed for exploitation are available or to prepare for lateral movement.",
        "Virus (Impact: +1): Some viruses attempt to identify running services on specific ports to decide how to propagate or disable certain defenses."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): Checking for an open port alone does not establish persistence but may be a step in a larger persistence strategy.",
        "Stealth (Impact: 30% - Score: 90): Scanning a single local port is a low-profile action that typically does not trigger alerts.",
        "Obfuscation (Impact: 10% - Score: 70): This action might be disguised as a legitimate system health check or network configuration test.",
        "Host Noise (Impact: 15% - Score: 30): A single local port check generates minimal system activity.",
        "Network Noise (Impact: 15% - Score: 30): While not inherently noisy, if the action is repeated or combined with external scans, it may be detected by network monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0029",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-080fddb8-68f8-4089-88e9-e946cabe57d2": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-080fddb8-68f8-4089-88e9-e946cabe57d2",
      "name": "Malware - Generic - Connect Open Port",
      "description": "Attempts to connect to a specific port on the local hos\n",
      "functions": [],
      "caller": "fun_e946cabe57d2_connect_to_port()",
      "fields": [
        {
          "id": "f4ad2511-6d2b-4466-9b93-696c6806cc5b",
          "label": "Port",
          "placeholder": "80",
          "description": "The port number to connect to. Default is '80'.",
          "value": "80"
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
        "persistence": "40",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "40",
        "networknoise": "40"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets try to connect to local ports to verify if their control channel or relay service is active.",
        "Ransomware (Impact: +1): Ransomware may connect to local ports to identify backup services, security tools, or network drives.",
        "Rootkit (Impact: +1): Rootkits may attempt to connect to administrative ports or local monitoring services to disable or bypass them.",
        "Spyware (Impact: +1): Spyware might connect to local ports linked to messaging or data storage services to capture sensitive information.",
        "Trojan (Impact: +1): Trojans often probe local ports to ensure that the services they rely on are accessible and functioning as intended.",
        "Virus (Impact: +1): Certain viruses check local ports for running services to disable, exploit, or monitor activity."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 40): While not establishing persistence on its own, connecting to local ports may support ongoing malicious operations.",
        "Stealth (Impact: 30% - Score: 80): A single local port connection can blend in with normal system activities, making it less likely to be detected.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may disguise this connection attempt as a legitimate system or application process.",
        "Host Noise (Impact: 15% - Score: 40): The connection attempt generates minimal system activity, although repeated attempts may draw attention.",
        "Network Noise (Impact: 15% - Score: 40): Although the connection is local, it may trigger internal alerts if monitored closely, but it does not produce external network traffic."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0030",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-5501d399-b085-4483-ac60-f610ce7179d5": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-5501d399-b085-4483-ac60-f610ce7179d5",
      "name": "Malware - Generic - Propagate (USB)",
      "description": "Copies a file multiple times into a USB drive on Linux.\n",
      "functions": [],
      "caller": "fun_f610ce7179d5_copy_file_to_usb()",
      "fields": [
        {
          "id": "0c38b9d1-1b27-4405-b9f2-3aef29502f88",
          "label": "File path",
          "placeholder": "example.txt",
          "description": "The path to the file to copy. Default is 'example.txt'.",
          "value": "example.txt"
        },
        {
          "id": "3c7034fb-5454-4a41-964f-5ae481dbdbad",
          "label": "USB Drive",
          "placeholder": "/media/usb",
          "description": "The mount point of the USB drive. Default is '/media/usb'.",
          "value": "/media/usb"
        },
        {
          "id": "ccff7fc7-0aa6-4c36-9e90-bf3d13f73f36",
          "label": "Copy count",
          "placeholder": "5",
          "description": "The number of copies to make. Default is '5'.",
          "value": "5"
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
        "hostnoise": "70",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets may copy files onto removable drives to spread malware to other systems.",
        "Ransomware (Impact: +1): Ransomware can distribute ransom notes or decoy files across a USB drive to increase victim confusion.",
        "Rootkit (Impact: +1): Rootkits may place hidden files onto USB drives to maintain access or to transport malicious code to other systems.",
        "Spyware (Impact: +1): Spyware could copy log files or exfiltrated data onto USB drives for manual retrieval.",
        "Trojan (Impact: +1): Trojans often replicate themselves or supporting payloads onto USB drives to propagate further.",
        "Virus (Impact: +1): Many viruses use USB drives as a vector, copying themselves multiple times to ensure propagation.",
        "Worm (Impact: +1): Worms frequently spread through removable media by copying their payload to USB drives."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Copying files to removable drives can help malware persist and spread to other systems.",
        "Stealth (Impact: 30% - Score: 70): Multiple copies might be disguised under different filenames or directories, making detection harder.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may obfuscate filenames, directories, or file contents to evade detection on the USB drive.",
        "Host Noise (Impact: 15% - Score: 70): Repeated file copying generates noticeable system and USB activity, potentially triggering alerts.",
        "Network Noise (Impact: 15% - Score: 20): This action does not involve network traffic unless the copied files are later uploaded."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0031",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-94fb1dc7-737a-432c-ac72-4b3000722200": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-94fb1dc7-737a-432c-ac72-4b3000722200",
      "name": "Malware - Generic - Get Network Config",
      "description": "Retrieves network configuration details like IP or MAC address on Linux.\n",
      "functions": [],
      "caller": "fun_4b3000722200_get_network_config()",
      "fields": [
        {
          "id": "d88eb7c0-b4d8-41ea-a385-5861d6ac0cb8",
          "label": "Info type",
          "placeholder": "all",
          "description": "Type of information to retrieve: 'all', 'ip', or 'mac'. Default is 'all'.",
          "value": "all"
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
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "20"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets often retrieve network configuration details to determine the environment, such as network interfaces and MAC addresses, for optimizing communication or evading detection.",
        "Ransomware (Impact: +1): Ransomware might check IP and MAC addresses to identify targets or avoid encrypting certain regions or known sandbox environments.",
        "Rootkit (Impact: +1): Rootkits frequently gather network information to manipulate traffic, intercept communications, or locate security monitoring devices.",
        "Spyware (Impact: +1): Spyware may use network details to determine the victim’s location, identify connected devices, or tailor exfiltration methods.",
        "Trojan (Impact: +1): Trojans often retrieve network configuration details as part of reconnaissance or to ensure compatibility with network-based payloads.",
        "Virus (Impact: +1): Certain viruses may collect network details to determine propagation methods, target specific systems, or evade certain networks."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Retrieving network configuration details doesn’t directly establish persistence but supports strategies to maintain a foothold in the environment.",
        "Stealth (Impact: 30% - Score: 80): Accessing network configuration is a normal system operation, making it a relatively stealthy activity.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may use obfuscated calls or hidden scripts to retrieve network information without being easily detected.",
        "Host Noise (Impact: 15% - Score: 30): Checking network configuration generates minimal local system activity, keeping it low-noise.",
        "Network Noise (Impact: 15% - Score: 20): The action does not directly generate network traffic, but the retrieved information could be used in subsequent communication attempts."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0032",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-76a248ca-7f4c-4078-9a2b-a641e31f6b80": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-76a248ca-7f4c-4078-9a2b-a641e31f6b80",
      "name": "Malware - Generic - Drop File",
      "description": "Drops a file with junk data, a specific extension, and an attractive name into the given directory on Linux.\n",
      "functions": [],
      "caller": "fun_a641e31f6b80_drop_junk_file()",
      "fields": [
        {
          "id": "cf27d111-203e-4bb5-a191-3a6bd02bfe77",
          "label": "Directory",
          "placeholder": "/home/user/example",
          "description": "The target directory. Default is '/home/user/example'.",
          "value": "/home/user/example"
        },
        {
          "id": "5c072bd4-3977-4ec0-87d8-bb61b6c3097c",
          "label": "File extension",
          "placeholder": ".txt",
          "description": "The file extension. Default is '.txt'.",
          "value": ".txt"
        },
        {
          "id": "90521269-9713-4b64-b23f-eefddd71fe3e",
          "label": "File name",
          "placeholder": "Important_Document",
          "description": "The attractive file name. Default is 'Important_Document'.",
          "value": "Important_Document"
        },
        {
          "id": "dd65c865-a873-4ecf-9243-ddf181cff5ec",
          "label": "Junk size",
          "placeholder": "1024",
          "description": "The size of the junk data in bytes. Default is '1024'.",
          "value": "1024"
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
        "worm": "1"
      },
      "attribute": {
        "persistence": "50",
        "stealth": "60",
        "obfuscation": "70",
        "hostnoise": "70",
        "networknoise": "20"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware may drop seemingly attractive files that, when opened, redirect users to ad-serving pages.",
        "Botnet (Impact: +1): Some botnets drop files to lure users into executing them, facilitating further infection or remote control.",
        "Ransomware (Impact: +1): Ransomware might drop files with enticing names to trick users into opening them, starting the encryption process.",
        "Rootkit (Impact: +1): Rootkits may use dropped files as decoys or to disguise their actual malicious components.",
        "Spyware (Impact: +1): Spyware might use fake files to draw attention away from its actual surveillance operations.",
        "Trojan (Impact: +1): Trojans frequently drop files that appear legitimate or enticing, leading users to execute the hidden payload.",
        "Virus (Impact: +1): Viruses may create fake files to spread, trick users into executing the payload, or distract from the primary infection.",
        "Worm (Impact: +1): Worms often drop files with attractive names to encourage execution and further propagation."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Dropping files doesn’t inherently provide persistence, but it can help malware maintain control if the files are repeatedly executed.",
        "Stealth (Impact: 30% - Score: 60): While the file name may be enticing, the junk data inside can still trigger suspicion upon inspection.",
        "Obfuscation (Impact: 10% - Score: 70): Using a specific extension and an attractive name increases the chances that the file will be executed, masking its actual purpose.",
        "Host Noise (Impact: 15% - Score: 70): Dropping files generates system activity that can be noticed if security tools are monitoring the filesystem.",
        "Network Noise (Impact: 15% - Score: 20): This action itself does not generate network traffic, although it may be part of a broader infection strategy."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0033",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-d032e7fb-33a0-46cb-8893-811f23f08546": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-d032e7fb-33a0-46cb-8893-811f23f08546",
      "name": "Malware - Generic - Do Nothing",
      "description": "Takes an input value and returns it as is.\n",
      "functions": [],
      "caller": "fun_811f23f08546_do_nothing()",
      "fields": [
        {
          "id": "76fb6029-d007-4cdf-8e22-b358d3c5af87",
          "label": "Value",
          "placeholder": "Hello Tamedware!",
          "description": "The input value. Default is 'Hello Tamedware!'.",
          "value": "Hello Tamedware!"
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
        "persistence": "0",
        "stealth": "90",
        "obfuscation": "50",
        "hostnoise": "0",
        "networknoise": "0"
      },
      "categorydetails": [
        "Botnet (Impact: +1): In some cases, botnets may use variable assignments to store configuration settings, staging values, or commands received from a command-and-control server.",
        "Trojan (Impact: +1): Trojans sometimes initialize values in memory before executing later stages of an attack, such as setting up malware configurations or storing encoded payloads."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Assigning a value alone does not establish persistence.",
        "Stealth (Impact: 30% - Score: 90): Since no system action is taken, this behavior is nearly impossible to detect.",
        "Obfuscation (Impact: 10% - Score: 50): Assigning values may be used as part of an obfuscation technique, but on its own, it does not significantly contribute to concealment.",
        "Host Noise (Impact: 15% - Score: 0): No meaningful system activity occurs.",
        "Network Noise (Impact: 15% - Score: 0): This action does not generate network traffic."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0034",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-4e05da52-8947-4278-82d8-c8fa319e600c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-4e05da52-8947-4278-82d8-c8fa319e600c",
      "name": "Malware - Generic - Change Host Setting (Host File)",
      "description": "Modifies the Linux /etc/hosts file with new content.\n",
      "functions": [],
      "caller": "fun_c8fa319e600c_modify_hosts_file()",
      "fields": [
        {
          "id": "7c13ee5f-e372-41bc-92c4-fa910382e97c",
          "label": "New content",
          "placeholder": "127.0.0.1 example.com",
          "description": "The new content to write into the hosts file. Default is '127.0.0.1 example.com'.",
          "value": "127.0.0.1 example.com"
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
        "worm": "1"
      },
      "attribute": {
        "persistence": "80",
        "stealth": "70",
        "obfuscation": "70",
        "hostnoise": "60",
        "networknoise": "20"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware often modifies the hosts file to redirect browser traffic to advertisement servers or affiliate sites.",
        "Botnet (Impact: +1): Botnets may alter the hosts file to redirect traffic to malicious domains under their control or prevent access to security update servers.",
        "Ransomware (Impact: +1): Ransomware could modify the hosts file to block victims from reaching recovery or decryption tools.",
        "Rootkit (Impact: +1): Rootkits commonly modify the hosts file to obscure malicious activity by redirecting queries for security sites or logs.",
        "Spyware (Impact: +1): Spyware might edit the hosts file to divert traffic from legitimate sites to phishing sites controlled by attackers.",
        "Trojan (Impact: +1): Trojans often modify the hosts file as part of a broader attack, redirecting users to fake websites or blocking antivirus updates.",
        "Virus (Impact: +1): Some viruses modify the hosts file to disable antivirus updates or prevent users from accessing security patches.",
        "Worm (Impact: +1): Worms may alter the hosts file on infected machines to disrupt communication or facilitate further propagation."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Modifying the hosts file can ensure continued redirection or blocking, making it a common persistence method.",
        "Stealth (Impact: 30% - Score: 70): Hosts file modifications are often overlooked by casual users but can be detected by security tools monitoring system files.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may use encoded entries or target obscure domains to evade detection.",
        "Host Noise (Impact: 15% - Score: 60): Modifying the hosts file generates filesystem activity that may be flagged by endpoint security solutions.",
        "Network Noise (Impact: 15% - Score: 20): The action itself does not generate network traffic, although it can prevent legitimate traffic or redirect it to malicious servers."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0035",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-e1e34152-c5d3-4c44-ac74-7164c29a1392": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e1e34152-c5d3-4c44-ac74-7164c29a1392",
      "name": "Malware - Generic - Setup Autostart (Persistence)",
      "description": "Sets up Linux persistence by creating a .desktop entry in the autostart directory.\n",
      "functions": [],
      "caller": "fun_7164c29a1392_set_run_registry()",
      "fields": [
        {
          "id": "46b2192f-a7f5-427f-9e42-c94fc154f265",
          "label": "Key name",
          "placeholder": "PersistentProgram",
          "description": "The name of the startup entry. Default is 'PersistentProgram'.",
          "value": "PersistentProgram"
        },
        {
          "id": "6802dbaf-7f35-440c-b154-617591c764fc",
          "label": "Executable path",
          "placeholder": "/home/user/tamedware.sh",
          "description": "The path to the executable/script to run at startup. Default is '/home/user/tamedware.sh'.",
          "value": "/home/user/tamedware.sh"
        }
      ],
      "category": {
        "adware": "1",
        "botnet": "1",
        "keylogger": "1",
        "cryptominer": "1",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "1",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware often sets registry entries to ensure that ad-serving processes run at startup, guaranteeing ongoing advertisement display.",
        "Botnet (Impact: +1): Botnets may modify registry keys to maintain a foothold, ensuring that their agents run on system reboot.",
        "Keylogger (Impact: +1): Keyloggers commonly use startup registry entries to guarantee continuous monitoring of user inputs.",
        "Cryptominer (Impact: +1): Cryptominers may add entries to start mining processes at boot, maximizing their resource usage over time.",
        "Ransomware (Impact: +1): Ransomware frequently sets registry entries to re-execute after reboot, ensuring that file encryption continues.",
        "Rootkit (Impact: +1): Rootkits often use startup registry keys to maintain control, ensuring their malicious components run before security tools.",
        "Spyware (Impact: +1): Spyware may set startup entries to reinitialize surveillance tools, data exfiltration routines, or credential harvesting processes.",
        "Trojan (Impact: +1): Trojans typically create startup registry entries to ensure the malicious payload remains active over time.",
        "Virus (Impact: +1): Some viruses use startup registry entries as a simple persistence mechanism, ensuring they re-run on reboot.",
        "Worm (Impact: +1): Worms may add startup entries to guarantee that they continue to propagate or execute payloads across reboots."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Modifying a registry entry to run at startup is a well-known and reliable persistence mechanism.",
        "Stealth (Impact: 30% - Score: 80): Malware may disguise the registry entry to appear legitimate, reducing the chances of detection.",
        "Obfuscation (Impact: 10% - Score: 80): The entry may be given a benign-sounding name or hidden in an uncommon registry location.",
        "Host Noise (Impact: 15% - Score: 70): Setting a registry entry generates system activity that could be monitored by endpoint protection tools.",
        "Network Noise (Impact: 15% - Score: 30): This action does not inherently produce network traffic unless the startup process involves downloading additional payloads."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0036",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-954edc80-af87-4367-a6b1-467bae26da13": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-954edc80-af87-4367-a6b1-467bae26da13",
      "name": "Malware - Generic - Change File Tiemstamp",
      "description": "Changes the timestamp of a specific file on Linux.\n",
      "functions": [],
      "caller": "fun_467bae26da13_change_file_timestamp()",
      "fields": [
        {
          "id": "4ebbec58-2ad2-4fce-8333-467ac42af3e6",
          "label": "File path",
          "placeholder": "example.txt",
          "description": "The path to the file. Default is 'example.txt'.",
          "value": "example.txt"
        },
        {
          "id": "8f17aacf-a7cd-42d8-8a0f-0f9f3f97f88f",
          "label": "New timestamp",
          "placeholder": "1672531199",
          "description": "The new timestamp (epoch format). Default is '1672531199'.",
          "value": "1672531199"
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
        "hostnoise": "30",
        "networknoise": "10"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may alter file timestamps to make malicious components appear older or less suspicious.",
        "Ransomware (Impact: +1): Ransomware may change timestamps to confuse recovery efforts, forensic investigations, or backup operations.",
        "Rootkit (Impact: +1): Rootkits often modify timestamps to hide malicious files and make them blend in with legitimate system files.",
        "Spyware (Impact: +1): Spyware may alter timestamps to prevent detection by making the files seem unrelated to recent activity.",
        "Trojan (Impact: +1): Trojans may change timestamps on files to evade detection and reduce suspicion.",
        "Virus (Impact: +1): Certain viruses modify timestamps to prevent easy identification and analysis of infected files."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Changing timestamps doesn’t inherently establish persistence, but it can help maintain the stealth of a persistent component.",
        "Stealth (Impact: 30% - Score: 80): Altering timestamps is a subtle action that may not be flagged by traditional security tools.",
        "Obfuscation (Impact: 10% - Score: 80): Modifying timestamps helps conceal the file’s true origin, making it harder for investigators to track.",
        "Host Noise (Impact: 15% - Score: 30): The action generates minimal system activity, making it relatively quiet.",
        "Network Noise (Impact: 15% - Score: 10): This operation does not involve any network communication."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0037",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-96757b59-07ab-40ff-8ed0-13206b3531f2": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-96757b59-07ab-40ff-8ed0-13206b3531f2",
      "name": "Malware - Generic - Disable Service",
      "description": "Disables a specific system service on Linux using systemctl.\n",
      "functions": [],
      "caller": "fun_13206b3531f2_disable_system_service()",
      "fields": [
        {
          "id": "8a9d2de3-566c-459f-9fcf-f2fb26893a87",
          "label": "Service name",
          "placeholder": "cups",
          "description": "The name of the system service to disable. Default is 'cups'.",
          "value": "cups"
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
        "persistence": "80",
        "stealth": "80",
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may disable security-related services to ensure their payloads run uninterrupted.",
        "Ransomware (Impact: +1): Ransomware often disables services like backup or antivirus to increase the impact of encryption.",
        "Rootkit (Impact: +1): Rootkits frequently disable system monitoring or logging services to remain hidden.",
        "Spyware (Impact: +1): Spyware might turn off detection services to prevent the user from being alerted to its activity.",
        "Trojan (Impact: +1): Trojans may disable certain services to disrupt system defenses or hinder recovery.",
        "Virus (Impact: +1): Some viruses disable system services to spread further or to block antivirus updates."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Disabling critical services can ensure malware operates freely without interference.",
        "Stealth (Impact: 30% - Score: 80): If the service is disabled quietly or in a legitimate-looking way, it may go unnoticed for some time.",
        "Obfuscation (Impact: 10% - Score: 80): The malware might obscure the method used to disable the service to avoid detection by security tools.",
        "Host Noise (Impact: 15% - Score: 70): Disabling a system service generates system changes and may trigger security monitoring tools.",
        "Network Noise (Impact: 15% - Score: 30): This action does not inherently produce network traffic, though the disabled service might relate to network monitoring or security."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0038",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-47b7f9eb-a252-4f39-bdde-3444d91b9e0f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-47b7f9eb-a252-4f39-bdde-3444d91b9e0f",
      "name": "Malware - Generic - Search Network Device",
      "description": "Searches for a specific network device on the host (e.g., 'eth0') on Linux.\n",
      "functions": [],
      "caller": "fun_3444d91b9e0f_search_network_device()",
      "fields": [
        {
          "id": "1c8a03f5-5ed8-4093-aa63-476227b4330d",
          "label": "Device name",
          "placeholder": "eth0",
          "description": "The network device name to search for. Default is 'eth0'.",
          "value": "eth0"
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
        "Botnet (Impact: +1): Botnets may search for specific network devices to confirm the presence of active connections or certain hardware environments.",
        "Spyware (Impact: +1): Spyware might check for specific network interfaces to gather details about the network configuration or to monitor traffic.",
        "Trojan (Impact: +1): Trojans could search for a network device to determine the host’s capabilities, identify security tools, or prepare for further network activity."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): Searching for a network device does not directly establish persistence, but it may support longer-term malicious operations.",
        "Stealth (Impact: 30% - Score: 80): Checking local network devices is a subtle activity that is unlikely to trigger immediate alerts.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may disguise this search as a legitimate system operation or use indirect queries to avoid detection.",
        "Host Noise (Impact: 15% - Score: 40): Querying network device information generates some local activity but is generally not noisy.",
        "Network Noise (Impact: 15% - Score: 10): This action does not produce external network traffic unless combined with remote reporting or further actions."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0039",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-e0cf5a81-b353-44d5-a01f-83e50e64034e": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e0cf5a81-b353-44d5-a01f-83e50e64034e",
      "name": "Malware - Generic - Execute File",
      "description": "Executes or opens a specified file as if double-clicked on Linux.\n",
      "functions": [],
      "caller": "fun_83e50e64034e_execute_binary()",
      "fields": [
        {
          "id": "203f2399-a1cc-4feb-b78b-3d1bfb427ed7",
          "label": "File path",
          "placeholder": "/home/user/tamedware.sh",
          "description": "The path to the file or binary to execute. Default is '/home/user/tamedware.sh'.",
          "value": "/home/user/tamedware.sh"
        }
      ],
      "category": {
        "adware": "1",
        "botnet": "1",
        "keylogger": "1",
        "cryptominer": "1",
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
        "hostnoise": "60",
        "networknoise": "30"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware might open a file that triggers a pop-up ad, launches a bundled installer, or redirects the user to a webpage.",
        "Botnet (Impact: +1): Botnets can open or execute files to install additional payloads or maintain control over the infected host.",
        "Keylogger (Impact: +1): Keyloggers may run a file containing their logging code to start capturing keystrokes.",
        "Cryptominer (Impact: +1): Cryptominers often open scripts or executables to initiate mining processes.",
        "Ransomware (Impact: +1): Ransomware typically executes a file to start encrypting files on the system.",
        "Rootkit (Impact: +1): Rootkits may run a file that installs drivers, hides processes, or provides deeper system control.",
        "Spyware (Impact: +1): Spyware may open files that begin data collection, exfiltration, or surveillance activities.",
        "Trojan (Impact: +1): Trojans frequently execute files to trigger malicious actions like backdoor installation or privilege escalation.",
        "Virus (Impact: +1): Many viruses rely on executing infected files to replicate, spread, or cause damage.",
        "Worm (Impact: +1): Worms often execute files to propagate themselves or run their payload on a new host."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Executing a file may be a step toward achieving persistence, depending on the malware’s overall strategy.",
        "Stealth (Impact: 30% - Score: 70): If the file is named or presented as a legitimate application, the action may go unnoticed by the user.",
        "Obfuscation (Impact: 10% - Score: 70): The file may be obfuscated or disguised to evade detection and trigger its payload without suspicion.",
        "Host Noise (Impact: 15% - Score: 60): Running a file generates local activity that can be monitored by security tools, but it often appears as a normal user action.",
        "Network Noise (Impact: 15% - Score: 30): Depending on the file’s behavior, opening it may trigger network communication, such as contacting a C2 server or downloading additional payloads."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0040",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-0cc15788-e17c-4be9-be58-955864e64bce": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-0cc15788-e17c-4be9-be58-955864e64bce",
      "name": "Malware - Generic - Execute Command",
      "description": "Executes a system command on Linux.\n",
      "functions": [],
      "caller": "fun_955864e64bce_execute_command()",
      "fields": [
        {
          "id": "58289d0a-4878-44c9-9e8a-e0987409d3de",
          "label": "Command",
          "placeholder": "ls -la",
          "description": "The system command to execute. Default is 'ls -la'.",
          "value": "ls -la"
        }
      ],
      "category": {
        "adware": "1",
        "botnet": "1",
        "keylogger": "1",
        "cryptominer": "1",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "1",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "70",
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware might use system commands to change configurations, launch advertising content, or modify browser settings.",
        "Botnet (Impact: +1): Botnets frequently execute system commands to perform tasks like gathering system information, disabling security features, or downloading additional payloads.",
        "Keylogger (Impact: +1): Keyloggers may run commands to set up log storage locations or exfiltration mechanisms.",
        "Cryptominer (Impact: +1): Cryptominers often execute commands to modify system settings, control resource usage, or prepare for mining activities.",
        "Ransomware (Impact: +1): Ransomware can run system commands to disable recovery options, stop security services, or initiate encryption processes.",
        "Rootkit (Impact: +1): Rootkits commonly execute commands to hide processes, disable logging, or manipulate critical system files.",
        "Spyware (Impact: +1): Spyware may execute commands to capture screenshots, record keystrokes, or collect sensitive system information.",
        "Trojan (Impact: +1): Trojans typically run commands to elevate privileges, open backdoors, or install additional malicious components.",
        "Virus (Impact: +1): Viruses often execute system commands to replicate, spread to new files, or manipulate system resources.",
        "Worm (Impact: +1): Worms execute commands to propagate to other systems, disable security measures, or alter network configurations."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Executing a system command is often part of establishing or maintaining persistence on a compromised machine.",
        "Stealth (Impact: 30% - Score: 70): If the command is subtle and the output is suppressed or logged elsewhere, it may go unnoticed by the user.",
        "Obfuscation (Impact: 10% - Score: 80): Malware may encode or disguise the command to evade detection by security software.",
        "Host Noise (Impact: 15% - Score: 70): Running commands can generate system activity that might be flagged by endpoint detection tools.",
        "Network Noise (Impact: 15% - Score: 30): While the command itself may not produce network activity, its effects—such as downloading files or contacting a C2 server—might."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0041",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-f0098864-c708-4c39-bce5-74d40b92ba32": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-f0098864-c708-4c39-bce5-74d40b92ba32",
      "name": "Malware - Generic - Execute Remote Command (GET)",
      "description": "Makes an HTTP GET request to retrieve a command and executes it on Linux.\n",
      "functions": [],
      "caller": "fun_74d40b92ba32_get_and_execute_command()",
      "fields": [
        {
          "id": "bcf60229-09a1-4f79-9a1f-3e29e0b6c86c",
          "label": "URL",
          "placeholder": "http://example.com/command",
          "description": "The URL to fetch the command from. Default is 'http://example.com/command'.",
          "value": "http://example.com/command"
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
        "obfuscation": "80",
        "hostnoise": "50",
        "networknoise": "80"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets commonly retrieve commands from a central control server and execute them to maintain control over infected machines.",
        "Ransomware (Impact: +1): Ransomware might retrieve encryption commands or keys from a remote server before starting the encryption process.",
        "Rootkit (Impact: +1): Rootkits can fetch and execute commands to disable security measures or perform other tasks to maintain stealth.",
        "Spyware (Impact: +1): Spyware may receive instructions from a remote server on which data to collect or where to send it.",
        "Trojan (Impact: +1): Trojans frequently use remote commands to install additional payloads, elevate privileges, or exfiltrate data.",
        "Virus (Impact: +1): Some viruses contact remote servers for updated instructions on how to spread or to download additional components.",
        "Worm (Impact: +1): Worms may use this technique to obtain new propagation methods or to execute remote commands on infected systems."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Retrieving and executing remote commands can be part of an ongoing malicious operation, supporting persistence.",
        "Stealth (Impact: 30% - Score: 70): While the network request may be subtle, executing commands might trigger alerts if monitored closely.",
        "Obfuscation (Impact: 10% - Score: 80): Malware often disguises the command retrieval as a legitimate HTTP request, making it harder to detect.",
        "Host Noise (Impact: 15% - Score: 50): Executing a received command generates local system activity that may be flagged by endpoint security tools.",
        "Network Noise (Impact: 15% - Score: 80): The HTTP GET request to retrieve commands is a network-based action that can be detected by monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.00042",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-da6f296e-2885-4d8f-9a8d-845c37bea6cd": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-da6f296e-2885-4d8f-9a8d-845c37bea6cd",
      "name": "Malware - Generic - Execute Remote Command (POST)",
      "description": "Makes an HTTP POST request to retrieve a command and executes it on Linux.\n",
      "functions": [],
      "caller": "fun_845c37bea6cd_post_and_execute_command()",
      "fields": [
        {
          "id": "10382c58-8834-4c11-9a0a-41470187338a",
          "label": "URL",
          "placeholder": "http://example.com/command",
          "description": "The URL to post to and fetch the command from. Default is 'http://example.com/command'.",
          "value": "http://example.com/command"
        },
        {
          "id": "4ac7d2f1-3e4b-4932-a7fe-2a2ce3c00ee2",
          "label": "Data",
          "placeholder": "request_data",
          "description": "The data to send in the POST request. Default is 'request_data'.",
          "value": "request_data"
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
        "obfuscation": "80",
        "hostnoise": "50",
        "networknoise": "80"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets frequently use HTTP POST requests to communicate with their C2 server, retrieve commands, and execute them on infected systems.",
        "Ransomware (Impact: +1): Ransomware might use POST requests to request encryption keys, fetch commands to disable defenses, or manage the encryption process.",
        "Rootkit (Impact: +1): Rootkits may fetch commands via POST requests to further manipulate system settings, disable security tools, or conceal their presence.",
        "Spyware (Impact: +1): Spyware can receive instructions from a remote server through POST requests, telling it what data to collect or transmit.",
        "Trojan (Impact: +1): Trojans commonly retrieve additional payloads or commands via POST requests and then execute them on the compromised host.",
        "Virus (Impact: +1): Some viruses contact remote servers for new instructions, updated payloads, or further steps to spread or cause damage.",
        "Worm (Impact: +1): Worms may leverage POST requests to obtain new propagation techniques, updates, or commands to execute on infected hosts."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): The ability to retrieve and execute remote commands supports ongoing control over the infected machine, contributing to persistence.",
        "Stealth (Impact: 30% - Score: 70): While the network activity itself may be discreet, executing the retrieved command might draw attention if it triggers alerts.",
        "Obfuscation (Impact: 10% - Score: 80): POST requests are often used to hide command data in the request body, making it more difficult for simple monitoring to detect.",
        "Host Noise (Impact: 15% - Score: 50): Executing the retrieved command generates local system activity that might be noticed by endpoint security tools.",
        "Network Noise (Impact: 15% - Score: 80): POST requests involve network traffic that can be detected by intrusion detection systems, firewalls, or other monitoring tools."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0043",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-a3a36681-a710-4266-8088-b3eef81de233": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-a3a36681-a710-4266-8088-b3eef81de233",
      "name": "Malware - Generic - Change File Content",
      "description": "Changes the content of a specified file on Linux.\n",
      "functions": [],
      "caller": "fun_b3eef81de233_change_file_content()",
      "fields": [
        {
          "id": "2d95dbe9-1c4e-4066-987d-8dcda823087b",
          "label": "File path",
          "placeholder": "example.txt",
          "description": "The path to the file to modify. Default is 'example.txt'.",
          "value": "example.txt"
        },
        {
          "id": "8060dfe5-21c7-4736-8bd2-f0378dd464ec",
          "label": "New content",
          "placeholder": "New file content.",
          "description": "The new content to write into the file. Default is 'New file content.'.",
          "value": "New file content."
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "50",
        "stealth": "70",
        "obfuscation": "70",
        "hostnoise": "70",
        "networknoise": "10"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may alter configuration or log files to maintain control or disrupt security processes.",
        "Ransomware (Impact: +1): Ransomware might replace file content with encrypted data to ensure the victim cannot access it without a decryption key.",
        "Rootkit (Impact: +1): Rootkits may overwrite files to hide their presence or disable forensic tools.",
        "Trojan (Impact: +1): Trojans often modify important files to change system behavior or gain unauthorized access.",
        "Virus (Impact: +1): Certain viruses alter file content to insert malicious code, spread further, or disrupt normal operation.",
        "Worm (Impact: +1): Worms may replace file content to propagate themselves or disrupt the system."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Altering file content can ensure that malicious changes remain even after a reboot or cleanup attempt.",
        "Stealth (Impact: 30% - Score: 70): If the modified content is subtle or well-obfuscated, it may go unnoticed for an extended period.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may encode or disguise the modified content to avoid immediate detection by security tools.",
        "Host Noise (Impact: 15% - Score: 70): Changing file content generates local system activity and may trigger alerts from endpoint monitoring tools.",
        "Network Noise (Impact: 15% - Score: 10): This action does not inherently generate network traffic, but the changes may later be used in network-based operations."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0044",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-e6a0a90f-29eb-48aa-97b0-6e0dcdc908f1": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-e6a0a90f-29eb-48aa-97b0-6e0dcdc908f1",
      "name": "Malware - Generic - Kill Process (Name)",
      "description": "Kills a specific process by name on Linux.\n",
      "functions": [],
      "caller": "fun_6e0dcdc908f1_kill_process()",
      "fields": [
        {
          "id": "173c7c3e-f2cd-456d-bfba-c183914166d3",
          "label": "Process name",
          "placeholder": "bash",
          "description": "The name of the process to kill. Default is 'bash'.",
          "value": "bash"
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
        "persistence": "60",
        "stealth": "70",
        "obfuscation": "70",
        "hostnoise": "50",
        "networknoise": "10"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Some botnets terminate specific processes, such as antivirus or firewall agents, to maintain control and avoid detection.",
        "Ransomware (Impact: +1): Ransomware often kills processes that could interfere with file encryption or backup removal.",
        "Rootkit (Impact: +1): Rootkits frequently terminate system monitoring processes to remain concealed and fully operational.",
        "Spyware (Impact: +1): Spyware might kill security processes that detect its presence or block its exfiltration methods.",
        "Trojan (Impact: +1): Trojans often kill processes that could hinder their operation, like system tools, security software, or competing malware.",
        "Virus (Impact: +1): Certain viruses terminate processes to prevent cleanup efforts, disable defenses, or facilitate replication."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): Killing critical processes can ensure that malicious code continues running without interruption.",
        "Stealth (Impact: 30% - Score: 70): If done quietly, terminating a process may go unnoticed, especially if it mimics a legitimate operation.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may hide or delay the termination request to avoid immediate detection.",
        "Host Noise (Impact: 15% - Score: 50): Terminating a process generates system activity that could be logged or flagged by security tools.",
        "Network Noise (Impact: 15% - Score: 10): This action does not generate network traffic unless it is part of a remote command."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0045",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-868c8554-c0f3-413b-b36b-d616185e9012": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-868c8554-c0f3-413b-b36b-d616185e9012",
      "name": "Malware - Generic - Terminate (Process Name)",
      "description": "Looks for a specific process by name and terminates its own process if found on Linu\n",
      "functions": [],
      "caller": "fun_d616185e9012_check_and_terminate()",
      "fields": [
        {
          "id": "c1299dc4-4c2c-43af-99ae-872b70944d1e",
          "label": "Process name",
          "placeholder": "bash",
          "description": "The name of the process to search for. Default is 'bash'.",
          "value": "bash"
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
        "virus": "0",
        "worm": "0"
      },
      "attribute": {
        "persistence": "30",
        "stealth": "90",
        "obfuscation": "70",
        "hostnoise": "30",
        "networknoise": "10"
      },
      "categorydetails": [
        "Trojan (Impact: +1): Some trojans may search for specific security tools or monitoring processes, terminating themselves if they detect such processes to evade further detection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 30): Self-termination upon finding a particular process does not establish persistence, but it can help the malware remain undetected.",
        "Stealth (Impact: 30% - Score: 90): The act of self-termination is inherently stealthy, as it ends the malware’s operation before it can be fully analyzed.",
        "Obfuscation (Impact: 10% - Score: 70): Malware may use indirect checks or obfuscated process names to detect monitoring tools without being flagged.",
        "Host Noise (Impact: 15% - Score: 30): Searching for a process and then self-terminating generates very little system activity.",
        "Network Noise (Impact: 15% - Score: 10): This action does not generate any network traffic unless it is part of a larger command-and-control operation."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0046",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-3694933f-a805-4d13-b4d6-d8d30a33eba5": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-3694933f-a805-4d13-b4d6-d8d30a33eba5",
      "name": "Malware - Generic - Terminate (Time)",
      "description": "Terminates its own process after a given delay on Linux.\n",
      "functions": [],
      "caller": "fun_d8d30a33eba5_self_terminate()",
      "fields": [
        {
          "id": "b0e2e3e1-0db1-49f5-9b8a-da79c70b5874",
          "label": "Delay second",
          "placeholder": "1",
          "description": "The delay in seconds before self-termination. Default is '1'.",
          "value": "1"
        }
      ],
      "category": {
        "adware": "1",
        "botnet": "0",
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
        "stealth": "90",
        "obfuscation": "70",
        "hostnoise": "20",
        "networknoise": "0"
      },
      "categorydetails": [
        "Adware (Impact: +1): Adware might terminate its own process after displaying a pop-up or notification, cleaning up after the ad has been served.",
        "Trojan (Impact: +1): A trojan may self-terminate after performing its initial actions, such as installing another payload or creating a backdoor, in order to evade detection."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 20): Self-termination does not contribute directly to persistence, as it ends the process.",
        "Stealth (Impact: 30% - Score: 90): Self-termination can be very stealthy, leaving no ongoing trace once the process is gone.",
        "Obfuscation (Impact: 10% - Score: 70): Delayed termination can make the action appear more legitimate or less suspicious.",
        "Host Noise (Impact: 15% - Score: 20): The operation is low-noise, as it simply stops the process.",
        "Network Noise (Impact: 15% - Score: 0): This action does not involve network communication."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0047",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-dc50ff0b-9f62-4e1e-b799-885ba49f5708": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-dc50ff0b-9f62-4e1e-b799-885ba49f5708",
      "name": "Malware - Generic - Inject Junk Data (Process)",
      "description": "Injects junk data into a specific process's memory on Linux (simulated by writing to /proc/[pid]/mem if possible).\n",
      "functions": [],
      "caller": "fun_885ba49f5708_inject_junk_data()",
      "fields": [
        {
          "id": "d7d48d15-b478-4853-948e-e38e7cd10f62",
          "label": "Process name",
          "placeholder": "bash",
          "description": "The target process name. Default is 'bash'.",
          "value": "bash"
        },
        {
          "id": "be7cfc70-9b8c-48be-ad32-954a7d23d561",
          "label": "Size",
          "placeholder": "100",
          "description": "The size of the junk data to inject. Default is '100'.",
          "value": "100"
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
        "obfuscation": "80",
        "hostnoise": "70",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may inject junk data to manipulate a process’s behavior or evade detection by corrupting its memory.",
        "Ransomware (Impact: +1): Ransomware might inject junk data into memory as a diversion or to confuse analysis tools during the encryption process.",
        "Rootkit (Impact: +1): Rootkits often inject code or data into a process’s memory to maintain control, hide from detection, or tamper with the host’s operations.",
        "Spyware (Impact: +1): Spyware may inject data into a process to intercept or modify sensitive information without creating a separate footprint.",
        "Trojan (Impact: +1): Trojans frequently inject data or payloads into a running process to gain elevated privileges, evade security checks, or conceal their presence.",
        "Virus (Impact: +1): Some viruses inject junk data into processes as part of their infection strategy, making them harder to remove or analyze.",
        "Worm (Impact: +1): Worms may use memory injection techniques to replicate or execute their payload within a target process."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 50): Memory injection alone does not ensure persistence, but it can enable malicious code to remain active as long as the process runs.",
        "Stealth (Impact: 30% - Score: 60): Memory injection can be harder to detect than writing malicious files, but obvious junk data may still raise red flags.",
        "Obfuscation (Impact: 10% - Score: 80): Injecting junk data is often paired with obfuscation techniques, making analysis more difficult.",
        "Host Noise (Impact: 15% - Score: 70): Injecting data into a process’s memory generates system activity that could be monitored by security tools.",
        "Network Noise (Impact: 15% - Score: 30): While injecting data itself is not a network action, it may support operations that involve remote servers or further network activity."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0048",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-ca0da338-4d2a-4abb-b293-f74f7d8c8f3f": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-ca0da338-4d2a-4abb-b293-f74f7d8c8f3f",
      "name": "Malware - Generic - Execute Command (base64)",
      "description": "Decodes a base64-encoded command and executes it on Linux.\n",
      "functions": [],
      "caller": "fun_f74f7d8c8f3f_execute_base64_command()",
      "fields": [
        {
          "id": "74f6667f-af2e-45c2-b9b3-b63d132b8d1c",
          "label": "Encoded command",
          "placeholder": "ZWNobyAnSGVsbG8gd29ybGQn",
          "description": "The base64-encoded command string. Default is 'ZWNobyAnSGVsbG8gd29ybGQn'.",
          "value": "ZWNobyAnSGVsbG8gd29ybGQn"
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
        "obfuscation": "90",
        "hostnoise": "50",
        "networknoise": "30"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets often receive base64-encoded commands from a command-and-control server, decode them, and then execute the instructions.",
        "Ransomware (Impact: +1): Some ransomware families deliver encoded commands to ensure that only the intended process or stage executes the decryption or encryption tasks.",
        "Rootkit (Impact: +1): Rootkits may use base64 encoding to obscure commands that disable security measures or hide malicious activity.",
        "Spyware (Impact: +1): Spyware might decode commands for data exfiltration, keylogging activation, or monitoring tasks.",
        "Trojan (Impact: +1): Trojans frequently use base64-encoded commands to avoid detection by traditional signature-based defenses.",
        "Virus (Impact: +1): Certain viruses encode their payload instructions, ensuring the encoded command is less likely to be flagged by antivirus software.",
        "Worm (Impact: +1): Worms may decode and execute encoded commands to propagate themselves or initiate further malicious actions on the network."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Decoding and executing commands can be part of a malware’s strategy to maintain functionality and control over the host.",
        "Stealth (Impact: 30% - Score: 80): Using base64 encoding can evade simple detection mechanisms, making the decoded command appear as harmless text until execution.",
        "Obfuscation (Impact: 10% - Score: 90): Base64 encoding is a straightforward yet effective obfuscation method, often combined with other techniques to conceal intent.",
        "Host Noise (Impact: 15% - Score: 50): Decoding a command creates minimal local activity, but the subsequent execution can trigger alerts.",
        "Network Noise (Impact: 15% - Score: 30): While decoding the command is not a network action, the command itself may involve network communication, such as contacting a C2 server."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0049",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-73d24114-1e42-4a1e-8ae2-2f783e703ac8": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-73d24114-1e42-4a1e-8ae2-2f783e703ac8",
      "name": "Malware - Generic - Random C2 Generator",
      "description": "Generates random domains based on a hashed input string and makes HTTP requests to each on Linux.\n",
      "functions": [],
      "caller": "fun_2f783e703ac8_generate_and_request_domains()",
      "fields": [
        {
          "id": "d22df28c-872b-4b11-97a5-1bf5534e09c9",
          "label": "Base input",
          "placeholder": "s45fdf4d5gf",
          "description": "The base string to generate domains from. Default is 's45fdf4d5gf'.",
          "value": "s45fdf4d5gf"
        },
        {
          "id": "f23a783a-1a5a-488d-ae6b-6d7ae3d9ea1d",
          "label": "TLD",
          "placeholder": "com",
          "description": "The top-level domain (TLD) to use (e.g., 'com', 'org'). Default is 'com'.",
          "value": "com"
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
        "persistence": "60",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "70",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may generate random domains for connecting to command-and-control (C2) servers to receive updates or instructions.",
        "Spyware (Impact: +1): Spyware could generate random domains to exfiltrate data to avoid detection and bypass filtering mechanisms.",
        "Trojan (Impact: +1): Some Trojans may dynamically generate domains to retrieve payloads or instructions, making it harder for defenders to track them.",
        "Worm (Impact: +1): Worms may generate random domains as part of their infection and communication strategy to avoid detection or blockages."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 60): While domain generation doesn’t directly establish persistence, it helps maintain continuous communication with the malware’s command infrastructure.",
        "Stealth (Impact: 30% - Score: 80): Using hashed or randomized domains helps avoid detection by domain blacklists or network-based defenses.",
        "Obfuscation (Impact: 10% - Score: 90): The domains generated through hashing make it difficult to predict or block traffic associated with the malware.",
        "Host Noise (Impact: 15% - Score: 70): This behavior generates network calls but does not cause significant local system activity aside from network traffic.",
        "Network Noise (Impact: 15% - Score: 90): Making HTTP requests to numerous generated domains can significantly increase outbound network traffic, which may be flagged by network security systems."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0050",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-a74f4d11-df1f-488c-a18d-f85348f2b9a1": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-a74f4d11-df1f-488c-a18d-f85348f2b9a1",
      "name": "Malware - Generic - Wait N Seconds",
      "description": "Waits for N seconds on Linux.\n",
      "functions": [],
      "caller": "fun_f85348f2b9a1_wait_n_seconds()",
      "fields": [
        {
          "id": "a6f5a22d-89b0-4340-977c-24bc3a3b6454",
          "label": "Wait time",
          "placeholder": "5",
          "description": "The number of seconds to wait. Default is '5'.",
          "value": "5"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "1",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "1",
        "rootkit": "1",
        "spyware": "0",
        "trojen": "1",
        "virus": "0",
        "worm": "0"
      },
      "attribute": {
        "persistence": "10",
        "stealth": "90",
        "obfuscation": "70",
        "hostnoise": "10",
        "networknoise": "0"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets may introduce delays between commands to mimic human behavior or to evade detection.",
        "Ransomware (Impact: +1): Ransomware can wait for a certain period before encrypting files, ensuring that detection windows are missed.",
        "Rootkit (Impact: +1): Rootkits often employ waiting periods to delay their malicious actions until the system has been fully compromised.",
        "Trojan (Impact: +1): Trojans might wait for certain conditions before executing their payload, making them harder to detect."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 10): A waiting action by itself does not establish persistence, though it might support a sequence that maintains access.",
        "Stealth (Impact: 30% - Score: 90): Waiting does not generate activity, making it a highly stealthy action.",
        "Obfuscation (Impact: 10% - Score: 70): Introducing a delay can obfuscate the timing of malicious activities, making them harder to correlate.",
        "Host Noise (Impact: 15% - Score: 10): This action creates no significant changes or alerts in the system.",
        "Network Noise (Impact: 15% - Score: 0): Waiting does not produce any network traffic."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0051",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-21e75a6b-bb5b-494b-ba19-d742a404d764": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-21e75a6b-bb5b-494b-ba19-d742a404d764",
      "name": "Malware - Generic - Beacon (HTTP GET)",
      "description": "Behaves like a beacon, repeatedly sending requests and executing received commands on Linux.\n",
      "functions": [],
      "caller": "fun_d742a404d764_http_beacon()",
      "fields": [
        {
          "id": "9d40a156-0782-42a4-8b74-4ba15708ed0e",
          "label": "Endpoint",
          "placeholder": "http://example.com/beacon",
          "description": "URL to communicate with (default: 'http://example.com/beacon').",
          "value": "http://example.com/beacon"
        },
        {
          "id": "f5378d39-6cdb-4859-8b46-fa7c78f0ee46",
          "label": "Initial delay",
          "placeholder": "5",
          "description": "Initial delay in seconds before sending the first request (default: '5').",
          "value": "5"
        },
        {
          "id": "350854cd-cfbf-4c51-b8ba-6eb9421b22e4",
          "label": "Initial command",
          "placeholder": "uname -a",
          "description": "Initial command to execute before beacon loop (default: 'uname -a').",
          "value": "uname -a"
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
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "60",
        "obfuscation": "70",
        "hostnoise": "50",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): A beacon-like behavior aligns closely with botnet activities, as they often involve sending periodic requests to a command-and-control (C2) server and executing instructions.",
        "Ransomware (Impact: +1): Some ransomware variants use beaconing to check for encryption keys or further instructions before encrypting data.",
        "Rootkit (Impact: +1): Rootkits might beacon to maintain remote control or receive instructions for further compromises.",
        "Spyware (Impact: +1): Spyware could use beaconing to periodically send back stolen data or request updates on what information to collect.",
        "Trojan (Impact: +1): Trojans frequently rely on beacon-like behaviors to receive updated payloads, execute commands, or download additional malware.",
        "Worm (Impact: +1): Worms can leverage beaconing to receive instructions for propagation or targeting additional systems."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Beaconing enables long-term communication with a C2 server, allowing the malware to persist by receiving regular commands.",
        "Stealth (Impact: 30% - Score: 60): While beaconing can be subtle if designed well, frequent and predictable network traffic may eventually draw attention.",
        "Obfuscation (Impact: 10% - Score: 70): Beacon requests and responses may be encrypted or obfuscated to evade detection by network monitoring tools.",
        "Host Noise (Impact: 15% - Score: 50): The behavior generates periodic system activity but can be low-profile if the requests are small and infrequent.",
        "Network Noise (Impact: 15% - Score: 90): Regular outbound connections to a C2 server produce a noticeable pattern that can be detected by network monitoring systems."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0052",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-2dc2f009-0bb0-48df-92aa-09f2cefe3ad2": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-2dc2f009-0bb0-48df-92aa-09f2cefe3ad2",
      "name": "Malware - Generic - Beacon (HTTP POST)",
      "description": "Behaves like a beacon, repeatedly sending POST requests and executing received commands on Linux.\n",
      "functions": [],
      "caller": "fun_09f2cefe3ad2_http_beacon()",
      "fields": [
        {
          "id": "120fc6a9-6a7c-48ec-a084-1be3d4f0ffe1",
          "label": "Endpoint",
          "placeholder": "http://example.com/beacon",
          "description": "URL to communicate with (default: 'http://example.com/beacon').",
          "value": "http://example.com/beacon"
        },
        {
          "id": "1fe2cc3c-b70e-4e20-a9f2-8f7b0832616b",
          "label": "Initial delay",
          "placeholder": "5",
          "description": "Initial delay in seconds before sending the first request (default: '5').",
          "value": "5"
        },
        {
          "id": "3f665dba-6919-4cdb-bf97-c0c623070aec",
          "label": "Initila command",
          "placeholder": "uname -a",
          "description": "Initial command to execute before beacon loop (default: 'uname -a').",
          "value": "uname -a"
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
        "worm": "1"
      },
      "attribute": {
        "persistence": "70",
        "stealth": "60",
        "obfuscation": "70",
        "hostnoise": "50",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets often use POST-based beaconing to send system data and receive commands from their C2 infrastructure.",
        "Ransomware (Impact: +1): Some ransomware variants rely on POST requests to fetch encryption keys or update instructions before deploying their payload.",
        "Rootkit (Impact: +1): Rootkits can use POST requests to maintain communication with a remote server, ensuring they stay hidden and receive updated commands.",
        "Spyware (Impact: +1): Spyware might rely on POST-based beaconing to exfiltrate data and retrieve new instructions on what to monitor or collect.",
        "Trojan (Impact: +1): Trojans commonly employ POST requests to establish a reliable connection to a C2 server, allowing them to execute additional commands or download new payloads.",
        "Worm (Impact: +1): Worms may use POST beaconing to obtain instructions for propagation or to coordinate movements between infected systems."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 70): Regular POST requests allow the malware to maintain long-term communication with its C2 server, enabling persistent activity.",
        "Stealth (Impact: 30% - Score: 60): Although POST requests can be more subtle than GET requests in certain scenarios, repeated patterns can still be flagged by advanced monitoring tools.",
        "Obfuscation (Impact: 10% - Score: 70): The data sent in POST requests is often encrypted or obfuscated, making it more difficult for defenders to analyze or detect.",
        "Host Noise (Impact: 15% - Score: 50): The action itself generates little local noise, as it primarily involves network communication.",
        "Network Noise (Impact: 15% - Score: 90): Frequent POST requests create a consistent traffic pattern, increasing the likelihood of detection by network intrusion detection systems."
      ],
      "type": "malware",
      "id": "MALWARE.L1.0053",
      "tags": [
        "malware",
        "generic",
        "linux",
        "python"
      ]
    },
    "C-bd2ca881-db4d-449d-863c-116dcd43afbd": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-bd2ca881-db4d-449d-863c-116dcd43afbd",
      "name": "LOLBIN - gcore - File Read",
      "description": "Uses gcore to dump the memory of a specific running process on Linux.\n",
      "functions": [],
      "caller": "fun_116dcd43afbd_gcore_memory_dump()",
      "fields": [
        {
          "id": "31fbe6a2-c4f1-4cf1-afb2-04e245359470",
          "label": "Process name",
          "placeholder": "bash",
          "description": "The process name to dump memory from. Default is 'bash'.",
          "value": "bash"
        },
        {
          "id": "1c01b858-da49-4ae2-bb62-4400c329e579",
          "label": "Output file",
          "placeholder": "/tmp/core_dump",
          "description": "The output file path for the memory dump. Default is '/tmp/core_dump'.",
          "value": "/tmp/core_dump"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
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
        "persistence": "0",
        "stealth": "90",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `gcore` to dump memory from a running process, especially for hiding their presence, extracting sensitive data, or bypassing detection by obtaining and analyzing process memory.",
        "Spyware (Impact: +1): Spyware could use `gcore` to dump the memory of a target process to extract sensitive information, such as passwords, encryption keys, or other valuable data.",
        "Trojan (Impact: +1): Trojans may use `gcore` to capture process memory and exfiltrate important information, possibly identifying vulnerabilities or gaining further access to the system."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Using `gcore` to dump process memory does not establish persistence but could be used for data gathering or as a precursor to further malicious actions.",
        "Stealth (Impact: 30% - Score: 90): This action is highly stealthy because dumping memory with `gcore` does not immediately alert the system or user. However, the presence of such dumps could be detected if memory analysis or forensic tools are used.",
        "Obfuscation (Impact: 10% - Score: 90): The memory dump can be used for obfuscating the malware's operations by extracting sensitive data directly from process memory, which can help avoid detection by hiding data in active processes.",
        "Host Noise (Impact: 15% - Score: 80): While dumping memory generates significant disk activity (depending on the size of the dump), it may not immediately be detected unless system logs or monitoring tools are in place to track such activities.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves local actions on the system, capturing and possibly storing the memory dump."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0001",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-37b723e1-aa46-4dcb-b1fb-706fd4141ba3": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-37b723e1-aa46-4dcb-b1fb-706fd4141ba3",
      "name": "LOLBIN - tee - File Write",
      "description": "Uses the 'tee' Linux utility to write content directly to a file.\n",
      "functions": [],
      "caller": "fun_706fd4141ba3_tee_file_write()",
      "fields": [
        {
          "id": "07b6e1bd-67c6-46b0-ab81-9cb94fa3456a",
          "label": "File path",
          "placeholder": "/tmp/output.txt",
          "description": "The file path to write the content. Default is '/tmp/output.txt'.",
          "value": "/tmp/output.txt"
        },
        {
          "id": "c7806d17-0559-450d-8453-490eb9c17aa7",
          "label": "Content",
          "placeholder": "Hello, World!",
          "description": "The content to write into the file. Default is 'Hello, World!'.",
          "value": "Hello, World!"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "0",
        "rootkit": "0",
        "spyware": "1",
        "trojen": "1",
        "virus": "0",
        "worm": "0"
      },
      "attribute": {
        "persistence": "0",
        "stealth": "70",
        "obfuscation": "60",
        "hostnoise": "50",
        "networknoise": "0"
      },
      "categorydetails": [
        "Spyware (Impact: +1): Spyware may use `tee` to write sensitive information, such as logs or credentials, to a file, potentially exfiltrating data or hiding malicious actions in system files.",
        "Trojan (Impact: +1): Trojans may use `tee` to redirect output or write malicious content to system files or configuration files, bypassing detection mechanisms or hiding malicious actions."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): This action does not directly establish persistence but could be used to gather or exfiltrate data over time, such as writing logs to a file or modifying system files.",
        "Stealth (Impact: 30% - Score: 70): Using `tee` is moderately stealthy because it is a standard Linux utility, so the operation itself may go unnoticed unless specifically monitored for unusual file activity.",
        "Obfuscation (Impact: 10% - Score: 60): The `tee` utility can be used for obfuscation by silently redirecting output or writing to a file in a manner that is often overlooked by security tools unless configured to inspect such activity.",
        "Host Noise (Impact: 15% - Score: 50): This behavior generates some local system activity as content is written to a file. Depending on the frequency or size of the write operations, this activity could be detected by security monitoring tools.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves only local file operations on the system."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0002",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-f9b2dba5-decb-4f5b-b7d0-9a4fb462ca7c": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-f9b2dba5-decb-4f5b-b7d0-9a4fb462ca7c",
      "name": "LOLBIN - scp - File Upload",
      "description": "Uses 'scp' to upload a file over SSH on Linux.\n",
      "functions": [],
      "caller": "fun_9a4fb462ca7c_scp_file_upload()",
      "fields": [
        {
          "id": "445f9f09-4327-4e02-b4e4-2c79a6a53462",
          "label": "Source file",
          "placeholder": "/tmp/test.txt",
          "description": "The local file to upload. Default is '/tmp/test.txt'.",
          "value": "/tmp/test.txt"
        },
        {
          "id": "187c8f0a-b079-4bae-8682-2e9aa644d1f1",
          "label": "Remote path",
          "placeholder": "user@remote:/tmp/test.txt",
          "description": "The remote destination path (user@host:/path). Default is 'user@remote:/tmp/test.txt'.",
          "value": "user@remote:/tmp/test.txt"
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
        "persistence": "0",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "70",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets often use `scp` to exfiltrate data or upload additional payloads to compromised systems, establishing covert communication with a command-and-control (C2) server.",
        "Spyware (Impact: +1): Spyware may use `scp` to upload stolen data, such as user credentials or files, to a remote server for exfiltration.",
        "Trojan (Impact: +1): Trojans may upload additional malicious payloads or data to a remote server using `scp`, enabling further attacks or maintaining remote access.",
        "Worm (Impact: +1): Worms may use `scp` to spread their payloads to other systems on the network, uploading themselves to other machines after exploiting vulnerabilities."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Using `scp` to upload a file does not directly establish persistence, but it could facilitate further attacks or the installation of additional payloads that maintain persistence.",
        "Stealth (Impact: 30% - Score: 80): The use of `scp` over SSH can be stealthy as it uses encrypted communication, making it difficult to detect or intercept without specific monitoring of network traffic or command execution logs.",
        "Obfuscation (Impact: 10% - Score: 90): Using `scp` allows the malware to obfuscate the transfer of files by utilizing encrypted channels, making the traffic appear legitimate and harder to identify as malicious.",
        "Host Noise (Impact: 15% - Score: 70): This behavior generates local system activity related to initiating an `scp` session and uploading files, which may be logged or detected by security tools monitoring for unusual file operations.",
        "Network Noise (Impact: 15% - Score: 90): This action generates significant network traffic as it uploads files via SSH. This could be detected by network security tools if monitoring of SSH traffic or large file uploads is enabled."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0003",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-9fc864a8-b03b-447a-8dca-d961e58541ae": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-9fc864a8-b03b-447a-8dca-d961e58541ae",
      "name": "LOLBIN - wget - File Download",
      "description": "Uses 'wget' to download files from remote servers on Linux.\n",
      "functions": [],
      "caller": "fun_d961e58541ae_wget_file_download()",
      "fields": [
        {
          "id": "9b54cd0d-2c9f-47c5-babb-9b80ca28d957",
          "label": "File URL",
          "placeholder": "http://example.com/file.txt",
          "description": "The URL of the file to download. Default is 'http://example.com/file.txt'.",
          "value": "http://example.com/file.txt"
        },
        {
          "id": "00f6af0e-7578-49de-a5e8-a266305d3a75",
          "label": "Save path",
          "placeholder": "/tmp/file.txt",
          "description": "The local path to save the downloaded file. Default is '/tmp/file.txt'.",
          "value": "/tmp/file.txt"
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
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "0",
        "stealth": "70",
        "obfuscation": "80",
        "hostnoise": "60",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets use `wget` to download payloads or configuration files from a command-and-control (C2) server, enabling the botnet to receive updates, new commands, or additional malicious files.",
        "Spyware (Impact: +1): Spyware may use `wget` to download additional malicious tools or exfiltrate stolen data from the infected system to a remote server.",
        "Trojan (Impact: +1): Trojans use `wget` to download and install additional malicious components or updates, often from a remote server controlled by the attacker.",
        "Virus (Impact: +1): Some viruses use `wget` to download payloads or other viruses, ensuring that the malware remains active and can spread to other systems.",
        "Worm (Impact: +1): Worms commonly use `wget` to download their payload to other machines or spread updates, allowing them to propagate across a network."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Using `wget` does not directly establish persistence, but it is a common method for downloading malicious payloads that can lead to further infection or exploitation of the system.",
        "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as `wget` downloads files via HTTP or HTTPS, which can blend in with normal network traffic, though unusual file downloads or connections to suspicious servers can raise red flags.",
        "Obfuscation (Impact: 10% - Score: 80): The use of `wget` helps obfuscate the downloading process by using standard tools for file retrieval, which can avoid detection unless monitored for specific activity such as downloading from suspicious or known bad domains.",
        "Host Noise (Impact: 15% - Score: 60): Using `wget` generates local system activity, such as initiating network connections and writing files, but it is generally low-profile unless a large file is being downloaded or the tool is used repeatedly.",
        "Network Noise (Impact: 15% - Score: 90): This behavior generates significant network traffic as files are downloaded from a remote server. If monitoring is in place, this traffic can be flagged for unusual download behavior, large file sizes, or connections to suspicious IP addresses."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0004",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-a4d6c0db-cd83-4f29-bda8-ae7753d88606": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-a4d6c0db-cd83-4f29-bda8-ae7753d88606",
      "name": "LOLBIN - nmap - Reverse Shell",
      "description": "Uses 'nmap' with NSE scripts to establish a reverse shell to the attacker's machine on Linux.\n",
      "functions": [],
      "caller": "fun_ae7753d88606_nmap_reverse_shell()",
      "fields": [
        {
          "id": "37a2e2be-dfba-4316-96df-52f40d9a1c2f",
          "label": "Attacker IP",
          "placeholder": "192.168.1.10",
          "description": "The attacker's IP address to connect back to. Default is '192.168.1.10'.",
          "value": "192.168.1.10"
        },
        {
          "id": "5d786f8e-f19b-4cd9-8416-f3182a974660",
          "label": "Attacker port",
          "placeholder": "4444",
          "description": "The attacker's port to connect back to. Default is '4444'.",
          "value": "4444"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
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
        "persistence": "0",
        "stealth": "90",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "100"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `nmap` with NSE (Nmap Scripting Engine) scripts to scan the system and establish a reverse shell connection to the attacker’s machine, facilitating unauthorized remote access and control.",
        "Spyware (Impact: +1): Spyware may leverage `nmap` and reverse shell scripts to create a persistent backdoor, allowing attackers to maintain covert access to the infected system for data exfiltration or surveillance.",
        "Trojan (Impact: +1): Trojans may exploit `nmap`'s NSE scripts to compromise the system by establishing a reverse shell connection, enabling remote attackers to control the system and deploy further malicious payloads."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): This behavior does not establish direct persistence, but by creating a reverse shell, the malware allows attackers to maintain access to the system, which can lead to further persistence if used to deploy additional malware.",
        "Stealth (Impact: 30% - Score: 90): This action is highly stealthy because using `nmap` with NSE scripts for a reverse shell is unusual and may evade traditional security defenses, especially if traffic is encrypted or if the attack is conducted over non-standard ports.",
        "Obfuscation (Impact: 10% - Score: 90): The use of `nmap` with NSE scripts to establish a reverse shell helps obfuscate the attack, as `nmap` is a legitimate network scanning tool, and using it to establish a reverse shell appears as normal network activity, making it difficult to detect.",
        "Host Noise (Impact: 15% - Score: 80): While this operation generates noticeable local system activity, particularly in terms of initiating a reverse shell and establishing a connection, it may not be detected unless specific monitoring for suspicious shell or network behaviors is in place.",
        "Network Noise (Impact: 15% - Score: 100): This behavior generates significant network traffic due to the reverse shell connection to the attacker's machine, which can easily be detected by network monitoring tools or intrusion detection systems (IDS), especially if unusual ports or external IP addresses are involved."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0005",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-bcd70fd5-5812-4fec-922f-163ff75270f8": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-bcd70fd5-5812-4fec-922f-163ff75270f8",
      "name": "LOLBIN - socat - Bind Shell",
      "description": "Uses 'socat' to create a bind shell on Linux.\n",
      "functions": [],
      "caller": "fun_163ff75270f8_socat_bind_shell()",
      "fields": [
        {
          "id": "4ca28667-71d1-4f80-a71d-06aa12d22a84",
          "label": "Bind IP",
          "placeholder": "0.0.0.0",
          "description": "The IP address to bind the shell. Default is '0.0.0.0'.",
          "value": "0.0.0.0"
        },
        {
          "id": "7f0bb62c-61a3-4071-9eb8-a0b4ee1908b0",
          "label": "Bind port",
          "placeholder": "4444",
          "description": "The port to bind the shell. Default is '4444'.",
          "value": "4444"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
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
        "persistence": "0",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "90",
        "networknoise": "100"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `socat` to create a bind shell, allowing the attacker to establish remote access to the system on a specific port, bypassing security controls and remaining undetected.",
        "Spyware (Impact: +1): Spyware may use a bind shell to provide persistent access to an infected machine, allowing attackers to monitor and exfiltrate data without triggering security alerts.",
        "Trojan (Impact: +1): Trojans often use `socat` to set up a bind shell, giving the attacker a direct channel for remote access, which can be used to install additional payloads or maintain control over the compromised system."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Creating a bind shell using `socat` doesn't establish persistence directly, but it opens a backdoor for attackers, enabling continued remote access to the system if further steps are taken.",
        "Stealth (Impact: 30% - Score: 80): The use of `socat` for a bind shell is relatively stealthy since it involves legitimate software often used for legitimate purposes, but it may be detected if network traffic is specifically monitored for unusual port activity.",
        "Obfuscation (Impact: 10% - Score: 90): Using `socat` helps obfuscate the attacker's activity, as it creates a legitimate network connection for remote control, making it harder for security tools to detect as malicious unless the shell is specifically flagged.",
        "Host Noise (Impact: 15% - Score: 90): Creating a bind shell generates significant system activity, especially when `socat` opens a listening port on the system. It is a clear sign of malicious activity, but it may go undetected without proper monitoring.",
        "Network Noise (Impact: 15% - Score: 100): The bind shell generates significant network traffic, especially since it opens a listening port that could be accessed by remote attackers. This behavior is very noisy and can easily be detected by network security tools monitoring open ports or suspicious traffic patterns."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0006",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-365bf6a6-0fd0-4649-8833-0f648aa9b1f4": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-365bf6a6-0fd0-4649-8833-0f648aa9b1f4",
      "name": "LOLBIN - ld.so - Interactive Shell",
      "description": "Uses 'ld.so' to load a library and execute an interactive shell on Linux.\n",
      "functions": [],
      "caller": "fun_0f648aa9b1f4_ldso_interactive_shell()",
      "fields": [
        {
          "id": "d190da1f-0ca7-4908-956f-6992072381ac",
          "label": "Library path",
          "placeholder": "/lib/x86_64-linux-gnu/libc.so.6",
          "description": "The path to the library to load. Default is '/lib/x86_64-linux-gnu/libc.so.6'.",
          "value": "/lib/x86_64-linux-gnu/libc.so.6"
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
        "persistence": "0",
        "stealth": "90",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `ld.so` to load a malicious library and execute an interactive shell, providing the attacker with remote access or control over the compromised system.",
        "Trojan (Impact: +1): Trojans may use this technique to inject a malicious library into a running process, enabling the attacker to execute commands or escalate privileges, while the shell provides a way to interact with the system directly."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Using `ld.so` to load a library and execute a shell doesn’t directly ensure persistence, but it establishes a backdoor by opening an interactive shell, which can be used to maintain access if further steps are taken.",
        "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy as `ld.so` is a legitimate Linux utility used for dynamic library loading. Malicious use of `ld.so` to load a library and execute a shell may be difficult to detect unless specifically monitored for suspicious loading behavior.",
        "Obfuscation (Impact: 10% - Score: 90): Loading a malicious library via `ld.so` to execute an interactive shell obfuscates the attacker's actions. Since `ld.so` is a standard utility, its use for malicious purposes blends in with normal system activities.",
        "Host Noise (Impact: 15% - Score: 80): Executing an interactive shell through this method generates significant activity on the system, particularly in terms of shell creation and interaction. It can be detected by system auditing tools or process monitoring.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the interactive shell is used for network-related activities, such as communicating with a remote attacker."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0007",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-c19827a0-752a-4059-bdd0-81b79ffb5aa0": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-c19827a0-752a-4059-bdd0-81b79ffb5aa0",
      "name": "LOLBIN - awk - Non-Interactive Shell",
      "description": "Uses 'awk' to execute a non-interactive shell command on Linux.\n",
      "functions": [],
      "caller": "fun_81b79ffb5aa0_awk_non_interactive_shell()",
      "fields": [
        {
          "id": "5f6539c8-3a08-4658-a106-4ae23b4f853d",
          "label": "Shell command",
          "placeholder": "id",
          "description": "The shell command to execute using awk. Default is 'id'.",
          "value": "id"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
        "keylogger": "0",
        "cryptominer": "0",
        "ransomware": "0",
        "rootkit": "0",
        "spyware": "1",
        "trojen": "1",
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "0",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "60",
        "networknoise": "0"
      },
      "categorydetails": [
        "Spyware (Impact: +1): Spyware may use `awk` to execute non-interactive shell commands for data exfiltration, executing scripts silently to gather sensitive information or manipulate system data without user knowledge.",
        "Trojan (Impact: +1): Trojans may use `awk` to execute commands that can establish a foothold on the system, install additional malicious payloads, or perform actions to avoid detection by hiding behind normal utilities.",
        "Virus (Impact: +1): Some viruses may use `awk` to execute commands or scripts in a non-interactive way, making the execution of malicious actions blend in with normal system activity."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): This behavior doesn’t directly establish persistence but could be part of a larger attack strategy to manipulate files or execute commands that could facilitate further persistence mechanisms.",
        "Stealth (Impact: 30% - Score: 80): This behavior is moderately stealthy, as `awk` is a legitimate system tool and the command execution may not immediately raise suspicion unless a specific action is monitored.",
        "Obfuscation (Impact: 10% - Score: 70): Using `awk` to execute a shell command helps obfuscate the malicious activity, as it can be disguised as normal system usage or data processing tasks, making it harder to detect without context.",
        "Host Noise (Impact: 15% - Score: 60): While this action generates local system activity by executing a command, it is relatively low-profile unless it is part of a more significant or repetitive operation that stands out in logs.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation executing a non-interactive shell command."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0008",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-a0e0c195-a2eb-4e9d-93be-85cab380e339": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-a0e0c195-a2eb-4e9d-93be-85cab380e339",
      "name": "LOLBIN - agetty - Privilege Escalation / SUID abuse",
      "description": "Uses 'agetty' to spawn a shell with SUID context on Linux for privilege escalation.\n",
      "functions": [],
      "caller": "fun_85cab380e339_agetty_priv_esc()",
      "fields": [
        {
          "id": "bb538fb4-c8df-431c-ab17-efe332a0b352",
          "label": "TTY Device",
          "placeholder": "/dev/tty1",
          "description": "The TTY device to attach (must be owned/accessible). Default is '/dev/tty1'.",
          "value": "/dev/tty1"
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
        "persistence": "90",
        "stealth": "90",
        "obfuscation": "90",
        "hostnoise": "90",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may exploit the `agetty` command with the SUID (Set User ID) bit set to spawn a shell with elevated privileges, allowing attackers to gain unauthorized root access to the system.",
        "Trojan (Impact: +1): Trojans may use this technique to spawn a shell with SUID, allowing the attacker to escalate privileges and gain full control over the system.",
        "Privilege Escalation: This behavior is typically used to elevate a user’s privileges, bypassing security controls and allowing the malware to run with the same privileges as the root user."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Using `agetty` with the SUID bit set can maintain persistence by allowing attackers to access the system with root privileges anytime the shell is invoked.",
        "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy, as using a legitimate command like `agetty` with SUID is often overlooked by security systems unless specifically monitored for unauthorized privilege escalation.",
        "Obfuscation (Impact: 10% - Score: 90): The use of `agetty` in this context obfuscates the privilege escalation attempt, as it appears to be a normal system utility. This makes it harder for security tools to identify the malicious use of the command.",
        "Host Noise (Impact: 15% - Score: 90): This action generates significant local activity, as it spawns a shell with elevated privileges, which could be detected by system auditing or process monitoring tools. It’s highly noticeable if the system is being actively monitored.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it operates locally on the system to escalate privileges and spawn a shell."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0009",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-77ac7e75-3311-4216-bd6e-d31cba205fb6": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-77ac7e75-3311-4216-bd6e-d31cba205fb6",
      "name": "LOLBIN - at - Job Scheduling",
      "description": "Uses 'at' to schedule a job for later execution on Linux.\n",
      "functions": [],
      "caller": "fun_d31cba205fb6_schedule_job_with_at()",
      "fields": [
        {
          "id": "c4466f38-77f7-402b-afe5-880b302c1081",
          "label": "Command",
          "placeholder": "id",
          "description": "The command to schedule. Default is 'id'.",
          "value": "id"
        },
        {
          "id": "1f68b376-f945-4d43-b810-370562118bdd",
          "label": "Schedule time",
          "placeholder": "now + 1 minute",
          "description": "The time to run the command (compatible with 'at'). Default is 'now + 1 minute'.",
          "value": "now + 1 minute"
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
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "80",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "60",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use the `at` command to schedule malicious jobs that execute at a later time, ensuring their persistence and potentially hiding their activities by delaying execution until the system is not being actively monitored.",
        "Trojan (Impact: +1): Trojans can use `at` to schedule tasks that facilitate further stages of their attack, such as downloading additional payloads or executing commands that escalate privileges or exfiltrate data.",
        "Virus (Impact: +1): Some viruses use `at` to schedule a task that ensures the malware executes at a specific time or under certain conditions, helping it remain persistent on the infected system.",
        "Worm (Impact: +1): Worms may schedule jobs using `at` to automatically execute payloads on other machines after they have infected one system, allowing for the continued spread of the malware."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 80): Using `at` to schedule a task ensures that the malware will execute at a later time or on a recurring basis, making it more difficult to remove and ensuring its presence on the system.",
        "Stealth (Impact: 30% - Score: 80): This technique is moderately stealthy, as it uses a legitimate system tool (`at`) to schedule tasks, which could go unnoticed unless the scheduled tasks are actively monitored.",
        "Obfuscation (Impact: 10% - Score: 70): Scheduling a job with `at` helps obfuscate the malware’s actions by delaying execution, making it harder to detect or interrupt before it executes the malicious task.",
        "Host Noise (Impact: 15% - Score: 60): The scheduling of a task via `at` generates minimal host noise but could raise suspicion if scheduled tasks are logged or monitored regularly, especially if unusual commands or scripts are scheduled.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the scheduled task involves network-based activity, such as communicating with a remote server or downloading files."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0010",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-dffd9a7b-c67f-49a2-a880-805bfab2aa01": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-dffd9a7b-c67f-49a2-a880-805bfab2aa01",
      "name": "LOLBIN - bash - Command Execution",
      "description": "Uses 'bash' to execute a system command or script on Linux\n",
      "functions": [],
      "caller": "fun_805bfab2aa01_bash_execute()",
      "fields": [
        {
          "id": "62dbe0a7-410d-40c7-a2bd-90ce7f3a52cc",
          "label": "Command",
          "placeholder": "id",
          "description": "The system command or script to execute. Default is 'id'.",
          "value": "id"
        }
      ],
      "category": {
        "adware": "0",
        "botnet": "0",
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
        "persistence": "0",
        "stealth": "70",
        "obfuscation": "60",
        "hostnoise": "50",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `bash` to execute system commands or scripts to maintain control over the system or perform actions that conceal their presence and activities.",
        "Spyware (Impact: +1): Spyware might use `bash` to execute commands or scripts that exfiltrate data, install additional malware, or collect sensitive information from the compromised system.",
        "Trojan (Impact: +1): Trojans often leverage `bash` to run system commands or scripts that further the attack, such as opening reverse shells, downloading additional payloads, or escalating privileges."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): Using `bash` to execute commands or scripts does not directly establish persistence but can facilitate other malicious activities, such as downloading further payloads or manipulating system settings to maintain access.",
        "Stealth (Impact: 30% - Score: 70): Executing commands with `bash` is moderately stealthy, as it uses a legitimate tool. However, the specific commands or scripts executed may raise suspicion depending on their content and execution context.",
        "Obfuscation (Impact: 10% - Score: 60): While `bash` is a common tool, the obfuscation of commands or the use of scripts could hide the true purpose of the malware, particularly if encoded or disguised in complex scripts.",
        "Host Noise (Impact: 15% - Score: 50): Running a `bash` command or script generates local system activity and may be logged, depending on system logging configurations. However, this noise is generally low-profile unless the executed commands are significant in scale.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the executed command involves network activity, such as downloading files, contacting remote servers, or transferring data."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0011",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-82aeebb1-62f5-4bc9-9fc1-8d1a409f0db7": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-82aeebb1-62f5-4bc9-9fc1-8d1a409f0db7",
      "name": "LOLBIN - install - Persistence / Install",
      "description": "Uses 'install' to copy a file and set specific permissions for persistence on Linux.\n",
      "functions": [],
      "caller": "fun_8d1a409f0db7_install_file_with_permissions()",
      "fields": [
        {
          "id": "c78e71ea-092f-4a6e-98de-b99952140db4",
          "label": "Source file",
          "placeholder": "/tmp/source.sh",
          "description": "The source file to install. Default is '/tmp/source.sh'.",
          "value": "/tmp/source.sh"
        },
        {
          "id": "ef3f37eb-d73d-42f4-a7f9-8041ed8e3783",
          "label": "Target file",
          "placeholder": "/usr/local/bin/target.sh",
          "description": "The target path to install the file. Default is '/usr/local/bin/target.sh'.",
          "value": "/usr/local/bin/target.sh"
        },
        {
          "id": "7c4cf34b-b4c4-47fc-8ec7-20fb19ddc158",
          "label": "Permission",
          "placeholder": "755",
          "description": "The permissions to set (numeric). Default is '755'.",
          "value": "755"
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
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "70",
        "hostnoise": "70",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use the `install` command to copy their payloads to a system directory and set appropriate permissions for persistence, making it difficult for the user or security software to detect or remove the malicious file.",
        "Trojan (Impact: +1): Trojans use the `install` command to copy malicious files to locations that are frequently executed by the system (like startup directories) and ensure they are granted necessary permissions for consistent execution.",
        "Virus (Impact: +1): Some viruses may use `install` to copy themselves to critical system directories, setting executable permissions, and ensuring that the malicious code runs automatically, even after reboots."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): The use of `install` to copy files with specific permissions ensures persistence by making the file executable, thus guaranteeing the malware runs automatically upon system startup or at scheduled times.",
        "Stealth (Impact: 30% - Score: 80): This behavior is relatively stealthy, as `install` is a common Linux utility, and modifying file permissions for persistence is not inherently suspicious. However, the file’s location and execution permissions may raise flags in system audits or security monitoring.",
        "Obfuscation (Impact: 10% - Score: 70): The use of `install` can obscure the malicious file’s true purpose, as it is a standard command. The malicious nature of the file may not be immediately obvious unless it is specifically flagged by security tools.",
        "Host Noise (Impact: 15% - Score: 70): Using `install` generates local system activity, particularly file copying and permission setting, which may be detected by system administrators or security tools monitoring file changes or unusual command usage.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation on the system to copy and set file permissions."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0012",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-7fc52635-ce79-4730-9142-5230b9197e37": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "network",
      "uuid": "C-7fc52635-ce79-4730-9142-5230b9197e37",
      "name": "LOLBIN - ssh - Networking / Lateral Movement",
      "description": "Uses 'ssh' to perform lateral movement and execute a command on a remote host via SSH on Linux.\n",
      "functions": [],
      "caller": "fun_5230b9197e37_ssh_lateral_move()",
      "fields": [
        {
          "id": "b872ed58-d8c8-43e1-b1e4-53efa9629569",
          "label": "Remote user",
          "placeholder": "user",
          "description": "The SSH username. Default is 'user'.",
          "value": "user"
        },
        {
          "id": "d0be749d-abcf-4320-b532-f82c8221b2bd",
          "label": "Remote host",
          "placeholder": "192.168.1.10",
          "description": "The SSH host to connect to. Default is '192.168.1.10'.",
          "value": "192.168.1.10"
        },
        {
          "id": "b67aee26-8bc5-4eba-8e27-f207a278f184",
          "label": "Command",
          "placeholder": "id",
          "description": "The command to execute on the remote host. Default is 'id'.",
          "value": "id"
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
        "virus": "1",
        "worm": "1"
      },
      "attribute": {
        "persistence": "0",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "60",
        "networknoise": "90"
      },
      "categorydetails": [
        "Botnet (Impact: +1): Botnets use SSH to perform lateral movement by accessing other machines in the network, executing commands, or installing further malware to expand their reach.",
        "Trojan (Impact: +1): Trojans exploit SSH for lateral movement, using stolen credentials or vulnerabilities to access remote systems and execute malicious commands.",
        "Virus (Impact: +1): Some viruses use SSH to spread across systems, executing commands or installing additional payloads to ensure propagation and further control over the infected machines.",
        "Worm (Impact: +1): Worms often use SSH to propagate laterally across networks, executing commands to infect more systems and replicate themselves automatically."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): SSH itself does not establish persistence, but using SSH to execute commands on remote systems can lead to further infections, spreading the malware and increasing its footprint across multiple machines.",
        "Stealth (Impact: 30% - Score: 80): SSH is a legitimate tool and encrypted, making it difficult to detect unauthorized use unless the command execution or specific patterns are monitored closely.",
        "Obfuscation (Impact: 10% - Score: 90): Using SSH for lateral movement helps obfuscate the attacker’s activity, as it blends with legitimate remote access activities, making detection harder unless flagged by network security tools.",
        "Host Noise (Impact: 15% - Score: 60): While SSH itself is stealthy, executing commands remotely via SSH generates noticeable network and local system activity, especially when commands affect system configurations or run large processes.",
        "Network Noise (Impact: 15% - Score: 90): This behavior generates significant network traffic as it relies on remote access via SSH. The traffic can be detected by intrusion detection systems (IDS) or network monitoring tools that flag unusual SSH activity or command executions."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0013",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-42f0e555-7071-4a7a-84b6-2d341449c495": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-42f0e555-7071-4a7a-84b6-2d341449c495",
      "name": "LOLBIN - systemctl - System Interaction",
      "description": "Uses 'systemctl' to control or interact with system services on Linux.\n",
      "functions": [],
      "caller": "fun_2d341449c495_systemctl_service_control()",
      "fields": [
        {
          "id": "b81f781f-9e4d-4a9d-94cd-027f4cec7dc4",
          "label": "Service name",
          "placeholder": "ssh",
          "description": "The system service name. Default is 'ssh'.",
          "value": "ssh"
        },
        {
          "id": "2986618b-f338-4b4a-b6f7-ceaafcabfca7",
          "label": "Action",
          "placeholder": "status",
          "description": "The action to perform (start, stop, restart, status). Default is 'status'.",
          "value": "status"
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
        "virus": "1",
        "worm": "0"
      },
      "attribute": {
        "persistence": "90",
        "stealth": "80",
        "obfuscation": "90",
        "hostnoise": "80",
        "networknoise": "0"
      },
      "categorydetails": [
        "Rootkit (Impact: +1): Rootkits may use `systemctl` to interact with or manipulate system services, ensuring that malicious processes run in the background, remain persistent, or hide their presence from users or administrators.",
        "Trojan (Impact: +1): Trojans may use `systemctl` to control system services, either by stopping or starting services, to establish persistence, evade detection, or escalate privileges.",
        "Virus (Impact: +1): Some viruses use `systemctl` to manipulate services, ensuring that the virus can execute automatically when the system starts or disable critical services to avoid detection or interference."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 90): Using `systemctl` to interact with system services ensures persistence by making sure that malicious services are always running or start automatically with the system. This is often used to ensure that malware stays active even after a reboot.",
        "Stealth (Impact: 30% - Score: 80): This action is stealthy because `systemctl` is a legitimate tool for managing services on Linux, making it harder to detect unless there’s active monitoring of system services or unusual activity in service logs.",
        "Obfuscation (Impact: 10% - Score: 90): Manipulating services with `systemctl` helps obfuscate malicious activity by making it blend in with normal administrative tasks, making it difficult to pinpoint the malicious intent unless the specific service or command is analyzed.",
        "Host Noise (Impact: 15% - Score: 80): Interacting with system services through `systemctl` generates significant host activity, particularly if services are stopped, started, or restarted, which could be detected by system logs or monitoring tools that track service changes.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves local actions to control or manipulate system services on the host machine."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0014",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    },
    "C-eef61125-6af5-4475-8c7c-0826a67bf7d7": {
      "active": "yes",
      "platform": "linux",
      "reliability": "low",
      "version": "1.0.0",
      "active": "yes",
      "noise": "host",
      "uuid": "C-eef61125-6af5-4475-8c7c-0826a67bf7d7",
      "name": "LOLBIN - base64 - Encoding / Decoding",
      "description": "Uses 'base64' to encode a file's content on Linux.\n",
      "functions": [],
      "caller": "fun_0826a67bf7d7_base64_file_encode()",
      "fields": [
        {
          "id": "402bc6a6-e18f-4d07-a926-b862092bdf3c",
          "label": "File path",
          "placeholder": "/tmp/input.txt",
          "description": "The path to the input file to encode. Default is '/tmp/input.txt'.",
          "value": "/tmp/input.txt"
        },
        {
          "id": "7f3c415b-a49f-44e5-8e59-d5ca5cf77e3f",
          "label": "Output path",
          "placeholder": "/tmp/output.b64",
          "description": "The path to save the base64 encoded output. Default is '/tmp/output.b64'.",
          "value": "/tmp/output.b64"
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
        "worm": "0"
      },
      "attribute": {
        "persistence": "0",
        "stealth": "70",
        "obfuscation": "80",
        "hostnoise": "60",
        "networknoise": "0"
      },
      "categorydetails": [
        "Trojan (Impact: +1): Trojans use `base64` encoding to obfuscate the content of a file, making it harder for security software to detect malicious payloads or other suspicious content.",
        "Virus (Impact: +1): Some viruses may use `base64` encoding to disguise the nature of malicious files, making them less likely to be flagged by antivirus programs."
      ],
      "attributedetails": [
        "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence, but encoding a file with `base64` can be part of a larger strategy to hide or disguise the file's contents, making it harder to detect and remove.",
        "Stealth (Impact: 30% - Score: 70): Encoding files with `base64` is moderately stealthy, as it makes the file contents harder to analyze directly, but the file can still be decoded and examined if necessary.",
        "Obfuscation (Impact: 10% - Score: 80): Using `base64` encoding is an effective obfuscation technique, as it transforms the file’s content into a non-human-readable format, which can help avoid detection by traditional signature-based tools.",
        "Host Noise (Impact: 15% - Score: 60): Encoding a file with `base64` generates local system activity, including processing and writing the encoded file, but it is relatively low-profile unless done frequently or on a large scale.",
        "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally to encode a file without involving any communication with external servers."
      ],
      "type": "lolbin",
      "id": "LOLBIN.L1.0015",
      "tags": [
        "lolbin",
        "linux",
        "python"
      ]
    }
  };