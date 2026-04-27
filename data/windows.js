const formatData = {
  "C-22cf8930-3e35-496a-9a8b-981b429c05c2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-22cf8930-3e35-496a-9a8b-981b429c05c2",
    "name": "Helper - Dummy - Random File Generator",
    "description": "Generates random files with different extensions and random content inside the given folder.\n",
    "functions": [],
    "caller": "fun_981b429c05c2_generate_random_files()",
    "fields": [
      {
        "id": "5609c40a-d452-4784-a9c3-5b45b36c8bf7",
        "label": "Folder path",
        "placeholder": "C:/Users/Public/Documents/Generated",
        "description": "The folder where random files will be created. Default is 'C:/Users/Public/Documents/Generated'.",
        "value": "C:/Users/Public/Documents/Generated"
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
    "id": "HELPER.W1.0001",
    "tags": [
      "helper",
      "dummy",
      "windows",
      "python"
    ]
  },
  "C-8c164f5c-a0a8-4857-ba41-dfa730ffd484": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8c164f5c-a0a8-4857-ba41-dfa730ffd484",
    "name": "Helper - Dummy - Random Registry Entry Generator",
    "description": "Generates random registry keys and values under a specified registry path.\n",
    "functions": [],
    "caller": "fun_dfa730ffd484_generate_random_registry_entries()",
    "fields": [
      {
        "id": "bcb70be9-ce3b-4bac-96bd-676ac5d18327",
        "label": "Registry path",
        "placeholder": "HKCU\\Software\\Test",
        "description": "The registry path to create entries under. Default is 'HKCU\\Software\\Test'.",
        "value": "HKCU\\Software\\Test"
      },
      {
        "id": "47b500a4-0fc3-401a-b543-e4eedef8643f",
        "label": "Count",
        "placeholder": "5",
        "description": "The number of random entries to generate. Default is '5'.",
        "value": "5"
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
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may generate random registry keys and values to disguise their presence, hide their activities, or obstruct detection by creating misleading or untraceable entries in the registry.",
      "Trojan (Impact: +1): Trojans can use random registry keys and values to make it harder for security software or users to track or remove them. These modifications might be part of a larger effort to avoid detection and maintain control.",
      "Virus (Impact: +1): Some viruses modify or add random registry entries to evade detection, ensuring that the malware remains hidden and persists on the system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Randomly generated registry keys can help the malware persist by hiding or obfuscating its presence, making it harder for users or security software to detect or remove it.",
      "Stealth (Impact: 30% - Score: 80): This technique is stealthy, as random registry modifications can make the malware blend in with legitimate system activity, going unnoticed by most monitoring tools unless specifically configured to track unusual registry changes.",
      "Obfuscation (Impact: 10% - Score: 90): By creating random and seemingly meaningless registry keys and values, the malware obfuscates its true purpose, making it difficult for security tools to detect or understand the purpose of the modifications.",
      "Host Noise (Impact: 15% - Score: 70): Modifying the registry generates some local system activity, particularly in terms of changes to registry files, but the changes may go unnoticed unless registry auditing or security monitoring is in place.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is a local operation modifying the system's registry."
    ],
    "type": "helper",
    "id": "HELPER.W1.0002",
    "tags": [
      "helper",
      "dummy",
      "windows",
      "python"
    ]
  },
  "C-7db4bce2-fee4-4442-8f08-a06d5c2edcc2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7db4bce2-fee4-4442-8f08-a06d5c2edcc2",
    "name": "Sample - Ransomware - Tamedware.Inara",
    "description": "Iterates through all files and subfolders in the specified directory, XOR encrypts files with the specified extensions, drops a readme.txt file, sends the encryption key to the endpoint, and sets a wallpaper from a base64-encoded image.\n",
    "functions": [],
    "caller": "fun_a06d5c2edcc2_generic_ransomware()",
    "fields": [
      {
        "id": "217670b7-52fd-4046-940f-74e3086bbf53",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "d54eb087-95b9-4890-bac3-6d0285b4f8e5",
        "label": "Wallpaper (base64)",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "dcdc0aae-348f-41cc-91f1-b071c58dc451",
        "label": "Key length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "18b97118-47ed-4360-aab0-fb3d2b0cd824",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "The directory to process. Default is 'C:\\example'.",
        "value": "C:\\example"
      },
      {
        "id": "5473f4f6-b9b3-4955-a959-b74944d4b860",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption.",
        "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption.'.",
        "value": "Your files have been encrypted! Contact us for decryption."
      },
      {
        "id": "bf4010de-23b5-4685-8968-9f0bb4338030",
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
    "id": "SAMPLE.W1.0001",
    "tags": [
      "sample",
      "ransomware",
      "windows",
      "python"
    ]
  },
  "C-9a641d80-ad23-4232-bce1-907f6723fb62": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9a641d80-ad23-4232-bce1-907f6723fb62",
    "name": "Sample - Ransomware - Tamedware.Fornax",
    "description": "Iterates through all files and subfolders in the specified directory, XOR encrypts files with the specified extensions, drops a readme.txt file, sends the encryption key via GET request to the endpoint, and sets a wallpaper from a base64-encoded image.\n",
    "functions": [],
    "caller": "fun_907f6723fb62_generic_ransomware()",
    "fields": [
      {
        "id": "71cc9855-e31d-4882-8882-fb546ea84ca3",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "58753a7b-f685-4d8a-9dfc-d070c00ab70a",
        "label": "Wallpaper (base64)",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "72d827d5-bfec-4b84-a77e-0a2a7d677c5c",
        "label": "Key length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "9bf6bf2e-5387-48dc-a57a-721780cec5d6",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "The directory to process. Default is 'C:\\example'.",
        "value": "C:\\example"
      },
      {
        "id": "156d61fb-0302-4dcf-ad76-61c99152b3bd",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption.",
        "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption.'.",
        "value": "Your files have been encrypted! Contact us for decryption."
      },
      {
        "id": "a0c7f5b7-3897-4ee2-9a8c-195d580f9ffc",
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
    "id": "SAMPLE.W1.0002",
    "tags": [
      "sample",
      "ransomware",
      "windows",
      "python"
    ]
  },
  "C-a039f947-8c9f-4a58-bedc-daeaf3a2a9cd": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-a039f947-8c9f-4a58-bedc-daeaf3a2a9cd",
    "name": "Sample - Ransomware - Tamedware.Tamfana",
    "description": "Encrypts files using RC4, drops a ransom note, sends the key via POST, and sets wallpaper (Windows-only).\n",
    "functions": [],
    "caller": "fun_daeaf3a2a9cd_generic_ransomware()",
    "fields": [
      {
        "id": "35400b66-b1fb-43e8-bd2e-a7bdf0f6e8d6",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "af431328-c4df-4ee7-8a7f-ba2a7e5ad49b",
        "label": "Wallpaper (base64)",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "b46998f5-a2aa-4efa-a98d-606a86d50fe7",
        "label": "Key length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "4e13cbe0-9135-46cd-94f6-7b3c672a3db3",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "The directory to process. Default is 'C:\\example'.",
        "value": "C:\\example"
      },
      {
        "id": "808b4c5b-403e-4cf4-8362-e8d126519a0e",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption.",
        "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption.'.",
        "value": "Your files have been encrypted! Contact us for decryption."
      },
      {
        "id": "2cf13846-d46d-421b-8403-d48a2349a86c",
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
      "Ransomware (Impact: +1): This behavior is typical of ransomware, where files are encrypted using RC4, a ransom note is dropped, and the encryption key is sent to an attacker via a POST request. The wallpaper change is also used as part of the ransom demand, informing the victim.",
      "Trojan (Impact: +1): Trojans may use RC4 encryption to lock files and demand a ransom for decryption. The encryption key is then sent to a remote server, while the system’s wallpaper is changed to display ransom instructions.",
      "Virus (Impact: +1): Some viruses use RC4 to encrypt files to hide their payload and demand ransom for decryption. This approach increases the malware's stealth and makes recovery from backups harder.",
      "Worm (Impact: +1): Worms may use RC4 encryption to lock files on infected systems, ensuring they cannot be accessed until the ransom is paid, while spreading the infection to other systems using similar methods."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Encrypting files with RC4 and dropping a ransom note ensures that the malware remains persistent, as the victim is unlikely to recover files without paying the ransom.",
      "Stealth (Impact: 30% - Score: 80): RC4 encryption is relatively lightweight and does not leave noticeable traces, making it a stealthy method for obfuscating the content of files. The wallpaper change adds to the visibility but doesn't immediately reveal the encryption itself.",
      "Obfuscation (Impact: 10% - Score: 90): RC4 encryption provides strong obfuscation of the files, making it difficult to access their contents without the decryption key. The attack is further obfuscated by hiding the key transfer in a POST request and altering the wallpaper.",
      "Host Noise (Impact: 15% - Score: 90): The encryption process generates significant disk activity, especially when iterating through many files, and setting the wallpaper further adds visible system activity, making the attack noticeable.",
      "Network Noise (Impact: 15% - Score: 90): The POST request to send the encryption key to an endpoint generates considerable network traffic, which can be detected by network security systems monitoring for unusual or suspicious connections."
    ],
    "type": "sample",
    "id": "SAMPLE.W1.0003",
    "tags": [
      "sample",
      "ransomware",
      "windows",
      "python"
    ]
  },
  "C-cf36e641-a8d9-41f6-85e7-b0905e9d4389": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-cf36e641-a8d9-41f6-85e7-b0905e9d4389",
    "name": "Sample - Ransomware - Tamedware.Kikimora",
    "description": "Encrypts files using RC4, drops a ransom note, sends the key via GET request, and sets wallpaper (Windows-only).\n",
    "functions": [],
    "caller": "fun_b0905e9d4389_generic_ransomware()",
    "fields": [
      {
        "id": "09bacc55-50da-4f2d-bc23-94fe089d561a",
        "label": "Endpoint",
        "placeholder": "http://example.com/receive_key",
        "description": "The endpoint to send the encryption key to. Default is 'http://example.com/receive_key'.",
        "value": "http://example.com/receive_key"
      },
      {
        "id": "fe22cad4-0967-4e35-8292-40c5f3572999",
        "label": "Wallpaper (base64)",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "The wallpaper image in base64 format. Default is 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU'.",
        "value": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU"
      },
      {
        "id": "bf1e1b31-00d1-4b3a-9d5e-648fdf7154e8",
        "label": "Key length",
        "placeholder": "32",
        "description": "The length of the encryption key. Default is '32'.",
        "value": "32"
      },
      {
        "id": "b0c39283-1dd6-481e-ae5b-17b1ef4fd0fa",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "The directory to process. Default is 'C:\\example'.",
        "value": "C:\\example"
      },
      {
        "id": "7b961744-3f1f-45cb-a831-48368a41f1e9",
        "label": "Message",
        "placeholder": "Your files have been encrypted! Contact us for decryption.",
        "description": "The message to write in the readme.txt file. Default is 'Your files have been encrypted! Contact us for decryption.'.",
        "value": "Your files have been encrypted! Contact us for decryption."
      },
      {
        "id": "ef0d549a-2e74-4a39-863b-78a476530683",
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
      "Ransomware (Impact: +1): This is a typical ransomware behavior, where files are encrypted using RC4, a ransom note is dropped, and the encryption key is sent to the attacker via a GET request. The wallpaper change acts as an additional indicator of the ransom demand.",
      "Trojan (Impact: +1): Trojans can use RC4 to encrypt files and hide their payloads, with the encryption key being sent to a remote server while altering system settings like the wallpaper to display ransom demands.",
      "Virus (Impact: +1): Some viruses employ RC4 encryption to lock files and demand ransom for decryption, using techniques like GET requests to exfiltrate keys to an external server while setting a ransom message on the victim’s desktop.",
      "Worm (Impact: +1): Worms may use RC4 encryption to spread across systems, encrypting files on each machine, and then demand ransom while communicating with a central server using the GET request method."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): The RC4 encryption ensures that the files are locked, forcing the victim to pay the ransom to obtain the decryption key, making the attack persistent by preventing access to essential files.",
      "Stealth (Impact: 30% - Score: 80): RC4 encryption is relatively light on system resources, providing a stealthy method for obfuscating the contents of the files. The GET request for key transmission is often unnoticed by the victim, especially if network traffic isn't monitored.",
      "Obfuscation (Impact: 10% - Score: 90): The RC4 encryption hides the file contents effectively, and sending the encryption key through a GET request adds another layer of obfuscation, especially if it's transmitted over common web traffic protocols.",
      "Host Noise (Impact: 15% - Score: 90): Encrypting files across a directory generates significant disk activity, and changing the wallpaper provides visible signs of the attack, making it difficult for the malware to go unnoticed on the victim’s system.",
      "Network Noise (Impact: 15% - Score: 90): The GET request to send the encryption key generates network traffic, which can be detected if the communication is monitored. This may indicate an ongoing attack or an exfiltration attempt."
    ],
    "type": "sample",
    "id": "SAMPLE.W1.0004",
    "tags": [
      "sample",
      "ransomware",
      "windows",
      "python"
    ]
  },
  "C-e4b02616-1419-4c84-bbcf-267a3b58688e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-e4b02616-1419-4c84-bbcf-267a3b58688e",
    "name": "Micro - DNS Communication - DDNS Domain Connect",
    "description": "Connects to a dynamic DNS (DDNS) domain on a specified port using TCP.\n",
    "functions": [],
    "caller": "fun_267a3b58688e_connect_ddns_tcp()",
    "fields": [
      {
        "id": "1a2934e0-9445-4a74-ad1f-c6a29df1d268",
        "label": "Domain",
        "placeholder": "example.ddns.net",
        "description": "The DDNS domain to connect to. Default is 'example.ddns.net'.",
        "value": "example.ddns.net"
      },
      {
        "id": "a7c57ea3-ff63-40b0-9384-4065bc22fd1f",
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
    "id": "MICRO.W1.0001",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-2788bd48-4716-4c8b-9917-6e8166838e88": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-2788bd48-4716-4c8b-9917-6e8166838e88",
    "name": "Micro - DNS Communication - Server Connect",
    "description": "Connects to a DNS server on the specified port using a socket.\n",
    "functions": [],
    "caller": "fun_6e8166838e88_connect_dns()",
    "fields": [
      {
        "id": "24001ccb-26b6-45bc-916c-a596c3bb6e1f",
        "label": "Server",
        "placeholder": "8.8.8.8'",
        "description": "The DNS server address to connect to. Default is '8.8.8.8'.",
        "value": "8.8.8.8'"
      },
      {
        "id": "5d66c31e-afbf-4b67-b761-1faffacb7b83",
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
    "id": "MICRO.W1.0003",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-0ba26b08-e20b-4921-aa5d-d5cd4b25e329": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-0ba26b08-e20b-4921-aa5d-d5cd4b25e329",
    "name": "Micro - FTP Communication - Send File",
    "description": "Sends a file to an FTP server.\n",
    "functions": [],
    "caller": "fun_d5cd4b25e329_send_ftp_file()",
    "fields": [
      {
        "id": "2373ed33-036d-44c4-ae4c-e1e4d44fc6ff",
        "label": "Server",
        "placeholder": "localhost",
        "description": "The FTP server address (default: 'localhost').",
        "value": "localhost"
      },
      {
        "id": "d595ecfb-3681-40f2-ab6c-7735eb6e2773",
        "label": "Username",
        "placeholder": "anonymous",
        "description": "The username for authentication (default: 'anonymous').",
        "value": "anonymous"
      },
      {
        "id": "51908031-c955-4611-946a-ba843b555d94",
        "label": "Password",
        "placeholder": "password",
        "description": "The password for authentication (default: 'password').",
        "value": "password"
      },
      {
        "id": "aedf6371-1b56-474e-82f0-22679acef4b3",
        "label": "Local file path",
        "placeholder": "file.txt",
        "description": "The local file path to upload (default: 'file.txt').",
        "value": "file.txt"
      },
      {
        "id": "8dd41db4-254d-441f-b72d-3b55582a543d",
        "label": "Remote file path",
        "placeholder": "file.txt",
        "description": "The destination path on the FTP server (default: 'file.txt').",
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
    "id": "MICRO.W1.0004",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-7bcaefe6-d7e3-4dc6-a07f-c8fa37c56f02": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-7bcaefe6-d7e3-4dc6-a07f-c8fa37c56f02",
    "name": "Micro - HTTP Communication - Open URL",
    "description": "Connects to a given URL and retrieves the response.\n",
    "functions": [],
    "caller": "fun_c8fa37c56f02_http_connect()",
    "fields": [
      {
        "id": "c4d17070-d864-4af7-84fa-358aa6ca811a",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The URL to connect to (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "aa9ff6b0-08a8-4ff7-b56d-b83ffe830e39",
        "label": "Timeout",
        "placeholder": "10",
        "description": "The timeout for the request in seconds (default: '10').",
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
    "id": "MICRO.W1.0005",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-a62c49a4-20c9-4016-9c58-4179c428ab4d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-a62c49a4-20c9-4016-9c58-4179c428ab4d",
    "name": "Micro - HTTP Communication - Download URL",
    "description": "Downloads the content from a given URL and saves it to a file.\n",
    "functions": [],
    "caller": "fun_4179c428ab4d_http_download()",
    "fields": [
      {
        "id": "5793de7d-b028-4b72-bab2-5c55fa118112",
        "label": "URL",
        "placeholder": "http://example.com/file.txt",
        "description": "The target URL to download from (default: 'http://example.com/file.txt').",
        "value": "http://example.com/file.txt"
      },
      {
        "id": "dec1cc88-54cd-4208-a9d3-15d8dccffdaa",
        "label": "File path",
        "placeholder": "downloaded.txt",
        "description": "The local file path to save the content (default: 'downloaded.txt').",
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
    "id": "MICRO.W1.0006",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-23635fba-9193-4734-a205-82afd3b2e734": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-23635fba-9193-4734-a205-82afd3b2e734",
    "name": "Micro - HTTP Communication - Send Request",
    "description": "Sends an HTTP GET request to a given URL and retrieves the response.\n",
    "functions": [],
    "caller": "fun_82afd3b2e734_http_get()",
    "fields": [
      {
        "id": "729fdc6f-3f70-4eb3-a1ef-e7a65c9d7b98",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The target URL to send the GET request to (default: 'http://example.com').",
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
    "id": "MICRO.W1.0007",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-4b254136-36d0-4817-8053-5104be667b58": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-4b254136-36d0-4817-8053-5104be667b58",
    "name": "Micro - HTTP Communication - Send Data",
    "description": "Sends an HTTP request (POST or PUT) with data to a given URL.\n",
    "functions": [],
    "caller": "fun_5104be667b58_http_send()",
    "fields": [
      {
        "id": "44327a10-6710-450b-b7a8-5ac070c46bb8",
        "label": "URL",
        "placeholder": "http://example.com",
        "description": "The target URL to send the request to (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "330921bb-18db-4ac9-84b4-7876a6adf285",
        "label": "Data",
        "placeholder": "{'default_key': 'default_value'}",
        "description": "The data to send in JSON format (default: '{'default_key': 'default_value'}').",
        "value": "{'default_key': 'default_value'}"
      },
      {
        "id": "3966a129-863e-49eb-b471-ca9bcda4ee1b",
        "label": "Method",
        "placeholder": "POST",
        "description": "The HTTP method to use ('POST' or 'PUT', default: 'POST').",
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
    "id": "MICRO.W1.0008",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-03cbf1bd-8138-4f26-9beb-431fa828f2b8": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-03cbf1bd-8138-4f26-9beb-431fa828f2b8",
    "name": "Micro - HTTP Communication - Start Server",
    "description": "Starts an HTTP server in a separate thread.\n",
    "functions": [],
    "caller": "fun_431fa828f2b8_http_server()",
    "fields": [
      {
        "id": "922e113e-88e2-4b98-b034-eea86b0a3bfb",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The hostname or IP address to bind the server to (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "9a254004-e542-4973-90aa-d2631406a013",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the server to (default: '8080').",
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
    "id": "MICRO.W1.0009",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-c392a089-909b-4943-b0be-79e35fa4819c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-c392a089-909b-4943-b0be-79e35fa4819c",
    "name": "Micro - ICMP Communication - Echo Request",
    "description": "Sends an ICMP echo request (ping) to a given host.\n",
    "functions": [],
    "caller": "fun_79e35fa4819c_send_icmp_echo()",
    "fields": [
      {
        "id": "9a2169b0-31b4-4a01-9c4a-e5c9e47d88dc",
        "label": "Host",
        "placeholder": "8.8.8.8",
        "description": "The target hostname or IP address (default: '8.8.8.8').",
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
    "id": "MICRO.W1.0010",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-3dabaadd-d1b5-4e99-ac69-997e65fd212d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-3dabaadd-d1b5-4e99-ac69-997e65fd212d",
    "name": "Micro - ICMP Communication - Generate Traffic",
    "description": "Generates ICMP traffic by sending multiple echo requests (ping) to a given host.\n",
    "functions": [],
    "caller": "fun_997e65fd212d_generate_icmp_traffic()",
    "fields": [
      {
        "id": "da0d2975-86f6-4bb4-81c1-7e0fdac6c6a0",
        "label": "Host",
        "placeholder": "8.8.8.8",
        "description": "The target hostname or IP address (default: '8.8.8.8').",
        "value": "8.8.8.8"
      },
      {
        "id": "fd508aad-1c9a-40cf-9c70-ae9004c9f6bf",
        "label": "Count",
        "placeholder": "4",
        "description": "The number of ping requests to send (default: '4').",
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
    "id": "MICRO.W1.0011",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-31169a6d-a5e4-492a-8475-5641285536ea": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-31169a6d-a5e4-492a-8475-5641285536ea",
    "name": "Micro - Interprocess Communication - Create Pipe",
    "description": "Creates an interprocess communication (IPC) pipe.\n",
    "functions": [],
    "caller": "fun_5641285536ea_create_pipe()",
    "fields": [
      {
        "id": "db059b45-cd1e-4a90-8e60-5e9488e4bfbe",
        "label": "Number of pipes",
        "placeholder": "1",
        "description": "The number of pipes to create (default: '1').",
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
    "id": "MICRO.W1.0012",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-d82f4156-727e-4667-902a-552c12b849d9": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-d82f4156-727e-4667-902a-552c12b849d9",
    "name": "Micro - SMTP Communication - Request",
    "description": "Sends an email using an SMTP server.\n",
    "functions": [],
    "caller": "fun_552c12b849d9_smtp_request()",
    "fields": [
      {
        "id": "ab5db559-318c-4295-8659-56af8645d8a8",
        "label": "Server",
        "placeholder": "smtp.example.com",
        "description": "The SMTP server address (default: 'smtp.example.com').",
        "value": "smtp.example.com"
      },
      {
        "id": "e1a71bd5-dbae-493b-845d-4e90ed641370",
        "label": "Port",
        "placeholder": "587",
        "description": "The SMTP server port (default: '587').",
        "value": "587"
      },
      {
        "id": "83a31242-d2d3-4478-b334-487d86f3d684",
        "label": "Sender",
        "placeholder": "sender@example.com",
        "description": "The sender's email address (default: 'sender@example.com').",
        "value": "sender@example.com"
      },
      {
        "id": "85cacd89-6192-47bb-b19a-545a4490973f",
        "label": "Recipient",
        "placeholder": "recipient@example.com",
        "description": "The recipient's email address (default: 'recipient@example.com').",
        "value": "recipient@example.com"
      },
      {
        "id": "a0e97507-588a-4fa0-86c6-2e875458ed66",
        "label": "Subject",
        "placeholder": "Test Email",
        "description": "The email subject (default: 'Test Email').",
        "value": "Test Email"
      },
      {
        "id": "f87cce85-125a-4ea8-8b1c-bc7d42e29eaf",
        "label": "Body",
        "placeholder": "This is a test email.",
        "description": "The email body (default: 'This is a test email.').",
        "value": "This is a test email."
      },
      {
        "id": "3038cea8-ac24-46fc-85ed-c107a33b0b3f",
        "label": "Username",
        "placeholder": "user",
        "description": "The SMTP username (default: 'user').",
        "value": "user"
      },
      {
        "id": "bd736359-e53e-469f-8d98-3314ad0d82e6",
        "label": "Password",
        "placeholder": "pass",
        "description": "The SMTP password (default: 'pass').",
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
    "id": "MICRO.W1.0013",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-296d0a42-0065-4887-bd36-762210e8e15e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-296d0a42-0065-4887-bd36-762210e8e15e",
    "name": "Micro - SMTP Communication - Server Connect",
    "description": "Connects to an SMTP server and authenticates.\n",
    "functions": [],
    "caller": "fun_762210e8e15e_smtp_connect()",
    "fields": [
      {
        "id": "ab5db559-318c-4295-8659-56af8645d8a8",
        "label": "Server",
        "placeholder": "smtp.example.com",
        "description": "The SMTP server address (default: 'smtp.example.com').",
        "value": "smtp.example.com"
      },
      {
        "id": "e1a71bd5-dbae-493b-845d-4e90ed641370",
        "label": "Port",
        "placeholder": "587",
        "description": "The SMTP server port (default: '587').",
        "value": "587"
      },
      {
        "id": "3038cea8-ac24-46fc-85ed-c107a33b0b3f",
        "label": "Username",
        "placeholder": "user",
        "description": "The SMTP username (default: 'user').",
        "value": "user"
      },
      {
        "id": "bd736359-e53e-469f-8d98-3314ad0d82e6",
        "label": "Password",
        "placeholder": "pass",
        "description": "The SMTP password (default: 'pass').",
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
    "id": "MICRO.W1.0014",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-7867afd7-eed0-4b5c-b21f-9b1df7b327c1": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7867afd7-eed0-4b5c-b21f-9b1df7b327c1",
    "name": "Micro - Socket Communication - Create UDP Socket",
    "description": "Creates a UDP socket and binds it to the specified host and port.\n",
    "functions": [],
    "caller": "fun_9b1df7b327c1_create_udp_socket()",
    "fields": [
      {
        "id": "abaf20a4-4cc4-4a19-8ce7-b5a1fc3f8cb8",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address to bind the socket to (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "6ce0456a-81c6-4098-a710-f869d6254c14",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the socket to (default: '8080').",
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
    "id": "MICRO.W1.0015",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-4a4fe35b-94ba-4b8d-a323-addc377d5c90": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-4a4fe35b-94ba-4b8d-a323-addc377d5c90",
    "name": "Micro - Socket Communication - Create TCP Socket",
    "description": "Creates a TCP socket and binds it to the specified host and port.\n",
    "functions": [],
    "caller": "fun_addc377d5c90_create_tcp_socket()",
    "fields": [
      {
        "id": "a2dc7c0a-673f-4f67-bc15-7a470b3b4262",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address to bind the socket to (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "c4a41b88-fec2-48aa-ba39-c3e92cc82d14",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the socket to (default: '8080').",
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
    "id": "MICRO.W1.0016",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-32b692b9-68b7-4c92-b159-9718af9fd0ef": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-32b692b9-68b7-4c92-b159-9718af9fd0ef",
    "name": "Micro - Socket Communication - Get Socket Status",
    "description": "Checks the status of a socket by attempting to connect.\n",
    "functions": [],
    "caller": "fun_9718af9fd0ef_get_socket_status()",
    "fields": [
      {
        "id": "ecdc4767-558c-4c7d-ae37-404e60764173",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address of the socket to check (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "b5bea2dc-aa4f-4799-b8d5-6b83c19e2a35",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number of the socket to check (default: '8080').",
        "value": "8080"
      },
      {
        "id": "64d90f7c-d9fb-47ac-8786-23076ca0147a",
        "label": "Socket Type",
        "placeholder": "TCP",
        "description": "The type of socket to check, either 'TCP' or 'UDP' (default: 'TCP').",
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
    "id": "MICRO.W1.0017",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-5926fe55-9ea0-4117-b1b2-d9da82845cc7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-5926fe55-9ea0-4117-b1b2-d9da82845cc7",
    "name": "Micro - Socket Communication - Send TCP Data",
    "description": "Sends data to a specified TCP server.\n",
    "functions": [],
    "caller": "fun_d9da82845cc7_send_tcp_data()",
    "fields": [
      {
        "id": "cbb61912-ab5b-4ac1-ba4a-ebc40c31d35c",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address of the target server (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "3abf10e1-8505-4eba-91d6-c3beba42d513",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number of the target server (default: '8080').",
        "value": "8080"
      },
      {
        "id": "4aa6c8dc-3925-4de6-be20-6c00f09bb9d8",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to send (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0018",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-f9552ba0-e3a6-4c17-a2f9-e4002178e55e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-f9552ba0-e3a6-4c17-a2f9-e4002178e55e",
    "name": "Micro - Socket Communication - Send UDP Data",
    "description": "Sends data to a specified UDP server.\n",
    "functions": [],
    "caller": "fun_e4002178e55e_send_udp_data()",
    "fields": [
      {
        "id": "0f4fb094-3427-4910-b35b-5e512f694629",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address of the target server (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "eaf1906a-a384-46f3-b1f8-297e274c2596",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number of the target server (default: '8080').",
        "value": "8080"
      },
      {
        "id": "7cfb2eec-d8e6-4225-bb8d-1f63fdda45e2",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The data to send (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0019",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-dc66fad0-2ca3-446a-99c6-cbe6845ac05b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dc66fad0-2ca3-446a-99c6-cbe6845ac05b",
    "name": "Micro - Socket Communication - Start TCP Server",
    "description": "Starts a TCP server that listens for client connections.\n",
    "functions": [],
    "caller": "fun_cbe6845ac05b_tcp_server()",
    "fields": [
      {
        "id": "4183c461-92f5-44d3-b635-ebc1a13b2d0e",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address to bind the server (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "18a12f1a-8c9b-4220-afff-38fa67eaa476",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the server (default: '8080').",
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
    "id": "MICRO.W1.0020",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-2e0664e1-d421-451f-a158-811f50514577": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2e0664e1-d421-451f-a158-811f50514577",
    "name": "Micro - Socket Communication - Start UDP Server",
    "description": "Starts a UDP server that listens for client requests.\n",
    "functions": [],
    "caller": "fun_811f50514577_udp_server()",
    "fields": [
      {
        "id": "e4e4709a-eec5-41a0-a02a-16b58af16bd4",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The IP address to bind the server (default: '127.0.0.1').",
        "value": "127.0.0.1"
      },
      {
        "id": "2674bf2b-4acb-4087-9a32-007d1b15637f",
        "label": "Port",
        "placeholder": "8080",
        "description": "The port number to bind the server (default: '8080').",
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
    "id": "MICRO.W1.0021",
    "tags": [
      "micro",
      "communication",
      "windows",
      "python"
    ]
  },
  "C-99460c29-aa69-4010-842d-ed1725a78688": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-99460c29-aa69-4010-842d-ed1725a78688",
    "name": "Micro - Crypto Algorithm - XOR Algorithm (Encrypt)",
    "description": "Encrypts data using the XOR algorithm.\n",
    "functions": [],
    "caller": "fun_ed1725a78688_xor_encrypt()",
    "fields": [
      {
        "id": "93a995ea-1eff-405c-9ae0-9276b1c9eedf",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The plaintext data to encrypt (default: 'Hello, World!').",
        "value": "Hello, World!"
      },
      {
        "id": "99c7bd42-88b0-4ff1-bb01-7d429147a64e",
        "label": "Key",
        "placeholder": "key",
        "description": "The key used for encryption (default: 'key').",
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
    "id": "MICRO.W1.0022",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-bc8a494a-10f0-4573-a68d-33880c656aa9": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-bc8a494a-10f0-4573-a68d-33880c656aa9",
    "name": "Micro - Crypto Algorithm - XOR Algorithm (Decrypt)",
    "description": "Decrypts data using the XOR algorithm.\n",
    "functions": [],
    "caller": "fun_33880c656aa9_xor_decrypt()",
    "fields": [
      {
        "id": "acfb3397-03ea-493a-915a-9f1b10c3c3e1",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The encrypted data to decrypt (default: 'Hello, World!').",
        "value": "Hello, World!"
      },
      {
        "id": "acd6b12d-2d3b-43af-bcf7-224f1a6259c8",
        "label": "Key",
        "placeholder": "key",
        "description": "The key used for decryption (default: 'key').",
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
    "id": "MICRO.W1.0023",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-b3d62602-fc50-4284-a42e-8f8a5ad8adb1": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b3d62602-fc50-4284-a42e-8f8a5ad8adb1",
    "name": "Micro - Crypto Constant - Create Constant",
    "description": "Defines constants used for cryptographic operations.\n",
    "functions": [],
    "caller": "fun_8f8a5ad8adb1_crypto_constants()",
    "fields": [
      {
        "id": "72d5f42c-e582-46ec-9a37-a26de94b223d",
        "label": "Additional constant",
        "placeholder": "0x42",
        "description": "An additional constant that can be provided (default: '0x42').",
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
    "id": "MICRO.W1.0024",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-9c78204e-f0b6-4675-be70-3f583c05fb6f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9c78204e-f0b6-4675-be70-3f583c05fb6f",
    "name": "Micro - Encrypt Data - RC4",
    "description": "Encrypts a given string using the RC4 algorithm.\n",
    "functions": [],
    "caller": "fun_3f583c05fb6f_rc4_encrypt()",
    "fields": [
      {
        "id": "0926669f-8b8f-436e-b31f-61073e2431da",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The plaintext data to encrypt (default: 'Hello, World!').",
        "value": "Hello, World!"
      },
      {
        "id": "af4ddb15-4448-4b60-ab8a-fba516dbf036",
        "label": "Key",
        "placeholder": "default_key_123456",
        "description": "The encryption key (default: 'default_key_123456').",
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
    "id": "MICRO.W1.0025",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-40954cbc-cb13-4adb-be23-95d88bc4093d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-40954cbc-cb13-4adb-be23-95d88bc4093d",
    "name": "Micro - Decrypt Data - RC4",
    "description": "Decrypts a given string using the RC4 algorithm.\n",
    "functions": [],
    "caller": "fun_95d88bc4093d_rc4_decrypt()",
    "fields": [
      {
        "id": "7989b1dc-0d61-4c44-a252-c566f67d40b7",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The ciphertext data to decrypt (default: 'Hello, World!').",
        "value": "Hello, World!"
      },
      {
        "id": "667f960a-1ee5-4167-adbf-1a95cc06ec36",
        "label": "Key",
        "placeholder": "default_key_123456",
        "description": "The encryption key (default: 'default_key_123456').",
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
    "id": "MICRO.W1.0026",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-18d2b01f-d869-4219-a783-885908677aac": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-18d2b01f-d869-4219-a783-885908677aac",
    "name": "Micro - Pseudo-random Sequence - Rand",
    "description": "Generates a pseudo-random sequence using Python's built-in random module.\n",
    "functions": [],
    "caller": "fun_885908677aac_generate_random_sequence()",
    "fields": [
      {
        "id": "f2eb392d-2581-4172-8bb8-1f3094789bbe",
        "label": "Length",
        "placeholder": "10",
        "description": "The length of the sequence to generate (default: '10').",
        "value": "10"
      },
      {
        "id": "7a986c41-f80f-488d-aa8c-2163691e8832",
        "label": "Seed",
        "placeholder": "1234",
        "description": "The seed for the random number generator (default: '1234').",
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
    "id": "MICRO.W1.0027",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-e84abcaf-fdfb-4925-a7c4-ecc5ca5993e1": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-e84abcaf-fdfb-4925-a7c4-ecc5ca5993e1",
    "name": "Micro - Cryptography Hash - MD5",
    "description": "Hashes a given string using the MD5 algorithm.\n",
    "functions": [],
    "caller": "fun_ecc5ca5993e1_md5_hash()",
    "fields": [
      {
        "id": "fe7e99cd-ee73-40c3-8ed1-2af247824cb9",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to hash (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0028",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-79167f40-b073-4d24-b3d1-285115b5666e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-79167f40-b073-4d24-b3d1-285115b5666e",
    "name": "Micro - Cryptography Hash - SHA1",
    "description": "Hashes a given string using the SHA-1 algorithm.\n",
    "functions": [],
    "caller": "fun_285115b5666e_sha1_hash()",
    "fields": [
      {
        "id": "6cd6a2cc-3ffe-45d3-9ee8-f1ab01e5cb85",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to hash (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0029",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-ec1ca56b-2224-40b2-a927-6aa2c801a563": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-ec1ca56b-2224-40b2-a927-6aa2c801a563",
    "name": "Micro - Cryptography Hash - SHA224",
    "description": "Hashes a given string using the SHA-224 algorithm.\n",
    "functions": [],
    "caller": "fun_6aa2c801a563_sha224_hash()",
    "fields": [
      {
        "id": "e0076763-c4b3-40e0-8235-5f52448cc3a7",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to hash (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0030",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-bec26d63-0d74-4396-b5dd-47fe03b1b47c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-bec26d63-0d74-4396-b5dd-47fe03b1b47c",
    "name": "Micro - Cryptography Hash - SHA256",
    "description": "Hashes a given string using the SHA-256 algorithm.\n",
    "functions": [],
    "caller": "fun_47fe03b1b47c_sha256_hash()",
    "fields": [
      {
        "id": "9e3d0448-16e9-4c31-977a-2390a3843812",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to hash (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0031",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-ea549fa6-013d-4f37-89ad-626e3fed6ee0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-ea549fa6-013d-4f37-89ad-626e3fed6ee0",
    "name": "Micro - Encryption Key - Generate Key",
    "description": "Generates a random encryption key of a specified length.\n",
    "functions": [],
    "caller": "fun_626e3fed6ee0_generate_encryption_key()",
    "fields": [
      {
        "id": "5dd9a4aa-94e9-44b7-a3a3-1b0bfc53d07b",
        "label": "Length",
        "placeholder": "32",
        "description": "The length of the key to generate (default: '32').",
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
    "id": "MICRO.W1.0032",
    "tags": [
      "micro",
      "cryptography",
      "windows",
      "python"
    ]
  },
  "C-c9cc5ac3-06b1-4669-b230-2d6384cd44da": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c9cc5ac3-06b1-4669-b230-2d6384cd44da",
    "name": "Micro - Compress Data - Zlib Algorithm",
    "description": "Compresses a given string using the zlib compression algorithm.\n",
    "functions": [],
    "caller": "fun_2d6384cd44da_compress_zlib()",
    "fields": [
      {
        "id": "45312723-3065-4833-8014-e57842cc0ad7",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to compress (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0033",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-06110056-97b7-41dd-aeb3-2bc7338d71be": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-06110056-97b7-41dd-aeb3-2bc7338d71be",
    "name": "Micro - Compress Data - Gzip Algorithm",
    "description": "Compresses a given string using the gzip compression algorithm.\n",
    "functions": [],
    "caller": "fun_2bc7338d71be_compress_gzip()",
    "fields": [
      {
        "id": "069c83b9-4a5f-4c48-a99c-32897142bb36",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to compress (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0034",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-13d8f349-c682-4baf-8561-3bcad3421a2f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-13d8f349-c682-4baf-8561-3bcad3421a2f",
    "name": "Micro - Decompress Data - Zlib Algorithm",
    "description": "Decompresses a given zlib-compressed string.\n",
    "functions": [],
    "caller": "fun_3bcad3421a2f_decompress_zlib()",
    "fields": [
      {
        "id": "7571d7ff-8ef4-4e47-adaf-43d0a4544f3e",
        "label": "Compressed data",
        "placeholder": "eJzT0yMAAGTvBe8=",
        "description": "The compressed input string in base64 format (default: compressed 'Hello, World!').",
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
    "id": "MICRO.W1.0035",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-3f316a70-94a6-4955-9b92-b51ac6ead494": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3f316a70-94a6-4955-9b92-b51ac6ead494",
    "name": "Micro - Decompress Data - Gzip Algorithm",
    "description": "Decompresses a given gzip-compressed string in base64 format.\n",
    "functions": [],
    "caller": "fun_b51ac6ead494_decompress_gzip()",
    "fields": [
      {
        "id": "05d6cc74-ba09-457d-9536-12f28c50fb1f",
        "label": "Compressed data",
        "placeholder": "H4sIAAAAAAAC/8tIzcnJVyjPL8pJAQAAAP//AwA2U1oNAAAA",
        "description": "The compressed input string in base64 format (default: compressed 'Hello, World!').",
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
    "id": "MICRO.W1.0036",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-48181580-e2f3-4005-89ff-cdc6693d0749": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-48181580-e2f3-4005-89ff-cdc6693d0749",
    "name": "Micro - Encode Data - Base64",
    "description": "Encodes a given string into base64 format.\n",
    "functions": [],
    "caller": "fun_cdc6693d0749_encode_base64()",
    "fields": [
      {
        "id": "f1fe60e2-51b1-4415-92d7-b714b540e82c",
        "label": "Data",
        "placeholder": "Hello, World!",
        "description": "The input string to encode (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0037",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-71223712-0f25-4f6a-aae7-9d4f2eb1834c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-71223712-0f25-4f6a-aae7-9d4f2eb1834c",
    "name": "Micro - Decode Data - Base64",
    "description": "Decodes a given base64-encoded string.\n",
    "functions": [],
    "caller": "fun_9d4f2eb1834c_decode_base64()",
    "fields": [
      {
        "id": "2f80696f-3718-4811-853c-4078c0ac1e9e",
        "label": "Encoded data",
        "placeholder": "SGVsbG8sIFdvcmxkIQ==",
        "description": "The base64 encoded string to decode (default: 'SGVsbG8sIFdvcmxkIQ==', which represents 'Hello, World!').",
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
    "id": "MICRO.W1.0038",
    "tags": [
      "micro",
      "data",
      "windows",
      "python"
    ]
  },
  "C-6dc11c31-64ce-400d-91b7-c62120534707": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6dc11c31-64ce-400d-91b7-c62120534707",
    "name": "Micro - Alter File Extension - Alter File Extension",
    "description": "Alters the file extension of a given file name.\n",
    "functions": [],
    "caller": "fun_c62120534707_alter_file_extension()",
    "fields": [
      {
        "id": "8db4da26-a7a4-4c3a-a9bd-d9ad0b6b242f",
        "label": "File name",
        "placeholder": "document.txt",
        "description": "The original file name (default: 'document.txt').",
        "value": "document.txt"
      },
      {
        "id": "3b9ca168-bf33-4490-8d23-0e354bfd3790",
        "label": "New extension",
        "placeholder": "pdf",
        "description": "The new file extension without dot (default: 'pdf').",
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
    "id": "MICRO.W1.0039",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-2562461f-c042-476d-85b1-38ecc3e1a834": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2562461f-c042-476d-85b1-38ecc3e1a834",
    "name": "Micro - Copy File - Copy File",
    "description": "Copies a file from a source path to a destination path.\n",
    "functions": [],
    "caller": "fun_38ecc3e1a834_copy_file()",
    "fields": [
      {
        "id": "7659ffd2-d941-48f6-b55b-bba7e2d86d0e",
        "label": "Source file",
        "placeholder": "source.txt",
        "description": "The path of the source file (default: 'source.txt').",
        "value": "source.txt"
      },
      {
        "id": "3cb82cc9-0140-4e61-9896-dee4be735508",
        "label": "Destination file",
        "placeholder": "destination.txt",
        "description": "The path of the destination file (default: 'destination.txt').",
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
    "id": "MICRO.W1.0040",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-2c9c430f-2edc-4e77-9233-0a113882c87f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2c9c430f-2edc-4e77-9233-0a113882c87f",
    "name": "Micro - Create Directory - Create Directory",
    "description": "Creates a new directory at the specified path.\n",
    "functions": [],
    "caller": "fun_0a113882c87f_create_directory()",
    "fields": [
      {
        "id": "b9f54312-9920-408c-97fd-3c08c72786bb",
        "label": "Directory Path",
        "placeholder": "new_directory",
        "description": "The path of the directory to create (default: 'new_directory').",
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
    "id": "MICRO.W1.0041",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-0e23d9a2-da53-4012-9289-59b81953ad50": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-0e23d9a2-da53-4012-9289-59b81953ad50",
    "name": "Micro - Create File - Create File",
    "description": "Creates a new file at the specified path.\n",
    "functions": [],
    "caller": "fun_59b81953ad50_create_file()",
    "fields": [
      {
        "id": "749a08f5-0a59-445b-87f4-35458047daf9",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to create (default: 'new_file.txt').",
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
    "id": "MICRO.W1.0042",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-368898c5-cf74-470f-9f2a-d944f53f0f6a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-368898c5-cf74-470f-9f2a-d944f53f0f6a",
    "name": "Micro - Delete Directory - Delete Directory",
    "description": "Deletes a directory at the specified path.\n",
    "functions": [],
    "caller": "fun_d944f53f0f6a_delete_directory()",
    "fields": [
      {
        "id": "bd4ddf4e-c09f-433e-aabb-3694799cfe36",
        "label": "Directory path",
        "placeholder": "new_directory",
        "description": "The path of the directory to delete (default: 'new_directory').",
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
    "id": "MICRO.W1.0043",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-34aa5c19-abc3-42d6-8246-db50e8e814db": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-34aa5c19-abc3-42d6-8246-db50e8e814db",
    "name": "Micro - Delete File - Delete File",
    "description": "Deletes a file at the specified path.\n",
    "functions": [],
    "caller": "fun_db50e8e814db_delete_file()",
    "fields": [
      {
        "id": "2a2cdb89-b0fc-4fda-ac25-bc40ece91480",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to delete (default: 'new_file.txt').",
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
    "id": "MICRO.W1.0044",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-de6e63c5-8733-4762-8bc4-77e0d4737ac5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-de6e63c5-8733-4762-8bc4-77e0d4737ac5",
    "name": "Micro - Get File Attributes - Get File Attributes",
    "description": "Retrieves the attributes of a file at the specified path.\n",
    "functions": [],
    "caller": "fun_77e0d4737ac5_get_file_attributes()",
    "fields": [
      {
        "id": "11b7b869-a335-4e55-8697-235b0a233af9",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to get attributes for (default: 'new_file.txt').",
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
    "id": "MICRO.W1.0045",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-c31a8521-919e-4ae9-b3f4-bb438a0f0878": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c31a8521-919e-4ae9-b3f4-bb438a0f0878",
    "name": "Micro - Set File Attributes- Set File Attributes",
    "description": "Sets the file attributes for the specified file.\n",
    "functions": [],
    "caller": "fun_bb438a0f0878_set_file_attributes()",
    "fields": [
      {
        "id": "9b7a95e0-5713-4a04-a864-24808da6ff41",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to modify (default: 'new_file.txt').",
        "value": "new_file.txt"
      },
      {
        "id": "75f2baf4-898c-459d-a06a-2aba02bb4322",
        "label": "Read only",
        "placeholder": "False",
        "description": "Whether to set the file as read-only ('True' or 'False', default: 'False').",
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
    "id": "MICRO.W1.0046",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-43c72e48-6516-41d2-9152-ae5f55314ab5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-43c72e48-6516-41d2-9152-ae5f55314ab5",
    "name": "Micro - Move File - Move File",
    "description": "Moves a file from a source path to a destination path.\n",
    "functions": [],
    "caller": "fun_ae5f55314ab5_move_file()",
    "fields": [
      {
        "id": "c309de96-bfcb-495d-b154-61ff87d803b3",
        "label": "Source file",
        "placeholder": "source.txt",
        "description": "The path of the source file (default: 'source.txt').",
        "value": "source.txt"
      },
      {
        "id": "86e0a656-e57b-401f-87ac-09fa6de7b048",
        "label": "Destination file",
        "placeholder": "destination.txt",
        "description": "The path of the destination file (default: 'destination.txt').",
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
    "id": "MICRO.W1.0047",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-3d2ee720-4562-4b18-91dd-f00fe7070eaf": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3d2ee720-4562-4b18-91dd-f00fe7070eaf",
    "name": "Micro - Read File - Read File",
    "description": "Reads the content of a file at the specified path.\n",
    "functions": [],
    "caller": "fun_f00fe7070eaf_read_file()",
    "fields": [
      {
        "id": "ef43ffd5-ff98-4805-9f5a-bdb1678b10ce",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to read (default: 'new_file.txt').",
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
    "id": "MICRO.W1.0048",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-0a9768d0-469a-4ef2-a217-1b326b086976": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-0a9768d0-469a-4ef2-a217-1b326b086976",
    "name": "Micro - Writes File - Writes File",
    "description": "Writes content to a file at the specified path.\n",
    "functions": [],
    "caller": "fun_1b326b086976_write_file()",
    "fields": [
      {
        "id": "5ae39b90-905f-4e03-96d8-246a8818eb42",
        "label": "File path",
        "placeholder": "new_file.txt",
        "description": "The path of the file to write to (default: 'new_file.txt').",
        "value": "new_file.txt"
      },
      {
        "id": "ab8256fe-143f-4a23-b349-26aa492144cc",
        "label": "Content",
        "placeholder": "Hello, World!",
        "description": "The content to write to the file (default: 'Hello, World!').",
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
    "id": "MICRO.W1.0049",
    "tags": [
      "micro",
      "file system",
      "windows",
      "python"
    ]
  },
  "C-671e5201-fc4d-4bbf-9538-20d684fe57cc": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-671e5201-fc4d-4bbf-9538-20d684fe57cc",
    "name": "Micro - Keyword - Keystrokes",
    "description": "Simulates key combination press using ctypes.\n",
    "functions": [],
    "caller": "fun_20d684fe57cc_simulate_keypress()",
    "fields": [
      {
        "id": "15646352-0d1c-4beb-a23a-b43e23075755",
        "label": "Key combination",
        "placeholder": "ctrl+c",
        "description": "Keys to simulate, e.g., 'ctrl+c', 'alt+tab', '1', 'abc'.",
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
    "id": "MICRO.W1.0050",
    "tags": [
      "micro",
      "hardware",
      "windows",
      "python"
    ]
  },
  "C-2cb81238-e9b1-4445-9c5d-75f7d3d27e40": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2cb81238-e9b1-4445-9c5d-75f7d3d27e40",
    "name": "Micro - Mouse - Mouse Click",
    "description": "Simulates a mouse click using ctypes.\n",
    "functions": [],
    "caller": "fun_75f7d3d27e40_simulate_mouse_click()",
    "fields": [
      {
        "id": "54603c24-e9c8-495d-babb-b75c4b173ce8",
        "label": "Button",
        "placeholder": "left",
        "description": "Mouse button to click, 'left' or 'right' (default: 'left').",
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
    "id": "MICRO.W1.0051",
    "tags": [
      "micro",
      "hardware",
      "windows",
      "python"
    ]
  },
  "C-4f9226b9-77a2-431a-886e-bccbb3f28e7a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-4f9226b9-77a2-431a-886e-bccbb3f28e7a",
    "name": "Micro - Allocate Memory - Allocate Memory",
    "description": "Allocates a specified amount of memory.\n",
    "functions": [],
    "caller": "fun_bccbb3f28e7a_allocate_memory()",
    "fields": [
      {
        "id": "8a145edc-8974-4325-88ad-5f55d172d3e5",
        "label": "Size",
        "placeholder": "1024",
        "description": "The size of memory to allocate in bytes (default: '1024').",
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
    "id": "MICRO.W1.0052",
    "tags": [
      "micro",
      "memory",
      "windows",
      "python"
    ]
  },
  "C-af15adff-08a0-4e8c-b948-3d41351343f6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-af15adff-08a0-4e8c-b948-3d41351343f6",
    "name": "Micro - Memory Protection - Change Memory Protection",
    "description": "Changes memory protection settings using mmap.\n",
    "functions": [],
    "caller": "fun_3d41351343f6_change_memory_protection()",
    "fields": [
      {
        "id": "0c62c4d2-f7e7-4c53-b7db-93f5e5f4816c",
        "label": "Size",
        "placeholder": "1024",
        "description": "Memory size in bytes (default: '1024').",
        "value": "1024"
      },
      {
        "id": "4b3960e9-5ee1-43af-8faf-928aa3a03d3b",
        "label": "Access type",
        "placeholder": "write",
        "description": "Access type: 'read', 'write', 'copy' (default: 'write').",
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
    "id": "MICRO.W1.0053",
    "tags": [
      "micro",
      "memory",
      "windows",
      "python"
    ]
  },
  "C-d9faa07e-4a3e-43c3-ac69-e8ca1084d0c0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-d9faa07e-4a3e-43c3-ac69-e8ca1084d0c0",
    "name": "Micro - Free Memory - Free Memory",
    "description": "Frees allocated memory by deleting the reference.\n",
    "functions": [],
    "caller": "fun_e8ca1084d0c0_free_memory()",
    "fields": [
      {
        "id": "308cad36-9cea-4248-aede-fa63a1578bf8",
        "label": "Memory object",
        "placeholder": "allocated_memory",
        "description": "The name of the allocated memory object (default: 'allocated_memory').",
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
    "id": "MICRO.W1.0054",
    "tags": [
      "micro",
      "memory",
      "windows",
      "python"
    ]
  },
  "C-aafaa856-f7f5-451d-a2df-844120609e4d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-aafaa856-f7f5-451d-a2df-844120609e4d",
    "name": "Micro - Heap Spray - Heap Spray",
    "description": "Simulates heap spraying by allocating multiple large memory blocks.\n",
    "functions": [],
    "caller": "fun_844120609e4d_heap_spray()",
    "fields": [
      {
        "id": "1768da9f-fa8b-41ee-9f61-5a0443f98be3",
        "label": "Size",
        "placeholder": "1024",
        "description": "The size of each memory block in bytes (default: '1024').",
        "value": "1024"
      },
      {
        "id": "cfc8d7e4-06b4-4f1a-94c8-a88e34df36bf",
        "label": "Repetitions",
        "placeholder": "10",
        "description": "The number of memory blocks to allocate (default: '10').",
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
    "id": "MICRO.W1.0055",
    "tags": [
      "micro",
      "memory",
      "windows",
      "python"
    ]
  },
  "C-98d158c3-4817-4a7a-a51d-e80d87d7380e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-98d158c3-4817-4a7a-a51d-e80d87d7380e",
    "name": "Micro - Create Process - Create Process",
    "description": "Creates a new process and executes a command.\n",
    "functions": [],
    "caller": "fun_e80d87d7380e_create_process()",
    "fields": [
      {
        "id": "579ad37e-5b20-49ad-83ce-4024a374813b",
        "label": "Command",
        "placeholder": "echo Hello, World!",
        "description": "The command to execute (default: 'echo Hello, World!').",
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
    "id": "MICRO.W1.0056",
    "tags": [
      "micro",
      "processs",
      "windows",
      "python"
    ]
  },
  "C-168f41fc-3604-429a-bf23-110b10a2f194": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-168f41fc-3604-429a-bf23-110b10a2f194",
    "name": "Micro - Terminate Process - Terminate Process",
    "description": "Terminates a process with the given process ID (PID).\n",
    "functions": [],
    "caller": "fun_110b10a2f194_terminate_process()",
    "fields": [
      {
        "id": "d00ed600-a751-4cde-be4a-d6d8b44db7ef",
        "label": "PID",
        "placeholder": "0",
        "description": "The process ID to terminate (default: '0').",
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
    "id": "MICRO.W1.0057",
    "tags": [
      "micro",
      "processs",
      "windows",
      "python"
    ]
  },
  "C-3bf3488a-4d18-4316-b737-7d4599958d7d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3bf3488a-4d18-4316-b737-7d4599958d7d",
    "name": "Micro - Create Thread - Create Thread",
    "description": "Creates multiple threads to execute a function.\n",
    "functions": [],
    "caller": "fun_7d4599958d7d_create_thread()",
    "fields": [
      {
        "id": "42b7758a-d648-4e0d-8fcb-384d47491a90",
        "label": "Number thread",
        "placeholder": "1",
        "description": "The number of threads to create (default: '1').",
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
    "id": "MICRO.W1.0058",
    "tags": [
      "micro",
      "processs",
      "windows",
      "python"
    ]
  },
  "C-aa7f3b47-35b5-46c3-8c7f-0a4e7b0099f5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-aa7f3b47-35b5-46c3-8c7f-0a4e7b0099f5",
    "name": "Micro - Create Mutex - Process",
    "description": "Creates a mutex (lock) object for synchronizing threads.\n",
    "functions": [],
    "caller": "fun_0a4e7b0099f5_create_mutex()",
    "fields": [
      {
        "id": "1adcb171-afcb-4e45-a725-39cf9218a6e0",
        "label": "Mutex name",
        "placeholder": "default_mutex",
        "description": "The name identifier for the mutex (default: 'default_mutex').",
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
    "id": "MICRO.W1.0059",
    "tags": [
      "micro",
      "processs",
      "windows",
      "python"
    ]
  },
  "C-68a7f023-4635-4ed9-9fed-ddc3e4fd7da3": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-68a7f023-4635-4ed9-9fed-ddc3e4fd7da3",
    "name": "Micro - Environment Variable - Set Variable",
    "description": "Sets an environment variable.\n",
    "functions": [],
    "caller": "fun_ddc3e4fd7da3_set_env_variable()",
    "fields": [
      {
        "id": "b0a9b4c6-277f-4d73-9eda-b000e7bae1d9",
        "label": "Name",
        "placeholder": "MY_VAR",
        "description": "Variable name (default: 'MY_VAR').",
        "value": "MY_VAR"
      },
      {
        "id": "f339400b-f8f2-4408-bcf7-20158ed4326a",
        "label": "Value",
        "placeholder": "default_value",
        "description": "Variable value (default: 'default_value').",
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
    "id": "MICRO.W1.0060",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-71f06500-22ac-41eb-8981-3328d2bd1510": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-71f06500-22ac-41eb-8981-3328d2bd1510",
    "name": "Micro - Registry - Create Registry Key",
    "description": "Creates or sets a registry key and value.\n",
    "functions": [],
    "caller": "fun_3328d2bd1510_create_registry_key()",
    "fields": [
      {
        "id": "e4071e3a-1a0d-4bea-ab7b-397e00d4e0e1",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "0bca3886-729c-444f-953e-793d3aeb3d5b",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
      },
      {
        "id": "a9dac249-ae51-42fc-b001-1e7804676975",
        "label": "Value name",
        "placeholder": "MyValue",
        "description": "Name of the registry value (default: 'MyValue').",
        "value": "MyValue"
      },
      {
        "id": "d19e9358-a8a6-4c2f-9759-d4e6f8001003",
        "label": "Value data",
        "placeholder": "1234",
        "description": "Data to set (default: '1234').",
        "value": "1234"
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
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware modifies the Windows registry to persistently display ads or change browser settings.",
      "Botnet (Impact: +1): Botnets may set registry keys to maintain persistence or configure C2 communication settings.",
      "Keylogger (Impact: +1): Keyloggers often modify registry keys to ensure execution on system startup.",
      "Cryptominer (Impact: +1): Some cryptominers set registry values to alter system performance settings, ensuring maximum resource usage.",
      "Ransomware (Impact: +1): Ransomware can modify registry settings to disable security features or prevent recovery options.",
      "Rootkit (Impact: +1): Rootkits use registry modifications to hide processes or manipulate system behavior.",
      "Spyware (Impact: +1): Spyware may create registry keys to store stolen credentials, exfiltration settings, or execution parameters.",
      "Trojan (Impact: +1): Trojans commonly create registry keys to ensure stealthy execution and maintain control over the system.",
      "Virus (Impact: +1): Some viruses use registry modifications to disable security tools or propagate through system settings.",
      "Worm (Impact: +1): Worms may create registry entries to automatically execute and spread across networks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Registry modifications are one of the most common techniques for malware persistence.",
      "Stealth (Impact: 30% - Score: 80): Registry changes often go unnoticed unless specifically monitored by security tools.",
      "Obfuscation (Impact: 10% - Score: 80): Malware frequently disguises registry modifications with misleading names or encrypts values to avoid detection.",
      "Host Noise (Impact: 15% - Score: 50): Changes to the registry generate system activity but may not trigger alerts unless behavior analysis is enabled.",
      "Network Noise (Impact: 15% - Score: 30): Registry changes themselves do not generate network traffic, but they may configure settings for remote C2 communication."
    ],
    "type": "micro",
    "id": "MICRO.W1.0061",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-b9cfdea7-f9f0-497c-aea2-98ef529b9d20": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b9cfdea7-f9f0-497c-aea2-98ef529b9d20",
    "name": "Micro - Registry - Delete Registry Key",
    "description": "Deletes a registry key.\n",
    "functions": [],
    "caller": "fun_98ef529b9d20_delete_registry_key()",
    "fields": [
      {
        "id": "93af1dc5-4d1e-4d90-9188-79caab0f4fd0",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "956d9c56-b50c-4972-ad46-60d57b500f6a",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path to delete (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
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
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may delete registry keys related to security settings or user configurations to ensure uninterrupted ad display.",
      "Botnet (Impact: +1): Some botnets delete registry keys to remove evidence of infection or disable security tools.",
      "Keylogger (Impact: +1): Keyloggers may delete security-related registry entries to avoid detection by antivirus software.",
      "Cryptominer (Impact: +1): Cryptominers may remove system registry keys that limit CPU or GPU usage to increase mining efficiency.",
      "Ransomware (Impact: +1): Ransomware often deletes registry keys related to system recovery, making file restoration more difficult.",
      "Rootkit (Impact: +1): Rootkits may delete registry keys associated with forensic tools or antivirus software to maintain stealth.",
      "Spyware (Impact: +1): Spyware may remove logs or traces from the registry to hide its presence on the system.",
      "Trojan (Impact: +1): Trojans sometimes delete registry keys to disrupt security policies or remove competing malware.",
      "Virus (Impact: +1): Viruses may delete critical registry keys to cause system instability or disable antivirus software.",
      "Worm (Impact: +1): Worms may delete registry keys to break security settings and facilitate further propagation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Malware may delete registry keys that prevent re-infection or maintain control over the system.",
      "Stealth (Impact: 30% - Score: 80): Deleting registry keys is a subtle way for malware to disable security settings or hide traces of infection.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may delete registry entries in stages or use obfuscated methods to evade detection.",
      "Host Noise (Impact: 15% - Score: 50): While registry deletions generate system activity, they may not immediately trigger security alerts.",
      "Network Noise (Impact: 15% - Score: 30): This action does not directly generate network activity unless part of a broader C2 operation."
    ],
    "type": "micro",
    "id": "MICRO.W1.0062",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-6b9b88a9-9a33-47b0-b10c-990d958e0157": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6b9b88a9-9a33-47b0-b10c-990d958e0157",
    "name": "Micro - Registry - Delete Registry Value",
    "description": "Deletes a registry value.\n",
    "functions": [],
    "caller": "fun_990d958e0157_delete_registry_value()",
    "fields": [
      {
        "id": "fdb55ac1-fd8e-41ef-8b39-b13c513e8939",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "7dccc7e1-80b6-40f6-98aa-bdf4750f2578",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
      },
      {
        "id": "f1cb3f32-aa0d-44a0-9e21-078a99305e98",
        "label": "Value name",
        "placeholder": "MyValue",
        "description": "Name of the value to delete (default: 'MyValue').",
        "value": "MyValue"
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
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may delete registry values to reset user preferences or override security restrictions.",
      "Botnet (Impact: +1): Some botnets delete registry values to remove traces of infection or disable system defenses.",
      "Keylogger (Impact: +1): Keyloggers may remove security-related registry values to ensure continued operation.",
      "Cryptominer (Impact: +1): Cryptominers may delete system registry values that limit CPU or GPU usage to maximize mining efficiency.",
      "Ransomware (Impact: +1): Ransomware may delete registry values related to system restore, backup, or security settings to prevent recovery.",
      "Rootkit (Impact: +1): Rootkits often delete registry values linked to security tools, logging mechanisms, or forensic analysis software.",
      "Spyware (Impact: +1): Spyware may remove registry values related to system monitoring to avoid detection.",
      "Trojan (Impact: +1): Trojans frequently delete registry values to disrupt security policies or manipulate system settings.",
      "Virus (Impact: +1): Some viruses delete registry values to disable antivirus software or disrupt system stability.",
      "Worm (Impact: +1): Worms may delete registry values to weaken security defenses and facilitate spreading."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Malware may delete registry values to weaken security settings, ensuring it remains undetected.",
      "Stealth (Impact: 30% - Score: 80): Removing registry values can be a subtle way to disable protections without triggering immediate alerts.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may use obfuscation techniques to delete registry values over time, avoiding detection.",
      "Host Noise (Impact: 15% - Score: 50): While modifying the registry generates system activity, deleting values is less obvious than modifying keys.",
      "Network Noise (Impact: 15% - Score: 30): Registry modifications do not generate network traffic unless they are part of a broader C2 operation."
    ],
    "type": "micro",
    "id": "MICRO.W1.0063",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-7d7c5fef-8c93-4c20-822b-908454d8fc26": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7d7c5fef-8c93-4c20-822b-908454d8fc26",
    "name": "Micro - Registry - Open Registry Key",
    "description": "Opens a registry key.\n",
    "functions": [],
    "caller": "fun_908454d8fc26_open_registry_key()",
    "fields": [
      {
        "id": "617970b0-0c68-4cdc-b45a-995db0c1da9a",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "9d1ff2f3-beb0-4ae5-b7a1-723a17f2b562",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path to open (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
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
      "persistence": "50",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may open registry keys to check browser or system settings and modify them for persistent ad injection.",
      "Botnet (Impact: +1): Some botnets read registry keys to retrieve stored configuration settings or determine system defenses.",
      "Keylogger (Impact: +1): Keyloggers may open registry keys to store captured keystrokes or retrieve exfiltration settings.",
      "Cryptominer (Impact: +1): Cryptominers may check registry settings for system hardware capabilities to optimize mining performance.",
      "Ransomware (Impact: +1): Ransomware may open registry keys to determine system backup settings before executing encryption routines.",
      "Rootkit (Impact: +1): Rootkits may read registry keys to identify security tools or logging mechanisms running on the system.",
      "Spyware (Impact: +1): Spyware often retrieves stored credentials, browser history, or other sensitive data from registry keys.",
      "Trojan (Impact: +1): Trojans may open registry keys to manipulate system policies, check system configuration, or prepare further modifications.",
      "Virus (Impact: +1): Viruses often check registry settings to determine if they are running in a sandbox or virtual machine.",
      "Worm (Impact: +1): Worms may open registry keys to identify system and network settings before spreading to other devices."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Opening a registry key is not a persistence method by itself but is often part of a larger malicious strategy.",
      "Stealth (Impact: 30% - Score: 90): Simply opening a registry key does not immediately trigger security alerts, making this behavior highly stealthy.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may use indirect registry access techniques to avoid detection by security tools.",
      "Host Noise (Impact: 15% - Score: 40): Opening registry keys generates minimal system activity and is common in legitimate applications.",
      "Network Noise (Impact: 15% - Score: 20): This action does not generate network traffic unless combined with data exfiltration or C2 operations."
    ],
    "type": "micro",
    "id": "MICRO.W1.0064",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-8a197a63-01da-497c-981a-232255ef6c62": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8a197a63-01da-497c-981a-232255ef6c62",
    "name": "Micro - Registry - Query Registry Key",
    "description": "Queries a registry key value.\n",
    "functions": [],
    "caller": "fun_232255ef6c62_query_registry_key()",
    "fields": [
      {
        "id": "463f8999-ffbf-4d22-887e-bd52abc280f8",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "8d564c46-aa66-4e48-9cc0-7026cddb8a5e",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path (default: 'Software\\MyApp').",
        "value": "Software\\MyApp'"
      },
      {
        "id": "bc9a8a55-7223-4bab-9c79-2210af57f6ff",
        "label": "Value name",
        "placeholder": "MyValue",
        "description": "Name of the value to query (default: 'MyValue').",
        "value": "MyValue"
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
      "persistence": "50",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may query registry values to check system settings, such as browser configurations, to modify them for persistent ad injection.",
      "Botnet (Impact: +1): Some botnets query registry values to determine system configurations or fetch stored credentials for further exploitation.",
      "Keylogger (Impact: +1): Keyloggers may check registry values to determine whether security tools or logging mechanisms are present before execution.",
      "Cryptominer (Impact: +1): Cryptominers may query registry values to check system hardware capabilities or detect sandbox environments.",
      "Ransomware (Impact: +1): Ransomware may query registry values to locate system restore settings, backup configurations, or security settings before launching encryption.",
      "Rootkit (Impact: +1): Rootkits often query registry values to monitor the presence of antivirus software and evade detection.",
      "Spyware (Impact: +1): Spyware may retrieve stored credentials, browser history, or other sensitive data from registry values.",
      "Trojan (Impact: +1): Trojans frequently query registry values to gather system information or determine whether it is running in a virtualized environment.",
      "Virus (Impact: +1): Some viruses check registry values to determine if an antivirus solution is active or to track infection status.",
      "Worm (Impact: +1): Worms may query registry values to identify system and network settings before attempting to spread."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Querying registry values alone does not establish persistence but is often part of a broader persistence strategy.",
      "Stealth (Impact: 30% - Score: 90): Registry queries are a stealthy way to gather system information without modifying files or settings.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may use indirect registry queries or encrypted registry values to evade detection.",
      "Host Noise (Impact: 15% - Score: 40): Reading registry values generates minimal system activity, making it hard to detect unless specifically monitored.",
      "Network Noise (Impact: 15% - Score: 20): This action does not inherently generate network traffic unless used in conjunction with remote data exfiltration."
    ],
    "type": "micro",
    "id": "MICRO.W1.0065",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-f4df1b60-8fec-4e76-8c6a-bfae72b41f04": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-f4df1b60-8fec-4e76-8c6a-bfae72b41f04",
    "name": "Micro - Registry - Query Registry Value",
    "description": "Queries a registry value.\n",
    "functions": [],
    "caller": "fun_bfae72b41f04_query_registry_value()",
    "fields": [
      {
        "id": "2c8887e5-d445-4acf-9180-52979ae80c54",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "499344a5-a159-42ef-8945-e688547d0b4e",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
      },
      {
        "id": "b0fb72d5-637c-4c05-bed2-ca69463361e1",
        "label": "Value name",
        "placeholder": "MyValue",
        "description": "Name of the value to query (default: 'MyValue').",
        "value": "MyValue"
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
      "persistence": "50",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "20"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware may query registry values to check system settings, such as browser preferences, to modify or manipulate them for persistent ad injection.",
      "Botnet (Impact: +1): Some botnets query registry values to determine system configurations or detect security mechanisms before execution.",
      "Keylogger (Impact: +1): Keyloggers may check registry values to determine whether security tools or logging mechanisms are running before starting data capture.",
      "Cryptominer (Impact: +1): Cryptominers may query registry values to check hardware configurations and optimize resource consumption.",
      "Ransomware (Impact: +1): Ransomware may query registry values to identify security settings, disable backups, or determine encryption targets.",
      "Rootkit (Impact: +1): Rootkits often query registry values to monitor antivirus tools, logging mechanisms, or sandbox environments.",
      "Spyware (Impact: +1): Spyware may retrieve stored credentials, browser history, or sensitive system configurations from registry values.",
      "Trojan (Impact: +1): Trojans frequently query registry values to check system compatibility, disable security settings, or execute malicious actions conditionally.",
      "Virus (Impact: +1): Some viruses query registry values to determine if an antivirus solution is running or to manipulate infection logic.",
      "Worm (Impact: +1): Worms may query registry values to gather system information before spreading to other devices or network shares."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Querying registry values alone does not establish persistence but is often used in malware execution workflows.",
      "Stealth (Impact: 30% - Score: 90): Registry queries are a highly stealthy method for gathering system information without triggering security alerts.",
      "Obfuscation (Impact: 10% - Score: 80): Malware may use encoded registry queries or indirect access methods to evade detection.",
      "Host Noise (Impact: 15% - Score: 40): Querying registry values generates minimal system activity, making it difficult to detect unless specifically monitored.",
      "Network Noise (Impact: 15% - Score: 20): This action does not generate network traffic unless the queried data is transmitted to a remote C2 server."
    ],
    "type": "micro",
    "id": "MICRO.W1.0066",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-abf08a1e-a1dc-419d-a265-d6bee46e63c6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-abf08a1e-a1dc-419d-a265-d6bee46e63c6",
    "name": "Micro - Registry - Set Registry Value",
    "description": "Sets a registry value.\n",
    "functions": [],
    "caller": "fun_d6bee46e63c6_set_registry_value()",
    "fields": [
      {
        "id": "e4ac617c-b6b1-418a-bc70-5becec4396f3",
        "label": "Hive",
        "placeholder": "HKEY_CURRENT_USER",
        "description": "Registry hive (default: 'HKEY_CURRENT_USER').",
        "value": "HKEY_CURRENT_USER"
      },
      {
        "id": "c8477677-cdeb-4dd6-897a-94a0d05d3b24",
        "label": "Sub-key",
        "placeholder": "Software\\MyApp",
        "description": "Registry path (default: 'Software\\MyApp').",
        "value": "Software\\MyApp"
      },
      {
        "id": "9330aa60-19a3-4700-84fe-8f174b738fe2",
        "label": "Value name",
        "placeholder": "MyValue",
        "description": "Name of the value to set (default: 'MyValue').",
        "value": "MyValue"
      },
      {
        "id": "736942dd-349f-437b-b1b6-141b50d4d577",
        "label": "Value data",
        "placeholder": "1234",
        "description": "Data to set (default: '1234').",
        "value": "1234"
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
      "hostnoise": "50",
      "networknoise": "30"
    },
    "categorydetails": [
      "Adware (Impact: +1): Adware often modifies registry values to change browser settings, enforce persistent ad injection, or manipulate search providers.",
      "Botnet (Impact: +1): Botnets may set registry values to store configuration settings, maintain persistence, or disable security protections.",
      "Keylogger (Impact: +1): Keyloggers often create or modify registry values to ensure they start automatically when the system boots.",
      "Cryptominer (Impact: +1): Cryptominers may set registry values to manipulate system performance settings and prioritize resource usage for mining.",
      "Ransomware (Impact: +1): Ransomware can modify registry values to disable security features, prevent backups, or establish execution persistence.",
      "Rootkit (Impact: +1): Rootkits may alter registry values to hide malicious processes, prevent detection, or disable logging mechanisms.",
      "Spyware (Impact: +1): Spyware may store collected credentials, logs, or configurations in registry values to evade file-based detection.",
      "Trojan (Impact: +1): Trojans frequently modify registry values to execute malicious payloads at startup or modify system behavior.",
      "Virus (Impact: +1): Some viruses modify registry values to disable security tools, block antivirus updates, or propagate across systems.",
      "Worm (Impact: +1): Worms may alter registry values to weaken security defenses and spread across networked systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Modifying registry values is a common technique for maintaining persistence and ensuring malware execution on reboot.",
      "Stealth (Impact: 30% - Score: 80): Malware can use stealthy modifications, such as hiding registry keys or using deceptive names, to avoid detection.",
      "Obfuscation (Impact: 10% - Score: 80): Obfuscated registry changes help malware evade signature-based detection and security monitoring.",
      "Host Noise (Impact: 15% - Score: 50): Changing registry values generates system activity, which may be logged by security tools.",
      "Network Noise (Impact: 15% - Score: 30): Registry modifications themselves do not generate network traffic, but they may configure network-based persistence or exfiltration methods."
    ],
    "type": "micro",
    "id": "MICRO.W1.0067",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-435e10f5-f814-4ea0-9238-815e07848e4b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-435e10f5-f814-4ea0-9238-815e07848e4b",
    "name": "Micro - Wallpaper - Set Wallpaper",
    "description": "Decodes a base64 image, saves it to a file, and sets it as wallpaper.\n",
    "functions": [],
    "caller": "fun_815e07848e4b_set_wallpaper_from_base64()",
    "fields": [
      {
        "id": "9e995c41-d649-4020-b8fb-8413518c4174",
        "label": "Image base64",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "Base64 encoded image data (default: dummy base64 data).",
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
    "id": "MICRO.W1.0068",
    "tags": [
      "micro",
      "operating system",
      "windows",
      "python"
    ]
  },
  "C-3e619774-1a55-498d-91dd-b0b6e11f79f4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3e619774-1a55-498d-91dd-b0b6e11f79f4",
    "name": "Malware - Generic - Encrypt All Files (XOR)",
    "description": "Recursively reads all files in a directory, XOR encrypts them, and rewrites them.\n",
    "functions": [],
    "caller": "fun_b0b6e11f79f4_xor_encrypt_directory()",
    "fields": [
      {
        "id": "f49268ea-0cb4-4f39-bc3a-cc5d59b7c880",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "7c1db7f3-3304-45e3-b91a-cbfc2df3bbf7",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0001",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-2a97ac33-6424-4365-b3b3-4d78fe05b8f1": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2a97ac33-6424-4365-b3b3-4d78fe05b8f1",
    "name": "Malware - Generic - Encrypt Specific Files (XOR)",
    "description": "Recursively reads specific files in a directory, XOR encrypts them, and rewrites them.\n",
    "functions": [],
    "caller": "fun_4d78fe05b8f1_xor_encrypt_specific_files()",
    "fields": [
      {
        "id": "a5f72788-6210-4833-b8b1-f950f66bf57e",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "8ebda1f8-b009-41c8-9bc5-55f7ec11fe4c",
        "label": "File extension",
        "placeholder": ".txt",
        "description": "File extension to process (default: '.txt').",
        "value": ".txt"
      },
      {
        "id": "c474db61-2019-46bc-a58c-a727382bfe4b",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0002",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-8c442641-d53b-487a-8190-9e980b7ce289": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8c442641-d53b-487a-8190-9e980b7ce289",
    "name": "Malware - Generic - Encrypt All Files (RC4)",
    "description": "Recursively reads all files in a directory, RC4 encrypts them, and rewrites them.\n",
    "functions": [],
    "caller": "fun_9e980b7ce289_rc4_encrypt_directory()",
    "fields": [
      {
        "id": "d491a9a7-8b55-4ed9-bd9e-98a7adf35c42",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "977655bf-24f4-4d6e-9a2d-213d70a34554",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0003",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-25f6ede7-2cfc-45b3-8e23-69c46f7757d6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-25f6ede7-2cfc-45b3-8e23-69c46f7757d6",
    "name": "Malware - Generic - Encrypt Specific Files (RC4)",
    "description": "Recursively reads specific files in a directory, RC4 encrypts them, and rewrites them.\n",
    "functions": [],
    "caller": "fun_69c46f7757d6_rc4_encrypt_specific_files()",
    "fields": [
      {
        "id": "b6e4c41c-f0c2-40ac-abf0-9cf6f0c91398",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "eeab2fd8-a3b6-4b72-97bd-68d97a7da0fb",
        "label": "File extension",
        "placeholder": ".txt",
        "description": "File extension to process (default: '.txt').",
        "value": ".txt"
      },
      {
        "id": "e5b60e28-0ded-4fd2-8aa8-47081fe021a9",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0004",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-7d61d39f-29e0-4a71-9399-43905a994368": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7d61d39f-29e0-4a71-9399-43905a994368",
    "name": "Malware - Generic - Extension File Change",
    "description": "Recursively changes the extension of all files in a directory.\n",
    "functions": [],
    "caller": "fun_43905a994368_change_file_extension()",
    "fields": [
      {
        "id": "a04eed88-1674-4f81-bfb8-14ac164cf1d6",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "b49235e7-edfc-470c-91bb-5275742d5e69",
        "label": "Old extension",
        "placeholder": ".txt",
        "description": "Current file extension to change (default: '.txt').",
        "value": ".txt"
      },
      {
        "id": "d54a7956-77f1-4ebb-8b6b-af19ffec36f3",
        "label": "New extension",
        "placeholder": ".locked",
        "description": "New file extension (default: '.locked').",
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
    "id": "MALWARE.W1.0005",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-92525d20-1343-44b5-9f69-7cbee591528e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-92525d20-1343-44b5-9f69-7cbee591528e",
    "name": "Malware - Generic - Change Wallpaper",
    "description": "Decodes a base64 image, saves it to a file, and sets it as wallpaper.\n",
    "functions": [],
    "caller": "fun_7cbee591528e_set_wallpaper_from_base64()",
    "fields": [
      {
        "id": "13083d90-c72b-4e2a-b18a-d51f86f47152",
        "label": "Image base64",
        "placeholder": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAIABJREFU",
        "description": "Base64 encoded image data (default: dummy base64 data).",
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
    "id": "MALWARE.W1.0006",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-3fc004b3-3e1b-4152-94a9-e24b5fcaf42e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3fc004b3-3e1b-4152-94a9-e24b5fcaf42e",
    "name": "Malware - Generic - Drop Ransome Note",
    "description": "Creates a text file and writes a note inside it.\n",
    "functions": [],
    "caller": "fun_e24b5fcaf42e_drop_note()",
    "fields": [
      {
        "id": "037dc7f3-075a-4b4d-9c81-4d4f87f712f1",
        "label": "File name",
        "placeholder": "note.txt",
        "description": "Name of the text file to create (default: 'note.txt').",
        "value": "note.txt"
      },
      {
        "id": "0265dd4c-9a8c-4ade-aff1-4eb9c2618185",
        "label": "Note",
        "placeholder": "This is a test note.",
        "description": "Content of the note (default: 'This is a test note.').",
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
    "id": "MALWARE.W1.0007",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-4d200c0e-0937-4f98-b552-f1a64808bf95": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-4d200c0e-0937-4f98-b552-f1a64808bf95",
    "name": "Malware - Generic - Send Encryption Key (GET)",
    "description": "Sends an encryption key to a specific endpoint via an HTTP GET request.\n",
    "functions": [],
    "caller": "fun_f1a64808bf95_send_encryption_key()",
    "fields": [
      {
        "id": "80aab220-2188-46c8-b866-f0fce6b854aa",
        "label": "Endpoint",
        "placeholder": "http://example.com",
        "description": "URL of the endpoint (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "ffedc597-3e4a-44a7-8db9-d723c529caee",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key to send (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0008",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-59aa4481-f5f8-491c-81f0-11aec993277a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-59aa4481-f5f8-491c-81f0-11aec993277a",
    "name": "Malware - Generic - Send Encryption Key (POST)",
    "description": "Sends an encryption key to a specific endpoint via an HTTP POST request.\n",
    "functions": [],
    "caller": "fun_11aec993277a_send_encryption_key_post()",
    "fields": [
      {
        "id": "54415181-80e2-46e8-8f2b-a284aa8ddc8f",
        "label": "Endpoint",
        "placeholder": "http://example.com",
        "description": "URL of the endpoint (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "4899484b-a15e-4229-bc2d-7abba00d9f4b",
        "label": "Key",
        "placeholder": "mysecretkey",
        "description": "Encryption key to send (default: 'mysecretkey').",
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
    "id": "MALWARE.W1.0009",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-c68e5aa0-32ac-4c95-a2c4-a3a3b637a926": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c68e5aa0-32ac-4c95-a2c4-a3a3b637a926",
    "name": "Malware - Generic - Delete Runner",
    "description": "Deletes a specified file.\n",
    "functions": [],
    "caller": "fun_a3a3b637a926_delete_file()",
    "fields": [
      {
        "id": "f9205b46-4fa2-4b60-a8ce-8436cfe0c429",
        "label": "File name",
        "placeholder": "example.txt",
        "description": "Name of the file to delete (default: 'example.txt').",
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
    "id": "MALWARE.W1.0010",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-5ec2d9c9-4d04-475f-8456-0493c3095a80": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-5ec2d9c9-4d04-475f-8456-0493c3095a80",
    "name": "Malware - Generic - Wipe All Files",
    "description": "Overwrites all files in a directory with random data before deleting them.\n",
    "functions": [],
    "caller": "fun_0493c3095a80_wipe_files()",
    "fields": [
      {
        "id": "92b74b31-8a4e-4253-9b1a-1651302b68ce",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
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
    "id": "MALWARE.W1.0011",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-1115a878-0b7d-4f31-9725-b6cc793e2816": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-1115a878-0b7d-4f31-9725-b6cc793e2816",
    "name": "Malware - Generic - Wipe Specific Files",
    "description": "Overwrites specific files in a directory with random data before deleting them.\n",
    "functions": [],
    "caller": "fun_b6cc793e2816_wipe_specific_files()",
    "fields": [
      {
        "id": "ed2314a8-6be8-4e7b-9502-7212da0b32dc",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Path of the directory to process (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "7911067f-a24c-45d9-8721-1d765cd41009",
        "label": "File extension",
        "placeholder": ".txt",
        "description": "File extension to wipe (default: '.txt').",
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
    "id": "MALWARE.W1.0012",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-21243cf8-2f1f-4198-b61d-293f709cc08f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-21243cf8-2f1f-4198-b61d-293f709cc08f",
    "name": "Malware - Generic - Locale Check",
    "description": "Checks the system locale and verifies if it matches a target locale.\n",
    "functions": [],
    "caller": "fun_293f709cc08f_check_system_locale()",
    "fields": [
      {
        "id": "0ecb9ae4-db1f-42cf-aeda-2be2a0d7a99a",
        "label": "Target locale",
        "placeholder": "en_US",
        "description": "Locale to check against (default: 'en_US').",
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
    "id": "MALWARE.W1.0013",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-f3007611-0ce3-473d-aae7-4794e5b1ddd7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-f3007611-0ce3-473d-aae7-4794e5b1ddd7",
    "name": "Malware - Generic - Permission Check",
    "description": "Checks if the user has the specified privileges.\n",
    "functions": [],
    "caller": "fun_4794e5b1ddd7_check_user_permissions()",
    "fields": [
      {
        "id": "14975a53-423c-4b73-af9e-a07aa526d6b3",
        "label": "User type",
        "placeholder": "admin",
        "description": "Expected user type ('admin' or 'normal') (default: 'admin').",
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
    "id": "MALWARE.W1.0014",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-d92d2486-7b69-4ba0-aaa6-4dee0f62687d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-d92d2486-7b69-4ba0-aaa6-4dee0f62687d",
    "name": "Malware - Generic - Remove System Backups",
    "description": "Removes specific system backups on Windows using vssadmin.\n",
    "functions": [],
    "caller": "fun_4dee0f62687d_remove_system_backups()",
    "fields": [
      {
        "id": "2c4ef66b-582b-4cac-b9b7-b3e9db1d46af",
        "label": "Shadow name",
        "placeholder": "all",
        "description": "Name of the shadow copy to remove (default: 'all').",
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
    "id": "MALWARE.W1.0015",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-014a1b11-9526-43d6-b412-50ddaa98007e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-014a1b11-9526-43d6-b412-50ddaa98007e",
    "name": "Malware - Generic - Get File Properties",
    "description": "Retrieves file properties such as size, creation, and modification time.\n",
    "functions": [],
    "caller": "fun_50ddaa98007e_get_file_properties()",
    "fields": [
      {
        "id": "b1b566ca-7d2d-4cf1-8796-31358dded42a",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path to the file (default: 'example.txt').",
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
    "id": "MALWARE.W1.0016",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-7e238cfa-2fa0-4c08-b98d-210c07e7818f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7e238cfa-2fa0-4c08-b98d-210c07e7818f",
    "name": "Malware - Generic - Search Process",
    "description": "Searches for a specific process by name.\n",
    "functions": [],
    "caller": "fun_210c07e7818f_search_process()",
    "fields": [
      {
        "id": "acfdf89b-67ff-46a5-9d50-99f355f06836",
        "label": "Process name",
        "placeholder": "explorer.exe",
        "description": "Name of the process to search for (default: 'explorer.exe').",
        "value": "explorer.exe"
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
    "id": "MALWARE.W1.0017",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-e90c9434-a6c3-4438-ab79-782f6a43b559": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-e90c9434-a6c3-4438-ab79-782f6a43b559",
    "name": "Malware - Generic - Schedule Task",
    "description": "Schedules a task in Windows using the Task Scheduler.\n",
    "functions": [],
    "caller": "fun_782f6a43b559_schedule_task()",
    "fields": [
      {
        "id": "14531a13-8013-40f2-9435-5de7e52c0305",
        "label": "Task name",
        "placeholder": "MyTask",
        "description": "Name of the scheduled task (default: 'MyTask').",
        "value": "MyTask"
      },
      {
        "id": "1a83a438-5900-4168-9a63-6ac6eb1eac9b",
        "label": "Command",
        "placeholder": "notepad.exe",
        "description": "Command or program to execute (default: 'notepad.exe').",
        "value": "notepad.exe"
      },
      {
        "id": "a12f3c72-44c3-4b6e-9854-0914b2ab9c0f",
        "label": "Time",
        "placeholder": "12:00",
        "description": "Time to execute the task in HH:MM format (default: '12:00').",
        "value": "12:00"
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
    "id": "MALWARE.W1.0018",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-3055f6ab-6eb3-4dce-aef9-55ba208ac6db": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3055f6ab-6eb3-4dce-aef9-55ba208ac6db",
    "name": "Malware - Generic - Display Pop-up Message",
    "description": "Displays a pop-up message using Windows MessageBox.\n",
    "functions": [],
    "caller": "fun_55ba208ac6db_show_popup()",
    "fields": [
      {
        "id": "c856c8b9-e4da-48b9-b3b0-6fd00abcd9c6",
        "label": "Title",
        "placeholder": "Important!!!",
        "description": "Title of the pop-up window (default: 'Important!!!').",
        "value": "Important!!!"
      },
      {
        "id": "29152ba5-5b06-49cd-950f-1d13e877742a",
        "label": "Message",
        "placeholder": "Your files are encrypted!",
        "description": "Message content (default: 'Your files are encrypted!').",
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
    "id": "MALWARE.W1.0019",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-dae6d93b-2d37-46a4-8996-44eefb29b646": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dae6d93b-2d37-46a4-8996-44eefb29b646",
    "name": "Malware - Generic - Gather System Info",
    "description": "Gathers system information such as OS version, hostname, and IP address.\n",
    "functions": [],
    "caller": "fun_44eefb29b646_gather_system_info()",
    "fields": [
      {
        "id": "9f86c385-19df-4a37-b6c6-2347b96b2628",
        "label": "Info type",
        "placeholder": "all",
        "description": "Type of system info to retrieve ('all', 'os', 'hostname', 'ip') (default: 'all').",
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
    "id": "MALWARE.W1.0020",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-b5e89f61-6270-48d0-8665-9f5710936a14": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b5e89f61-6270-48d0-8665-9f5710936a14",
    "name": "Malware - Generic - Search Installed Software",
    "description": "Searches for a specific installed software on Windows.\n",
    "functions": [],
    "caller": "fun_9f5710936a14_search_installed_software()",
    "fields": [
      {
        "id": "6a389af7-9f37-494b-9eb3-e026509fbaa0",
        "label": "Software name",
        "placeholder": "Google Chrome",
        "description": "Name of the software to search for (default: 'Google Chrome').",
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
    "id": "MALWARE.W1.0021",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-2d2cd7d0-5a6d-47c3-a580-a0357c4555b1": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2d2cd7d0-5a6d-47c3-a580-a0357c4555b1",
    "name": "Malware - Generic - Delete Itself",
    "description": "Deletes the specified file (including itself).\n",
    "functions": [],
    "caller": "fun_a0357c4555b1_delete_self()",
    "fields": [
      {
        "id": "12a36a89-9604-4f84-b4db-3c6ac0b054a2",
        "label": "File name",
        "placeholder": "script.py",
        "description": "Name of the file to delete (default: 'script.py').",
        "value": "script.py'"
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
    "id": "MALWARE.W1.0022",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-d139c1dd-c0fe-4d01-8d5a-76116ba17e9e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-d139c1dd-c0fe-4d01-8d5a-76116ba17e9e",
    "name": "Malware - Generic - Exfiltrate Data (GET)",
    "description": "Sends a junk data payload via HTTP GET request multiple times.\n",
    "functions": [],
    "caller": "fun_76116ba17e9e_send_junk_data_get()",
    "fields": [
      {
        "id": "b8266549-45b0-42f5-be96-f709c352d12b",
        "label": "Endpoint",
        "placeholder": "http://example.com",
        "description": "Target URL (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "14291831-4461-497a-bad6-c55d1345106d",
        "label": "Data size",
        "placeholder": "1024",
        "description": "Size of junk data to send in bytes (default: '1024').",
        "value": "1024"
      },
      {
        "id": "83a99bbc-d337-4a4e-a68e-97890e957e98",
        "label": "Repeat",
        "placeholder": "1",
        "description": "Number of times to send the request (default: '1').",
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
    "id": "MALWARE.W1.0023",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-d4b08014-f87c-45c4-ab6f-82d7f68d4557": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-d4b08014-f87c-45c4-ab6f-82d7f68d4557",
    "name": "Malware - Generic - Exfiltrate Data (POST)",
    "description": "Sends a junk data payload via HTTP POST request multiple times.\n",
    "functions": [],
    "caller": "fun_82d7f68d4557_send_junk_data_post()",
    "fields": [
      {
        "id": "4c168ed6-0a6f-4c28-b8a0-f5050c882898",
        "label": "Endpoint",
        "placeholder": "http://example.com",
        "description": "Target URL (default: 'http://example.com').",
        "value": "http://example.com"
      },
      {
        "id": "dc37368e-6d2d-4fd2-8dd9-ac9d6bbb6ae6",
        "label": "Data size",
        "placeholder": "1024",
        "description": "Size of junk data to send in bytes (default: '1024').",
        "value": "1024"
      },
      {
        "id": "914ccaa0-61f4-4816-a0c3-479f7d8ccaf3",
        "label": "Repeat",
        "placeholder": "1",
        "description": "Number of times to send the request (default: '1').",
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
    "id": "MALWARE.W1.0024",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-fb3ec54c-4b5c-4e67-b79e-eeb4d9dbec04": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-fb3ec54c-4b5c-4e67-b79e-eeb4d9dbec04",
    "name": "Malware - Generic - Exfiltrate Data (DNS)",
    "description": "Sends a junk data payload via a DNS query multiple times\n",
    "functions": [],
    "caller": "fun_eeb4d9dbec04_send_junk_data_dns()",
    "fields": [
      {
        "id": "b2ac0237-4ab1-45f1-8718-baca83d77401",
        "label": "Domain",
        "placeholder": "example.com",
        "description": "Target domain (default: 'example.com').",
        "value": "example.com"
      },
      {
        "id": "8f9742b8-8e6b-4603-9af5-8d4202adb146",
        "label": "Data size",
        "placeholder": "32",
        "description": "Size of junk data to send in bytes (default: '32').",
        "value": "32"
      },
      {
        "id": "8096e07f-cdab-4c7f-b2a5-5a3abf94cd7b",
        "label": "Repeat",
        "placeholder": "1",
        "description": "Number of times to send the request (default: '1').",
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
    "id": "MALWARE.W1.0025",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-200e34a5-d606-4db0-9e53-b88a28b055a7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-200e34a5-d606-4db0-9e53-b88a28b055a7",
    "name": "Malware - Generic - Propagate (Directory)",
    "description": "Copies a file to all subdirectories within a given directory.\n",
    "functions": [],
    "caller": "fun_b88a28b055a7_copy_file_to_subdirs()",
    "fields": [
      {
        "id": "11944ad6-e395-44f6-9a15-fb4dbd445691",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path of the file to copy (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "c10a88d0-640b-4f52-ac5b-1ac36d6f2689",
        "label": "Target Directory",
        "placeholder": "C:\\example",
        "description": "Directory where the file should be copied to all subdirectories (default: 'C:\\example').",
        "value": "C:\\example"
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
    "id": "MALWARE.W1.0026",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-e4235454-5821-4665-8969-17326b242673": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-e4235454-5821-4665-8969-17326b242673",
    "name": "Malware - Generic - Setup Startup",
    "description": "Copies a file to the startup folder.\n",
    "functions": [],
    "caller": "fun_17326b242673_copy_file_to_startup()",
    "fields": [
      {
        "id": "7b48a0ba-cb05-400c-9e6b-af8c2b7cad73",
        "label": "File path",
        "placeholder": "example.exe",
        "description": "Path of the file to copy (default: 'example.exe').",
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
    "id": "MALWARE.W1.0027",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-99898ff2-fbf5-473b-855a-0ebd435c0882": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-99898ff2-fbf5-473b-855a-0ebd435c0882",
    "name": "Malware - Generic - Append Code",
    "description": "Appends junk code to files with a specific extension in a directory's subdirectories.\n",
    "functions": [],
    "caller": "fun_0ebd435c0882_append_junk_code()",
    "fields": [
      {
        "id": "3b360745-1665-44ae-92e5-24efa96db56e",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Target directory (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "fc3725f5-89a9-49e9-b95b-5df18bf3acbc",
        "label": "File extension",
        "placeholder": ".py",
        "description": "File extension to target (default: '.py').",
        "value": ".py"
      },
      {
        "id": "1d1bfb04-f2c7-4e6e-a583-e37a3bab7854",
        "label": "Junk size",
        "placeholder": "1024",
        "description": "Size of junk code to append in bytes (default: '1024').",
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
    "id": "MALWARE.W1.0028",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-bc9abf34-d2c5-447f-8fdd-a6f87c9186d2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-bc9abf34-d2c5-447f-8fdd-a6f87c9186d2",
    "name": "Malware - Generic - Check Open Port",
    "description": "Checks if a specific port is open on the local host.\n",
    "functions": [],
    "caller": "fun_a6f87c9186d2_check_open_port()",
    "fields": [
      {
        "id": "7a7c58cc-137e-4fef-a7ca-2f4d6e2c11bc",
        "label": "Port",
        "placeholder": "80",
        "description": "Port number to check (default: '80').",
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
    "id": "MALWARE.W1.0029",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-d1d75a15-1503-44a5-bd3a-c3d6f72c5715": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-d1d75a15-1503-44a5-bd3a-c3d6f72c5715",
    "name": "Malware - Generic - Connect Open Port",
    "description": "Attempts to connect to a specific port on the local host.\n",
    "functions": [],
    "caller": "fun_c3d6f72c5715_connect_to_port()",
    "fields": [
      {
        "id": "c8ab35e8-9921-4d61-a884-68a06653e855",
        "label": "Port",
        "placeholder": "80",
        "description": "Port number to connect to (default: '80').",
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
    "id": "MALWARE.W1.0030",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-c8b6cd5d-f149-4c66-bc58-7ea3e76b7417": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c8b6cd5d-f149-4c66-bc58-7ea3e76b7417",
    "name": "Malware - Generic - Propagate (USB)",
    "description": "Copies a file multiple times into a USB drive.\n",
    "functions": [],
    "caller": "fun_7ea3e76b7417_copy_file_to_usb()",
    "fields": [
      {
        "id": "483664c0-ae76-4e9b-98f5-a7c3d65416f1",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path of the file to copy (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "96297acf-df2c-40af-8251-b6e93b0af259",
        "label": "USB drive",
        "placeholder": "E:\\",
        "description": "Target USB drive letter (default: 'E:\\').",
        "value": "E:\\"
      },
      {
        "id": "231c2039-834a-4d18-a0d4-d114c803a7c3",
        "label": "Copy count",
        "placeholder": "5",
        "description": "Number of times to copy the file (default: '5').",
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
    "id": "MALWARE.W1.0031",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-0e6a1519-e31a-4b73-aa67-a2b72128b65a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-0e6a1519-e31a-4b73-aa67-a2b72128b65a",
    "name": "Malware - Generic - Get Network Config",
    "description": "Retrieves network configuration details like IP or MAC address.\n",
    "functions": [],
    "caller": "fun_a2b72128b65a_get_network_config()",
    "fields": [
      {
        "id": "f36cb88b-3d46-4fda-b44e-5d177f924a2a",
        "label": "Info type",
        "placeholder": "all",
        "description": "Type of network info to retrieve ('all', 'ip', 'mac') (default: 'all').",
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
    "id": "MALWARE.W1.0032",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-575b49f8-3407-4145-ae44-084d12ad8feb": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-575b49f8-3407-4145-ae44-084d12ad8feb",
    "name": "Malware - Generic - Drop File",
    "description": "Drops a file with junk data, a specific extension, and an attractive name.\n",
    "functions": [],
    "caller": "fun_084d12ad8feb_drop_junk_file()",
    "fields": [
      {
        "id": "546d8e44-a890-4f31-9d96-1f4f062b1bb2",
        "label": "Directory",
        "placeholder": "C:\\example",
        "description": "Target directory (default: 'C:\\example').",
        "value": "C:\\example"
      },
      {
        "id": "447aec01-d621-4b95-9164-9c38357b95b0",
        "label": "File extension",
        "placeholder": ".txt",
        "description": "File extension (default: '.txt').",
        "value": ".txt"
      },
      {
        "id": "fcac4166-6318-47ac-a7da-5d3387352864",
        "label": "File name",
        "placeholder": "Important_Document",
        "description": "Attractive file name (default: 'Important_Document').",
        "value": "Important_Document"
      },
      {
        "id": "6b5944eb-a595-417d-ab32-76ccce046104",
        "label": "Junk size",
        "placeholder": "1024",
        "description": "Size of junk data in bytes (default: '1024').",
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
    "id": "MALWARE.W1.0033",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-b3260f96-05cc-42ec-ae63-f44f99e04fef": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b3260f96-05cc-42ec-ae63-f44f99e04fef",
    "name": "Malware - Generic - Do Nothing",
    "description": "Takes an input value and returns it as is.\n",
    "functions": [],
    "caller": "fun_f44f99e04fef_do_nothing()",
    "fields": [
      {
        "id": "6f115239-5936-4c90-a797-6f757a59498c",
        "label": "Value",
        "placeholder": "Hello Tamedware!",
        "description": "Any input value (default: 'Hello Tamedware!').",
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
    "id": "MALWARE.W1.0034",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-3a1bf16a-a5b2-4ae2-a75d-27935df9dd97": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3a1bf16a-a5b2-4ae2-a75d-27935df9dd97",
    "name": "Malware - Generic - Change Host Setting (Host File)",
    "description": "Modifies the Windows hosts file.\n",
    "functions": [],
    "caller": "fun_27935df9dd97_modify_hosts_file()",
    "fields": [
      {
        "id": "b5cbb6c6-b584-45b3-b723-32f1d6add55d",
        "label": "New content",
        "placeholder": "127.0.0.1 example.com",
        "description": "Content to write into the hosts file (default: '127.0.0.1 example.com').",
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
    "id": "MALWARE.W1.0035",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-b64abb9c-e6d8-4210-b0c9-80ce9499a111": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b64abb9c-e6d8-4210-b0c9-80ce9499a111",
    "name": "Malware - Generic - Setup Registry (Persistence)",
    "description": "Sets a registry entry to run an executable at startup for persistence.\n",
    "functions": [],
    "caller": "fun_80ce9499a111_set_run_registry()",
    "fields": [
      {
        "id": "cba7a590-c033-4da3-911e-5b3653bd4791",
        "label": "Key name",
        "placeholder": "PersistentProgram",
        "description": "Name of the registry key to set (default: 'PersistentProgram').",
        "value": "PersistentProgram"
      },
      {
        "id": "7776a092-f33f-48c1-9f17-2d8191f6e5aa",
        "label": "Executable path",
        "placeholder": "C:\\example\\tamedware.exe",
        "description": "Path of the executable to add to the Run registry key (default: 'C:\\example\\tamedware.exe').",
        "value": "C:\\example\\tamedware.exe"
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
    "id": "MALWARE.W1.0036",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-a50993dc-4fa6-47a1-a5af-10354f162a03": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-a50993dc-4fa6-47a1-a5af-10354f162a03",
    "name": "Malware - Generic - Change File Tiemstamp",
    "description": "Changes the timestamp of a specific file.\n",
    "functions": [],
    "caller": "fun_10354f162a03_change_file_timestamp()",
    "fields": [
      {
        "id": "9de265ce-6374-4f9f-b42f-f641dbebf3cd",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path of the file to modify (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "84937aff-548c-4b3f-9ed2-80fe93fb72ae",
        "label": "New timestamp",
        "placeholder": "1672531199",
        "description": "New timestamp in Unix format (default: '1672531199').",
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
    "id": "MALWARE.W1.0037",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-72c3f570-040e-4de8-9629-aca796cb6991": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-72c3f570-040e-4de8-9629-aca796cb6991",
    "name": "Malware - Generic - Disable Service",
    "description": "Disables a specific system service on Windows.\n",
    "functions": [],
    "caller": "fun_aca796cb6991_disable_system_service()",
    "fields": [
      {
        "id": "c4d230de-5a8f-43d9-8971-0e272ea2c791",
        "label": "Service name",
        "placeholder": "Spooler",
        "description": "Name of the service to disable (default: 'Spooler').",
        "value": "Spooler"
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
    "id": "MALWARE.W1.0038",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-077ff133-ffa6-4bb5-9b04-bc6ec83cbff2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-077ff133-ffa6-4bb5-9b04-bc6ec83cbff2",
    "name": "Malware - Generic - Search Network Device",
    "description": "Searches for a specific network device on the host (e.g., 'Ethernet').\n",
    "functions": [],
    "caller": "fun_bc6ec83cbff2_search_network_device()",
    "fields": [
      {
        "id": "61fad565-6864-4a70-8068-c195733336fe",
        "label": "Device name",
        "placeholder": "Ethernet",
        "description": "Name of the network device to search for e.g. 'Ethernet', 'Wi-Fi', 'Bluetooth', 'VPN Adapter', 'Loopback', 'WAN Miniport', 'Virtual Adapter', 'Mobile Broadband' (default: 'Ethernet').",
        "value": "Ethernet"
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
    "id": "MALWARE.W1.0039",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-9fdb1185-ff7d-4089-9211-d0e6e01d6891": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9fdb1185-ff7d-4089-9211-d0e6e01d6891",
    "name": "Malware - Generic - Execute File",
    "description": "Executes or opens a specified file as if double-clicked.\n",
    "functions": [],
    "caller": "fun_d0e6e01d6891_execute_binary()",
    "fields": [
      {
        "id": "b5a5c3d3-a8e6-43f8-9b0a-dbee05274052",
        "label": "File path",
        "placeholder": "C:\\example\\tamedware.exe",
        "description": "Path of the file to execute (default: 'C:\\example\\tamedware.exe').",
        "value": "C:\\example\\tamedware.exe"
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
    "id": "MALWARE.W1.0040",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-7c641cac-cac7-442f-a71b-0a2e8c0175b4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7c641cac-cac7-442f-a71b-0a2e8c0175b4",
    "name": "Malware - Generic - Execute Command",
    "description": "Executes a system command.\n",
    "functions": [],
    "caller": "fun_0a2e8c0175b4_execute_command()",
    "fields": [
      {
        "id": "6ada0ec4-82e7-4e8b-85e5-0ceb3743b9ed",
        "label": "Command",
        "placeholder": "dir",
        "description": "Command to execute (default: 'dir').",
        "value": "dir"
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
    "id": "MALWARE.W1.0041",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-bdb41e89-c651-40fb-9e0a-c0b5dfa22943": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-bdb41e89-c651-40fb-9e0a-c0b5dfa22943",
    "name": "Malware - Generic - Execute Remote Command (GET)",
    "description": "Makes an HTTP GET request to retrieve a command and executes it.\n",
    "functions": [],
    "caller": "fun_c0b5dfa22943_get_and_execute_command()",
    "fields": [
      {
        "id": "21ce523e-e490-4ef6-aaa0-48c166f1a0ff",
        "label": "URL",
        "placeholder": "http://example.com/command",
        "description": "URL to fetch the command from (default: 'http://example.com/command').",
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
    "id": "MALWARE.W1.00042",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-8920e7e4-a1d6-4e9a-9af9-ae7d3e0446ab": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-8920e7e4-a1d6-4e9a-9af9-ae7d3e0446ab",
    "name": "Malware - Generic - Execute Remote Command (POST)",
    "description": "Makes an HTTP POST request to retrieve a command and executes it.\n",
    "functions": [],
    "caller": "fun_ae7d3e0446ab_post_and_execute_command()",
    "fields": [
      {
        "id": "571905b9-3d61-4ea6-ad86-7c68da733bdd",
        "label": "URL",
        "placeholder": "http://example.com/command",
        "description": "URL to send the request to (default: 'http://example.com/command').",
        "value": "http://example.com/command"
      },
      {
        "id": "ca3c8371-a1cc-44ae-b7e3-9950b9e7089f",
        "label": "Data",
        "placeholder": "request_data",
        "description": "Data to send in the POST request (default: 'request_data').",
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
    "id": "MALWARE.W1.0043",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-7bc6887c-560b-48bc-9229-721ac2e1ed2b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7bc6887c-560b-48bc-9229-721ac2e1ed2b",
    "name": "Malware - Generic - Change File Content",
    "description": "Changes the content of a specified file.\n",
    "functions": [],
    "caller": "fun_721ac2e1ed2b_change_file_content()",
    "fields": [
      {
        "id": "c9ec9fb8-ae1a-4aa7-bec2-9f1357661d68",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path of the file to modify (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "75f03f5c-90c4-43a3-a2d3-59a6a3187b05",
        "label": "New content",
        "placeholder": "New file content.",
        "description": "New content to write into the file (default: 'New file content.').",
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
    "id": "MALWARE.W1.0044",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-fc380389-685b-43c3-98be-f6323be25ad5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-fc380389-685b-43c3-98be-f6323be25ad5",
    "name": "Malware - Generic - Kill Process (Name)",
    "description": "Kills a specific process by name.\n",
    "functions": [],
    "caller": "fun_f6323be25ad5_kill_process()",
    "fields": [
      {
        "id": "7dcb20ef-76ea-4541-8f55-3e24e8e98885",
        "label": "Process Name",
        "placeholder": "notepad.exe",
        "description": "Name of the process to kill (default: 'notepad.exe').",
        "value": "notepad.exe"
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
    "id": "MALWARE.W1.0045",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-5d4d9f2f-ec46-454a-8c49-921e5a966aab": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-5d4d9f2f-ec46-454a-8c49-921e5a966aab",
    "name": "Malware - Generic - Terminate (Process Name)",
    "description": "Looks for a specific process by name and terminates its own process if found.\n",
    "functions": [],
    "caller": "fun_921e5a966aab_check_and_terminate()",
    "fields": [
      {
        "id": "fcdba122-408a-483f-94f2-d68f2aa00e5b",
        "label": "Process name",
        "placeholder": "notepad.exe",
        "description": "Name of the process to look for (default: 'notepad.exe').",
        "value": "notepad.exe"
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
    "id": "MALWARE.W1.0046",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-fd795a3c-c3bf-4139-8c9f-2cea2fd66406": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-fd795a3c-c3bf-4139-8c9f-2cea2fd66406",
    "name": "Malware - Generic - Terminate (Time)",
    "description": "Terminates its own process after a given delay.\n",
    "functions": [],
    "caller": "fun_2cea2fd66406_self_terminate()",
    "fields": [
      {
        "id": "3071c1b3-2e8b-49f7-9df7-54ab9410ce3b",
        "label": "Delay seconds",
        "placeholder": "1",
        "description": "Number of seconds to wait before termination (default: '1').",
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
    "id": "MALWARE.W1.0047",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-b7a64566-6161-4899-b9c6-1420c02c63b3": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b7a64566-6161-4899-b9c6-1420c02c63b3",
    "name": "Malware - Generic - Inject Junk Data (Process)",
    "description": "Injects junk data into a specific process's memory.\n",
    "functions": [],
    "caller": "fun_1420c02c63b3_inject_junk_data()",
    "fields": [
      {
        "id": "a32e2a3f-c5bd-4166-90e0-0fd6e493a9a7",
        "label": "Process name",
        "placeholder": "notepad.exe",
        "description": "Name of the process to inject into (default: 'notepad.exe').",
        "value": "notepad.exe"
      },
      {
        "id": "c6ff0315-6b35-425d-8efa-ec827170089f",
        "label": "Size",
        "placeholder": "100",
        "description": "Size of junk data to write in bytes (default: '100').",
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
    "id": "MALWARE.W1.0048",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-8c22c21e-f2d4-4e8e-afaf-22d15276f1c2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8c22c21e-f2d4-4e8e-afaf-22d15276f1c2",
    "name": "Malware - Generic - Execute Command (base64)",
    "description": "Decodes a base64-encoded command and executes it.\n",
    "functions": [],
    "caller": "fun_22d15276f1c2_execute_base64_command()",
    "fields": [
      {
        "id": "44fd12b3-88d5-40bb-81c1-75855c7f9898",
        "label": "Encode command",
        "placeholder": "ZWNobyAnSGVsbG8gd29ybGQn",
        "description": "Base64 encoded command to execute (default: 'ZWNobyAnSGVsbG8gd29ybGQn' which is echo 'Hello world').",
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
    "id": "MALWARE.W1.0049",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-7d93c87a-e20c-4886-b33a-3652a8faf336": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-7d93c87a-e20c-4886-b33a-3652a8faf336",
    "name": "Malware - Generic - Random C2 Generator",
    "description": "Generates random domains based on a hashed input string and makes HTTP requests to each.\n",
    "functions": [],
    "caller": "fun_3652a8faf336_generate_and_request_domains()",
    "fields": [
      {
        "id": "113ea5b0-44e5-40c1-8f44-a4e92da074fb",
        "label": "Base input",
        "placeholder": "s45fdf4d5gf",
        "description": "The base string to generate domains from. Default is 's45fdf4d5gf'.",
        "value": "s45fdf4d5gf"
      },
      {
        "id": "dc74a825-7252-4c1d-b22f-7508049736b6",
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
    "id": "MALWARE.W1.0050",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-6b067942-75fe-4bb4-92a3-7b191a2154c7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6b067942-75fe-4bb4-92a3-7b191a2154c7",
    "name": "Malware - Generic - Wait N Seconds",
    "description": "Waits for N seconds.\n",
    "functions": [],
    "caller": "fun_7b191a2154c7_wait_n_seconds()",
    "fields": [
      {
        "id": "d4d5eb1c-b5f5-4e32-b489-b8b4d53fae28",
        "label": "Wait time",
        "placeholder": "5",
        "description": "Number of seconds to wait (default: '5').",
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
    "id": "MALWARE.W1.0051",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-deaab16d-8234-4baf-8825-1b4686113464": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-deaab16d-8234-4baf-8825-1b4686113464",
    "name": "Malware - Generic - Beacon (HTTP GET)",
    "description": "Behaves like a beacon, repeatedly sending requests and executing received commands.\n",
    "functions": [],
    "caller": "fun_1b4686113464_http_beacon()",
    "fields": [
      {
        "id": "5e412663-475a-470a-abfd-16771d673ac3",
        "label": "Endpoint",
        "placeholder": "http://example.com/beacon",
        "description": "URL to communicate with (default: 'http://example.com/beacon').",
        "value": "http://example.com/beacon"
      },
      {
        "id": "b3a427b0-236a-4b7e-82f6-dc8d3b13a838",
        "label": "Initial delay",
        "placeholder": "5",
        "description": "Initial delay in seconds before sending the first request (default: '5').",
        "value": "5"
      },
      {
        "id": "7d07c34e-70b3-45e5-b754-6a15ff0de85a",
        "label": "Initial command",
        "placeholder": "dir",
        "description": "Initial command to execute before beacon loop (default: 'dir').",
        "value": "dir"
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
    "id": "MALWARE.W1.0052",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-d40d8517-c7dc-4478-bf35-08e3e112bc54": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-d40d8517-c7dc-4478-bf35-08e3e112bc54",
    "name": "Malware - Generic - Beacon (HTTP POST)",
    "description": "Behaves like a beacon, repeatedly sending POST requests and executing received commands.\n",
    "functions": [],
    "caller": "fun_08e3e112bc54_http_beacon()",
    "fields": [
      {
        "id": "6f0343d1-a35b-4ef0-a2df-21776beedb31",
        "label": "Endpoint",
        "placeholder": "http://example.com/beacon",
        "description": "URL to communicate with (default: 'http://example.com/beacon').",
        "value": "http://example.com/beacon"
      },
      {
        "id": "594f635a-7db7-401d-8f11-2218e2dc7578",
        "label": "Initial delay",
        "placeholder": "5",
        "description": "Initial delay in seconds before sending the first request (default: '5').",
        "value": "5"
      },
      {
        "id": "481a673b-6dba-46fa-869f-22008367868d",
        "label": "Initial command",
        "placeholder": "dir",
        "description": "Initial command to execute before beacon loop (default: 'dir').",
        "value": "dir"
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
    "id": "MALWARE.W1.0053",
    "tags": [
      "malware",
      "generic",
      "windows",
      "python"
    ]
  },
  "C-805223b4-ff41-4709-88c3-37fb9330e55c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-805223b4-ff41-4709-88c3-37fb9330e55c",
    "name": "LOLBIN - cmd.exe - Command Execution",
    "description": "Executes a command using cmd.exe.\n",
    "functions": [],
    "caller": "fun_37fb9330e55c_execute_cmd()",
    "fields": [
      {
        "id": "d9cdd53a-fdd1-4676-94eb-5b024c3e6e13",
        "label": "Command",
        "placeholder": "dir",
        "description": "Command to execute via cmd.exe (default: 'dir').",
        "value": "dir"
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
      "persistence": "70",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "70",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use cmd.exe to execute commands for reconnaissance, payload deployment, or disabling security tools.",
      "Cryptominer (Impact: +1): Cryptominers might run system commands via cmd.exe to configure system settings or start the mining process.",
      "Ransomware (Impact: +1): Ransomware often leverages cmd.exe to delete backups, disable security software, or initiate file encryption.",
      "Rootkit (Impact: +1): Rootkits may use cmd.exe to modify kernel settings, disable logs, or manipulate critical system files.",
      "Spyware (Impact: +1): Spyware can execute commands through cmd.exe to capture screenshots, modify registry keys, or gather system information.",
      "Trojan (Impact: +1): Trojans often rely on cmd.exe to elevate privileges, install additional components, or run malicious scripts.",
      "Virus (Impact: +1): Some viruses use cmd.exe to propagate, disable protections, or spread their payload.",
      "Worm (Impact: +1): Worms frequently execute commands via cmd.exe to propagate to other systems or alter network configurations."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Executing commands with cmd.exe is often part of a larger persistence strategy, enabling the attacker to maintain control over the system.",
      "Stealth (Impact: 30% - Score: 60): The use of cmd.exe may be flagged by endpoint security tools, making it less stealthy if not well obfuscated.",
      "Obfuscation (Impact: 10% - Score: 70): Malware may encode or obscure commands executed through cmd.exe to evade detection.",
      "Host Noise (Impact: 15% - Score: 70): Executing commands via cmd.exe generates noticeable system activity that can be detected by monitoring tools.",
      "Network Noise (Impact: 15% - Score: 40): While the command itself may not involve the network, the executed command’s payload could result in network activity."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0001",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-8ad8b620-f93f-44b8-a923-ba1463e67dc6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8ad8b620-f93f-44b8-a923-ba1463e67dc6",
    "name": "LOLBIN - powershell.exe -Command Execution",
    "description": "Executes a command using powershell.exe.\n",
    "functions": [],
    "caller": "fun_ba1463e67dc6_execute_powershell()",
    "fields": [
      {
        "id": "2e422dc9-6509-4fb2-950f-0da50d4ae87b",
        "label": "Command",
        "placeholder": "Get-Process",
        "description": "Command to execute via powershell.exe (default: 'Get-Process').",
        "value": "Get-Process"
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
      "persistence": "80",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "50"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets commonly use PowerShell for remote command execution, payload delivery, and interacting with C2 servers.",
      "Cryptominer (Impact: +1): Cryptominers may rely on PowerShell to run scripts that start mining operations without needing standalone executables.",
      "Ransomware (Impact: +1): Ransomware often uses PowerShell commands to disable security features, delete backups, or trigger encryption routines.",
      "Rootkit (Impact: +1): Rootkits may execute PowerShell commands to manipulate system processes, disable monitoring tools, or conceal their presence.",
      "Spyware (Impact: +1): Spyware can leverage PowerShell to gather system data, capture credentials, and exfiltrate sensitive information.",
      "Trojan (Impact: +1): Trojans frequently use PowerShell commands to download additional payloads, install backdoors, or escalate privileges.",
      "Virus (Impact: +1): Certain viruses employ PowerShell to propagate or run malicious scripts without relying on precompiled binaries.",
      "Worm (Impact: +1): Worms may execute PowerShell commands to scan for vulnerabilities, spread to new systems, or alter network configurations."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): PowerShell is often used as part of a broader persistence mechanism, enabling repeated execution without relying on file-based payloads.",
      "Stealth (Impact: 30% - Score: 70): PowerShell commands can be run in memory, reducing the presence of traditional artifacts, but frequent use might draw attention.",
      "Obfuscation (Impact: 10% - Score: 80): PowerShell scripts and commands can be obfuscated to bypass detection, making analysis more challenging.",
      "Host Noise (Impact: 15% - Score: 70): Running PowerShell commands generates system activity that might trigger endpoint security alerts, especially with suspicious parameters.",
      "Network Noise (Impact: 15% - Score: 50): PowerShell commands can involve network traffic, such as downloading additional scripts or communicating with C2 servers."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0002",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-3b4d8fc4-56aa-4c40-ba72-aae958ee7da2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3b4d8fc4-56aa-4c40-ba72-aae958ee7da2",
    "name": "LOLBIN - mshta.exe - Script Execution",
    "description": "Executes a VBScript or JScript using mshta.exe.\n",
    "functions": [],
    "caller": "fun_aae958ee7da2_execute_mshta()",
    "fields": [
      {
        "id": "f0c223b0-05ff-416e-bfa8-51d853104ac7",
        "label": "Script",
        "placeholder": "MsgBox \"Hello, World!\"",
        "description": "Script to execute (default: MsgBox \"Hello, World!\").",
        "value": "MsgBox \"Hello, World!\""
      },
      {
        "id": "5c61155a-620e-44c6-b470-51553bf26721",
        "label": "Language",
        "placeholder": "VBScript",
        "description": "Scripting language ('VBScript' or 'JScript', default: 'VBScript').",
        "value": "VBScript"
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
      "hostnoise": "60",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use mshta.exe to execute scripts that download and run additional payloads, ensuring continued control.",
      "Ransomware (Impact: +1): Ransomware might leverage mshta.exe to deliver and execute scripts that disable defenses or initiate encryption.",
      "Rootkit (Impact: +1): Rootkits frequently use mshta.exe to run obfuscated scripts that hide their presence or disable logging.",
      "Spyware (Impact: +1): Spyware can use mshta.exe to run scripts that gather sensitive information, like credentials or browsing data, and send them to a remote server.",
      "Trojan (Impact: +1): Trojans often employ mshta.exe to run VBScript or JScript payloads that install additional malware or establish backdoors.",
      "Virus (Impact: +1): Some viruses execute scripts through mshta.exe to replicate, disable security measures, or initiate further infections.",
      "Worm (Impact: +1): Worms can use mshta.exe to execute scripts that spread across the network or compromise additional systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): By using mshta.exe to run scripts, malware can maintain control over a system and re-execute upon certain conditions.",
      "Stealth (Impact: 30% - Score: 70): Running scripts through mshta.exe can be subtle if the script is disguised as legitimate or well-encoded.",
      "Obfuscation (Impact: 10% - Score: 90): VBScript or JScript is often heavily obfuscated when executed through mshta.exe, making detection and analysis more difficult.",
      "Host Noise (Impact: 15% - Score: 60): Executing scripts generates local system activity and may be logged by endpoint security tools.",
      "Network Noise (Impact: 15% - Score: 40): Scripts run by mshta.exe frequently involve contacting remote servers, downloading additional payloads, or exfiltrating data."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0003",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-b36e094a-e2f4-4664-9e85-410bf5a73c0c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b36e094a-e2f4-4664-9e85-410bf5a73c0c",
    "name": "LOLBIN - wscript.exe - Script Execution",
    "description": "Executes a VBScript using wscript.exe.\n",
    "functions": [],
    "caller": "fun_410bf5a73c0c_execute_wscript()",
    "fields": [
      {
        "id": "fc944b66-204c-44ef-86f7-83db6c05d97b",
        "label": "Script",
        "placeholder": "MsgBox \"Hello, World!\"",
        "description": "VBScript to execute (default: MsgBox \"Hello, World!\").",
        "value": "MsgBox \"Hello, World!\""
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
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use wscript.exe to execute VBScript payloads that maintain remote control or launch additional malware.",
      "Ransomware (Impact: +1): Ransomware might use wscript.exe to run scripts that disable security features, remove backups, or initiate encryption.",
      "Rootkit (Impact: +1): Rootkits can leverage wscript.exe to execute scripts that manipulate kernel-level operations or obscure their presence.",
      "Spyware (Impact: +1): Spyware may execute VBScript using wscript.exe to harvest credentials, capture keystrokes, or collect sensitive information.",
      "Trojan (Impact: +1): Trojans frequently rely on wscript.exe to execute malicious VBScript that installs additional payloads or sets up backdoors.",
      "Virus (Impact: +1): Certain viruses use wscript.exe to run VBScript that spreads the infection, modifies files, or disables security settings.",
      "Worm (Impact: +1): Worms often use wscript.exe to run scripts that replicate to other systems, propagate further, or initiate attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): VBScript executed through wscript.exe can be used to set up persistence, such as by modifying startup scripts or registry entries.",
      "Stealth (Impact: 30% - Score: 70): Wscript.exe is a legitimate system component, so its usage may not raise immediate suspicion unless paired with known malicious scripts.",
      "Obfuscation (Impact: 10% - Score: 80): The VBScript content may be encoded or obfuscated to evade detection by security tools.",
      "Host Noise (Impact: 15% - Score: 50): Executing scripts via wscript.exe generates local system activity but is generally less noisy than launching external programs.",
      "Network Noise (Impact: 15% - Score: 40): If the VBScript involves downloading files or contacting a C2 server, it can produce network traffic that might be monitored."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0004",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-9f9b47ca-c72c-476f-b56d-941c578a594b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9f9b47ca-c72c-476f-b56d-941c578a594b",
    "name": "LOLBIN - cscript.exe - Script Execution",
    "description": "Executes a JScript using cscript.exe.\n",
    "functions": [],
    "caller": "fun_941c578a594b_execute_cscript()",
    "fields": [
      {
        "id": "49bd25fa-b295-4ab8-bb08-88f2a0eb0287",
        "label": "Script",
        "placeholder": "WScript.Echo(\"Hello, World!\")",
        "description": "JScript to execute (default: 'WScript.Echo(\"Hello, World!\")').",
        "value": "WScript.Echo(\"Hello, World!\")"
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
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "40"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use cscript.exe to execute JScript that communicates with a C2 server or deploys further payloads.",
      "Ransomware (Impact: +1): Ransomware can rely on cscript.exe to run JScript that disables security features, deletes backups, or initiates encryption.",
      "Rootkit (Impact: +1): Rootkits may use cscript.exe to execute JScript that modifies system files or obscures malicious activity.",
      "Spyware (Impact: +1): Spyware often executes JScript via cscript.exe to harvest credentials, capture sensitive information, or exfiltrate data.",
      "Trojan (Impact: +1): Trojans frequently run malicious JScript through cscript.exe to install additional components, escalate privileges, or create backdoors.",
      "Virus (Impact: +1): Certain viruses rely on cscript.exe to execute JScript that spreads to other files, modifies system settings, or disrupts operations.",
      "Worm (Impact: +1): Worms may use cscript.exe to run JScript that propagates to other systems, scans networks, or initiates further attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): JScript executed via cscript.exe can be used to establish persistence by modifying startup scripts, creating scheduled tasks, or changing registry keys.",
      "Stealth (Impact: 30% - Score: 70): Since cscript.exe is a legitimate utility, using it may not raise immediate suspicion unless the script content is flagged.",
      "Obfuscation (Impact: 10% - Score: 80): The JScript code may be encoded or obfuscated to bypass detection by security tools.",
      "Host Noise (Impact: 15% - Score: 50): Running scripts with cscript.exe generates moderate system activity but often appears benign at first glance.",
      "Network Noise (Impact: 15% - Score: 40): If the JScript fetches remote resources or communicates with a C2 server, it generates network traffic that could be detected."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0005",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-582637eb-a3e4-4611-875f-47b1d8cb2269": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-582637eb-a3e4-4611-875f-47b1d8cb2269",
    "name": "LOLBIN - regsvr32.exe - DLL Execution",
    "description": "Executes a DLL remotely using regsvr32.exe.\n",
    "functions": [],
    "caller": "fun_47b1d8cb2269_execute_regsvr32()",
    "fields": [
      {
        "id": "337d4453-a5fb-4975-a3ca-283873750704",
        "label": "DLL URL",
        "placeholder": "http://example.com/malicious.dll",
        "description": "URL or path to the DLL to execute (default: 'http://example.com/malicious.dll').",
        "value": "http://example.com/malicious.dll"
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
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "50"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use regsvr32.exe to load and execute malicious DLLs hosted remotely, enabling payload delivery or further system compromise.",
      "Ransomware (Impact: +1): Ransomware operators might rely on regsvr32.exe to pull and run encryption-related DLLs from remote servers, bypassing traditional executable detection.",
      "Rootkit (Impact: +1): Rootkits often load DLLs through regsvr32.exe to gain deeper system access, evade detection, or manipulate kernel-level components.",
      "Spyware (Impact: +1): Spyware may execute remotely hosted DLLs to enable data collection, exfiltration, or covert surveillance without leaving traditional executables on disk.",
      "Trojan (Impact: +1): Trojans frequently use regsvr32.exe as a legitimate tool to run DLLs, allowing them to establish backdoors or elevate privileges while appearing less suspicious.",
      "Virus (Impact: +1): Some viruses use regsvr32.exe to register or run malicious DLLs that propagate infections or disrupt system operations.",
      "Worm (Impact: +1): Worms might rely on regsvr32.exe to execute payloads from remote locations, helping them spread or conduct attacks without dropping large binaries."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Executing DLLs via regsvr32.exe can be a step toward maintaining control over the host, especially if the DLL is reloaded after system reboots.",
      "Stealth (Impact: 30% - Score: 70): Using regsvr32.exe might help avoid traditional detection methods, though sophisticated monitoring tools may still catch this activity.",
      "Obfuscation (Impact: 10% - Score: 80): Malicious actors often disguise DLLs or use encoded commands to avoid detection during execution.",
      "Host Noise (Impact: 15% - Score: 60): This behavior creates noticeable system changes and may be flagged by security tools monitoring application behavior or DLL loads.",
      "Network Noise (Impact: 15% - Score: 50): Fetching a DLL from a remote location introduces network activity that could be detected by security monitoring systems."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0006",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-40e7602b-c2ee-496b-aa09-c962a517ed13": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-40e7602b-c2ee-496b-aa09-c962a517ed13",
    "name": "LOLBIN - rundll32.exe - DLL Execution",
    "description": "Executes a DLL function using rundll32.exe.\n",
    "functions": [],
    "caller": "fun_c962a517ed13_execute_rundll32()",
    "fields": [
      {
        "id": "abbf02d3-4e51-4f4a-a719-3cb6e3f3de8d",
        "label": "DLL path",
        "placeholder": "example.dll",
        "description": "Path to the DLL file (default: 'example.dll').",
        "value": "example.dll"
      },
      {
        "id": "a61e48a1-522c-4bee-a64d-c18f101d8473",
        "label": "Function name",
        "placeholder": "DllEntryPoint",
        "description": "Name of the function to execute (default: 'DllEntryPoint').",
        "value": "DllEntryPoint"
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
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often leverage rundll32.exe to execute malicious DLL functions while masquerading as legitimate system processes.",
      "Ransomware (Impact: +1): Ransomware can use rundll32.exe to run DLL functions that initiate encryption, disable backups, or spread across a network.",
      "Rootkit (Impact: +1): Rootkits frequently rely on rundll32.exe to run hidden DLL functions that manipulate system components or maintain stealth.",
      "Spyware (Impact: +1): Spyware might use rundll32.exe to execute data harvesting routines, credential-stealing functions, or monitoring processes.",
      "Trojan (Impact: +1): Trojans frequently call malicious DLL functions via rundll32.exe to establish backdoors, elevate privileges, or execute payloads.",
      "Virus (Impact: +1): Certain viruses use rundll32.exe to run DLL-based payloads that propagate infections or disrupt system behavior.",
      "Worm (Impact: +1): Worms can employ rundll32.exe to launch functions within DLLs that replicate themselves or scan for new targets."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Running malicious DLL functions ensures ongoing control over the infected system, contributing to persistence.",
      "Stealth (Impact: 30% - Score: 70): Rundll32.exe is a legitimate system tool, so using it might evade basic detection mechanisms.",
      "Obfuscation (Impact: 10% - Score: 80): The command and parameters passed to rundll32.exe can be obfuscated to hide the intent of the executed DLL function.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates system activity, as DLL functions can perform a wide range of tasks that may trigger endpoint security alerts.",
      "Network Noise (Impact: 15% - Score: 30): While the DLL function itself may not directly cause network traffic, subsequent payload actions could result in outbound connections or C2 communication."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0007",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-461d1747-3644-414f-a377-03be215a4712": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-461d1747-3644-414f-a377-03be215a4712",
    "name": "LOLBIN - reg.exe - Registry Modification",
    "description": "Modifies a Windows registry key using reg.exe.\n",
    "functions": [],
    "caller": "fun_03be215a4712_modify_registry_key()",
    "fields": [
      {
        "id": "c091cf4e-d29f-46cd-aab8-a5599636c701",
        "label": "Key path",
        "placeholder": "HKCU\\Software\\Example",
        "description": "Path to the registry key (default: 'HKCU\\Software\\Example').",
        "value": "HKCU\\Software\\Example"
      },
      {
        "id": "5b73688e-bb19-4a44-b95f-23d640413c0b",
        "label": "Value name",
        "placeholder": "Setting",
        "description": "Name of the registry value to modify (default: 'Setting').",
        "value": "Setting"
      },
      {
        "id": "ae0b3a44-00ca-46f0-af67-e50c0914a27c",
        "label": "Value data",
        "placeholder": "1",
        "description": "Data to set for the registry value (default: '1').",
        "value": "1"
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
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may modify registry keys to disable security features, establish persistence, or configure components to run at startup.",
      "Ransomware (Impact: +1): Ransomware can alter registry keys to disable backups, shadow copies, or certain defenses before initiating encryption.",
      "Rootkit (Impact: +1): Rootkits frequently use reg.exe to manipulate registry entries, ensuring that they remain concealed and operational.",
      "Spyware (Impact: +1): Spyware might modify registry keys to store credentials, set up persistence mechanisms, or alter system behavior for data harvesting.",
      "Trojan (Impact: +1): Trojans often change registry settings to maintain access, run at startup, or inject themselves into system processes.",
      "Virus (Impact: +1): Some viruses rely on registry modifications to disrupt system operations, replicate themselves, or disable security tools.",
      "Worm (Impact: +1): Worms may alter registry keys to facilitate propagation, disable security measures, or adjust network settings."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Modifying the registry is a common technique to ensure malicious code runs automatically after reboot or remains hidden.",
      "Stealth (Impact: 30% - Score: 60): While reg.exe is a legitimate tool, changes to certain registry keys can be detected if closely monitored.",
      "Obfuscation (Impact: 10% - Score: 70): The command can be obfuscated to disguise the registry changes, making it harder for defenders to detect the modifications.",
      "Host Noise (Impact: 15% - Score: 50): This behavior generates noticeable changes in system configuration, potentially triggering alerts from security monitoring tools.",
      "Network Noise (Impact: 15% - Score: 20): Registry modifications themselves do not involve network activity, though the changes may enable or alter network behavior later."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0008",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-64a6a1cb-dc3c-41b4-b6d2-3cc7d7c4e659": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-64a6a1cb-dc3c-41b4-b6d2-3cc7d7c4e659",
    "name": "LOLBIN - attrib.exe - File Attribute Modification",
    "description": "Modifies a file's attributes using attrib.exe.\n",
    "functions": [],
    "caller": "fun_3cc7d7c4e659_modify_file_attributes()",
    "fields": [
      {
        "id": "a0d40ced-fbae-47f4-8c8b-a6594add7d93",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path to the file (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "a7d72497-33be-48db-8a99-73d53002dd77",
        "label": "Attributes",
        "placeholder": "+R +H",
        "description": "Attributes to set +R (Read-only), -R (Remove Read-only), +H (Hidden),-H (Remove Hidden), +S (System), -S (Remove System), +A (Archive), -A (Remove Archive) (default: '+R +H').",
        "value": "+R +H"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often alter file attributes, such as marking files as hidden or system, to conceal malicious components from user or administrator view.",
      "Trojan (Impact: +1): Trojans may modify attributes of their payloads or configuration files to prevent easy detection or tampering.",
      "Virus (Impact: +1): Some viruses use attrib.exe to change file attributes so their malicious files appear legitimate or remain hidden.",
      "Worm (Impact: +1): Worms can adjust file attributes to avoid deletion, remain undetected, or facilitate spreading unnoticed."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Changing file attributes can help ensure malicious components stay hidden, increasing the likelihood they will remain on the system.",
      "Stealth (Impact: 30% - Score: 70): Using attrib.exe is less conspicuous than more complex methods, but repeatedly modifying attributes may raise suspicion.",
      "Obfuscation (Impact: 10% - Score: 70): Adjusting attributes can disguise files as harmless or system-related, making detection more challenging.",
      "Host Noise (Impact: 15% - Score: 40): Modifying attributes generates system activity, though it is generally considered low-noise.",
      "Network Noise (Impact: 15% - Score: 10): This action does not involve network communication."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0009",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-c1d79164-e077-44fb-9b63-723bcdb8037e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-c1d79164-e077-44fb-9b63-723bcdb8037e",
    "name": "LOLBIN - certutil.exe - File Downloading",
    "description": "Downloads a file using certutil.exe.\n",
    "functions": [],
    "caller": "fun_723bcdb8037e_download_file_certutil()",
    "fields": [
      {
        "id": "89fcbe57-4cc4-45c9-b754-faa82bf0fe93",
        "label": "URL",
        "placeholder": "http://example.com/file.txt",
        "description": "URL of the file to download (default: 'http://example.com/file.txt').",
        "value": "http://example.com/file.txt"
      },
      {
        "id": "50aaebea-4f3f-494f-9990-333f6bb883f0",
        "label": "Save path",
        "placeholder": "downloaded.txt",
        "description": "Path to save the downloaded file (default: 'downloaded.txt').",
        "value": "downloaded.txt"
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
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use certutil.exe to download additional payloads or updated malware components from remote servers.",
      "Cryptominer (Impact: +1): Cryptominers can download mining binaries or configuration files using certutil.exe, avoiding reliance on pre-installed tools.",
      "Ransomware (Impact: +1): Ransomware may fetch encryption keys, additional scripts, or configuration files via certutil.exe.",
      "Rootkit (Impact: +1): Rootkits often rely on legitimate tools like certutil.exe to retrieve malicious files, making detection more challenging.",
      "Spyware (Impact: +1): Spyware can download data exfiltration scripts or logging modules using certutil.exe, minimizing visible malware artifacts.",
      "Trojan (Impact: +1): Trojans frequently use certutil.exe to retrieve further payloads, enabling them to bypass direct file execution.",
      "Virus (Impact: +1): Some viruses leverage certutil.exe to pull updated code or additional components, helping them remain functional and spread.",
      "Worm (Impact: +1): Worms may download propagation scripts or tools via certutil.exe to extend their reach across a network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Downloading files via certutil.exe can be part of a larger persistence strategy by continuously fetching necessary components.",
      "Stealth (Impact: 30% - Score: 70): Certutil.exe is a legitimate Windows utility, and using it may not immediately appear suspicious unless closely monitored.",
      "Obfuscation (Impact: 10% - Score: 80): The command line and URLs used with certutil.exe are often obfuscated, making the behavior harder to detect.",
      "Host Noise (Impact: 15% - Score: 50): The action generates minimal local system activity, though repeated usage may raise alerts.",
      "Network Noise (Impact: 15% - Score: 80): Downloading files involves significant network traffic that can trigger intrusion detection or network monitoring tools."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0010",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-50994c4d-880f-4421-9324-2476184d2bc0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-50994c4d-880f-4421-9324-2476184d2bc0",
    "name": "LOLBIN - certutil.exe - File Encoding",
    "description": "Encodes a file using certutil.exe.\n",
    "functions": [],
    "caller": "fun_2476184d2bc0_encode_file_certutil()",
    "fields": [
      {
        "id": "09a14b63-944f-4902-908e-214a75a94f8e",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "Path of the file to encode (default: 'example.txt').",
        "value": "example.txt"
      },
      {
        "id": "b7e8d6fc-35d3-4f2f-81cd-3a0bac4cb09b",
        "label": "Encode path",
        "placeholder": "encoded.txt",
        "description": "Path to save the encoded file (default: 'encoded.txt').",
        "value": "encoded.txt"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might encode files to hide payloads, configuration details, or exfiltrated data.",
      "Rootkit (Impact: +1): Rootkits frequently encode files to conceal them from security tools, making detection and analysis more difficult.",
      "Spyware (Impact: +1): Spyware may encode data before exfiltration, ensuring that captured information is harder to inspect en route.",
      "Trojan (Impact: +1): Trojans often encode payloads or configuration files to bypass signature-based detection.",
      "Virus (Impact: +1): Certain viruses encode their payloads to evade antivirus tools and spread undetected.",
      "Worm (Impact: +1): Worms can encode scripts or binaries to obscure their propagation methods or payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Encoding files doesn’t directly establish persistence, but it supports other behaviors that may contribute to it.",
      "Stealth (Impact: 30% - Score: 70): Using a legitimate tool like certutil.exe to encode files reduces immediate suspicion.",
      "Obfuscation (Impact: 10% - Score: 80): Encoding is a common obfuscation method, making encoded files harder for security tools to analyze.",
      "Host Noise (Impact: 15% - Score: 50): This action generates moderate system activity that could be flagged by host-based monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): Encoding a file does not inherently generate network activity."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0011",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-1e525786-532c-4f1e-91c3-e9e045a0a105": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-1e525786-532c-4f1e-91c3-e9e045a0a105",
    "name": "LOLBIN - certutil.exe - File Decoding",
    "description": "Decodes a file using certutil.exe.\n",
    "functions": [],
    "caller": "fun_e9e045a0a105_decode_file_certutil()",
    "fields": [
      {
        "id": "d9b5e1b0-0b13-4b85-b4d7-8370aafc4186",
        "label": "Encoded path",
        "placeholder": "encoded.txt",
        "description": "Path of the encoded file (default: 'encoded.txt').",
        "value": "encoded.txt"
      },
      {
        "id": "ba7d6b92-e488-4a9c-ac2d-f733c21fa530",
        "label": "Decoded path",
        "placeholder": "decoded.txt",
        "description": "Path to save the decoded file (default: 'decoded.txt').",
        "value": "decoded.txt"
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
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may decode files using certutil.exe to retrieve payloads or configuration data encoded for stealth.",
      "Ransomware (Impact: +1): Ransomware can use certutil.exe to decode files, such as decryption keys or encoded scripts, as part of its execution.",
      "Rootkit (Impact: +1): Rootkits often rely on decoding steps to reveal hidden payloads or configuration data at runtime.",
      "Spyware (Impact: +1): Spyware may decode captured data or encoded configuration files to operate undetected.",
      "Trojan (Impact: +1): Trojans frequently use certutil.exe to decode payloads, ensuring they remain hidden until needed.",
      "Virus (Impact: +1): Some viruses decode their payloads just before execution to evade traditional detection mechanisms.",
      "Worm (Impact: +1): Worms can decode propagation scripts or payloads that were previously encoded for transport or storage."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Decoding files may not directly provide persistence but supports malicious activity that relies on the decoded payloads.",
      "Stealth (Impact: 30% - Score: 70): Certutil.exe is a legitimate tool, so using it to decode files might not immediately appear suspicious.",
      "Obfuscation (Impact: 10% - Score: 80): Encoding and decoding are common obfuscation methods, making it harder for security tools to analyze content.",
      "Host Noise (Impact: 15% - Score: 50): Decoding a file generates some system activity that could be detected by endpoint monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): The decoding action itself does not produce network traffic, though the decoded file might later be used in network-based operations."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0012",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-632c79b4-21fc-4bf2-9bf2-43e6a8cefd06": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-632c79b4-21fc-4bf2-9bf2-43e6a8cefd06",
    "name": "LOLBIN - esentutl.exe - File Copy",
    "description": "Copies a file using esentutl.exe.\n",
    "functions": [],
    "caller": "fun_43e6a8cefd06_copy_file_esentutl()",
    "fields": [
      {
        "id": "0fd38105-2775-4ae5-9e56-214ffcfd0ce3",
        "label": "Source path",
        "placeholder": "source.txt",
        "description": "Path of the source file (default: 'source.txt').",
        "value": "source.txt"
      },
      {
        "id": "1c5cef14-5821-490d-b322-fb48ae2faa57",
        "label": "Destionation path",
        "placeholder": "destination.txt",
        "description": "Path to save the copied file (default: 'destination.txt').",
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
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might use esentutl.exe to copy files, such as logs or configurations, in a way that avoids detection.",
      "Ransomware (Impact: +1): Ransomware operators may use esentutl.exe to copy critical files before encryption, ensuring access to the originals or preparing backups for further processing.",
      "Rootkit (Impact: +1): Rootkits often leverage less common system utilities to handle files, making their activities harder to spot.",
      "Spyware (Impact: +1): Spyware could use esentutl.exe to duplicate and exfiltrate files containing sensitive information.",
      "Trojan (Impact: +1): Trojans frequently copy files to new locations to maintain access or prepare additional payloads.",
      "Virus (Impact: +1): Certain viruses rely on copying files to propagate or to prepare them for modification and infection.",
      "Worm (Impact: +1): Worms may use this method to replicate files across directories or shares, ensuring the spread of their payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Copying files to specific locations can be part of a persistence strategy by ensuring malicious files remain accessible.",
      "Stealth (Impact: 30% - Score: 80): Using a legitimate utility like esentutl.exe makes the activity less obvious to casual inspection.",
      "Obfuscation (Impact: 10% - Score: 70): By copying files using a built-in tool, the malware may avoid detection by signature-based defenses.",
      "Host Noise (Impact: 15% - Score: 60): This action generates filesystem activity, which could be detected by monitoring tools that track file operations.",
      "Network Noise (Impact: 15% - Score: 10): Copying a file locally does not produce network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0013",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-61ee94ae-8881-4c49-95cd-920b80c1ef09": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-61ee94ae-8881-4c49-95cd-920b80c1ef09",
    "name": "LOLBIN - vssadmin.exe - Shadow Copy Deletion",
    "description": "Deletes shadow copies using vssadmin.exe.\n",
    "functions": [],
    "caller": "fun_920b80c1ef09_delete_shadow_copies()",
    "fields": [
      {
        "id": "083a2b49-a0ed-4676-b163-b641f45b24d5",
        "label": "Backup name",
        "placeholder": "all",
        "description": "Name of the shadow copy to delete (default: 'all').",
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
      "persistence": "80",
      "stealth": "50",
      "obfuscation": "70",
      "hostnoise": "70",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may delete shadow copies to ensure that their changes, including malicious configurations or files, cannot be easily reversed.",
      "Ransomware (Impact: +1): Ransomware commonly uses vssadmin.exe delete shadows to prevent victims from recovering encrypted files through Volume Shadow Copy snapshots.",
      "Rootkit (Impact: +1): Rootkits might remove shadow copies to erase traces of their installation or to prevent forensic recovery.",
      "Spyware (Impact: +1): Spyware may delete shadow copies to hinder recovery of compromised data and cover its tracks.",
      "Trojan (Impact: +1): Trojans often remove shadow copies as part of disabling system recovery options and solidifying their foothold.",
      "Virus (Impact: +1): Some viruses delete shadow copies to ensure that infected files cannot be easily restored."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Deleting shadow copies prevents the restoration of clean system states, helping malware maintain its changes.",
      "Stealth (Impact: 30% - Score: 50): Using vssadmin.exe for this action is common among certain malware families, and sophisticated defenses may flag it.",
      "Obfuscation (Impact: 10% - Score: 70): Malicious actors may obfuscate the command line or use script wrappers to hide their intent.",
      "Host Noise (Impact: 15% - Score: 70): Deleting shadow copies triggers filesystem changes and may generate alerts from security tools monitoring system integrity.",
      "Network Noise (Impact: 15% - Score: 10): This action itself does not produce network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0014",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-3278f81f-692a-4aa3-a328-4d0679aaa03a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3278f81f-692a-4aa3-a328-4d0679aaa03a",
    "name": "LOLBIN - whoami.exe - User Information Discovery",
    "description": "Retrieves current user information using whoami.exe.\n",
    "functions": [],
    "caller": "fun_4d0679aaa03a_get_current_user()",
    "fields": [
      {
        "id": "ee18ea2d-18ad-4be9-9924-8a3afab5285e",
        "label": "Info type",
        "placeholder": "all",
        "description": "Type of user info to retrieve, options: 'all', 'user', 'groups', 'privileges' (default: 'all').",
        "value": "all"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "30",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use whoami.exe to gather information about the current user context, enabling them to tailor payloads or exploit privileges.",
      "Spyware (Impact: +1): Spyware might retrieve user information to identify high-value targets, such as administrators or users with sensitive data.",
      "Trojan (Impact: +1): Trojans frequently run whoami.exe to determine the current user’s privilege level before executing further actions."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): While retrieving user information doesn’t directly establish persistence, it supports actions that could lead to persistent access.",
      "Stealth (Impact: 30% - Score: 70): Running whoami.exe is a standard administrative action and typically doesn’t raise immediate suspicion.",
      "Obfuscation (Impact: 10% - Score: 60): Malware might combine the use of whoami.exe with other commands or script obfuscation to blend into normal system activity.",
      "Host Noise (Impact: 15% - Score: 30): This action generates minimal system activity, making it low-noise.",
      "Network Noise (Impact: 15% - Score: 10): Retrieving local user information does not involve network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0015",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-68965ccd-ed38-41a3-97cd-9a85d97a945c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-68965ccd-ed38-41a3-97cd-9a85d97a945c",
    "name": "LOLBIN - query.exe - User Session Discovery",
    "description": "Enumerates user sessions using query.exe.\n",
    "functions": [],
    "caller": "fun_9a85d97a945c_enumerate_user_sessions()",
    "fields": [
      {
        "id": "b841042d-f28a-4f98-a62d-5e455007d8ce",
        "label": "Session type",
        "placeholder": "all",
        "description": "Type of sessions to retrieve, options: 'all', 'active', 'disconnected' (default: 'all').",
        "value": "all"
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
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use query.exe to identify active user sessions, helping to determine the best context for launching attacks.",
      "Rootkit (Impact: +1): Rootkits often enumerate user sessions to hide from certain user accounts or to target administrator-level sessions.",
      "Spyware (Impact: +1): Spyware might enumerate user sessions to identify privileged users or those handling sensitive information.",
      "Trojan (Impact: +1): Trojans commonly use session enumeration to decide how and when to deploy their payloads, especially if a high-privilege account is found."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Enumerating user sessions itself doesn’t establish persistence, but it supports strategies to maintain access.",
      "Stealth (Impact: 30% - Score: 70): Running query.exe is often considered a legitimate administrative activity, which may not raise immediate suspicion.",
      "Obfuscation (Impact: 10% - Score: 60): Malware may obfuscate the command line or hide the context in which it’s run, blending in with legitimate administrative tasks.",
      "Host Noise (Impact: 15% - Score: 30): The action generates minimal system activity, making it low-noise.",
      "Network Noise (Impact: 15% - Score: 10): Enumerating local user sessions does not inherently produce network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0016",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-8de03d80-e7df-4f46-ab10-417b5a8d1cfa": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8de03d80-e7df-4f46-ab10-417b5a8d1cfa",
    "name": "LOLBIN - net.exe - Network Information Discovery",
    "description": "Lists network shares, users, or groups using net.exe.\n",
    "functions": [],
    "caller": "fun_417b5a8d1cfa_list_network_info()",
    "fields": [
      {
        "id": "83680f1c-99be-490d-9cfe-c9ecbe40460d",
        "label": "Info type",
        "placeholder": "shares",
        "description": "Type of network information to retrieve, options: 'shares', 'users', 'groups' (default: 'shares').",
        "value": "shares"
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
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use net.exe to gather information on network shares, users, and groups to identify targets or propagate laterally.",
      "Rootkit (Impact: +1): Rootkits often rely on enumerating network shares and users to identify where they can escalate privileges or hide malicious activities.",
      "Spyware (Impact: +1): Spyware might list user accounts or groups to locate valuable targets or understand the organizational structure.",
      "Trojan (Impact: +1): Trojans frequently query network shares and user lists to facilitate lateral movement or to install additional malicious components."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Enumerating network resources doesn’t create persistence, but it aids in gathering data for persistence strategies.",
      "Stealth (Impact: 30% - Score: 70): Using net.exe is a common administrative action, often not immediately suspicious unless run frequently or in unusual contexts.",
      "Obfuscation (Impact: 10% - Score: 60): The output may be used in obfuscated commands or logs, making it harder to trace the source of the enumeration.",
      "Host Noise (Impact: 15% - Score: 30): Running net.exe produces minimal local activity, making it low-noise.",
      "Network Noise (Impact: 15% - Score: 20): While it involves network communication, listing shares or users is often seen as legitimate activity within a domain."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0017",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-dd2b9f77-b09d-4f46-a61d-084b1cddaabc": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dd2b9f77-b09d-4f46-a61d-084b1cddaabc",
    "name": "LOLBIN - tasklist.exe - Process Discovery",
    "description": "Lists running processes using tasklist.exe.\n",
    "functions": [],
    "caller": "fun_084b1cddaabc_list_running_processes()",
    "fields": [
      {
        "id": "2f7f48af-a350-41a0-9a60-e029d5b3e320",
        "label": "Filter option",
        "placeholder": "all",
        "description": "Type of process information to retrieve, options: 'all', 'services', 'modules' (default: 'all').",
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
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might run tasklist.exe to detect if certain security or monitoring processes are active before executing further commands.",
      "Ransomware (Impact: +1): Ransomware often checks for processes related to backup or antivirus solutions so it can terminate them before encrypting files.",
      "Rootkit (Impact: +1): Rootkits frequently list processes to identify security-related tasks they need to hide from or disable.",
      "Spyware (Impact: +1): Spyware may list processes to locate communication or productivity software that it can monitor or capture data from.",
      "Trojan (Impact: +1): Trojans commonly use tasklist.exe to determine the environment’s current state and identify targets for injection or termination."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Enumerating running processes doesn’t establish persistence but helps attackers understand the environment to maintain control.",
      "Stealth (Impact: 30% - Score: 70): Running tasklist.exe is often perceived as a standard administrative action, so it might not draw immediate attention.",
      "Obfuscation (Impact: 10% - Score: 60): The results might be processed or combined with other obfuscation techniques to hide the attacker’s intent.",
      "Host Noise (Impact: 15% - Score: 40): Listing processes generates local activity that might be flagged by host-based security tools.",
      "Network Noise (Impact: 15% - Score: 10): This action does not generate network traffic unless the results are sent to a remote location."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0018",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-aa8af335-5352-4af9-a071-73f2363ce910": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-aa8af335-5352-4af9-a071-73f2363ce910",
    "name": "LOLBIN - systeminfo.exe - OS Information Discovery",
    "description": "Retrieves OS details using systeminfo.exe.\n",
    "functions": [],
    "caller": "fun_73f2363ce910_get_os_details()",
    "fields": [
      {
        "id": "02107b62-63e6-4172-a93a-b9957cbf5e75",
        "label": "Detail type",
        "placeholder": "all",
        "description": "Type of OS information to retrieve, options: 'all', 'hostname', 'version', 'architecture' (default: 'all').",
        "value": "all"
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
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use systeminfo.exe to gather OS details, including version, service packs, and architecture, to tailor their payloads or determine compatibility.",
      "Rootkit (Impact: +1): Rootkits often retrieve system information to understand the environment, enabling them to choose appropriate stealth methods or kernel-level operations.",
      "Spyware (Impact: +1): Spyware might check OS details to identify valuable targets, such as machines running older, more vulnerable versions of Windows.",
      "Trojan (Impact: +1): Trojans frequently use systeminfo.exe to assess the host’s environment before deploying additional malicious components or escalating privileges."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Retrieving OS details does not directly establish persistence but can support subsequent actions that maintain long-term control.",
      "Stealth (Impact: 30% - Score: 70): Running systeminfo.exe is a common administrative action and is unlikely to raise suspicion on its own.",
      "Obfuscation (Impact: 10% - Score: 60): The collected data may be used in combination with obfuscated commands or scripts to avoid detection.",
      "Host Noise (Impact: 15% - Score: 40): Listing OS details generates some system activity but is generally considered low-noise.",
      "Network Noise (Impact: 15% - Score: 10): This action does not produce network traffic unless the gathered information is sent elsewhere."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0019",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-6bee5e40-4661-4798-9a0c-d754f1dc67b0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6bee5e40-4661-4798-9a0c-d754f1dc67b0",
    "name": "LOLBIN - wmic.exe - System Configuration Discovery",
    "description": "Queries system configurations using wmic.exe.\n",
    "functions": [],
    "caller": "fun_d754f1dc67b0_query_system_config()",
    "fields": [
      {
        "id": "5802fe4c-677a-4e25-9374-066ea3c9afdd",
        "label": "Query type",
        "placeholder": "os",
        "description": "Type of system info to retrieve, options: 'os', 'cpu', 'bios', 'memory' (default: 'os').",
        "value": "os"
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
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often use wmic.exe to retrieve system information, such as installed software, hardware specs, or network configurations, to optimize payload execution or lateral movement.",
      "Rootkit (Impact: +1): Rootkits may rely on wmic.exe queries to understand the environment, identify security tools, and tailor their operations to evade detection.",
      "Spyware (Impact: +1): Spyware might query system configurations to locate valuable data sources, such as network shares, user profiles, or specific hardware components.",
      "Trojan (Impact: +1): Trojans commonly use wmic.exe to gather information about the target system before executing their payloads, installing backdoors, or escalating privileges."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): System queries by themselves don’t establish persistence, but the information gathered can support persistent actions.",
      "Stealth (Impact: 30% - Score: 70): While wmic.exe is a legitimate Windows tool, frequent or unusual queries might draw attention from security monitoring tools.",
      "Obfuscation (Impact: 10% - Score: 60): The results of wmic.exe queries may be combined with obfuscated commands to make the activity harder to trace.",
      "Host Noise (Impact: 15% - Score: 40): Querying system configurations generates system activity that could be logged or flagged by endpoint security solutions.",
      "Network Noise (Impact: 15% - Score: 10): While the query itself doesn’t generate network traffic, the collected data might be used in operations that involve external communication."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0020",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-735dad46-3408-4629-91dc-3d9d8cd163a5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-735dad46-3408-4629-91dc-3d9d8cd163a5",
    "name": "LOLBIN - nltest.exe - Domain Controller Discovery",
    "description": "Queries domain controller information using nltest.exe.\n",
    "functions": [],
    "caller": "fun_3d9d8cd163a5_query_domain_controller()",
    "fields": [
      {
        "id": "d1d3c960-e20e-42b2-bcd2-b9bfcee27bb2",
        "label": "Query type",
        "placeholder": "domain",
        "description": "Type of domain info to retrieve, options: 'domain', 'dc', 'trusted' (default: 'domain').",
        "value": "domain"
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
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might use nltest.exe to locate domain controllers and gather information about the target’s domain environment, aiding in lateral movement or additional payload deployment.",
      "Rootkit (Impact: +1): Rootkits can leverage domain controller information to identify which machines are central to authentication and escalate their presence within the domain.",
      "Spyware (Impact: +1): Spyware may query domain controllers to map the organizational structure and target privileged users or groups.",
      "Trojan (Impact: +1): Trojans frequently query domain controllers to gather environmental data, aiding in privilege escalation, credential theft, or establishing persistence."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): While querying domain controllers doesn’t establish persistence on its own, the information gathered can facilitate later stages of a persistent campaign.",
      "Stealth (Impact: 30% - Score: 70): Using nltest.exe is not inherently suspicious, but frequent or targeted queries may raise alerts if monitored closely.",
      "Obfuscation (Impact: 10% - Score: 60): The command line and usage may be obfuscated to hide the intent behind the queries, making detection more difficult.",
      "Host Noise (Impact: 15% - Score: 40): This action generates moderate system activity, and logs may indicate the query, but it’s generally low-noise.",
      "Network Noise (Impact: 15% - Score: 30): Querying domain controllers often involves network communication, which can be detected by security monitoring tools if the pattern is unusual."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0021",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-ea14252b-5bf1-4a2f-b0c1-cfc3d047535e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-ea14252b-5bf1-4a2f-b0c1-cfc3d047535e",
    "name": "LOLBIN - bitsadmin.exe - File Uploading",
    "description": "Uploads a file using bitsadmin.exe.\n",
    "functions": [],
    "caller": "fun_cfc3d047535e_upload_file_bitsadmin()",
    "fields": [
      {
        "id": "a8063ddd-a9b4-4081-bc95-9faa61157421",
        "label": "Source path",
        "placeholder": "C:\\example.txt",
        "description": "Path of the local file to upload (default: 'C:\\example.txt').",
        "value": "C:\\example.txt"
      },
      {
        "id": "21bd41f5-54d7-4a61-a5d5-7ef024984871",
        "label": "Destination URL",
        "placeholder": "http://example.com/upload",
        "description": "URL to upload the file to (default: 'http://example.com/upload').",
        "value": "http://example.com/upload"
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
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use bitsadmin.exe to exfiltrate files back to a command-and-control server without drawing immediate attention.",
      "Rootkit (Impact: +1): Rootkits can leverage bitsadmin.exe to upload files as part of their concealment or communication strategies, making the transfer appear as a legitimate background operation.",
      "Spyware (Impact: +1): Spyware might use bitsadmin.exe to upload stolen data, such as credentials or captured documents, in a manner that blends in with legitimate traffic.",
      "Trojan (Impact: +1): Trojans frequently rely on bitsadmin.exe to exfiltrate payloads or logs after infection, ensuring the data reaches the attacker without needing separate custom network code."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Using bitsadmin.exe for uploads doesn’t inherently establish persistence, but it supports data exfiltration that can help maintain long-term control.",
      "Stealth (Impact: 30% - Score: 70): Since bitsadmin.exe is a legitimate Windows tool, using it for uploads can make the activity seem benign, though it can be flagged by advanced monitoring.",
      "Obfuscation (Impact: 10% - Score: 80): Attackers often use subtle command-line options and hidden schedules with bitsadmin.exe, making their activities harder to detect.",
      "Host Noise (Impact: 15% - Score: 50): File uploads generate moderate system activity, which could be logged or detected if monitored.",
      "Network Noise (Impact: 15% - Score: 80): Uploading files involves outbound traffic, which can be flagged by intrusion detection or other network monitoring tools."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0022",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-2dd4ccbd-a942-447d-b0b0-84f107e2f6d9": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2dd4ccbd-a942-447d-b0b0-84f107e2f6d9",
    "name": "LOLBIN - schtasks.exe - Task Scheduling",
    "description": "Schedules a task using schtasks.exe.\n",
    "functions": [],
    "caller": "fun_84f107e2f6d9_schedule_task()",
    "fields": [
      {
        "id": "0e08fd5d-cdd1-42ff-8a56-c73256312a47",
        "label": "Task name",
        "placeholder": "MyTask",
        "description": "Name of the scheduled task (default: 'MyTask').",
        "value": "MyTask"
      },
      {
        "id": "3111bfa4-2696-41da-be24-029445642045",
        "label": "Executable path",
        "placeholder": "C:\\Windows\\System32\\notepad.exe",
        "description": "Path of the executable to run (default: 'C:\\Windows\\System32\\notepad.exe').",
        "value": "C:\\Windows\\System32\\notepad.exe"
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
      "worm": "0"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might create scheduled tasks to maintain a consistent presence on infected systems, ensuring that malware components execute regularly.",
      "Cryptominer (Impact: +1): Cryptominers may set up scheduled tasks to automatically start mining operations after reboot or at designated intervals.",
      "Ransomware (Impact: +1): Ransomware operators can use scheduled tasks to trigger encryption routines or disable security features at specified times.",
      "Rootkit (Impact: +1): Rootkits often use scheduled tasks to maintain persistence, ensuring their malicious modules are always running.",
      "Spyware (Impact: +1): Spyware may create tasks to regularly exfiltrate data or capture user activity, ensuring it runs even after system reboots.",
      "Trojan (Impact: +1): Trojans frequently use scheduled tasks to launch backdoors, download additional payloads, or maintain long-term access.",
      "Virus (Impact: +1): Some viruses rely on scheduled tasks to replicate, spread, or trigger their payload at specific intervals."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Using schtasks.exe is a well-established technique for creating persistent malware processes that can survive reboots.",
      "Stealth (Impact: 30% - Score: 70): While the tool is legitimate, creating a suspicious or unknown scheduled task may draw attention if closely monitored.",
      "Obfuscation (Impact: 10% - Score: 80): Attackers can name tasks to look like legitimate system operations or use encoded commands to hide their true intent.",
      "Host Noise (Impact: 15% - Score: 60): Creating or modifying a scheduled task generates system activity that could be logged or detected by host-based monitoring tools.",
      "Network Noise (Impact: 15% - Score: 20): The action itself doesn’t produce network traffic, but the task might trigger downloads or C2 communication later."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0023",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-dca93c04-a643-49cb-b155-ccfd2b0b346c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dca93c04-a643-49cb-b155-ccfd2b0b346c",
    "name": "LOLBIN - sc.exe - Service Manipulation",
    "description": "Manipulates Windows services using sc.exe.\n",
    "functions": [],
    "caller": "fun_ccfd2b0b346c_manage_service()",
    "fields": [
      {
        "id": "d436f962-0688-4d21-9a55-adedb0bfde00",
        "label": "Service name",
        "placeholder": "Spooler",
        "description": "Name of the service to manipulate (default: 'Spooler').",
        "value": "Spooler"
      },
      {
        "id": "b1f5281d-7d5b-4c54-804f-906b99f48677",
        "label": "Action",
        "placeholder": "start",
        "description": "Action to perform on the service ('start', 'stop', 'restart', 'query') (default: 'start').",
        "value": "start"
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
      "worm": "0"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "20"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use sc.exe to start, stop, or modify services that help them maintain persistence or disable security features.",
      "Cryptominer (Impact: +1): Cryptominers can manipulate services to start mining operations at boot or to hide their activities under the guise of legitimate services.",
      "Ransomware (Impact: +1): Ransomware may use sc.exe to stop services that would otherwise hinder file encryption or to disable security tools.",
      "Rootkit (Impact: +1): Rootkits often rely on manipulating services to ensure that their malicious components load early and remain undetected.",
      "Spyware (Impact: +1): Spyware might modify services to enable continuous data collection or prevent certain monitoring tools from running.",
      "Trojan (Impact: +1): Trojans frequently manipulate services to gain elevated privileges, maintain long-term access, or deliver additional payloads.",
      "Virus (Impact: +1): Some viruses use sc.exe to install their payloads as services, enabling them to start automatically and evade simple detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Manipulating services is a classic method of achieving persistence, ensuring the malware runs consistently after reboots.",
      "Stealth (Impact: 30% - Score: 70): While sc.exe is a legitimate tool, certain actions—such as disabling key security services—can trigger alerts.",
      "Obfuscation (Impact: 10% - Score: 80): The names, descriptions, or configurations of manipulated services may be obfuscated to blend in with legitimate services.",
      "Host Noise (Impact: 15% - Score: 70): Service manipulation generates noticeable changes to the system configuration, which can be logged or detected by host-based security tools.",
      "Network Noise (Impact: 15% - Score: 20): This action itself doesn’t generate network traffic, but the modified services might later initiate network-based activity."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0024",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-9c762b53-6e5d-4f24-beff-b364d2683651": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9c762b53-6e5d-4f24-beff-b364d2683651",
    "name": "LOLBIN - reg.exe - Registry Key Creation",
    "description": "Adds a registry key using reg.exe.\n",
    "functions": [],
    "caller": "fun_b364d2683651_add_registry_key()",
    "fields": [
      {
        "id": "ce0d9dad-2043-4dad-baf3-0813b66207de",
        "label": "Key path",
        "placeholder": "HKCU\\Software\\Example",
        "description": "Path to the registry key (default: 'HKCU\\Software\\Example').",
        "value": "HKCU\\Software\\Example"
      },
      {
        "id": "023d6eac-2158-4064-a1f9-3a3ff1800faf",
        "label": "Value name",
        "placeholder": "Setting",
        "description": "Name of the registry value to add (default: 'Setting').",
        "value": "Setting"
      },
      {
        "id": "e14f693d-f86d-48dc-84a7-a4781d735b26",
        "label": "Value data",
        "placeholder": "1",
        "description": "Data to set for the registry value (default: '1').",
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
      "spyware": "1",
      "trojen": "1",
      "virus": "1",
      "worm": "0"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may add registry keys to set up persistence, configure command-and-control endpoints, or disable certain defenses.",
      "Cryptominer (Impact: +1): Cryptominers might use registry keys to ensure mining operations start automatically upon system reboot.",
      "Ransomware (Impact: +1): Ransomware often adds keys to disable security features, disable backups, or prepare the environment for encryption.",
      "Rootkit (Impact: +1): Rootkits frequently add registry keys to hide themselves, load early in the boot process, or disable logging mechanisms.",
      "Spyware (Impact: +1): Spyware may create registry entries to store exfiltration configurations, enable silent data collection, or load at startup.",
      "Trojan (Impact: +1): Trojans commonly add keys to maintain control, escalate privileges, or install additional payloads.",
      "Virus (Impact: +1): Certain viruses rely on registry keys to replicate or to trigger their malicious components during system startup."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Adding registry keys is a well-known method for achieving persistence by ensuring that malware executes automatically.",
      "Stealth (Impact: 30% - Score: 70): Adding keys through reg.exe is not inherently suspicious, but certain keys or values might trigger alerts.",
      "Obfuscation (Impact: 10% - Score: 80): Attackers can disguise keys or use encoded values to hide their true intent and avoid detection.",
      "Host Noise (Impact: 15% - Score: 60): Modifying the registry creates system activity that could be flagged by endpoint monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): This action does not produce network traffic, though the changes may enable future network communication."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0025",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-79b34cdb-d29e-4752-be54-f0cd0a555066": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-79b34cdb-d29e-4752-be54-f0cd0a555066",
    "name": "LOLBIN - icacls.exe - MSI File Execution",
    "description": "Executes an MSI file using msiexec.exe.\n",
    "functions": [],
    "caller": "fun_f0cd0a555066_execute_msi()",
    "fields": [
      {
        "id": "c5cd0c00-2dd1-4fed-8c1a-a44cff496ca8",
        "label": "MIS path",
        "placeholder": "C:\\example.msi",
        "description": "Path to the MSI file (default: 'C:\\example.msi').",
        "value": "C:\\example.msi"
      },
      {
        "id": "20c4126a-38b5-4dbe-83b9-417d72c0e84b",
        "label": "Install options",
        "placeholder": "/qn",
        "description": "Installation options (default: '/qn' for silent installation).",
        "value": "/qn"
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
      "persistence": "70",
      "stealth": "70",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "30"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might use msiexec.exe to install malicious MSI packages that include backdoors, tools for lateral movement, or additional payloads.",
      "Ransomware (Impact: +1): Ransomware operators can use MSI installers to drop encryption routines or disable recovery mechanisms.",
      "Rootkit (Impact: +1): Rootkits may rely on MSI packages to load kernel-level drivers or persist across reboots.",
      "Spyware (Impact: +1): Spyware might use an MSI to silently install components that capture data, log keystrokes, or monitor user activity.",
      "Trojan (Impact: +1): Trojans often leverage MSI files to distribute malware while appearing as legitimate software packages.",
      "Virus (Impact: +1): Certain viruses can use MSI installers to spread payloads or to deliver secondary components for further infections."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Executing an MSI file can establish persistence by installing malware that remains active after reboots.",
      "Stealth (Impact: 30% - Score: 70): Using msiexec.exe is often less suspicious, as MSI files are commonly associated with legitimate software installation.",
      "Obfuscation (Impact: 10% - Score: 70): Malicious actors can embed their payloads within otherwise legitimate-looking MSI files to evade detection.",
      "Host Noise (Impact: 15% - Score: 60): Installing an MSI creates local changes and may trigger endpoint detection systems, depending on the payload.",
      "Network Noise (Impact: 15% - Score: 30): Depending on the MSI’s contents, it might fetch additional payloads or communicate with remote servers, generating network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0026",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-495c6b2f-8ae9-4b2a-9450-26974368910f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-495c6b2f-8ae9-4b2a-9450-26974368910f",
    "name": "LOLBIN - icacls.exe - File Persmission Modification",
    "description": "Modifies file permissions using icacls.exe.\n",
    "functions": [],
    "caller": "fun_26974368910f_modify_file_permission()",
    "fields": [
      {
        "id": "69ba2ebe-3f4a-4f8a-9883-46fe8fac35bb",
        "label": "File path",
        "placeholder": "C:\\example.txt",
        "description": "Path to the file (default: 'C:\\example.txt').",
        "value": "C:\\example.txt"
      },
      {
        "id": "3e098687-f618-4b5d-9678-195c55eb3d78",
        "label": "Permission",
        "placeholder": "grant Everyone:F",
        "description": "Permission rule to apply (default: 'grant Everyone:F').",
        "value": "grant Everyone:F"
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
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use icacls.exe to change file permissions, ensuring their malware components have the required access rights or cannot be easily removed.",
      "Ransomware (Impact: +1): Ransomware operators often modify permissions to block access to certain files, prevent tampering, or hinder recovery efforts.",
      "Rootkit (Impact: +1): Rootkits can alter file permissions to protect their critical components from being modified or deleted by administrators or security tools.",
      "Spyware (Impact: +1): Spyware might adjust permissions on configuration files or log files to prevent users from detecting or tampering with them.",
      "Trojan (Impact: +1): Trojans frequently modify permissions to elevate their access, ensure their payloads execute correctly, or lock down files needed for operation.",
      "Virus (Impact: +1): Certain viruses alter permissions on infected files to make cleanup more difficult or to protect their payloads from being removed.",
      "Worm (Impact: +1): Worms may modify permissions on newly created files or directories to prevent detection and ensure successful propagation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Modifying file permissions can help maintain access to critical files, supporting long-term control and persistence.",
      "Stealth (Impact: 30% - Score: 60): While using icacls.exe is not inherently suspicious, altering sensitive or unusual permissions may draw attention.",
      "Obfuscation (Impact: 10% - Score: 70): The commands used can be obfuscated to make the permission changes less obvious to administrators or monitoring tools.",
      "Host Noise (Impact: 15% - Score: 50): Changing permissions generates system activity that might be logged by endpoint security solutions.",
      "Network Noise (Impact: 15% - Score: 10): This action does not produce network traffic, though it may enable further actions that do."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0027",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-eb96481a-2c7d-4b7d-9abc-93fe0ce8ff51": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-eb96481a-2c7d-4b7d-9abc-93fe0ce8ff51",
    "name": "LOLBIN - takeown.exe - File Ownership Modification",
    "description": "Takes ownership of a file using takeown.exe.\n",
    "functions": [],
    "caller": "fun_93fe0ce8ff51_take_ownership()",
    "fields": [
      {
        "id": "0003d72a-7377-486c-8570-a4247918a656",
        "label": "File path",
        "placeholder": "C:\\example.txt",
        "description": "Path to the file (default: 'C:\\example.txt').",
        "value": "C:\\example.txt"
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
      "persistence": "70",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use takeown.exe to ensure they have proper access rights to files they need to modify or exfiltrate.",
      "Ransomware (Impact: +1): Ransomware can take ownership of files to disable protections, making them easier to encrypt.",
      "Rootkit (Impact: +1): Rootkits often use takeown.exe to gain control over sensitive files, ensuring they cannot be modified by security software or administrators.",
      "Spyware (Impact: +1): Spyware might take ownership of log files or configuration data, preventing users from easily detecting or removing them.",
      "Trojan (Impact: +1): Trojans commonly use takeown.exe to gain complete control over target files, allowing them to replace or modify critical components.",
      "Virus (Impact: +1): Certain viruses take ownership of files to hinder cleanup efforts or protect their payload from being deleted."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Taking ownership of files can help maintain long-term access, allowing malware to repeatedly modify or execute critical files.",
      "Stealth (Impact: 30% - Score: 60): Using takeown.exe is not inherently suspicious, but frequent or unusual ownership changes may trigger security alerts.",
      "Obfuscation (Impact: 10% - Score: 70): Commands and file paths can be obfuscated to make the ownership change less noticeable.",
      "Host Noise (Impact: 15% - Score: 50): Changing ownership generates local system activity that might be flagged by endpoint monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): This action does not generate network traffic."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0028",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-5c7d7de7-117f-49c7-acb2-5befdc294986": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-5c7d7de7-117f-49c7-acb2-5befdc294986",
    "name": "LOLBIN - wevtutil.exe - Windows Event Log Deletion",
    "description": "Clears a specified Windows Event Log using wevtutil.exe.\n",
    "functions": [],
    "caller": "fun_5befdc294986_clear_event_log()",
    "fields": [
      {
        "id": "d496a88d-8f72-4ec4-9b26-5abaea49c99c",
        "label": "Log name",
        "placeholder": "Application",
        "description": "Name of the event log to clear (default: 'Application').",
        "value": "Application"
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
      "hostnoise": "60",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might clear event logs to cover their tracks after performing malicious operations on a system.",
      "Ransomware (Impact: +1): Ransomware operators often delete event logs to prevent forensic analysis and make it more difficult for defenders to identify how the attack started.",
      "Rootkit (Impact: +1): Rootkits rely on clearing logs to hide evidence of their installation, ongoing activities, or attempts to escalate privileges.",
      "Spyware (Impact: +1): Spyware may clear logs to avoid detection and hinder investigations into how sensitive data was exfiltrated.",
      "Trojan (Impact: +1): Trojans frequently clear event logs after deploying payloads to maintain stealth and make their presence less noticeable.",
      "Virus (Impact: +1): Some viruses clear logs to disrupt incident response and prevent tracing the infection path.",
      "Worm (Impact: +1): Worms may clear logs to conceal their propagation activities and make it harder for security teams to track the worm’s spread."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Clearing event logs helps malicious software maintain control by reducing the chances of detection, indirectly contributing to persistence.",
      "Stealth (Impact: 30% - Score: 70): Using wevtutil.exe is a standard administrative function, but frequent or systematic clearing of critical logs can appear suspicious.",
      "Obfuscation (Impact: 10% - Score: 70): The command can be run quietly or alongside other administrative tasks to make it less conspicuous.",
      "Host Noise (Impact: 15% - Score: 60): Clearing logs generates changes to the system that may be logged in remaining event logs or detected by host-based intrusion detection systems.",
      "Network Noise (Impact: 15% - Score: 10): This action does not produce network traffic, though it supports other actions that might."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0029",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-8015a5bd-31de-4dcf-a0df-dd8a95e14913": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8015a5bd-31de-4dcf-a0df-dd8a95e14913",
    "name": "LOLBIN - taskkill.exe - Process Termination",
    "description": "Kills a specified process using taskkill.exe.\n",
    "functions": [],
    "caller": "fun_dd8a95e14913_kill_process()",
    "fields": [
      {
        "id": "a112f840-6694-4ffe-8c9f-8348232b212b",
        "label": "Process name",
        "placeholder": "notepad.exe",
        "description": "Name of the process to terminate (default: 'notepad.exe').",
        "value": "notepad.exe"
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
      "hostnoise": "60",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may terminate processes that interfere with their operations, such as antivirus software or system monitoring tools.",
      "Ransomware (Impact: +1): Ransomware often kills backup or database processes to ensure its encryption process can run without interference.",
      "Rootkit (Impact: +1): Rootkits might terminate certain processes to remove traces of their activities or to disable security applications.",
      "Spyware (Impact: +1): Spyware may kill processes that could expose its presence or prevent it from capturing sensitive data.",
      "Trojan (Impact: +1): Trojans frequently kill processes to disable defenses, stop forensic tools, or remove competing malware.",
      "Virus (Impact: +1): Some viruses kill processes that could help clean the infection, such as antivirus scans or system restoration tools.",
      "Worm (Impact: +1): Worms may kill processes that block their ability to propagate or that monitor network traffic."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Killing processes doesn’t directly provide persistence but can enable ongoing malicious activity.",
      "Stealth (Impact: 30% - Score: 60): Using taskkill.exe may not raise immediate suspicion, but targeting security or system processes can draw attention.",
      "Obfuscation (Impact: 10% - Score: 70): Malicious actors might obfuscate commands to make the termination less obvious or harder to trace.",
      "Host Noise (Impact: 15% - Score: 60): This action generates system activity that could be logged and detected by endpoint monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): Killing a process is a local operation and doesn’t generate network traffic on its own."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0030",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-2bc1681f-a4db-473e-a88e-68f71dd25801": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2bc1681f-a4db-473e-a88e-68f71dd25801",
    "name": "LOLBIN - pcalua.exe - Binary Execution",
    "description": "Executes a binary using pcalua.exe.\n",
    "functions": [],
    "caller": "fun_68f71dd25801_execute_pcalua()",
    "fields": [
      {
        "id": "bc8ce4ad-b230-45cb-b1ad-03f70e9c357f",
        "label": "Binary path",
        "placeholder": "C:\\example.exe",
        "description": "Path to the binary to execute (default: 'C:\\example.exe').",
        "value": "C:\\example.exe"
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
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might use pcalua.exe to run binaries that establish connections to a C2 server or download additional payloads.",
      "Ransomware (Impact: +1): Ransomware may execute encryption binaries using pcalua.exe to bypass restrictions and start their malicious process.",
      "Rootkit (Impact: +1): Rootkits could rely on pcalua.exe to launch binaries that hide files, manipulate the kernel, or disable security features.",
      "Spyware (Impact: +1): Spyware might execute binaries through pcalua.exe to begin data harvesting operations without drawing immediate attention.",
      "Trojan (Impact: +1): Trojans often use pcalua.exe to initiate payloads, establish persistence, or escalate privileges.",
      "Virus (Impact: +1): Certain viruses may use this method to spread their payload or trigger secondary infections.",
      "Worm (Impact: +1): Worms could execute binaries via pcalua.exe to propagate to new systems or run additional malicious modules."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Executing a binary through pcalua.exe can help establish or maintain a foothold by running the malware payload.",
      "Stealth (Impact: 30% - Score: 70): Using a legitimate system utility makes the activity appear less suspicious at first glance.",
      "Obfuscation (Impact: 10% - Score: 80): The binary or the command line may be obfuscated, making the malicious action harder to detect.",
      "Host Noise (Impact: 15% - Score: 50): This action generates local system activity that might be logged, but it’s relatively low-profile.",
      "Network Noise (Impact: 15% - Score: 10): The action itself doesn’t produce network traffic, though the executed binary might initiate outbound connections."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0031",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-2e3df80d-280c-408f-8e6f-ed5b75f4e4be": {
    "active": "yes",
    "platform": "windows",
    "reliability": "medium",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2e3df80d-280c-408f-8e6f-ed5b75f4e4be",
    "name": "LOLBIN - rundll32.exe - DLL Loading",
    "description": "Loads a DLL using rundll32.exe.\n",
    "functions": [],
    "caller": "fun_ed5b75f4e4be_load_dll_rundll32()",
    "fields": [
      {
        "id": "ecf91264-6e1e-47ac-af1f-fc8bebfd0e4b",
        "label": "DLL path",
        "placeholder": "C:\\example.dll",
        "description": "Path to the DLL file (default: 'C:\\example.dll').",
        "value": "C:\\example.dll"
      },
      {
        "id": "639d2386-8318-4cdb-90f8-d34cc5308809",
        "label": "Function name",
        "placeholder": "DllRegisterServer",
        "description": "Function to call within the DLL (default: 'DllRegisterServer').",
        "value": "DllRegisterServer"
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
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets might use rundll32.exe to load malicious DLLs that initiate C2 communications or execute bot-related commands.",
      "Ransomware (Impact: +1): Ransomware often loads encryption routines or utility functions from DLLs using rundll32.exe before encrypting files.",
      "Rootkit (Impact: +1): Rootkits commonly load hidden DLLs via rundll32.exe to gain deeper system access or conceal malicious activities.",
      "Spyware (Impact: +1): Spyware may rely on DLLs loaded through rundll32.exe to capture credentials, monitor activity, or exfiltrate sensitive data.",
      "Trojan (Impact: +1): Trojans frequently use rundll32.exe to invoke functions within malicious DLLs that establish persistence, escalate privileges, or fetch additional payloads.",
      "Virus (Impact: +1): Certain viruses leverage DLLs loaded by rundll32.exe to help them spread or evade detection.",
      "Worm (Impact: +1): Worms may use rundll32.exe to load DLLs that aid in propagation, network reconnaissance, or executing their payload on other hosts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Loading a DLL through rundll32.exe is often a component of maintaining long-term presence on a host.",
      "Stealth (Impact: 30% - Score: 70): Since rundll32.exe is a legitimate Windows utility, its usage may not immediately raise red flags.",
      "Obfuscation (Impact: 10% - Score: 80): The DLL’s function names or paths may be obfuscated, making it harder for defenders to identify malicious behavior.",
      "Host Noise (Impact: 15% - Score: 50): Loading a DLL produces moderate system activity that can be logged or detected by monitoring tools.",
      "Network Noise (Impact: 15% - Score: 10): This action itself doesn’t generate network traffic unless the loaded DLL initiates communication."
    ],
    "type": "lolbin",
    "id": "LOLBIN.W1.0032",
    "tags": [
      "lolbin",
      "windows",
      "python"
    ]
  },
  "C-b92b30aa-ca0b-4ef0-bf88-7e4733cd7269": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-b92b30aa-ca0b-4ef0-bf88-7e4733cd7269",
    "name": "Atomic - T1001 - Data Obfuscation via Steganography",
    "description": "Hides a secret text message inside an image using pixel manipulation.\n",
    "functions": [],
    "caller": "fun_7e4733cd7269_steganography()",
    "fields": [
      {
        "id": "36cc52ae-8e6c-41d9-848c-58d97ec58b41",
        "label": "Image path",
        "placeholder": "default.png",
        "description": "Path to the input image. Default is 'default.png'.",
        "value": "default.png"
      },
      {
        "id": "546bc173-4f35-4835-990d-ba9bf5f56326",
        "label": "Secret text",
        "placeholder": "default",
        "description": "The text to hide inside the image. Default is 'default'.",
        "value": "default"
      },
      {
        "id": "29b27e35-31cb-42fd-b0f1-974c8b5fde81",
        "label": "Output path",
        "placeholder": "output.png",
        "description": "Path to save the output image with hidden data. Default is 'output.png'.",
        "value": "output.png"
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
      "persistence": "20",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "10",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may hide secret messages inside images to exfiltrate data in a way that avoids detection by conventional methods.",
      "Trojan (Impact: +1): Some Trojans use steganography to embed hidden messages or data in images as a means to communicate with attackers or hide payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): This behavior does not establish persistence on its own but could be used in conjunction with other techniques to facilitate continued communication.",
      "Stealth (Impact: 30% - Score: 90): By hiding data in images, this method can evade detection by security software that scans only visible or expected data formats.",
      "Obfuscation (Impact: 10% - Score: 90): Pixel manipulation and steganography effectively obscure the hidden message, making it difficult to identify without specialized tools.",
      "Host Noise (Impact: 15% - Score: 10): The image manipulation occurs silently without generating noticeable system activity, making it harder to detect on the local machine.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the message remains embedded within the image file itself."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0001",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:Pillow"
    ]
  },
  "C-f4a8d486-0873-4a0d-a1c0-f827fe204ca0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-f4a8d486-0873-4a0d-a1c0-f827fe204ca0",
    "name": "Atomic - T1003 - OS Credential Dumping",
    "description": "Dumps Windows password hashes from the SAM database.\n",
    "functions": [],
    "caller": "fun_f827fe204ca0_dump_windows_hashes()",
    "fields": [
      {
        "id": "4f2541d4-55ed-4aef-aa98-a04cbda8c1bd",
        "label": "Output file",
        "placeholder": "windows_hashes.txt",
        "description": "Path to save the extracted hashes. Default is 'windows_hashes.txt'.",
        "value": "windows_hashes.txt"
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
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often dump Windows password hashes from the SAM database to gain access to system credentials and maintain persistent access.",
      "Spyware (Impact: +1): Spyware may dump password hashes to collect sensitive user data for future exfiltration or credential theft.",
      "Trojan (Impact: +1): Trojans frequently target the SAM database to steal credentials, often with the goal of escalating privileges or carrying out further attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Dumping password hashes can provide persistent access to the system, as the attacker can use these credentials to authenticate even after the system is rebooted.",
      "Stealth (Impact: 30% - Score: 90): The act of dumping password hashes is often stealthy, as it can be performed without triggering alerts in traditional security monitoring systems, especially if done by a rootkit.",
      "Obfuscation (Impact: 10% - Score: 80): The process may involve hiding the activity in system logs or using encryption to obfuscate the stolen hashes.",
      "Host Noise (Impact: 15% - Score: 70): Dumping password hashes generates activity on the local system but is typically not very noisy unless additional processes are involved.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as the hashes are usually extracted locally from the SAM database."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0002",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:pypykatz"
    ]
  },
  "C-af45d708-29da-497f-9bb5-bde9a24bd3f7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-af45d708-29da-497f-9bb5-bde9a24bd3f7",
    "name": "Atomic - T1005 -  Data from Local System",
    "description": "Searches for files in a given directory with a specific extension and required keyword in the filename.\n",
    "functions": [],
    "caller": "fun_bde9a24bd3f7_search_files()",
    "fields": [
      {
        "id": "b5bd0a13-72fc-4809-9e26-4333d08bcf47",
        "label": "Directory",
        "placeholder": "C:\\",
        "description": "The starting directory to search. Default is 'C:\\'.",
        "value": "C:\\"
      },
      {
        "id": "e994b430-7f73-41e2-b611-dbf7a0662593",
        "label": "Extension",
        "placeholder": "txt",
        "description": "The file extension to filter by. Default is 'txt'.",
        "value": "txt"
      },
      {
        "id": "64cd1810-6123-40ce-998e-33406a0634b7",
        "label": "Keyword",
        "placeholder": "default",
        "description": "Required keyword to match in filenames. Default is 'default'.",
        "value": "default"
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
      "persistence": "10",
      "stealth": "50",
      "obfuscation": "30",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Some Trojans search for specific files as part of their data exfiltration or malware execution process, looking for files containing sensitive information.",
      "Virus (Impact: +1): Some viruses search for files to infect with their payload or to replicate, often targeting specific file extensions or filenames that match certain criteria."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 10): Searching for files does not directly establish persistence, though it may be a step in a larger attack chain that can lead to persistence.",
      "Stealth (Impact: 30% - Score: 50): This behavior is moderately stealthy; searching for files could be noticed if actively monitored but might blend in with normal system operations.",
      "Obfuscation (Impact: 10% - Score: 30): The search criteria may be obfuscated in a way that hides its true intent, but the behavior itself is not highly obfuscated.",
      "Host Noise (Impact: 15% - Score: 40): Searching for files generates local system activity, potentially causing slight performance degradation depending on the number of files involved.",
      "Network Noise (Impact: 15% - Score: 0): This action does not produce any network traffic, as it is a local operation targeting files in a specific directory."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0003",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-3d1ee95b-48fb-49e9-bb29-44931e17be58": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3d1ee95b-48fb-49e9-bb29-44931e17be58",
    "name": "Atomic - T1006 - Direct Volume Access",
    "description": "Reads raw data directly from a logical volume and saves it to a file.\n",
    "functions": [],
    "caller": "fun_44931e17be58_read_volume()",
    "fields": [
      {
        "id": "23522e51-4ca2-4949-acac-895494909cf4",
        "label": "Volume",
        "placeholder": "\\\\.\\C:",
        "description": "The volume to read from. Default is '\\\\.\\C:'.",
        "value": "\\\\.\\C:"
      },
      {
        "id": "c3577970-0ae2-45ad-a685-c428b9804ee8",
        "label": "Output file",
        "placeholder": "volume_dump.bin",
        "description": "The file to save the raw volume data. Default is 'volume_dump.bin'.",
        "value": "volume_dump.bin"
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
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may read raw data from logical volumes to avoid detection by file-based scanning and gain access to hidden or system-critical files.",
      "Spyware (Impact: +1): Spyware might access raw data to collect sensitive information such as credentials, encryption keys, or proprietary data.",
      "Trojan (Impact: +1): Trojans could read raw data from storage volumes to exfiltrate sensitive information or modify files without triggering typical detection methods."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Reading raw data allows malware to extract critical information and potentially maintain access to important system files, aiding in persistence.",
      "Stealth (Impact: 30% - Score: 90): This action is highly stealthy, as it bypasses traditional file system monitoring, accessing data at a low level that’s difficult for security tools to detect.",
      "Obfuscation (Impact: 10% - Score: 80): Saving raw data to a file could involve encryption or obfuscation to further conceal the data's content and purpose.",
      "Host Noise (Impact: 15% - Score: 60): While the act of reading raw data creates some local system activity, it is not as noticeable as typical file access operations.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the data is read locally from the logical volume and saved to a file on the same system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0004",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-296d72a5-62d1-49f9-b520-58aa45e7b7d8": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-296d72a5-62d1-49f9-b520-58aa45e7b7d8",
    "name": "Atomic - T1007 - System Service Discovery",
    "description": "Gathers information about registered local system services via OS utility.\n",
    "functions": [],
    "caller": "fun_58aa45e7b7d8_get_services()",
    "fields": [
      {
        "id": "f1500b57-c5e7-4e6c-a99e-bc97ef27222f",
        "label": "Output file",
        "placeholder": "services_info.txt",
        "description": "The file to save the services information. Default is 'services_info.txt'.",
        "value": "services_info.txt"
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
      "persistence": "20",
      "stealth": "60",
      "obfuscation": "40",
      "hostnoise": "30",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may gather information about local services to identify vulnerable or interesting services to exploit or hide malicious processes.",
      "Spyware (Impact: +1): Spyware might gather service information to understand the system's configuration and exploit potential weaknesses for data exfiltration.",
      "Trojan (Impact: +1): Trojans may scan system services to detect any existing vulnerabilities or to prepare for further attacks, such as privilege escalation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering system service information doesn’t directly contribute to persistence but may help the malware plan its next steps.",
      "Stealth (Impact: 30% - Score: 60): The action is moderately stealthy, as querying services through an OS utility could be logged or detected if the system is being actively monitored.",
      "Obfuscation (Impact: 10% - Score: 40): While not inherently obfuscated, the information gathered may be used to craft further stealthy actions or exploits.",
      "Host Noise (Impact: 15% - Score: 30): This behavior causes minimal noise on the host system, as querying system services does not cause significant changes or high resource usage.",
      "Network Noise (Impact: 15% - Score: 0): This action generates no network traffic, as it solely involves local system information gathering."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0005",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-0cd6b043-af3b-48ee-b681-905436438106": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-0cd6b043-af3b-48ee-b681-905436438106",
    "name": "Atomic - T1010 - Application Window Discovery",
    "description": "Retrieves a list of open application windows on the local system.\n",
    "functions": [],
    "caller": "fun_905436438106_list_open_windows()",
    "fields": [
      {
        "id": "058dd78e-0669-47ff-a6ae-aa8fa47ca730",
        "label": "Output file",
        "placeholder": "open_windows.txt",
        "description": "The file to save the open windows information. Default is 'open_windows.txt'.",
        "value": "open_windows.txt"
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
      "persistence": "10",
      "stealth": "70",
      "obfuscation": "50",
      "hostnoise": "30",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may track open application windows to monitor user activities or capture sensitive information displayed in the windows.",
      "Trojan (Impact: +1): Trojans may retrieve window information as part of a broader reconnaissance activity to learn more about the target system and its state."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 10): Retrieving open window information does not establish persistence but may be part of a larger data collection strategy.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as it can be difficult to detect, but some monitoring tools might log it if actively watching for system calls.",
      "Obfuscation (Impact: 10% - Score: 50): The action may involve some obfuscation, such as retrieving only certain types of windows or using indirect methods to collect the data.",
      "Host Noise (Impact: 15% - Score: 30): This activity generates minimal system noise but could potentially be noticed if other suspicious behaviors are detected alongside it.",
      "Network Noise (Impact: 15% - Score: 0): This action does not generate any network traffic, as it is performed entirely on the local system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0006",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-07b8cceb-a627-43f0-956d-656f7e9a6adb": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-07b8cceb-a627-43f0-956d-656f7e9a6adb",
    "name": "Atomic - T1012 - Query Registry",
    "description": "Gathers information about the system, configuration, and installed software from the Windows Registry.\n",
    "functions": [],
    "caller": "fun_656f7e9a6adb_get_registry_info()",
    "fields": [
      {
        "id": "88e5308f-57e4-4f68-a58d-46bceeca407e",
        "label": "Output file",
        "placeholder": "registry_info.txt",
        "description": "The file to save the registry information. Default is 'registry_info.txt'.",
        "value": "registry_info.txt"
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
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often gather system information from the Registry to gain insights into the system's configuration and identify potential targets for further exploitation.",
      "Spyware (Impact: +1): Spyware may query the Windows Registry to collect detailed information about installed software and system settings, which can help in tracking user activity or stealing sensitive data.",
      "Trojan (Impact: +1): Trojans may gather Registry information to identify potential vulnerabilities or to configure themselves to blend in with legitimate system operations."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): While gathering Registry information does not directly establish persistence, it can be used to assist in planning further attacks that may lead to persistence.",
      "Stealth (Impact: 30% - Score: 80): This activity is highly stealthy as querying the Registry is a normal system operation and is less likely to trigger alerts unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 70): The data gathered from the Registry might be used to craft a more stealthy attack, including hiding malware or avoiding detection by modifying system settings.",
      "Host Noise (Impact: 15% - Score: 40): This action generates minimal local activity, as querying the Registry does not typically cause visible system changes or significant resource consumption.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic since it only involves local system information gathering."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0007",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-9a7156cd-4d43-4a03-b08a-af917b919282": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-9a7156cd-4d43-4a03-b08a-af917b919282",
    "name": "Atomic - T1014 - Rootkit",
    "description": "Hides a file by setting it as hidden and then executes it.\n",
    "functions": [],
    "caller": "fun_af917b919282_hide_and_execute()",
    "fields": [
      {
        "id": "f41b20a6-1392-4e65-9164-58dd770076a6",
        "label": "File path",
        "placeholder": "C:\\path\\to\\file.exe",
        "description": "The path to the file to hide and execute. Default is 'C:\\path\\to\\file.exe'.",
        "value": "C:\\path\\to\\file.exe"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often hide files to maintain stealth and prevent detection by users or security tools, then execute them to carry out malicious actions.",
      "Spyware (Impact: +1): Spyware may hide files to exfiltrate data or run hidden processes without user awareness, making it difficult to detect and remove.",
      "Trojan (Impact: +1): Trojans can hide files and execute them to perform further malicious actions, often involving payloads or exploit tools.",
      "Virus (Impact: +1): Some viruses hide their files to avoid detection, ensuring they execute each time the system is booted or a certain trigger occurs.",
      "Worm (Impact: +1): Worms may also hide files on infected systems to propagate more stealthily across networks while running their malicious routines."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Hiding a file helps ensure the file is not easily detected, which can facilitate continued malicious activity and execution even after a system reboot.",
      "Stealth (Impact: 30% - Score: 90): The file being hidden and executed in the background makes this behavior highly stealthy, allowing the malware to operate undetected by most security software.",
      "Obfuscation (Impact: 10% - Score: 80): The act of hiding the file and executing it covertly increases obfuscation, making it harder for analysts or users to notice the malicious file.",
      "Host Noise (Impact: 15% - Score: 50): While the file is hidden, executing it will generate some local activity, such as process creation or file access, but it remains relatively low-profile.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not produce any network traffic, as the file is being executed locally on the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0008",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:win32api",
      "exl:win32con"
    ]
  },
  "C-f83cbe73-b08e-4160-ad3f-8c54bddc0209": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-f83cbe73-b08e-4160-ad3f-8c54bddc0209",
    "name": "Atomic - T1016 - System Network Configuration Discovery",
    "description": "Gathers details about the network configuration and settings, including IP and MAC addresses.\n",
    "functions": [],
    "caller": "fun_8c54bddc0209_get_network_info()",
    "fields": [
      {
        "id": "6a59f241-504e-44bc-9d58-b28af320106a",
        "label": "Output file",
        "placeholder": "network_info.txt",
        "description": "The file to save the network information. Default is 'network_info.txt'.",
        "value": "network_info.txt"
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
      "stealth": "70",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "10"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may gather network configuration information to help identify vulnerable systems, establish communication, and hide their presence.",
      "Spyware (Impact: +1): Spyware often collects network configuration details to identify and track the victim's network environment for data exfiltration or surveillance.",
      "Trojan (Impact: +1): Trojans might gather network information to enable lateral movement or to tailor their attack based on the system's network environment.",
      "Worm (Impact: +1): Worms may gather network details to identify potential targets on the same network and propagate more effectively."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering network configuration information does not directly establish persistence but can assist in planning further steps for continued exploitation.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as querying network information is a typical system operation, which can blend in with normal network activity.",
      "Obfuscation (Impact: 10% - Score: 50): The action may involve some obfuscation techniques, such as disguising network data retrieval or using the collected information for indirect purposes.",
      "Host Noise (Impact: 15% - Score: 40): This activity generates minor noise locally, especially if multiple network configuration details are queried, but is typically not disruptive.",
      "Network Noise (Impact: 15% - Score: 10): This behavior produces minimal network traffic, as it is mainly focused on gathering local network configuration details."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0009",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-f4379a85-25e5-4306-8411-2eb59cf2ce84": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-f4379a85-25e5-4306-8411-2eb59cf2ce84",
    "name": "Atomic - T1018 - Remote System Discovery",
    "description": "Retrieves a list of other systems on the network by IP address and hostname.\n",
    "functions": [],
    "caller": "fun_2eb59cf2ce84_list_network_systems()",
    "fields": [
      {
        "id": "4e0d48a0-76dc-4692-89f9-a8099547dda4",
        "label": "Output file",
        "placeholder": "network_systems.txt",
        "description": "The file to save the network systems listing. Default is 'network_systems.txt'.",
        "value": "network_systems.txt"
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
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often perform network scans to discover other systems for further exploitation or communication with a command-and-control (C2) server.",
      "Spyware (Impact: +1): Spyware may map the network to identify other devices of interest for monitoring or data exfiltration.",
      "Trojan (Impact: +1): Trojans might scan the network to identify other vulnerable systems for lateral movement or data collection.",
      "Worm (Impact: +1): Worms rely on discovering other systems on the same network to propagate and infect additional devices."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Retrieving a list of systems on the network does not establish persistence but could be a precursor to further attacks or lateral movement.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy, as it may not raise immediate suspicion but can be detected if network scanning is actively monitored.",
      "Obfuscation (Impact: 10% - Score: 60): The retrieval of network information could be obfuscated by disguising the activity as normal network traffic or using indirect methods to scan the network.",
      "Host Noise (Impact: 15% - Score: 50): This behavior generates some local system activity, as the system is querying network information, but it does not cause significant disruption.",
      "Network Noise (Impact: 15% - Score: 80): Network scans to retrieve a list of systems can create noticeable traffic, especially if large-scale scanning or port scanning is involved."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0010",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-fad81cb3-936d-4840-a0ff-b4020be63b21": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-fad81cb3-936d-4840-a0ff-b4020be63b21",
    "name": "Atomic - T1020 - Automated Exfiltration",
    "description": "Drops a file on the local system and then exfiltrates it via HTTP PUT.\n",
    "functions": [],
    "caller": "fun_b4020be63b21_drop_and_exfiltrate()",
    "fields": [
      {
        "id": "e2b66c25-932c-4915-9f5b-f2e5901c3246",
        "label": "File path",
        "placeholder": "C:\\temp\\dropped_file.txt",
        "description": "The local file path to create and exfiltrate. Default is 'C:\\temp\\dropped_file.txt'.",
        "value": "C:\\temp\\dropped_file.txt"
      },
      {
        "id": "ea425170-1798-446d-a6a6-1d050d566314",
        "label": "Endpoint",
        "placeholder": "http://example.com/upload",
        "description": "The HTTP endpoint to exfiltrate the file to. Default is 'http://example.com/upload'.",
        "value": "http://example.com/upload"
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
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may drop files to store data or payloads locally and exfiltrate them using HTTP PUT to avoid detection or to send sensitive information to the attacker.",
      "Spyware (Impact: +1): Spyware may drop files on the system to collect data (such as logs or credentials) and then exfiltrate them to an attacker via HTTP PUT.",
      "Trojan (Impact: +1): Trojans often drop malicious payloads or stolen files onto the system, then use HTTP PUT requests to send the data to a command-and-control (C2) server.",
      "Worm (Impact: +1): Worms may drop files containing malicious code and exfiltrate them to spread or infect other systems through HTTP PUT requests."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Dropping a file can establish persistence, allowing the attacker to retain data for later exfiltration or continued exploitation of the system.",
      "Stealth (Impact: 30% - Score: 80): The exfiltration via HTTP PUT can be stealthy, especially if disguised within legitimate-looking web traffic or encrypted for further concealment.",
      "Obfuscation (Impact: 10% - Score: 70): The dropped file or exfiltrated data may be obfuscated or encoded, reducing the chance of detection by monitoring tools that look for known file signatures or patterns.",
      "Host Noise (Impact: 15% - Score: 60): Dropping a file causes local system activity, such as file creation, which can be logged by monitoring software, but this is typically not highly noisy unless coupled with other malicious behaviors.",
      "Network Noise (Impact: 15% - Score: 90): Exfiltrating the file via HTTP PUT creates noticeable outbound network traffic, which may be flagged by network intrusion detection systems (IDS) or firewalls if not properly obfuscated."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0011",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-6a90c8dc-b2eb-4cbd-a431-0577f962a6be": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6a90c8dc-b2eb-4cbd-a431-0577f962a6be",
    "name": "Atomic - T1021 - Remote Services",
    "description": "Logs into a remote computer using Remote Desktop Protocol (RDP).\n",
    "functions": [],
    "caller": "fun_0577f962a6be_rdp_login()",
    "fields": [
      {
        "id": "64dbc8e0-f11b-459b-9f27-9683c60c40cc",
        "label": "Host",
        "placeholder": "192.168.1.1",
        "description": "The IP address or hostname of the remote system. Default is '192.168.1.1'.",
        "value": "192.168.1.1"
      },
      {
        "id": "a4fc0e4a-042c-4cc8-a6f1-dae4c31bc8f7",
        "label": "Username",
        "placeholder": "Administrator",
        "description": "The username for RDP login. Default is 'Administrator'.",
        "value": "Administrator"
      },
      {
        "id": "9907154a-5d7b-4e46-8493-06287c50240f",
        "label": "Password",
        "placeholder": "password",
        "description": "The password for RDP login. Default is 'password'.",
        "value": "password"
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
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "60",
      "obfuscation": "40",
      "hostnoise": "70",
      "networknoise": "90"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware may use RDP to gain access to remote systems and deploy ransomware payloads, especially when exploiting weak RDP credentials.",
      "Trojan (Impact: +1): Trojans often use RDP to remotely control infected systems, enabling the attacker to manipulate the system or install additional malware."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using RDP for remote access allows attackers to establish long-term control over the system, especially if they maintain valid login credentials.",
      "Stealth (Impact: 30% - Score: 60): RDP can be stealthy if the connection is not immediately obvious, but it can be detected by monitoring RDP connections or analyzing login patterns.",
      "Obfuscation (Impact: 10% - Score: 40): RDP connections are typically not obfuscated, and any evasion techniques might involve disguising the RDP session or using encryption to mask it from monitoring tools.",
      "Host Noise (Impact: 15% - Score: 70): RDP usage generates local system activity, including changes in the system's display and user inputs, which can be noticeable if the session is actively monitored.",
      "Network Noise (Impact: 15% - Score: 90): RDP creates high network traffic, especially during active sessions, which can be easily detected by network intrusion detection systems (IDS) or firewalls if not properly concealed."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0012",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-68912b9a-d50d-44a0-83fa-d8f7c32bc1a8": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-68912b9a-d50d-44a0-83fa-d8f7c32bc1a8",
    "name": "Atomic - T1025 - Data from Removable Media",
    "description": "Searches connected removable media for files of interest based on extension and keyword.\n",
    "functions": [],
    "caller": "fun_d8f7c32bc1a8_search_removable_media()",
    "fields": [
      {
        "id": "968267d9-cf85-42b4-952d-c9c22a1d74b4",
        "label": "Extension",
        "placeholder": "txt",
        "description": "The file extension to filter by. Default is 'txt'.",
        "value": "txt"
      },
      {
        "id": "ae5e5d14-4e19-4606-914c-d4fed2b493b2",
        "label": "Keyword",
        "placeholder": "default",
        "description": "The keyword to match in filenames. Default is 'default'.",
        "value": "default"
      },
      {
        "id": "6b0d66f6-de14-49eb-a184-77dcca647dd1",
        "label": "Output file",
        "placeholder": "removable_media_files.txt",
        "description": "The file to save the found files list. Default is 'removable_media_files.txt'.",
        "value": "removable_media_files.txt"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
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
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware may search for specific files on removable media to encrypt or exfiltrate sensitive data.",
      "Spyware (Impact: +1): Spyware could search for files on connected removable media to locate specific data for exfiltration, such as documents or credentials.",
      "Trojan (Impact: +1): Trojans may use this behavior to locate and exfiltrate valuable files from external drives or to infect removable media with malicious payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Searching removable media does not directly establish persistence but may be part of an attack strategy, such as data exfiltration or infection.",
      "Stealth (Impact: 30% - Score: 70): Searching external media is moderately stealthy, as the activity can be unnoticed unless specifically monitored, especially if the media is plugged in during the attack.",
      "Obfuscation (Impact: 10% - Score: 50): The search can be obfuscated, depending on the file types and keywords, or disguised as a legitimate system operation on external drives.",
      "Host Noise (Impact: 15% - Score: 40): Searching through connected media generates some system activity, such as file reads, but is generally not noisy unless large numbers of files are involved.",
      "Network Noise (Impact: 15% - Score: 0): This action does not create any network traffic, as it only involves local scanning of the connected removable media."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0013",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:win32api"
    ]
  },
  "C-9838ef3a-210d-40b9-8f2f-fd69ddd0db46": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9838ef3a-210d-40b9-8f2f-fd69ddd0db46",
    "name": "Atomic - T1027 - Obfuscated Files or Information",
    "description": "Decodes a Base64-encoded PowerShell script, writes it to a file, and executes it.\n",
    "functions": [],
    "caller": "fun_fd69ddd0db46_decode_and_execute_powershell()",
    "fields": [
      {
        "id": "9e5ad720-e2f8-44a2-b367-2cb7cb8f170c",
        "label": "Encoded powershell script (base64)",
        "placeholder": "ZWNobyAnSGVsbG8gd29ybGQn",
        "description": "The Base64-encoded PowerShell script. Default is 'ZWNobyAnSGVsbG8gd29ybGQn'.",
        "value": "ZWNobyAnSGVsbG8gd29ybGQn"
      },
      {
        "id": "7bf9bf73-ecdb-4c69-899e-37a6387a0d5d",
        "label": "Script name",
        "placeholder": "script.ps1",
        "description": "The name of the PowerShell script file. Default is 'script.ps1'.",
        "value": "script.ps1"
      },
      {
        "id": "c3a2fdf6-c8ae-4c99-814e-1ab75d51f0bd",
        "label": "Location",
        "placeholder": "C:\\temp\\",
        "description": "The location to drop the PowerShell script. Default is 'C:\\temp\\'.",
        "value": "C:\\temp\\"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may use Base64-encoded PowerShell scripts to avoid detection while exfiltrating data or performing other malicious activities.",
      "Trojan (Impact: +1): Trojans often rely on PowerShell scripts to download and execute additional payloads or to interact with the system remotely.",
      "Virus (Impact: +1): Some viruses use Base64 encoding to evade detection, decodes it at runtime, and then executes PowerShell scripts to execute malicious code.",
      "Worm (Impact: +1): Worms may use this method to spread or infect other systems while hiding the malicious payload inside encoded scripts."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Writing and executing the script may allow the malware to establish persistence on the system by automating tasks or continuing to execute after reboots.",
      "Stealth (Impact: 30% - Score: 90): Base64 encoding hides the true nature of the payload, making it harder to detect with traditional signature-based detection methods.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding obfuscates the script, reducing the chances of detection, and the use of PowerShell allows execution in a relatively benign process.",
      "Host Noise (Impact: 15% - Score: 50): Executing the decoded script generates local system activity, which could be noticed if actively monitored, but may not be very noisy otherwise.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the process is executed locally without direct interaction with external systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0014",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-cb1e7d5d-88f0-4c61-8e6e-06771aa323c9": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-cb1e7d5d-88f0-4c61-8e6e-06771aa323c9",
    "name": "Atomic - T1030 - Data Transfer Size Limits",
    "description": "Sends a file via HTTP GET request in small chunks.\n",
    "functions": [],
    "caller": "fun_06771aa323c9_send_file_chunks()",
    "fields": [
      {
        "id": "48213306-42e6-4d52-b1f7-c7aab087f6d7",
        "label": "File path",
        "placeholder": "C:\\temp\\file.txt",
        "description": "The path of the file to send. Default is 'C:\\temp\\file.txt'.",
        "value": "C:\\temp\\file.txt"
      },
      {
        "id": "86bf1346-140f-4e73-886f-62aa9ed5d6c5",
        "label": "Endpoint",
        "placeholder": "http://example.com/upload",
        "description": "The HTTP endpoint to send the file to. Default is 'http://example.com/upload'.",
        "value": "http://example.com/upload"
      },
      {
        "id": "237dafd1-83c0-4163-9e9e-e5097acec232",
        "label": "Chenk size",
        "placeholder": "1024",
        "description": "The size of each chunk in bytes. Default is '1024'.",
        "value": "1024"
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
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use HTTP GET requests to exfiltrate data in chunks, often to evade detection or bypass size limitations on individual requests.",
      "Spyware (Impact: +1): Spyware could use this method to exfiltrate sensitive information in small pieces, avoiding detection by monitoring systems that track large file transfers.",
      "Trojan (Impact: +1): Trojans may send data over HTTP in small chunks to avoid triggering alarms from network monitoring systems and exfiltrate stolen data.",
      "Worm (Impact: +1): Worms can use chunked HTTP GET requests to send stolen files or payloads to a remote server while avoiding detection by security systems that monitor larger transmissions."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Sending files in small chunks doesn’t directly establish persistence but may aid in long-term data exfiltration or ongoing communication with the attacker.",
      "Stealth (Impact: 30% - Score: 80): Sending data in chunks helps to evade detection, as the traffic appears normal and does not generate large, suspicious network packets.",
      "Obfuscation (Impact: 10% - Score: 80): The file is split into smaller pieces, which obfuscates the transfer and makes it harder for signature-based detection systems to identify it.",
      "Host Noise (Impact: 15% - Score: 50): This activity generates local file read and write operations, but it is relatively low-profile compared to more invasive behaviors.",
      "Network Noise (Impact: 15% - Score: 90): Transmitting a file in small chunks over HTTP GET requests produces noticeable network traffic, especially if the chunks are frequent or involve large amounts of data."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0015",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-d72155af-4d72-44c6-9730-f4ce9b8fc397": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-d72155af-4d72-44c6-9730-f4ce9b8fc397",
    "name": "Atomic - T1033 - System User Discovery",
    "description": "Identifies the primary user by retrieving system information and saves the output to a file.\n",
    "functions": [],
    "caller": "fun_f4ce9b8fc397_identify_user()",
    "fields": [
      {
        "id": "66c7aca9-71c1-4ae3-8fff-541da9b2aba3",
        "label": "Output file",
        "placeholder": "user_info.txt",
        "description": "The file to save the user information. Default is 'user_info.txt'.",
        "value": "user_info.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware often retrieves system information, such as the primary user, to help track activities, personalize attacks, or exfiltrate sensitive data.",
      "Trojan (Impact: +1): Trojans may collect system details to identify the primary user for targeting, further exploitation, or preparing payloads for specific users."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering system information doesn’t establish persistence, but the data could be used for further attacks or ongoing exploitation.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy as it involves querying system data, which is a typical operation that may go unnoticed by security tools unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 60): The activity may be obfuscated if combined with other behaviors or if the saved file is encoded or stored in a less noticeable location.",
      "Host Noise (Impact: 15% - Score: 40): Gathering system information generates local system activity, such as reading registry values or querying system data, but the noise is typically low.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it operates solely on the local system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0016",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-40b5ff66-3fb3-4a13-9465-89b658e258f0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-40b5ff66-3fb3-4a13-9465-89b658e258f0",
    "name": "Atomic - T1036 - Masquerading",
    "description": "Moves cmd.exe to a specified directory and executes a given command from there.\n",
    "functions": [],
    "caller": "fun_89b658e258f0_move_and_run_cmd()",
    "fields": [
      {
        "id": "ec0ab457-5bd5-4c90-8848-b88e5e073978",
        "label": "Target directory",
        "placeholder": "C:\\temp",
        "description": "The directory to move cmd.exe to. Default is 'C:\\temp'.",
        "value": "C:\\temp"
      },
      {
        "id": "d02d4b9d-f995-435c-839e-61a933687e27",
        "label": "Command",
        "placeholder": "whoami",
        "description": "The command to execute from the new location. Default is 'whoami'.",
        "value": "whoami"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may move cmd.exe to a different location to execute commands without raising suspicion, evading detection by security tools that monitor standard paths.",
      "Trojan (Impact: +1): Trojans may move cmd.exe to perform commands or payloads, enabling them to run malicious operations with higher privileges or stealth.",
      "Virus (Impact: +1): Some viruses modify or relocate system utilities like cmd.exe to execute malicious code without detection or to propagate across the system.",
      "Worm (Impact: +1): Worms could exploit this behavior to gain control over the system, executing commands from hidden locations to avoid detection and spread across the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Moving cmd.exe to a different location and executing commands can help maintain persistence by enabling continuous access or evading detection tools that focus on default system paths.",
      "Stealth (Impact: 30% - Score: 80): Moving cmd.exe makes this action stealthy by bypassing security tools that expect cmd.exe to reside in its default location.",
      "Obfuscation (Impact: 10% - Score: 90): Relocating cmd.exe and executing commands from an uncommon directory provides high obfuscation, making it harder for traditional file integrity monitoring or antivirus tools to detect the malicious activity.",
      "Host Noise (Impact: 15% - Score: 70): Moving cmd.exe generates local system activity, including file movement and process creation, which can raise suspicion if system activities are monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic as it is entirely local to the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0017",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-72e69eec-c04a-4b1c-a3c0-7564ca9dc008": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-72e69eec-c04a-4b1c-a3c0-7564ca9dc008",
    "name": "Atomic - T1037 - Boot or Logon Initialization Scripts",
    "description": "Sets a Windows logon script to be executed at user logon.\n",
    "functions": [],
    "caller": "fun_7564ca9dc008_set_logon_script()",
    "fields": [
      {
        "id": "6250ac15-e321-4c90-a5c5-4e0db2d96e47",
        "label": "Script path",
        "placeholder": "C:\\path\\to\\script.bat",
        "description": "The path to the script to be executed at logon. Default is 'C:\\path\\to\\script.bat'.",
        "value": "C:\\path\\to\\script.bat"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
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
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware may set a logon script to ensure that it executes every time the user logs in, maintaining persistent access to the system.",
      "Rootkit (Impact: +1): Rootkits can set a logon script to ensure their malicious code runs automatically when a user logs on, allowing for continued operation without manual intervention.",
      "Spyware (Impact: +1): Spyware might set a logon script to run every time the user logs in, enabling the attacker to maintain access or continuously exfiltrate data.",
      "Trojan (Impact: +1): Trojans may modify logon scripts to execute payloads, establish remote access, or carry out further malicious actions at login.",
      "Virus (Impact: +1): Some viruses may use logon scripts to propagate or maintain infection across user sessions.",
      "Worm (Impact: +1): Worms often leverage logon scripts to spread across networks or systems, ensuring they execute on each new login."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Setting a logon script ensures that the malware is executed automatically whenever the user logs in, maintaining persistence even if the system is rebooted.",
      "Stealth (Impact: 30% - Score: 80): This method is moderately stealthy, as the logon script runs without user interaction, but it could be detected if security monitoring tools are actively looking for unusual logon scripts.",
      "Obfuscation (Impact: 10% - Score: 70): The logon script may be obfuscated, such as by using encoded commands or hiding the script in less visible locations, making detection harder.",
      "Host Noise (Impact: 15% - Score: 60): This action generates local system activity every time the user logs on, such as running the script and potentially creating new processes, though it may be subtle.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not create network traffic, as the script execution is purely local."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0018",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-a8a7adde-46d2-4204-9afa-6cb41d42504c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-a8a7adde-46d2-4204-9afa-6cb41d42504c",
    "name": "Atomic - T1039 - Data from Network Shared Drive",
    "description": "Searches network shares on a target computer for files of interest based on extension and keyword.\n",
    "functions": [],
    "caller": "fun_6cb41d42504c_search_network_shares()",
    "fields": [
      {
        "id": "abb8370f-05f8-40c1-821c-3ea15b6fa394",
        "label": "Target host",
        "placeholder": "localhost",
        "description": "The target computer to search. Default is 'localhost'.",
        "value": "localhost"
      },
      {
        "id": "357cd79f-9223-4b24-9ea6-8d7ad8a78bc8",
        "label": "Extension",
        "placeholder": "txt",
        "description": "The file extension to filter by. Default is 'txt'.",
        "value": "txt"
      },
      {
        "id": "d43af1d3-9cd2-48af-9941-9245cdd24dfb",
        "label": "Keyword",
        "placeholder": "default",
        "description": "The keyword to match in filenames. Default is 'default'.",
        "value": "default"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "0",
      "ransomware": "1",
      "rootkit": "0",
      "spyware": "1",
      "trojen": "1",
      "virus": "0",
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware may search network shares to find and encrypt files of interest, such as documents, databases, or other valuable data.",
      "Spyware (Impact: +1): Spyware could search network shares to find and exfiltrate specific files that contain sensitive data like credentials, personal information, or intellectual property.",
      "Trojan (Impact: +1): Trojans might search network shares to locate files for further exploitation, such as copying, modifying, or sending them to an attacker.",
      "Worm (Impact: +1): Worms often search for files on network shares to spread their payload or to locate and infect other systems on the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Searching network shares does not establish persistence directly but is often part of a larger strategy to locate files for exfiltration or malware propagation.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as it could be difficult to detect unless there is active monitoring of network activity or file access.",
      "Obfuscation (Impact: 10% - Score: 60): The search for files might involve obfuscation techniques, such as searching for files with specific extensions or keywords that aren’t immediately obvious.",
      "Host Noise (Impact: 15% - Score: 50): Searching network shares creates activity on the host system, such as file access and possible network traffic, though it is generally not highly noisy unless coupled with other suspicious behaviors.",
      "Network Noise (Impact: 15% - Score: 80): Searching network shares generates substantial network traffic, especially if files are being transferred or large numbers of shares are being scanned, which can be detected by network security tools."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0019",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-70ff0d0b-7566-463f-ba56-46eccded0acd": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "network",
    "uuid": "C-70ff0d0b-7566-463f-ba56-46eccded0acd",
    "name": "Atomic - T1040 - Network Sniffing",
    "description": "Captures network traffic based on the specified type (HTTP, FTP, or DNS).\n",
    "functions": [],
    "caller": "fun_46eccded0acd_sniff_network()",
    "fields": [
      {
        "id": "42354d49-e60c-477b-aae0-4c8e8e894bed",
        "label": "Traffic type",
        "placeholder": "http",
        "description": "Type of traffic to sniff ('http', 'ftp', or 'dns'). Default is 'http'.",
        "value": "http"
      },
      {
        "id": "0c27a349-2c6a-4302-a3c0-4ae44640ff11",
        "label": "Output file",
        "placeholder": "network_traffic.txt",
        "description": " The file to save the captured network traffic. Default is 'network_traffic.txt'.",
        "value": "network_traffic.txt"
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
      "persistence": "40",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "20",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may capture network traffic to monitor for commands, exfiltrate data, or capture sensitive information transmitted over protocols like HTTP, FTP, or DNS.",
      "Spyware (Impact: +1): Spyware may capture specific network traffic, such as HTTP, FTP, or DNS, to track user activity or collect login credentials or other sensitive data.",
      "Trojan (Impact: +1): Trojans may capture network traffic to intercept communications, gather data such as login credentials, or relay information back to the attacker."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Capturing network traffic itself doesn’t establish persistence but may be part of a broader strategy for ongoing surveillance or data exfiltration.",
      "Stealth (Impact: 30% - Score: 90): This behavior is highly stealthy, especially if it is done passively in the background. Capturing traffic without alerting security systems or users makes it difficult to detect.",
      "Obfuscation (Impact: 10% - Score: 80): The captured data could be obfuscated or encrypted to prevent detection or make the traffic analysis harder to interpret, making the activity more difficult to identify.",
      "Host Noise (Impact: 15% - Score: 20): The local system generates minimal noise when capturing network traffic unless other significant actions are being taken, such as decoding or processing the data.",
      "Network Noise (Impact: 15% - Score: 90): This action creates noticeable network traffic, especially when capturing large volumes of data or monitoring multiple types of network traffic, which could be detected by intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0020",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:scapy"
    ]
  },
  "C-bc8fb6fd-9a4b-4207-8191-190de352eaff": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-bc8fb6fd-9a4b-4207-8191-190de352eaff",
    "name": "Atomic - T1041 - Exfiltration Over C2 Channel",
    "description": "Sends a file to a specified HTTP endpoint using POST request.\n",
    "functions": [],
    "caller": "fun_190de352eaff_send_file()",
    "fields": [
      {
        "id": "83f93c74-4c9b-44d7-b822-2cfbe0b60d28",
        "label": "File path",
        "placeholder": "C:\\temp\\file.txt",
        "description": "The path of the file to send. Default is 'C:\\temp\\file.txt'.",
        "value": "C:\\temp\\file.txt"
      },
      {
        "id": "0a1a79f1-1433-4ced-813c-a2945cdf2f12",
        "label": "Endpoint",
        "placeholder": "http://example.com/upload",
        "description": "The HTTP endpoint to send the file to. Default is 'http://example.com/upload'.",
        "value": "http://example.com/upload"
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
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use HTTP POST requests to exfiltrate stolen data or to upload files, such as payloads or command responses, to a remote command-and-control (C2) server.",
      "Spyware (Impact: +1): Spyware may use POST requests to exfiltrate sensitive data, such as documents or credentials, to a remote server for later use.",
      "Trojan (Impact: +1): Trojans often rely on POST requests to send stolen files or data back to the attacker, hiding the exfiltration in normal HTTP traffic.",
      "Worm (Impact: +1): Worms may upload files to external servers via HTTP POST requests as part of their data exfiltration or propagation process."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Sending files via HTTP POST doesn't directly establish persistence but may be part of a larger exfiltration or attack strategy to maintain ongoing access.",
      "Stealth (Impact: 30% - Score: 80): The use of HTTP POST requests to send files can be stealthy, especially when disguised as legitimate web traffic or encrypted to avoid detection by security tools.",
      "Obfuscation (Impact: 10% - Score: 80): The file content may be obfuscated (e.g., compressed or encrypted) before being sent, making it harder for detection tools to identify the exfiltrated data.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates local system activity, such as file access and HTTP traffic generation, but is relatively low-profile unless associated with larger malicious operations.",
      "Network Noise (Impact: 15% - Score: 90): Sending files over HTTP POST generates significant network traffic, particularly if large files are being exfiltrated, and may be flagged by network monitoring tools or firewalls."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0021",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-716756bd-c72e-45a7-9b31-52c03a4bef1a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-716756bd-c72e-45a7-9b31-52c03a4bef1a",
    "name": "Atomic - T1046 - Network Service Discovery",
    "description": "Scans a remote host for open ports within a given range.\n",
    "functions": [],
    "caller": "fun_52c03a4bef1a_scan_ports()",
    "fields": [
      {
        "id": "9db934e7-90cf-44e9-a899-c4aeb5c6b972",
        "label": "Target host",
        "placeholder": "127.0.0.1",
        "description": "The IP address or hostname of the target system. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "02869a3f-2f8a-40a4-839d-04fbf1c82f0b",
        "label": "Ports",
        "placeholder": "20-100",
        "description": "The range of ports to scan, formatted as 'start-end'. Default is '20-100'.",
        "value": "20-100"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "20",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "80",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often scan for open ports on remote hosts to find vulnerabilities, enabling the botnet to recruit new systems or spread across a network.",
      "Trojan (Impact: +1): Trojans may scan remote hosts for open ports to exploit vulnerabilities or to create a communication channel with other infected systems.",
      "Worm (Impact: +1): Worms frequently scan for open ports to propagate and exploit other vulnerable systems, leveraging the open ports to infect them."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Scanning for open ports doesn’t establish persistence but may contribute to the identification of targets for later exploitation or infection.",
      "Stealth (Impact: 30% - Score: 60): Port scanning is moderately stealthy, as it can be detected by intrusion detection systems (IDS) or network monitoring if actively watched for abnormal behavior.",
      "Obfuscation (Impact: 10% - Score: 70): The scanning process may be obfuscated by using randomized port scanning methods or stealthy techniques like slow scans to avoid detection.",
      "Host Noise (Impact: 15% - Score: 80): Port scanning generates significant local system activity, such as network traffic and resource utilization, which can easily be detected if monitoring is in place.",
      "Network Noise (Impact: 15% - Score: 90): Port scanning generates a substantial amount of network traffic, especially if scanning a large range of ports or multiple remote hosts, which makes it highly noticeable in a network environment."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0022",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-669d7b9d-a0ba-4502-8110-c44881ae951a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-669d7b9d-a0ba-4502-8110-c44881ae951a",
    "name": "Atomic - T1047 - Windows Management Instrumentation",
    "description": "Executes a command using Windows Management Instrumentation (WMI).\n",
    "functions": [],
    "caller": "fun_c44881ae951a_execute_wmi()",
    "fields": [
      {
        "id": "048c1b0a-663f-46d2-a79b-eeab490575df",
        "label": "Command",
        "placeholder": "whoami",
        "description": "The command to execute. Default is 'whoami'.",
        "value": "whoami"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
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
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware may use WMI to execute commands remotely or hide its presence while encrypting files or performing malicious operations.",
      "Rootkit (Impact: +1): Rootkits often leverage WMI to execute commands or maintain control over the system while remaining hidden from security tools.",
      "Spyware (Impact: +1): Spyware may use WMI to execute commands or scripts for data collection, surveillance, or exfiltration, making it harder to detect.",
      "Trojan (Impact: +1): Trojans can execute commands through WMI to further propagate, create persistence, or carry out other malicious actions without being directly detected.",
      "Virus (Impact: +1): Some viruses may use WMI to execute payloads or infect other systems remotely, taking advantage of WMI's legitimate use for system management.",
      "Worm (Impact: +1): Worms may use WMI to execute commands on remote systems to spread and infect additional machines without raising suspicion."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): WMI allows for executing commands remotely, which can help establish persistence by maintaining control over the system and bypassing traditional defenses.",
      "Stealth (Impact: 30% - Score: 90): Using WMI for command execution is highly stealthy because it is a legitimate system management tool, making it difficult to detect by conventional security tools.",
      "Obfuscation (Impact: 10% - Score: 80): The use of WMI can obscure the true intent of the command execution, particularly if the command is executed silently or with encoded arguments.",
      "Host Noise (Impact: 15% - Score: 60): WMI execution can generate local system activity that might be logged or detected by security monitoring tools, but it is typically quieter than other execution methods.",
      "Network Noise (Impact: 15% - Score: 0): WMI execution is a local operation and does not directly generate network traffic unless it involves remote execution across systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0023",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-f51fbd43-e848-4389-b093-eb1c3a998d1c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "network",
    "uuid": "C-f51fbd43-e848-4389-b093-eb1c3a998d1c",
    "name": "Atomic - T1048 - Exfiltration Over Alternative Protocol",
    "description": "Sends a file over a specified protocol. If the file is too large, it sends data in chunks.\n",
    "functions": [],
    "caller": "fun_eb1c3a998d1c_send_file()",
    "fields": [
      {
        "id": "ab341997-fc3a-434a-a853-eefba568829d",
        "label": "Protocal",
        "placeholder": "HTTP",
        "description": "The protocol to use (FTP, HTTP, DNS, SMB). Default is 'HTTP'.",
        "value": "HTTP"
      },
      {
        "id": "06fd5b3c-567b-4081-8cc3-0fcfa551e2d4",
        "label": "File path",
        "placeholder": "C:\\temp\\file.txt",
        "description": " The path of the file to send. Default is 'C:\\temp\\file.txt'.",
        "value": "C:\\temp\\file.txt"
      },
      {
        "id": "355c7c0e-cbed-43aa-b90f-f37912a3f17e",
        "label": "Destination",
        "placeholder": "http://example.com/upload",
        "description": "The destination endpoint or server. Default is 'http://example.com/upload'.",
        "value": "http://example.com/upload"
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
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets use this technique to exfiltrate data, sending files in chunks to avoid detection or bypass file size restrictions imposed by firewalls or network monitoring.",
      "Spyware (Impact: +1): Spyware may use this method to exfiltrate sensitive data over time, making it harder to detect by sending files in smaller, seemingly normal data packets.",
      "Trojan (Impact: +1): Trojans may employ this technique to evade detection and maintain a stealthy presence while transferring malicious files or stolen data.",
      "Worm (Impact: +1): Worms may send large payloads or stolen data in chunks to avoid detection by security systems, ensuring the file is exfiltrated successfully over the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): This method of chunking data allows malware to exfiltrate files without raising alarms, but does not directly establish persistence unless linked with other techniques.",
      "Stealth (Impact: 30% - Score: 80): Sending files in chunks minimizes detection, as it makes the traffic look less suspicious and easier to blend with normal traffic patterns.",
      "Obfuscation (Impact: 10% - Score: 80): Breaking the file into smaller parts helps hide the true nature of the file, making it more difficult for monitoring tools to identify the exfiltrated data.",
      "Host Noise (Impact: 15% - Score: 60): The action generates local system activity, such as file processing, chunking, and network transmission, but is relatively low-profile unless associated with other malicious activities.",
      "Network Noise (Impact: 15% - Score: 90): The chunking method produces noticeable network traffic, especially if the file is large, with the individual chunks potentially detected by network intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0024",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:dnspython",
      "exl:pysmb"
    ]
  },
  "C-2c0ad12f-d21d-4a25-b0e1-a90b8cf866b6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2c0ad12f-d21d-4a25-b0e1-a90b8cf866b6",
    "name": "Atomic - T1049 - System Network Connections Discovery",
    "description": "Retrieves a list of active network connections on the system and saves them to a file.\n",
    "functions": [],
    "caller": "fun_a90b8cf866b6_list_network_connections()",
    "fields": [
      {
        "id": "2dea98ef-c721-4bd2-bbf2-7cf152d44013",
        "label": "Output file",
        "placeholder": "network_connections.txt",
        "description": "The file to save the network connections listing. Default is 'network_connections.txt'.",
        "value": "network_connections.txt"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may retrieve network connections to gather information about the system's communication, enabling them to maintain covert access or avoid detection.",
      "Spyware (Impact: +1): Spyware might collect network connection details to track user activity, capture sensitive information, or monitor communication between the victim and other systems.",
      "Trojan (Impact: +1): Trojans may list active network connections to identify available communication channels for exfiltrating data, maintaining persistence, or further exploitation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Retrieving and saving the list of active network connections helps gather information for later exploitation or surveillance but does not directly establish persistence.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy as retrieving network connection details can be done without alerting typical security tools, especially if executed in the background.",
      "Obfuscation (Impact: 10% - Score: 60): The activity may be obfuscated if the saved file is encoded or hidden, reducing the chances of detection through traditional monitoring methods.",
      "Host Noise (Impact: 15% - Score: 50): The system generates moderate local activity while gathering and saving the network connection details, which may be detected by host-based security tools if actively monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not create network traffic, as it only involves local actions to collect and save system information."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0025",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-4fb7cfed-0377-4a6b-b1da-249b49ceb505": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-4fb7cfed-0377-4a6b-b1da-249b49ceb505",
    "name": "Atomic - T1053 - Scheduled Task",
    "description": "Schedules a task using 'at.exe' to execute a specified command at a given time.\n",
    "functions": [],
    "caller": "fun_249b49ceb505_schedule_task()",
    "fields": [
      {
        "id": "de793981-5535-40cc-bc5c-dd530741601b",
        "label": "Time",
        "placeholder": "12:00",
        "description": "The time to schedule the task in HH:MM format. Default is '12:00'",
        "value": "12:00"
      },
      {
        "id": "98305b2e-e1cd-4fba-843e-ce05896bc129",
        "label": "Command",
        "placeholder": "notepad.exe",
        "description": "The command to execute. Default is 'notepad.exe'.",
        "value": "notepad.exe"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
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
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware can use 'at.exe' to schedule a task to execute malicious commands at a later time, ensuring persistence and enabling timed execution of the attack.",
      "Rootkit (Impact: +1): Rootkits may use 'at.exe' to schedule commands or processes that maintain control over the system, helping them evade detection and remain hidden.",
      "Spyware (Impact: +1): Spyware may schedule tasks to run at specific times, allowing it to collect or exfiltrate data without immediate detection.",
      "Trojan (Impact: +1): Trojans can use 'at.exe' to schedule the execution of additional payloads, or to establish future communications with a command-and-control (C2) server.",
      "Virus (Impact: +1): Some viruses use 'at.exe' to schedule replication or infection tasks at specific times, ensuring continued operation on the system.",
      "Worm (Impact: +1): Worms can use scheduled tasks to ensure propagation or further exploitation of the infected system over time."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Scheduling tasks ensures that the malicious command is executed at a specified time, even after the system is rebooted, making it an effective technique for maintaining persistence.",
      "Stealth (Impact: 30% - Score: 80): Using 'at.exe' for scheduling is relatively stealthy as it can be done without alerting security tools unless specific monitoring is in place to detect scheduled tasks.",
      "Obfuscation (Impact: 10% - Score: 70): The use of 'at.exe' can help obfuscate the intent, as it blends in with legitimate administrative scheduling functions, making it harder to identify malicious activity.",
      "Host Noise (Impact: 15% - Score: 50): Scheduling a task via 'at.exe' generates local system activity but is generally not noisy unless the task involves significant system changes or resource consumption.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves scheduling local commands to be executed at a later time."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0026",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-402a23ee-0cfa-47cc-941b-aac385b5c4fc": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-402a23ee-0cfa-47cc-941b-aac385b5c4fc",
    "name": "Atomic - T1056 - Input Capture",
    "description": "Captures keystrokes and logs them to a specified file. This function uses the `pynput` library to monitor keyboard events.\n",
    "functions": [],
    "caller": "fun_aac385b5c4fc_capture_keystrokes()",
    "fields": [
      {
        "id": "a1c7d7fc-98fb-4d97-bfdd-f38c0f559241",
        "label": "Log file",
        "placeholder": "keystrokes.log",
        "description": "The path to the log file where keystrokes will be saved. Default is 'keystrokes.log'.",
        "value": "keystrokes.log"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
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
      "persistence": "50",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Keylogger (Impact: +1): Keyloggers capture user input to record sensitive information like passwords, credentials, or personal data without the user's knowledge.",
      "Spyware (Impact: +1): Spyware may use keylogging to monitor user activity and exfiltrate sensitive information for later use or for malicious purposes.",
      "Trojan (Impact: +1): Trojans can use keyloggers to capture keystrokes, enabling attackers to steal credentials or other valuable data."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): The keylogger can run silently in the background, capturing keystrokes over time, and saving them to a file, which can help maintain long-term surveillance.",
      "Stealth (Impact: 30% - Score: 90): This behavior is highly stealthy because keylogging is usually hidden from the user, and using a library like `pynput` enables it to be executed without user interaction or awareness.",
      "Obfuscation (Impact: 10% - Score: 80): The captured keystrokes can be obfuscated or encoded before being logged, making it harder to detect or interpret the data, especially if stored in an unusual format.",
      "Host Noise (Impact: 15% - Score: 60): Keylogging generates minimal local noise, but logging keystrokes to a file can create small bursts of disk activity and file writes that might be detectable by security monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the activity is purely local, focusing on capturing and storing keystrokes."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0027",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:pynput"
    ]
  },
  "C-bb0187b9-bca3-4647-ad34-63265cb7e7cb": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-bb0187b9-bca3-4647-ad34-63265cb7e7cb",
    "name": "Atomic - T1055 - Process Injection",
    "description": "Injects a payload into a specified target process using the 'CreateRemoteThread' injection method.\n",
    "functions": [],
    "caller": "fun_63265cb7e7cb_inject_payload()",
    "fields": [
      {
        "id": "da7bb809-80d0-4374-a032-7bb58f80796e",
        "label": "Target process",
        "placeholder": "notepad.exe",
        "description": "The name of the target process to inject into. Default is 'notepad.exe'.",
        "value": "notepad.exe"
      },
      {
        "id": "205e8c03-8976-466b-939d-16ba5ecb6a4c",
        "label": "Command",
        "placeholder": "kJCQ",
        "description": "The payload to inject into the target process, provided as a base64-encoded string. Default is 'kJCQ' (NOP sled in base64).",
        "value": "kJCQ"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often use the 'CreateRemoteThread' method to inject malicious code into other processes to maintain stealthy control over the system, hiding their presence.",
      "Spyware (Impact: +1): Spyware may inject code into other processes to remain undetected while performing surveillance or exfiltrating data.",
      "Trojan (Impact: +1): Trojans may use 'CreateRemoteThread' to inject malicious code into running processes, allowing them to execute additional payloads or maintain control over the system.",
      "Virus (Impact: +1): Some viruses use this method to inject themselves into system processes, ensuring that they execute on every system start-up or user interaction.",
      "Worm (Impact: +1): Worms may use process injection to propagate or control infected systems remotely."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): The 'CreateRemoteThread' method ensures the payload remains in memory by injecting it into a target process, increasing the chances that the malware will remain active on the system.",
      "Stealth (Impact: 30% - Score: 90): This method is highly stealthy, as it allows the injected code to run within the context of a legitimate process, making it difficult to detect by conventional security tools.",
      "Obfuscation (Impact: 10% - Score: 80): Injecting a payload into another process can obfuscate the true intent of the injected code, making it harder to identify as malicious behavior by analysts or automated defenses.",
      "Host Noise (Impact: 15% - Score: 70): This action generates system-level activity, including changes to process memory and the creation of new threads, which can be detected by security tools if they are actively monitoring process behavior.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as the injection is a local process manipulation activity that does not require communication over the network."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0028",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:psutil"
    ]
  },
  "C-86c52840-278a-4c5b-ae4e-e429087c4b63": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-86c52840-278a-4c5b-ae4e-e429087c4b63",
    "name": "Atomic - T1057 - Process Discovery",
    "description": "Retrieves a list of running processes on the system and saves them to a file.\n",
    "functions": [],
    "caller": "fun_e429087c4b63_get_processes()",
    "fields": [
      {
        "id": "f7fd1e3c-842a-4cc6-83cd-38cca4c12d3a",
        "label": "Output file",
        "placeholder": "process_list.txt",
        "description": " The file to save the process list. Default is 'process_list.txt'.",
        "value": "process_list.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may retrieve running process information to monitor system activity, evade detection, and identify potential targets for further exploitation.",
      "Spyware (Impact: +1): Spyware may capture a list of running processes to track user activity, identify running security software, or locate sensitive information or processes to target.",
      "Trojan (Impact: +1): Trojans might gather information on running processes to identify potential vulnerabilities or plan further attacks by targeting specific processes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering running process information does not directly establish persistence, but it could assist in identifying long-running processes or vulnerabilities to target.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy, as retrieving a list of processes is a common system operation that can go unnoticed unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 60): The process list may be saved or manipulated in a way that hides the true intent of the activity, such as encoding or storing the data in less noticeable locations.",
      "Host Noise (Impact: 15% - Score: 50): Retrieving the process list generates moderate system activity but is generally not noisy unless combined with other more aggressive malicious actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation that does not involve any communication with external systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0029",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-258f909f-400c-4565-bf9b-8a328088d966": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-258f909f-400c-4565-bf9b-8a328088d966",
    "name": "Atomic - T1059 - Command and Scripting Interpreter",
    "description": "Decodes a Base64-encoded AutoIt script and executes it.\n",
    "functions": [],
    "caller": "fun_8a328088d966_execute_autoit()",
    "fields": [
      {
        "id": "97856e38-c4aa-41c3-becc-b48980200e3f",
        "label": "Encoded script",
        "placeholder": "Q29uc29sZVdyaXRlKCJIZWxsbywgd29ybGQhIiAmIEBDUkxGKQ==",
        "description": "The Base64-encoded AutoIt script. Default is 'Q29uc29sZVdyaXRlKCJIZWxsbywgd29ybGQhIiAmIEBDUkxGKQ=='.",
        "value": "Q29uc29sZVdyaXRlKCJIZWxsbywgd29ybGQhIiAmIEBDUkxGKQ=="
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may decode and execute Base64-encoded AutoIt scripts to carry out malicious activities such as surveillance, exfiltration, or backdoor access.",
      "Trojan (Impact: +1): Trojans often use Base64 encoding to obfuscate malicious AutoIt scripts and avoid detection, running them as payloads on the infected system.",
      "Virus (Impact: +1): Some viruses use Base64 encoding to conceal their AutoIt script, executing it once decoded to perform system modifications or propagate to other machines.",
      "Worm (Impact: +1): Worms may use this technique to decode and run AutoIt scripts for propagating themselves or executing payloads in a stealthy manner."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Decoding and executing the AutoIt script can establish persistence if the script is used to initiate further malicious actions or maintain control over the system.",
      "Stealth (Impact: 30% - Score: 90): Base64 encoding and using AutoIt scripts provide high stealth, as it obfuscates the true intent of the script and avoids detection by many security tools that rely on known file signatures.",
      "Obfuscation (Impact: 10% - Score: 90): The Base64 encoding and the use of AutoIt scripts effectively hide the true nature of the payload, making it much more difficult for traditional security measures to detect and analyze.",
      "Host Noise (Impact: 15% - Score: 50): Executing the decoded script generates local system activity, such as creating processes or modifying files, but it is generally less noticeable compared to other behaviors like file writes or system shutdowns.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is performed locally by decoding and running the AutoIt script on the infected machine."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0030",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-30a9f94c-abff-4b77-806d-67542ba41a73": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-30a9f94c-abff-4b77-806d-67542ba41a73",
    "name": "Atomic - T1069 - Permission Groups Discovery",
    "description": "Retrieves a list of local system groups and saves them to a file.\n",
    "functions": [],
    "caller": "fun_67542ba41a73_get_system_groups()",
    "fields": [
      {
        "id": "95cce5ae-571a-46ae-b143-70c96ea27e9b",
        "label": "Output file",
        "placeholder": "permissions.txt",
        "description": "The file to save the permissions. Default is 'permissions.txt'.",
        "value": "permissions.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often gather system information, such as local system groups, to monitor user roles and permissions, or to find potential targets for exploitation.",
      "Spyware (Impact: +1): Spyware may retrieve local system group details to identify privileged accounts or track user activities for exfiltration or surveillance.",
      "Trojan (Impact: +1): Trojans might gather system group data to escalate privileges, plan further attacks, or manipulate users within specific groups."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Retrieving local system group information does not directly establish persistence, but it could help plan further exploitation or elevation of privileges.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy, as it can be done without triggering security alerts unless monitoring tools are specifically looking for abnormal access to system groups.",
      "Obfuscation (Impact: 10% - Score: 60): The list of local system groups may be saved in a disguised or obfuscated format to prevent detection or reduce suspicion if the file is found.",
      "Host Noise (Impact: 15% - Score: 50): This action generates some local system activity, such as querying system configuration or reading system files, but is generally not highly disruptive.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves only local information gathering on the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0031",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-7de59db4-ca90-43f4-a6a7-32e8857bfd1f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-7de59db4-ca90-43f4-a6a7-32e8857bfd1f",
    "name": "Atomic - T1070 - Indicator Removal on Host",
    "description": "Uses FSUtil to clean system artifacts on a specified drive.\n",
    "functions": [],
    "caller": "fun_32e8857bfd1f_clean_artifacts()",
    "fields": [
      {
        "id": "c4aa7be0-2fbc-44da-8544-de8ae7251c42",
        "label": "Drive",
        "placeholder": "C:",
        "description": "The drive to clean artifacts from. Default is 'C:'.",
        "value": "C:"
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
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often use FSUtil to delete or modify system files or artifacts, such as logs or temporary files, to cover their tracks and evade detection.",
      "Trojan (Impact: +1): Trojans might use FSUtil to clean up traces of their malicious activities on the system, such as by deleting logs or clearing system traces after executing a payload.",
      "Virus (Impact: +1): Some viruses use FSUtil to erase system artifacts related to their infection, such as clearing system logs, to prevent detection and analysis."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using FSUtil to clean system artifacts helps maintain persistence by removing traces of the malware, making it harder for security tools or administrators to detect.",
      "Stealth (Impact: 30% - Score: 90): This action is highly stealthy, as FSUtil is a legitimate system tool, and its usage to clean artifacts avoids detection by traditional monitoring tools.",
      "Obfuscation (Impact: 10% - Score: 80): The use of FSUtil to remove traces of malware activity obfuscates the true nature of the attack, making it harder for forensic tools to identify malicious behavior.",
      "Host Noise (Impact: 15% - Score: 70): This behavior generates moderate local activity, such as file deletion or system changes, which could be noticed by administrators or monitoring tools if specifically watched for.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is purely a local operation aimed at cleaning up the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0032",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-de613099-f2cf-4866-8765-c31b956c4cc6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-de613099-f2cf-4866-8765-c31b956c4cc6",
    "name": "Atomic - T1071 - Application Layer Protocol",
    "description": "Communicates with a remote server using the Telnet protocol.\n",
    "functions": [],
    "caller": "fun_c31b956c4cc6_telnet_communicate()",
    "fields": [
      {
        "id": "f013a46e-e5f9-481a-a33c-6e6496f89e40",
        "label": "Host",
        "placeholder": "http://example.com",
        "description": "The target HTTP server to communicate with. Default is 'http://example.com'.",
        "value": "http://example.com"
      },
      {
        "id": "24f11d91-0c6d-47ce-bab4-0c7d24481a35",
        "label": "Message",
        "placeholder": "Hello",
        "description": "The message to send as a query parameter. Default is 'Hello'.",
        "value": "Hello"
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
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "50",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often use Telnet to establish communication with a remote server, allowing the attacker to control infected machines or exfiltrate data.",
      "Spyware (Impact: +1): Spyware might use Telnet to send stolen data to a remote server, enabling the attacker to monitor or manipulate the infected system.",
      "Trojan (Impact: +1): Trojans often use Telnet to open a backdoor, allowing the attacker to send commands or receive exfiltrated data without raising suspicion.",
      "Worm (Impact: +1): Worms can use Telnet to communicate with other infected systems or download new payloads from a remote server."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Communicating over Telnet doesn’t directly establish persistence but can be part of an ongoing strategy for control or exfiltration of data.",
      "Stealth (Impact: 30% - Score: 60): Telnet traffic can be detected if monitored, but if it uses uncommon ports or obfuscation techniques, it may avoid detection.",
      "Obfuscation (Impact: 10% - Score: 50): Telnet traffic may be obfuscated, such as by using encryption or disguising its real purpose, making it harder for traditional security tools to analyze.",
      "Host Noise (Impact: 15% - Score: 40): Using Telnet generates local system activity, such as opening a terminal session or making network connections, but this is relatively low profile unless the session is active and monitored.",
      "Network Noise (Impact: 15% - Score: 80): Telnet generates noticeable network traffic, especially if it involves frequent or sustained communication with a remote server, which could be detected by network monitoring systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0033",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-b7f52a89-23a7-4b0b-82c8-fe28d841fbf6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-b7f52a89-23a7-4b0b-82c8-fe28d841fbf6",
    "name": "Atomic - T1072 - Software Deployment Tools",
    "description": "Installs software using Chocolatey after enabling execution policy.\n",
    "functions": [],
    "caller": "fun_fe28d841fbf6_install_software()",
    "fields": [
      {
        "id": "a5534a49-5dc8-4fcc-bbb9-f3c2ea26e570",
        "label": "Package name",
        "placeholder": "git",
        "description": "The name of the software package to install. Default is 'git'.",
        "value": "git"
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
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "70"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use Chocolatey to install additional tools or malicious software that helps maintain control over the system without being easily detected.",
      "Trojan (Impact: +1): Trojans might use Chocolatey to install malicious software, such as remote access tools or payloads, once they have enabled the execution policy to allow for unauthorized scripts.",
      "Virus (Impact: +1): Some viruses use Chocolatey to install additional malicious software to ensure persistence or spread the infection further within the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Installing software using Chocolatey can ensure persistence by deploying malicious tools or backdoors that are automatically executed on system startup or through scheduled tasks.",
      "Stealth (Impact: 30% - Score: 80): This method is fairly stealthy as it uses a legitimate package manager (Chocolatey) to install software, which may bypass detection by traditional security measures looking for more direct signs of malicious activity.",
      "Obfuscation (Impact: 10% - Score: 80): By enabling the execution policy and using Chocolatey to install software, the attack is obfuscated by leveraging legitimate administrative tools and commands that mask the true malicious intent.",
      "Host Noise (Impact: 15% - Score: 60): Installing software generates local system activity, including process creation and file modifications, but is generally less noisy compared to more intrusive malware behaviors.",
      "Network Noise (Impact: 15% - Score: 70): This action may generate network traffic if the software installation requires downloading packages from remote servers, which could be detected by network intrusion systems or firewalls."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0034",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-5554e0d1-620b-4207-9b5a-8967644178a4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-5554e0d1-620b-4207-9b5a-8967644178a4",
    "name": "Atomic - T1074 - Data Staged",
    "description": "Drops a file in the specified folder with Base64-decoded content and then moves it to a destination directory.\n",
    "functions": [],
    "caller": "fun_8967644178a4_drop_and_move_file()",
    "fields": [
      {
        "id": "9efe5bc9-8e48-4763-b5fe-a173a0bba9c8",
        "label": "File name",
        "placeholder": "example.txt",
        "description": "The name of the file to drop and move. Default is 'example.txt'.",
        "value": "example.txt"
      },
      {
        "id": "7c37042e-48ab-475f-b983-c430759011a4",
        "label": "Drop folder",
        "placeholder": "C:\\temp",
        "description": "The folder where the file is initially dropped. Default is 'C:\\temp'.",
        "value": "C:\\temp"
      },
      {
        "id": "f4f8298d-6e19-4d92-9fa2-80520e16c0cd",
        "label": "Destionation folder",
        "placeholder": "C:\\backup",
        "description": "The folder where the file should be moved. Default is 'C:\\backup'",
        "value": "C:\\backup"
      },
      {
        "id": "84974f79-1594-490b-bb11-72030d1d5b93",
        "label": "Encoded content",
        "placeholder": "SGVsbG8gd29ybGQ=",
        "description": "The Base64-encoded content to write into the file. Default is 'SGVsbG8gd29ybGQ='.",
        "value": "SGVsbG8gd29ybGQ="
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may drop Base64-decoded content to avoid detection and then move it to a different directory for execution or persistence.",
      "Spyware (Impact: +1): Spyware can drop a file with decoded content to silently exfiltrate or monitor system activity and then relocate it to avoid detection.",
      "Trojan (Impact: +1): Trojans might drop and decode files to hide malicious payloads or create new functionality, then move it to another directory to evade detection.",
      "Virus (Impact: +1): Some viruses use this technique to drop and execute files that are hidden within Base64 encoding, making them harder to detect by signature-based security systems.",
      "Worm (Impact: +1): Worms may use Base64-encoded files to hide their payloads and move them to other locations to ensure persistence and avoid detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Dropping and relocating a file with decoded content is a method for ensuring persistence, as it helps to conceal the file and allow it to be executed later.",
      "Stealth (Impact: 30% - Score: 90): The use of Base64 encoding provides high stealth by hiding the true content and purpose of the file, making it more difficult to detect by file-based scanners or security tools.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding obfuscates the file content, making it harder for security tools to identify the file as malicious without decoding and analyzing its true nature.",
      "Host Noise (Impact: 15% - Score: 70): This behavior generates local activity, such as file creation and movement, which may be detected by file integrity monitoring tools or security software.",
      "Network Noise (Impact: 15% - Score: 0): This action does not generate network traffic unless the Base64-encoded file is downloaded from a remote server. The file is dropped and moved locally."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0035",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8d3cf816-eca3-4cd0-ac1d-cc0704aa58ca": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8d3cf816-eca3-4cd0-ac1d-cc0704aa58ca",
    "name": "Atomic - T1078 - Valid Accounts",
    "description": "Enables a default Windows account and optionally sets a password.\n",
    "functions": [],
    "caller": "fun_cc0704aa58ca_enable_default_account()",
    "fields": [
      {
        "id": "420e0789-1037-4c8f-b721-9a8ce59fb020",
        "label": "Account name",
        "placeholder": "Administrator",
        "description": "The name of the account to enable. Default is 'Administrator'.",
        "value": "Administrator"
      },
      {
        "id": "4c4c23cc-8b91-467e-8569-d8a7fd83b360",
        "label": "Password",
        "placeholder": "P@ssw0rd123",
        "description": "The password to set for the account. Default is 'P@ssw0rd123'.",
        "value": "P@ssw0rd123"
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
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may enable hidden or default accounts to maintain access to the system, allowing the attacker to bypass user access controls and remain undetected.",
      "Trojan (Impact: +1): Trojans might enable a default account to create an additional method of accessing the system, particularly after the victim has logged off or restarted.",
      "Virus (Impact: +1): Some viruses use this technique to create or enable hidden accounts for further exploitation, allowing them to maintain control of the system even after user actions."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Enabling a default Windows account and setting a password ensures that the attacker can always access the system, even if the user account is locked or altered.",
      "Stealth (Impact: 30% - Score: 80): Enabling a default account can be stealthy, especially if it's done quietly without the user's knowledge. Setting a password may also prevent the user from discovering it.",
      "Obfuscation (Impact: 10% - Score: 70): The account may be obfuscated by using a common or non-descript name, or by setting the password in a way that is difficult to detect or guess.",
      "Host Noise (Impact: 15% - Score: 60): Enabling or configuring an account generates local system activity, which could be logged or detected by security monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation to configure the system accounts."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0036",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-bb2a382f-ac34-4a00-8b20-6b3f9db8927a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-bb2a382f-ac34-4a00-8b20-6b3f9db8927a",
    "name": "Atomic - T1082 - System Information Discovery",
    "description": "Retrieves detailed information about the operating system and hardware, including version, patches, hotfixes, service packs, and architecture.\n",
    "functions": [],
    "caller": "fun_6b3f9db8927a_get_system_info()",
    "fields": [
      {
        "id": "b1f46977-0077-4164-a47d-1cf36e195d49",
        "label": "Output file",
        "placeholder": "system_info.txt",
        "description": "The file to save the system information. Default is 'system_info.txt'.",
        "value": "system_info.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may gather system details to identify potential vulnerabilities, gather information on system defenses, or adapt their behavior based on the environment.",
      "Spyware (Impact: +1): Spyware may use this information to understand the target system's configuration, find software vulnerabilities, or determine the best method to exfiltrate data.",
      "Trojan (Impact: +1): Trojans might gather detailed system information to tailor attacks, escalate privileges, or prepare payloads that are compatible with the target system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): While retrieving system information doesn't establish persistence, it could aid in further exploitation or the installation of additional malicious payloads.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as gathering system information is a common operation, but it could raise suspicion if performed repeatedly or at unexpected times.",
      "Obfuscation (Impact: 10% - Score: 60): The collected system information may be obfuscated or used to craft specific exploits that are harder to detect by conventional security tools.",
      "Host Noise (Impact: 15% - Score: 40): Gathering detailed system and hardware information causes local system activity, but the impact is relatively low unless done frequently or combined with other malicious actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves local information retrieval from the operating system and hardware."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0037",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-64b462a6-c9e9-4c7e-9693-8810dd9dc2a5": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-64b462a6-c9e9-4c7e-9693-8810dd9dc2a5",
    "name": "Atomic - T1083 - File and Directory Discovery",
    "description": "Enumerates and discovers all files and directories within a given directory.\n",
    "functions": [],
    "caller": "fun_8810dd9dc2a5_discover_files_and_directories()",
    "fields": [
      {
        "id": "721cc281-e33a-43a6-956c-452d1141bd5e",
        "label": "Directory",
        "placeholder": "C:\\",
        "description": "The root directory to search. Default is 'C:\\'.",
        "value": "C:\\"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "50",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may enumerate files and directories to identify targets for infection, manipulation, or hiding malicious files within legitimate directories.",
      "Spyware (Impact: +1): Spyware may enumerate files to track user data, identify sensitive documents, or exfiltrate valuable files for surveillance purposes.",
      "Trojan (Impact: +1): Trojans often enumerate files and directories to locate files for exfiltration, create persistence, or facilitate the execution of payloads.",
      "Worm (Impact: +1): Worms might enumerate files and directories to locate additional targets or propagate to new systems through shared directories."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Enumerating files and directories helps identify potential targets for future exploitation or data exfiltration but does not establish persistence directly.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy, as it is a normal system operation. However, if done frequently or on a large scale, it may raise suspicion.",
      "Obfuscation (Impact: 10% - Score: 50): The enumeration process itself is not typically obfuscated, but it may help in locating files to be hidden or manipulated later to avoid detection.",
      "Host Noise (Impact: 15% - Score: 60): Enumerating files and directories generates local system activity, including file access, but the noise is generally moderate unless combined with other actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it operates entirely on the local file system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0038",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-4baed508-fb9a-43e8-94c4-4a55885266f8": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-4baed508-fb9a-43e8-94c4-4a55885266f8",
    "name": "Atomic - T1087 -  Account Discovery",
    "description": "Retrieves a listing of local system accounts and filters them based on a keyword.\n",
    "functions": [],
    "caller": "fun_4a55885266f8_get_local_accounts()",
    "fields": [
      {
        "id": "a3afbfb7-38fe-452f-8d69-9ea0562a4193",
        "label": "Filter keyword",
        "placeholder": "user",
        "description": "A keyword to filter the account names. Default is 'user'.",
        "value": "user"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may retrieve system account information to identify potential accounts for privilege escalation or to maintain access to the system.",
      "Spyware (Impact: +1): Spyware could filter local accounts to track or monitor specific users, identify privileged accounts, or gather information for future attacks.",
      "Trojan (Impact: +1): Trojans might use this method to gather information on system accounts for exploitation, such as targeting accounts with higher privileges."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Retrieving and filtering local system accounts does not directly establish persistence but can assist in targeting valuable accounts for future exploitation.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy, as querying accounts on the system is a legitimate action, but the filtered accounts could indicate targeting of specific users or accounts.",
      "Obfuscation (Impact: 10% - Score: 60): The filtering process may obscure the intent, particularly if accounts are identified and hidden or manipulated for later use.",
      "Host Noise (Impact: 15% - Score: 50): This activity generates moderate local system activity, such as querying the local accounts, but is generally not very noisy unless part of a broader exploitation process.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is performed locally on the system without any external communication."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0039",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-a894bac7-d1de-4d06-9c98-120706acd514": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-a894bac7-d1de-4d06-9c98-120706acd514",
    "name": "Atomic - T1090 - Proxy",
    "description": "Adds a registry key to set up a proxy on the endpoint at HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services\\PortProxy\\v4tov4.\n",
    "functions": [],
    "caller": "fun_120706acd514_set_proxy_registry()",
    "fields": [
      {
        "id": "efffce85-a3bc-46e6-966a-ee142e24f641",
        "label": "Listen port",
        "placeholder": "9090",
        "description": "The local port to listen on. Default is '9090'.",
        "value": "9090"
      },
      {
        "id": "a277dfe9-f809-4b51-bbeb-5d9346d93230",
        "label": "Proxy IP",
        "placeholder": "192.168.1.100",
        "description": "The IP address of the proxy server. Default is '192.168.1.100'.",
        "value": "192.168.1.100"
      },
      {
        "id": "2c6476f9-f932-4cca-8120-dd5efc3a5ded",
        "label": "Proxy port",
        "placeholder": "8080",
        "description": "The port number of the proxy server. Default is '8080'.",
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
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may modify the registry to set up a proxy that allows for traffic redirection, enabling the attacker to control or monitor communication between the victim and external servers.",
      "Rootkit (Impact: +1): Rootkits can use the registry key to create a proxy that redirects traffic to the attacker’s machine, allowing for further exploitation and undetected data exfiltration.",
      "Trojan (Impact: +1): Trojans might configure a proxy using this registry setting to mask malicious network traffic, enabling undetected command-and-control (C2) communications.",
      "Worm (Impact: +1): Worms could use the registry key to ensure that their traffic is routed through a proxy, helping them evade detection and further propagate within the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Modifying the registry to add a proxy ensures that the proxy will persist even after system reboots, allowing continuous control or surveillance over network traffic.",
      "Stealth (Impact: 30% - Score: 80): Setting up a proxy via the registry key is stealthy because it uses a legitimate system configuration to redirect traffic, often bypassing traditional security measures.",
      "Obfuscation (Impact: 10% - Score: 70): The use of registry modifications for proxy configuration helps obfuscate the malicious traffic by routing it through proxies, making detection harder for intrusion detection systems (IDS).",
      "Host Noise (Impact: 15% - Score: 50): Changing registry settings generates some system activity, but this is relatively low-profile compared to other malware behaviors that generate direct system alerts.",
      "Network Noise (Impact: 15% - Score: 90): Routing traffic through a proxy generates substantial network noise, especially if the proxy facilitates exfiltration or communication with remote servers, which can be detected by network monitoring tools."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0040",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-ddbe422a-5faa-450c-8e07-e54318be1ff7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-ddbe422a-5faa-450c-8e07-e54318be1ff7",
    "name": "Atomic - T1091 - Replication Through Removable Media",
    "description": "Moves a file to a USB drive.\n",
    "functions": [],
    "caller": "fun_e54318be1ff7_move_file_to_usb()",
    "fields": [
      {
        "id": "16a7b0ec-046b-4087-ac51-0e1fda85763e",
        "label": "File path",
        "placeholder": "C:\\example.txt",
        "description": "The path of the file to move. Default is 'C:\\example.txt'.",
        "value": "C:\\example.txt"
      },
      {
        "id": "ce4643ac-9d8b-4d77-b751-8de38d9e0cc6",
        "label": "USB drive",
        "placeholder": "E:\\",
        "description": "The USB drive letter to move the file to. Default is 'E:\\'.",
        "value": "E:\\"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may move files to a USB drive to exfiltrate data from the infected system for future analysis or surveillance.",
      "Trojan (Impact: +1): Trojans may move a malicious file to a USB drive to spread the infection to other systems or hide it for later execution.",
      "Virus (Impact: +1): Some viruses may propagate by moving infected files to USB drives, enabling the virus to infect other systems upon USB connection.",
      "Worm (Impact: +1): Worms may use USB drives to propagate, moving files to the drives for automatic execution when connected to other systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Moving a file to a USB drive may help establish persistence, especially if the file contains malware that could be executed on another system when the USB drive is plugged in.",
      "Stealth (Impact: 30% - Score: 80): This behavior is stealthy as moving a file to a USB drive is a normal user action, making it harder for security tools to identify malicious activity.",
      "Obfuscation (Impact: 10% - Score: 70): The malware could obfuscate its true intent by hiding its files within the USB drive, either through file encryption or by placing them in less obvious directories.",
      "Host Noise (Impact: 15% - Score: 60): Moving files generates local file system activity, but the action is typically subtle unless combined with other suspicious behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally on the system and the USB drive."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0041",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-ad7a8e7d-7f7c-41ed-8e61-a38ca47caaff": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-ad7a8e7d-7f7c-41ed-8e61-a38ca47caaff",
    "name": "Atomic - T1095 - Non-Application Layer Protocol",
    "description": "Executes a command and sends the output via TCP to a specified host and port.\n",
    "functions": [],
    "caller": "fun_a38ca47caaff_tcp_send_command()",
    "fields": [
      {
        "id": "7d707b8b-9c95-4450-b1d9-a5147dbc3c3d",
        "label": "Target host",
        "placeholder": "192.168.1.1",
        "description": "The target host to send data to. Default is '192.168.1.1'.",
        "value": "192.168.1.1"
      },
      {
        "id": "40b58534-fd1c-45d3-8a99-dab580991f88",
        "label": "Target port",
        "placeholder": "4444",
        "description": "The target port to connect to. Default is '4444'.",
        "value": "4444"
      },
      {
        "id": "68216503-f624-4308-baf3-cf914377cd34",
        "label": "command",
        "placeholder": "whoami",
        "description": "The command to execute. Default is 'whoami'.",
        "value": "whoami"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often execute commands and send the output to a C2 server via TCP to receive further instructions or exfiltrate data.",
      "Rootkit (Impact: +1): Rootkits may execute commands to gather system information or perform actions on the compromised machine, sending the results to a remote attacker.",
      "Spyware (Impact: +1): Spyware may execute commands to capture sensitive information or system details and send them via TCP to the attacker for surveillance.",
      "Trojan (Impact: +1): Trojans may send command outputs to a remote attacker to facilitate data exfiltration or command-and-control (C2) communications.",
      "Worm (Impact: +1): Worms may use this method to gather information or send back exfiltrated data to a remote server, ensuring that the malware continues to spread."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Sending command output via TCP helps maintain remote control over the system, providing a means for continuous surveillance or attack.",
      "Stealth (Impact: 30% - Score: 80): Using TCP to send output is relatively stealthy as it could blend in with regular network traffic, especially if it’s encrypted or disguised.",
      "Obfuscation (Impact: 10% - Score: 90): The output data may be obfuscated or encoded to evade detection, making it harder for security tools to analyze or detect the exfiltration.",
      "Host Noise (Impact: 15% - Score: 60): Executing commands generates local system activity and can lead to increased system load, but the noise is not excessive unless the command execution is repeated frequently.",
      "Network Noise (Impact: 15% - Score: 90): Sending the command output over TCP generates significant network traffic, which is highly detectable by network security tools or intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0042",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-d4d6b032-1b2d-4939-a5fa-275d0cda605c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-d4d6b032-1b2d-4939-a5fa-275d0cda605c",
    "name": "Atomic - T1098 - Account Manipulation",
    "description": "Renames the local Administrator account to a specified name and modifies its description to obscure its identity.\n",
    "functions": [],
    "caller": "fun_275d0cda605c_rename_admin_account()",
    "fields": [
      {
        "id": "58075184-bd49-470f-89bd-4fdcd1245ebb",
        "label": "New name",
        "placeholder": "SecuredAdmin",
        "description": "The new name for the Administrator account. Default is 'SecuredAdmin'.",
        "value": "SecuredAdmin"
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
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits often rename system accounts, such as the Administrator account, to evade detection and maintain control over the system without raising suspicion.",
      "Trojan (Impact: +1): Trojans may rename the Administrator account and modify its description to obscure its identity, helping the malware stay undetected while maintaining privileged access.",
      "Virus (Impact: +1): Some viruses may modify system accounts to prevent detection or ensure that the malware has uninterrupted access to the system, even if the user modifies security settings."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Renaming the Administrator account and altering its description helps ensure that the attacker retains control over the system without raising flags when administrators or security tools review account settings.",
      "Stealth (Impact: 30% - Score: 90): This action is highly stealthy, as modifying the Administrator account can make it harder for security personnel to identify and isolate the malicious user account.",
      "Obfuscation (Impact: 10% - Score: 80): Obfuscating the Administrator account by renaming it and modifying its description effectively hides the identity of the malicious actor, making it difficult to detect the compromised account.",
      "Host Noise (Impact: 15% - Score: 50): Renaming and modifying the account generates local system activity but is generally quiet and unlikely to raise alarms unless specifically monitored for suspicious account changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is a local change to the system's account settings."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0043",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-1567b828-72b9-473a-ad7c-81a97b9e5662": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-1567b828-72b9-473a-ad7c-81a97b9e5662",
    "name": "Atomic - T1105 - Ingress Tool Transfer",
    "description": "Downloads a binary file from a given URL and saves it with a specified filename.\n",
    "functions": [],
    "caller": "fun_81a97b9e5662_download_binary_urllib()",
    "fields": [
      {
        "id": "1c7761fa-594f-44de-87c1-c02fac6a537c",
        "label": "URL",
        "placeholder": "https://example.com/sample.exe",
        "description": "The URL of the binary file to download. Default is 'https://example.com/sample.exe'.",
        "value": "https://example.com/sample.exe"
      },
      {
        "id": "b3ea7985-0e57-49d5-b0ae-8c91afce12a2",
        "label": "Save path",
        "placeholder": "C:\\Users\\Public\\downloaded_file.exe",
        "description": "The full path, including filename, where the file will be saved. Default is 'C:\\Users\\Public\\downloaded_file.exe'.",
        "value": "C:\\Users\\Public\\downloaded_file.exe"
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
      "persistence": "60",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "70",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may download binary files as part of their payload or updates, which could be executed to expand their control over infected systems.",
      "Spyware (Impact: +1): Spyware may download malicious files to perform tasks such as data collection, surveillance, or exfiltration.",
      "Trojan (Impact: +1): Trojans often download binary payloads to carry out their malicious activities, such as executing further code or taking control of the system.",
      "Virus (Impact: +1): Some viruses download binary files to execute on the system and infect other files or propagate across the network.",
      "Worm (Impact: +1): Worms often download files to further their infection, either to execute payloads or spread to other systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Downloading a binary file can help establish persistence if the file is a malicious payload that will execute or spread once downloaded.",
      "Stealth (Impact: 30% - Score: 80): Downloading a binary file is typically stealthy, especially if the file is retrieved from a remote server using a legitimate protocol like HTTP or HTTPS, blending in with normal network traffic.",
      "Obfuscation (Impact: 10% - Score: 70): The binary file may be obfuscated or encoded to avoid detection, particularly if it's a payload that is hidden or disguised under a normal filename.",
      "Host Noise (Impact: 15% - Score: 70): Downloading the binary creates network traffic and may generate some file activity, especially if the file is executed after being saved.",
      "Network Noise (Impact: 15% - Score: 90): This behavior generates significant network traffic due to downloading the binary file, which could be detected by network monitoring systems or intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0044",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-d8a11552-d76d-42f5-a29f-78c22fd93828": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-d8a11552-d76d-42f5-a29f-78c22fd93828",
    "name": "Atomic - T1106 - Native API",
    "description": "Starts a program using the Win32 API.\n",
    "functions": [],
    "caller": "fun_78c22fd93828_start_process()",
    "fields": [
      {
        "id": "0f97d451-7811-4efd-96c8-841540cfac45",
        "label": "Program name",
        "placeholder": "calc.exe",
        "description": "The name of the program to start. Default is 'calc.exe'.",
        "value": "calc.exe"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use the Win32 API to launch programs without raising suspicion, helping to hide malicious activities within legitimate processes.",
      "Spyware (Impact: +1): Spyware may use the Win32 API to execute programs for surveillance or exfiltration tasks without being easily detected.",
      "Trojan (Impact: +1): Trojans often leverage the Win32 API to execute additional payloads or open backdoors on the system for further exploitation.",
      "Virus (Impact: +1): Some viruses use the Win32 API to run their payloads or propagate to other systems through processes that are executed on the infected machine.",
      "Worm (Impact: +1): Worms may start processes through the Win32 API to continue spreading or infecting other systems in the network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Using the Win32 API to start a program can establish persistence if it is part of a larger attack strategy, like ensuring that malicious code continues to run even after reboots.",
      "Stealth (Impact: 30% - Score: 80): This behavior is relatively stealthy, as using the Win32 API is a legitimate system function, making it harder for security tools to detect unauthorized actions unless actively monitored.",
      "Obfuscation (Impact: 10% - Score: 80): The use of the Win32 API can help obfuscate the true purpose of the executed program, especially if the program is disguised or executed from a less obvious location.",
      "Host Noise (Impact: 15% - Score: 70): Starting a program generates local system activity, such as process creation, which may be detected if the system is actively monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves executing a program locally on the infected machine."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0045",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-c108f022-628b-4611-abdd-225431cbd19a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-c108f022-628b-4611-abdd-225431cbd19a",
    "name": "Atomic - T1110 - Brute Force",
    "description": "Generates random passwords and attempts to log in to an FTP server.\n",
    "functions": [],
    "caller": "fun_225431cbd19a_ftp_brute_force()",
    "fields": [
      {
        "id": "57ceae56-1348-48c4-b552-3f896e214869",
        "label": "Host",
        "placeholder": "127.0.0.1",
        "description": "The target FTP server. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
      },
      {
        "id": "526d499a-bed7-4eb4-894f-d55f0da8b8fb",
        "label": "Username",
        "placeholder": "admin",
        "description": "The username for login attempts. Default is 'admin'.",
        "value": "admin"
      },
      {
        "id": "cb28815e-5596-4ff8-871e-5bd557a3e3f5",
        "label": "Attempts",
        "placeholder": "10",
        "description": "The number of password attempts. Default is '10'.",
        "value": "10"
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
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "40",
      "networknoise": "90"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans may use brute-force attacks to gain unauthorized access to FTP servers by generating random passwords and attempting to log in, often to exfiltrate data or deploy malware.",
      "Botnet (Impact: +1): Botnets can employ this technique to attempt to break into multiple FTP servers, potentially using compromised systems to carry out the attack."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Generating random passwords and attempting FTP logins doesn’t establish persistence by itself, but it may help the malware establish access to external servers for later exploitation.",
      "Stealth (Impact: 30% - Score: 70): The activity is moderately stealthy, as repeated FTP login attempts can be detected if monitored, but it may go unnoticed if not specifically checked.",
      "Obfuscation (Impact: 10% - Score: 80): The use of random passwords can be obfuscated to avoid detection, making it harder for security tools to identify brute-force attempts or unauthorized access.",
      "Host Noise (Impact: 15% - Score: 40): Generating random passwords and attempting to log in creates local system activity, including process creation or resource consumption, but it’s generally low-profile.",
      "Network Noise (Impact: 15% - Score: 90): This behavior generates substantial network traffic, as each login attempt to the FTP server involves network communication, which can be flagged by intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0046",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8469fbc6-818f-4cc9-9039-34c07dacc707": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8469fbc6-818f-4cc9-9039-34c07dacc707",
    "name": "Atomic - T1112 - Modify Registry",
    "description": "Modifies the Windows registry under the current user profile.\n",
    "functions": [],
    "caller": "fun_34c07dacc707_modify_registry()",
    "fields": [
      {
        "id": "420be831-d700-4553-96d2-393fe507b884",
        "label": "Key path",
        "placeholder": "Software\\TestKey",
        "description": "The registry key path under HKEY_CURRENT_USER. Default is 'Software\\TestKey'.",
        "value": "Software\\TestKey"
      },
      {
        "id": "4a75efa6-b820-49b7-b75f-123a6e3daafc",
        "label": "Value name",
        "placeholder": "TestValue",
        "description": "The name of the registry value. Default is 'TestValue'.",
        "value": "TestValue"
      },
      {
        "id": "ac2a277b-8fa6-4250-b271-606763b14a00",
        "label": "Value data",
        "placeholder": "TestData",
        "description": "The data to store in the registry value. Default is 'TestData'.",
        "value": "TestData"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may modify the registry to store configuration settings or track user activity in a way that remains undetected by antivirus or security tools.",
      "Trojan (Impact: +1): Trojans might use registry modifications to ensure that their payloads execute automatically on startup or to modify system behavior for exploitation.",
      "Virus (Impact: +1): Some viruses modify the registry to disable security features or make it easier to propagate across other systems or users.",
      "Worm (Impact: +1): Worms could alter registry keys to ensure persistence, particularly to maintain their ability to spread across the network or auto-execute after system reboots."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Modifying the registry to control startup programs or settings ensures the malware persists across reboots and can be re-executed automatically when the system starts.",
      "Stealth (Impact: 30% - Score: 80): Registry modifications can be stealthy, particularly when changes are made to non-obvious keys, which may go unnoticed unless the registry is specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 80): Registry keys can be altered or added in a way that hides malicious activity, such as creating entries with seemingly innocuous names or using encrypted values to avoid detection.",
      "Host Noise (Impact: 15% - Score: 60): Modifying the registry generates local system activity, but this is often less noticeable compared to file-based attacks, unless active registry monitoring is in place.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is confined to local system changes in the registry."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0047",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-deabb377-b200-4317-b047-e084d38ad6f8": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-deabb377-b200-4317-b047-e084d38ad6f8",
    "name": "Atomic - T1113 - Screen Capture",
    "description": "Captures a screenshot and saves it to the specified file.\n",
    "functions": [],
    "caller": "fun_e084d38ad6f8_take_screenshot()",
    "fields": [
      {
        "id": "f77fa789-b567-4973-a02e-63e8e4325178",
        "label": "File name",
        "placeholder": "screenshot.png",
        "description": "The filename to save the screenshot. Default is 'screenshot.png'.",
        "value": "screenshot.png"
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
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may capture screenshots to record user activity, gather sensitive data, or track behaviors without the user's knowledge.",
      "Trojan (Impact: +1): Trojans can take screenshots to capture login credentials or other sensitive information displayed on the screen, sending the screenshots back to an attacker."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Taking screenshots does not directly establish persistence, but it may be part of a broader surveillance strategy that continuously monitors the user.",
      "Stealth (Impact: 30% - Score: 80): Screenshot capture is stealthy because it may not be noticeable to the user unless the malware is actively detected by monitoring tools.",
      "Obfuscation (Impact: 10% - Score: 60): Screenshots may be saved in an obfuscated format or stored in non-obvious locations to prevent detection and analysis by the user or security software.",
      "Host Noise (Impact: 15% - Score: 50): Capturing a screenshot generates local system activity, such as file creation and screen capture, but it is relatively subtle unless coupled with other intrusive behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as the screenshot is stored locally unless later exfiltrated."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0048",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:Pillow"
    ]
  },
  "C-cabf43b3-4322-48da-b8f4-7aa117968c12": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-cabf43b3-4322-48da-b8f4-7aa117968c12",
    "name": "Atomic - T1114 - Email Collection",
    "description": "Searches for email files (.eml, .msg) in a specified directory.\n",
    "functions": [],
    "caller": "fun_7aa117968c12_search_email_files()",
    "fields": [
      {
        "id": "7709baf6-d5d1-426a-9861-d907ca005eaf",
        "label": "Directory",
        "placeholder": "./",
        "description": "The directory to search in. Default is './'.",
        "value": "./"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may search for email files to gather sensitive information such as credentials, personal details, or communication history.",
      "Trojan (Impact: +1): Trojans might search for email files to collect data for exfiltration or later use, often looking for specific attachments or content."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Searching for email files doesn’t establish persistence, but it may be part of a larger strategy for exfiltrating personal data or harvesting sensitive information.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy, as searching for email files is a common operation and may go unnoticed unless flagged by security monitoring systems.",
      "Obfuscation (Impact: 10% - Score: 60): The search itself may not be obfuscated, but the files being targeted could be obfuscated or encrypted, making them harder to analyze.",
      "Host Noise (Impact: 15% - Score: 40): Searching through files generates local system activity but is relatively low-profile unless coupled with other malicious behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it involves only local file system scanning."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0049",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-21868b3f-f7d0-4952-b031-1e0fbc796bbb": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-21868b3f-f7d0-4952-b031-1e0fbc796bbb",
    "name": "Atomic - T1115 - Clipboard Data",
    "description": "Copies a command to the clipboard and executes it.\n",
    "functions": [],
    "caller": "fun_1e0fbc796bbb_clipboard_execute()",
    "fields": [
      {
        "id": "30a2566f-d6e4-4fe3-b239-bb54a7bec3b2",
        "label": "Command",
        "placeholder": "echo Hello, World!",
        "description": "The command to copy and execute. Default is 'echo Hello, World!'.",
        "value": "echo Hello, World!"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use the clipboard to execute commands or payloads without the user’s knowledge, bypassing traditional security tools.",
      "Spyware (Impact: +1): Spyware may place commands on the clipboard to track user activity, execute surveillance tasks, or perform malicious actions without user consent.",
      "Trojan (Impact: +1): Trojans might copy commands to the clipboard and execute them, often using the clipboard to temporarily store malicious instructions for later execution.",
      "Virus (Impact: +1): Some viruses use the clipboard to execute commands or propagate themselves by copying and running malicious instructions placed by the attacker.",
      "Worm (Impact: +1): Worms may execute commands stored in the clipboard as part of their infection process, allowing them to spread across systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Copying a command to the clipboard allows for remote or automated execution, which could help establish persistence if the command is part of a larger malicious action.",
      "Stealth (Impact: 30% - Score: 80): Using the clipboard to store and execute commands is a stealthy method, as it can be unnoticed by users and traditional security tools unless monitored specifically.",
      "Obfuscation (Impact: 10% - Score: 70): The use of the clipboard can be an obfuscation technique, allowing malware to execute commands in a less detectable manner, particularly if the commands are not written explicitly to disk.",
      "Host Noise (Impact: 15% - Score: 50): This behavior generates local system activity, such as copying commands to the clipboard and executing them, which could be logged or detected if actively monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as the action is performed locally on the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0050",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-2f289ad7-bc38-4f7c-8c91-bb48de2474e4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2f289ad7-bc38-4f7c-8c91-bb48de2474e4",
    "name": "Atomic - T1119 - Automated Collection",
    "description": "Searches for files with a specific extension in a given directory, creates a destination folder, and moves the found files there.\n",
    "functions": [],
    "caller": "fun_bb48de2474e4_search_and_move()",
    "fields": [
      {
        "id": "efc99756-0aaf-4496-a00e-873102301acf",
        "label": "Extension",
        "placeholder": ".txt",
        "description": "The file extension to search for. Default is '.txt'.",
        "value": ".txt"
      },
      {
        "id": "adf25679-5075-447a-bec5-b1f2ac89e408",
        "label": "Search directory",
        "placeholder": "./",
        "description": "The directory to search in. Default is './'.",
        "value": "./"
      },
      {
        "id": "ca460ad5-e68a-4c0c-80e6-6b476f93928e",
        "label": "Destination directory",
        "placeholder": "./moved_files",
        "description": "The directory where files will be moved. Default is './moved_files'.",
        "value": "./moved_files"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may search for specific files and move them to a hidden directory, either to collect sensitive data or to track user activity.",
      "Trojan (Impact: +1): Trojans might move files to a different location on the system to hide malicious files or to facilitate later exfiltration.",
      "Virus (Impact: +1): Some viruses use this method to hide or manipulate files by moving them into new locations, often to evade detection by antivirus tools.",
      "Worm (Impact: +1): Worms could use this technique to propagate by searching for specific file types and moving them into a folder that facilitates infection or file sharing."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Moving files into a new folder can help maintain persistence, especially if the malware hides itself or important files in a less obvious location.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy, as moving files can be done without immediately raising suspicion, especially if it uses normal file management commands.",
      "Obfuscation (Impact: 10% - Score: 80): Moving files into a newly created folder can obfuscate their true intent, particularly if the folder is hidden or named ambiguously to prevent detection.",
      "Host Noise (Impact: 15% - Score: 60): This activity generates local file system activity, such as file reads, writes, and moves, which could be detected by file integrity monitoring tools or security logs.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves only local file management operations."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0051",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-1f162e88-3413-47e5-8efe-076388035e37": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-1f162e88-3413-47e5-8efe-076388035e37",
    "name": "Atomic - T1120 - Peripheral Device Discovery",
    "description": "Gathers information about attached peripheral devices and components connected to the host.\n",
    "functions": [],
    "caller": "fun_076388035e37_gather_peripherals()",
    "fields": [
      {
        "id": "c79021d2-760a-4a65-9fca-52fdbb7d2068",
        "label": "Output file",
        "placeholder": "peripherals.txt",
        "description": "The file name to save the gathered information. Default is 'peripherals.txt'.",
        "value": "peripherals.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may gather information about peripheral devices to evade detection, hide their presence, or identify devices for further exploitation or manipulation.",
      "Spyware (Impact: +1): Spyware might collect data on connected devices to track usage, monitor activity, or exfiltrate data from devices like USB drives or printers.",
      "Trojan (Impact: +1): Trojans may retrieve information about peripheral devices to assist in targeting specific hardware for attacks or to facilitate further exploitation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering device information doesn’t establish persistence but may help the attacker identify potential targets for further attack or surveillance.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy, as it does not directly alert the user, but could be detected by more advanced security tools that monitor system calls or device interactions.",
      "Obfuscation (Impact: 10% - Score: 60): The process of gathering device information can be obfuscated, especially if the data is stored in a non-visible or misleading location.",
      "Host Noise (Impact: 15% - Score: 50): This action generates minimal local system activity but may trigger some logging or notifications if the system is actively monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it involves only local information gathering from attached devices."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0052",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-cc17dd3e-c6e6-47e5-b3f8-083ab42dcb77": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-cc17dd3e-c6e6-47e5-b3f8-083ab42dcb77",
    "name": "Atomic - T1123 - Audio Capture",
    "description": "Records audio from the default recording device and saves it to a file.\n",
    "functions": [],
    "caller": "fun_083ab42dcb77_record_audio()",
    "fields": [
      {
        "id": "84400693-5b8e-496f-a132-f755668bbc4e",
        "label": "File name",
        "placeholder": "recording.wav",
        "description": "The filename to save the recording. Default is 'recording.wav'.",
        "value": "recording.wav"
      },
      {
        "id": "b7ea2a2a-4d8c-4bb9-8bb0-54c570f98ccc",
        "label": "Duration",
        "placeholder": "5",
        "description": "The duration of the recording in seconds. Default is '5'.",
        "value": "5"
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
      "persistence": "40",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may record audio from the default recording device to capture sensitive conversations or data for exfiltration.",
      "Trojan (Impact: +1): Trojans might use audio recording to gather information, such as login credentials or personal conversations, which can later be exfiltrated."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): Recording audio does not directly establish persistence but can be used to continually collect information over time if re-triggered.",
      "Stealth (Impact: 30% - Score: 80): This activity is stealthy because users are often unaware of audio being recorded, especially if the recording software runs in the background without any notification.",
      "Obfuscation (Impact: 10% - Score: 70): The audio file may be obfuscated by using non-obvious file formats, encoding, or encryption, making it harder to detect or analyze by security tools.",
      "Host Noise (Impact: 15% - Score: 60): Recording audio generates local system activity, such as file writing and processing, but this is generally not very noisy unless the audio file is large or the recording process is continuous.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as the audio is being recorded and saved locally unless further exfiltrated."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0053",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-b52e5e32-3d54-4bc8-9582-67d48cd43da7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b52e5e32-3d54-4bc8-9582-67d48cd43da7",
    "name": "Atomic - T1124 - System Time Discovery",
    "description": "Gathers system time and time zone settings from the local system.\n",
    "functions": [],
    "caller": "fun_67d48cd43da7_gather_system_time()",
    "fields": [
      {
        "id": "aff9d977-8514-402a-b6a0-15361f40b292",
        "label": "Target",
        "placeholder": "local",
        "description": "'local' for local system, or a remote hostname/IP. Default is 'local'.",
        "value": "local"
      },
      {
        "id": "fdc7a13f-3fb5-49a5-8178-a279126f2467",
        "label": "File name",
        "placeholder": "system_time.txt",
        "description": "The filename to save the time details. Default is 'system_time.txt'.",
        "value": "system_time.txt"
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
      "persistence": "20",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "40",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may gather time and time zone information to align malicious activity with specific times or avoid detection by syncing with system settings.",
      "Spyware (Impact: +1): Spyware could collect system time settings to tailor attacks based on the local system's schedule or to track user activity over time.",
      "Trojan (Impact: +1): Trojans might use time information to adjust their execution or to hide actions during off-hours to avoid detection by users or administrators."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 20): Gathering time and time zone information does not establish persistence but may be used to assist in planning actions or maintaining stealth.",
      "Stealth (Impact: 30% - Score: 70): This behavior is moderately stealthy because gathering time information is not typically flagged, but it could raise suspicion if done in conjunction with other malicious activities.",
      "Obfuscation (Impact: 10% - Score: 60): The gathered time information can help obfuscate the malware's actions, such as synchronizing its activity with system operations or other processes.",
      "Host Noise (Impact: 15% - Score: 40): This action generates minimal local system activity and is unlikely to cause significant disruption unless coupled with other suspicious behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it involves local system time settings."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0054",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-81d3ec6a-ea70-4a5b-aa95-d5a70600adec": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-81d3ec6a-ea70-4a5b-aa95-d5a70600adec",
    "name": "Atomic - T1125 - Video Capture",
    "description": "Creates a registry artifact to mimic system behavior.\n",
    "functions": [],
    "caller": "fun_d5a70600adec_create_registry_artifact()",
    "fields": [
      {
        "id": "89d39c29-78be-4a27-91d0-2294626f2ee5",
        "label": "Path",
        "placeholder": "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\CapabilityAccessManager\\ConsentStore\\webcam\\NonPackaged\\C:#Windows#Temp#atomic.exe",
        "description": "The registry key path. Default is a webcam-related path.",
        "value": "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\CapabilityAccessManager\\ConsentStore\\webcam\\NonPackaged\\C:#Windows#Temp#atomic.exe"
      },
      {
        "id": "151fd53a-47d1-4e6d-93b0-972a188fcd3f",
        "label": "Value name",
        "placeholder": "LastUsedTimeStart",
        "description": "The name of the registry value. Default is 'LastUsedTimeStart'.",
        "value": "LastUsedTimeStart"
      },
      {
        "id": "63291b44-faac-4f13-9d9d-1885d3c38804",
        "label": "Data",
        "placeholder": "a273b6f07104d601",
        "description": "The binary data to set. Default is 'a273b6f07104d601'.",
        "value": "a273b6f07104d601"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may create registry artifacts to mimic legitimate system behavior, making it more difficult for users or security software to detect the malicious activity.",
      "Trojan (Impact: +1): Trojans can modify the registry to introduce fake entries that mimic system processes or behaviors, allowing the malware to persist undetected.",
      "Virus (Impact: +1): Some viruses use this technique to disguise their activity in the registry, making it appear as a normal part of the system to avoid detection.",
      "Worm (Impact: +1): Worms may use registry modifications to mimic legitimate system operations and maintain persistence across reboots, helping the malware evade detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Creating registry artifacts ensures persistence, as the fake system entries allow the malware to reinstate itself or continue operating after a reboot.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy, as the artifact mimics legitimate system behavior, making it difficult for security software or users to differentiate it from normal registry entries.",
      "Obfuscation (Impact: 10% - Score: 80): The registry modification is obfuscated by mimicking system entries, which helps to hide the malicious activity and evade detection by both manual inspection and automated tools.",
      "Host Noise (Impact: 15% - Score: 50): Modifying the registry generates some local system activity, but this is typically low-profile unless actively monitored for unusual registry changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it involves local system registry changes only."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0055",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-faac2703-247e-421d-ae70-1fc50e3f7c96": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-faac2703-247e-421d-ae70-1fc50e3f7c96",
    "name": "Atomic - T1127 - Trusted Developer Utilities Proxy Execution",
    "description": "Decodes a base64-encoded JavaScript file and compiles it using MSBuild (msbuild.exe).\n",
    "functions": [],
    "caller": "fun_1fc50e3f7c96_compile_js()",
    "fields": [
      {
        "id": "3186294a-b7a2-4f29-9371-53b7d575db16",
        "label": "Base64 JS code",
        "placeholder": "ZWNobyAnSGVsbG8gd29ybGQnOw==",
        "description": "The base64-encoded JavaScript code. Default is 'ZWNobyAnSGVsbG8gd29ybGQnOw==' (echo 'Hello world').",
        "value": "ZWNobyAnSGVsbG8gd29ybGQnOw=="
      },
      {
        "id": "36565b07-2849-4518-a52b-040d4703bd02",
        "label": "Output file",
        "placeholder": "output.exe",
        "description": "The filename for the compiled executable. Default is 'output.exe'.",
        "value": "output.exe"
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
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans may decode base64-encoded JavaScript and compile it using MSBuild to execute malicious payloads without being easily detected by security software.",
      "Virus (Impact: +1): Some viruses use this technique to execute obfuscated payloads or scripts, leveraging MSBuild, a legitimate tool, to bypass security systems.",
      "Worm (Impact: +1): Worms may use MSBuild to compile and run JavaScript files, allowing them to propagate or execute malicious payloads across networks in a stealthy manner."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Compiling the decoded JavaScript using MSBuild can establish persistence, especially if the malicious payload is designed to run automatically or create further malicious components.",
      "Stealth (Impact: 30% - Score: 90): This action is highly stealthy because MSBuild is a legitimate Windows tool often used in development, making it harder for security tools to flag or detect the use of it for malicious purposes.",
      "Obfuscation (Impact: 10% - Score: 90): The base64 encoding and the use of MSBuild for compilation provide significant obfuscation, making it difficult for antivirus or intrusion detection systems to analyze or detect the malicious code.",
      "Host Noise (Impact: 15% - Score: 70): Using MSBuild to compile and run a JavaScript file generates local system activity, but this activity is typically low-profile unless actively monitored for unusual uses of MSBuild.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves only local file decoding and execution through MSBuild."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0056",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-91caf438-abea-460b-be05-e082cabbc6b6": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-91caf438-abea-460b-be05-e082cabbc6b6",
    "name": "Atomic - T1129 - Server Software Component",
    "description": "Loads a DLL using the Windows native API.\n",
    "functions": [],
    "caller": "fun_e082cabbc6b6_load_dll()",
    "fields": [
      {
        "id": "c7b2dfb7-7a6b-4c7a-a388-0c0ad21eef4c",
        "label": "DLL path",
        "placeholder": "C:\\Windows\\System32\\example.dll",
        "description": "The full path to the DLL. Default is 'C:\\Windows\\System32\\example.dll'.",
        "value": "C:\\Windows\\System32\\example.dll"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may load DLLs using the Windows native API to inject code into legitimate processes, allowing them to maintain control without detection.",
      "Spyware (Impact: +1): Spyware might use this technique to load malicious DLLs that monitor user activity or exfiltrate data while blending in with normal system operations.",
      "Trojan (Impact: +1): Trojans often use DLL injection to execute malicious code within the context of a legitimate process, bypassing security tools.",
      "Virus (Impact: +1): Some viruses use DLL loading through the Windows API to propagate, hide, or execute payloads within the system.",
      "Worm (Impact: +1): Worms may use this method to load payloads that facilitate further propagation across systems or networks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Loading a DLL via the Windows native API can help establish persistence, particularly if the DLL is injected into critical system processes that remain running across reboots.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy because loading a DLL through the native API allows it to execute without triggering alarms, especially when done in the context of legitimate processes.",
      "Obfuscation (Impact: 10% - Score: 80): The use of DLL injection through native API functions makes the attack harder to detect and analyze, as the injected code can be disguised as part of a normal system process.",
      "Host Noise (Impact: 15% - Score: 70): This action generates local system activity, such as process manipulation and memory changes, which could be detected by advanced monitoring tools, though it is typically low-profile.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is purely a local action involving DLL injection and execution within the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0057",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-7a65f1f1-3a6d-4a2a-ba64-f4b86408c395": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-7a65f1f1-3a6d-4a2a-ba64-f4b86408c395",
    "name": "Atomic - T1132 - Data Encoding",
    "description": "Generates random data, encodes it using base64, and sends it to a specified endpoint.\n",
    "functions": [],
    "caller": "fun_f4b86408c395_send_encoded_data()",
    "fields": [
      {
        "id": "49b21132-10b5-4657-8ef5-6b98a2d21611",
        "label": "Endpoint",
        "placeholder": "http://example.com",
        "description": "The target URL to send the encoded data. Default is 'http://example.com'.",
        "value": "http://example.com"
      },
      {
        "id": "b24c473a-ac6b-4c08-985e-84b6759d34ed",
        "label": "Iteration",
        "placeholder": "10",
        "description": "The number of times to generate and send data. Default is '10'.",
        "value": "10"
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
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may generate random data to send to a command-and-control (C2) server in base64-encoded form, helping to avoid detection and evade traffic monitoring.",
      "Spyware (Impact: +1): Spyware may use this method to obfuscate exfiltrated data by encoding it in base64 and sending it to a remote server, making it harder to detect during transmission.",
      "Trojan (Impact: +1): Trojans might use this technique to send encoded data, such as stolen information, to an external attacker, reducing the likelihood of detection by security systems.",
      "Worm (Impact: +1): Worms may use this method to exfiltrate data or communicate with other infected systems, encoding data to hide its true nature."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Sending random data encoded in base64 doesn’t establish persistence directly, but it could be part of a broader strategy for maintaining communication with the attacker.",
      "Stealth (Impact: 30% - Score: 80): Base64 encoding makes the data appear less suspicious during transmission, blending in with normal web traffic, especially if encrypted or obfuscated.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding effectively obfuscates the original data, making it harder for security tools to recognize malicious content or data exfiltration attempts.",
      "Host Noise (Impact: 15% - Score: 60): This action generates local activity, such as data generation and file manipulation, but the noise is typically not high unless the generated data is large or frequently sent.",
      "Network Noise (Impact: 15% - Score: 90): Sending base64-encoded data generates noticeable network traffic, especially if the data volume is large or the communication happens repeatedly, which can be detected by network monitoring systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0058",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-2f9447fe-eba2-433e-9d71-10e0ac898160": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-2f9447fe-eba2-433e-9d71-10e0ac898160",
    "name": "Atomic - T1134 - Access Token Manipulation",
    "description": "Uses DuplicateTokenEx to duplicate a process token and impersonates the user.\n",
    "functions": [],
    "caller": "fun_10e0ac898160_duplicate_token_ex()",
    "fields": [
      {
        "id": "fd20207c-570f-42b5-8eee-9a0b3d39589d",
        "label": "Target PID",
        "placeholder": "1000",
        "description": "The process ID to duplicate the token from. Default is '1000'.",
        "value": "1000"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can use `DuplicateTokenEx` to impersonate a user or system account to gain elevated privileges, hide malicious activities, and maintain control over the system without detection.",
      "Trojan (Impact: +1): Trojans may impersonate a user by duplicating process tokens, allowing them to bypass security controls and execute actions that would typically require administrative access.",
      "Virus (Impact: +1): Some viruses use impersonation to gain higher privileges or to run malicious payloads under the guise of a legitimate user, avoiding detection by security systems.",
      "Worm (Impact: +1): Worms may use this technique to impersonate legitimate users and propagate across systems, maintaining stealth while performing malicious actions on infected machines."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Impersonating a user using `DuplicateTokenEx` allows the malware to gain elevated privileges and persist in the system without triggering security alerts that might otherwise block lower-privileged activities.",
      "Stealth (Impact: 30% - Score: 90): This method is highly stealthy, as impersonating legitimate users or processes allows malware to operate without raising suspicion and bypasses traditional user-based security checks.",
      "Obfuscation (Impact: 10% - Score: 90): The impersonation of a user through token duplication obfuscates the malicious intent, as the malware can now perform actions under a trusted process or account, reducing detection chances.",
      "Host Noise (Impact: 15% - Score: 80): This technique generates local system activity, particularly in the form of process manipulation and token duplication, which could be detected if system process monitoring is in place.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it operates entirely within the local system to impersonate a user."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0059",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-97a5a6c1-1804-4288-9048-d98370f6e367": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-97a5a6c1-1804-4288-9048-d98370f6e367",
    "name": "Atomic - T1134 - Access Token Manipulation",
    "description": "Uses DuplicateTokenEx to duplicate a process token and impersonates the user.\n",
    "functions": [],
    "caller": "fun_d98370f6e367_duplicate_token_ex()",
    "fields": [
      {
        "id": "483673b3-f0bc-4aee-a801-8c76b759eee2",
        "label": "Target process",
        "placeholder": "explorer.exe",
        "description": "The process name to duplicate the token from. Default is 'explorer.exe'.",
        "value": "explorer.exe"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can use `DuplicateTokenEx` to impersonate a user or system account to gain elevated privileges, execute malicious code with higher rights, and hide from detection by using trusted processes.",
      "Trojan (Impact: +1): Trojans may impersonate a user by duplicating a process token, allowing them to bypass security restrictions and access sensitive system areas while appearing as a legitimate user.",
      "Virus (Impact: +1): Some viruses use this method to elevate their privileges or impersonate an admin user to execute malicious actions that would typically require elevated permissions.",
      "Worm (Impact: +1): Worms may use token duplication to impersonate a user or system process, which can help them propagate further across systems by executing malicious commands as a trusted process."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Impersonating a user through `DuplicateTokenEx` allows malware to bypass restrictions and persist in executing malicious actions without being detected by monitoring systems focused on normal user activities.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy, as impersonating an authorized user or system account enables malware to perform actions unnoticed by security defenses that rely on user-level access restrictions.",
      "Obfuscation (Impact: 10% - Score: 90): Token duplication provides strong obfuscation, as the malware appears to operate under a legitimate process or user context, hiding its malicious intent from security systems.",
      "Host Noise (Impact: 15% - Score: 80): While this behavior does generate local activity related to token duplication, it is often difficult to detect unless specifically monitored for such low-level process manipulations.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic as it involves local actions for impersonating a user or system process."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0060",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-6be1c185-3041-4faa-b415-9068c22d53b7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-6be1c185-3041-4faa-b415-9068c22d53b7",
    "name": "Atomic - T1135 - Network Share Discovery",
    "description": "Lists shared folders and drives on a remote system.\n",
    "functions": [],
    "caller": "fun_9068c22d53b7_list_shared_resources()",
    "fields": [
      {
        "id": "464e3cb0-4548-466c-a211-7722949ca8ec",
        "label": "Remote host",
        "placeholder": "127.0.0.1",
        "description": "The remote hostname or IP address. Default is '127.0.0.1'.",
        "value": "127.0.0.1"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "40",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may list shared folders and drives on a remote system to gather information for data exfiltration or surveillance purposes.",
      "Trojan (Impact: +1): Trojans may enumerate shared resources on a remote system to identify files or directories of interest to exploit, steal, or further compromise the system.",
      "Worm (Impact: +1): Worms may list shared folders and drives on remote systems to identify vulnerable systems to spread the infection or exfiltrate data."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 40): This action does not directly establish persistence but may be used to gather information to further an attack, such as finding files for exfiltration or malware propagation.",
      "Stealth (Impact: 30% - Score: 70): Listing shared folders and drives can be stealthy, as it is a typical network operation and may not immediately raise suspicion unless coupled with other suspicious actions.",
      "Obfuscation (Impact: 10% - Score: 60): The action may be obfuscated if disguised as a normal network activity or hidden within other benign operations, making it harder to detect by security tools.",
      "Host Noise (Impact: 15% - Score: 50): This action generates moderate system activity, including network queries to remote systems, but is relatively low-profile unless part of a larger attack.",
      "Network Noise (Impact: 15% - Score: 80): Listing shared folders and drives on a remote system generates network traffic that can be detected by network intrusion detection systems (IDS), especially if done repeatedly or across multiple systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0061",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-a5cdf2c8-4766-4254-a0b9-2f4f4172b56d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-a5cdf2c8-4766-4254-a0b9-2f4f4172b56d",
    "name": "Atomic - T1136 - Create Account",
    "description": "Creates a new user on the system using the net user command.\n",
    "functions": [],
    "caller": "fun_2f4f4172b56d_create_user()",
    "fields": [
      {
        "id": "454bd131-3e11-4114-b56e-87e3a1054ac6",
        "label": "Username",
        "placeholder": "newuser",
        "description": "The username of the new user. Default is 'newuser'.",
        "value": "newuser"
      },
      {
        "id": "7450aade-1c88-4d48-8c90-491cf301a615",
        "label": "Password",
        "placeholder": "P@ssw0rd",
        "description": "The password for the new user. Default is 'P@ssw0rd'.",
        "value": "P@ssw0rd"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can create a new user account to maintain control over the system and evade detection, allowing the attacker to access the system later with the newly created account.",
      "Trojan (Impact: +1): Trojans might create a new user to facilitate ongoing control of the system or to disguise their presence by using a non-obvious account.",
      "Virus (Impact: +1): Some viruses create new users to propagate, spread infections, or ensure continued access to the system even if the original infection is removed.",
      "Worm (Impact: +1): Worms may create a new user account to ensure that the worm remains on the system or to facilitate spreading to other systems via shared resources."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Creating a new user allows the attacker to maintain access to the system even if other accounts are modified or deleted, ensuring long-term persistence.",
      "Stealth (Impact: 30% - Score: 80): This technique is fairly stealthy, especially if the new user account is given a non-obvious name or role, making it harder for security tools or administrators to spot.",
      "Obfuscation (Impact: 10% - Score: 70): The new account may be disguised as a legitimate user or process, further obfuscating the malware's presence and avoiding detection.",
      "Host Noise (Impact: 15% - Score: 60): Creating a new user generates some system activity but is generally not highly noticeable unless security tools are actively monitoring user account changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is a local system operation that only affects user account configurations."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0062",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-0ef799eb-2fb6-459e-93c3-dac98311acb4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "no",
    "noise": "host",
    "uuid": "C-0ef799eb-2fb6-459e-93c3-dac98311acb4",
    "name": "Atomic - T1137 - Office Application Startup",
    "description": "Creates a Microsoft Word document with an embedded macro.\n",
    "functions": [],
    "caller": "fun_dac98311acb4_drop_macro_document()",
    "fields": [
      {
        "id": "6e02c862-72b8-48d1-a5d6-53583b44a2f5",
        "label": "File name",
        "placeholder": "document.docm",
        "description": "The name of the document file to create. Default is 'document.docm'.",
        "value": "document.docm"
      },
      {
        "id": "e5e5c658-c724-4b58-a4e7-cdcbabbec912",
        "label": "Macro (base64)",
        "placeholder": "U3ViIEF1dG9PcGVuKCkKICAgIE1zZ0JveCAiVGhpcyBpcyBhIGN1c3RvbSBtYWNybyEiCkVuZCBTdWI=",
        "description": "The base64-encoded macro script. Default is 'U3ViIEF1dG9PcGVuKCkKICAgIE1zZ0JveCAiVGhpcyBpcyBhIGN1c3RvbSBtYWNybyEiCkVuZCBTdWI=' (example encoded text).",
        "value": "U3ViIEF1dG9PcGVuKCkKICAgIE1zZ0JveCAiVGhpcyBpcyBhIGN1c3RvbSBtYWNybyEiCkVuZCBTdWI="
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may create malicious Word documents with embedded macros to execute harmful code or steal sensitive data when opened by the user.",
      "Trojan (Impact: +1): Trojans may use this method to deliver a payload or exploit vulnerabilities in Microsoft Word, tricking users into running the macro and executing the malicious code.",
      "Virus (Impact: +1): Some viruses use Word documents with embedded macros to spread, often by sending infected documents through email or other communication channels.",
      "Worm (Impact: +1): Worms may use this technique to propagate themselves via infected Word documents with macros, allowing them to spread across systems when the document is opened."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Creating a Word document with an embedded macro can ensure persistence, especially if the document is repeatedly opened or shared across multiple systems.",
      "Stealth (Impact: 30% - Score: 90): This behavior is highly stealthy, as macros in Word documents are often overlooked or assumed to be harmless, allowing the malware to execute without immediate detection.",
      "Obfuscation (Impact: 10% - Score: 90): The macro may be obfuscated to hide its true intent, such as encoding the malicious payload or using complex scripting to avoid detection by security software.",
      "Host Noise (Impact: 15% - Score: 50): The creation of the Word document with the macro generates some local activity, but it is generally not noisy unless the macro performs significant actions, like downloading additional malware or modifying system files.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic by itself, as the document is created and stored locally unless the macro attempts to connect to a remote server."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0063",
    "tags": [
      "atomic",
      "windows",
      "python",
      "exl:pywin32"
    ]
  },
  "C-dc4e6b28-9247-4d3f-a195-b74474650b7e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dc4e6b28-9247-4d3f-a195-b74474650b7e",
    "name": "Atomic - T1140 - Deobfuscate/Decode Files or Information",
    "description": "Uses certutil.exe to encode an executable to base64 and decode it back.\n",
    "functions": [],
    "caller": "fun_b74474650b7e_certutil_encode_decode()",
    "fields": [
      {
        "id": "a875ec88-accb-47a1-bd01-613c662fd928",
        "label": "Executable path",
        "placeholder": "C:\\Windows\\System32\\calc.exe",
        "description": "The path to the executable to encode. Default is 'C:\\Windows\\System32\\calc.exe'.",
        "value": "C:\\Windows\\System32\\calc.exe"
      },
      {
        "id": "be92c7cb-9d85-44b6-a56e-b9f20fb56588",
        "label": "Encoded file",
        "placeholder": "encoded.txt",
        "description": "The filename to save the base64-encoded output. Default is 'encoded.txt'.",
        "value": "encoded.txt"
      },
      {
        "id": "e6df02de-9f5f-4471-98ea-2b562e657453",
        "label": "Decoded file",
        "placeholder": "decoded.exe",
        "description": "The filename to save the decoded executable. Default is 'decoded.exe'.",
        "value": "decoded.exe"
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
      "persistence": "70",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans may use certutil.exe to encode and decode malicious executables in base64 format to bypass security detection mechanisms, such as antivirus or firewalls.",
      "Virus (Impact: +1): Some viruses use certutil.exe to obfuscate their payloads by encoding them into base64, making it harder for security systems to detect the malicious code before it is decoded and executed.",
      "Worm (Impact: +1): Worms may leverage certutil.exe to obfuscate payloads, spreading them via email or file sharing while bypassing traditional security filters."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Encoding an executable to base64 and decoding it back can help establish persistence by making the payload less likely to be detected during transit or execution, especially if the decoded file is placed in a non-obvious location.",
      "Stealth (Impact: 30% - Score: 90): The use of certutil.exe for encoding and decoding is highly stealthy because certutil.exe is a legitimate tool, and using it to obfuscate the executable makes it harder for detection tools to identify the payload as malicious.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding is a common obfuscation technique that makes the payload appear as a harmless string of data, reducing the chances of detection by security tools until the executable is decoded.",
      "Host Noise (Impact: 15% - Score: 60): The use of certutil.exe to encode and decode executables generates local system activity, but it’s relatively low-profile unless coupled with other suspicious behaviors like file execution or network connections.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the encoding and decoding process is local to the infected system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0064",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-2a0664b8-358e-4ed0-a34e-b1abb2146c55": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-2a0664b8-358e-4ed0-a34e-b1abb2146c55",
    "name": "Atomic - T1176 - Browser Extensions",
    "description": "Drops a Chrome extension and loads it using --load-extension.\n",
    "functions": [],
    "caller": "fun_b1abb2146c55_drop_chrome_extension()",
    "fields": [
      {
        "id": "5ecd1cdf-34c7-4ec2-ae91-d7fe4214ae9c",
        "label": "Extension dir",
        "placeholder": "chrome_extension",
        "description": "The directory where the extension files will be stored. Default is 'chrome_extension'.",
        "value": "chrome_extension"
      }
    ],
    "category": {
      "adware": "1",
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
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "90"
    },
    "categorydetails": [
      "Adware (Impact: +1): The dropped Chrome extension may display unwanted ads, track user activity, or alter browser behavior to generate revenue for the attacker.",
      "Spyware (Impact: +1): Spyware may use the extension to track user activity, collect sensitive data, or manipulate browsing behavior, all while remaining undetected.",
      "Trojan (Impact: +1): Trojans might load a malicious extension using `--load-extension` to hijack browser sessions, steal data, or redirect users to malicious sites."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): The extension is persistently loaded into Chrome, potentially remaining active on the system even after browser restarts, unless explicitly removed.",
      "Stealth (Impact: 30% - Score: 80): Using the `--load-extension` flag is relatively stealthy, as it bypasses the normal extension installation process, allowing the extension to operate without the user’s knowledge.",
      "Obfuscation (Impact: 10% - Score: 70): The malicious extension might be obfuscated or disguised under a benign name to evade detection by security software or casual inspection.",
      "Host Noise (Impact: 15% - Score: 50): Loading the extension generates some local system activity, but it is relatively low-profile unless the extension performs visible actions such as changing browser behavior or launching external processes.",
      "Network Noise (Impact: 15% - Score: 90): The extension may generate network traffic if it communicates with a remote server for data exfiltration, updates, or to serve ads. This can be easily detected by network monitoring tools."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0065",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-f0d8b5e1-f7df-4152-8bb7-207c241ee889": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-f0d8b5e1-f7df-4152-8bb7-207c241ee889",
    "name": "Atomic - T1197 - BITS Jobs",
    "description": "Uses BITSAdmin to download a file and execute it.\n",
    "functions": [],
    "caller": "fun_207c241ee889_bitsadmin_download_execute()",
    "fields": [
      {
        "id": "e70347aa-d57f-487a-95aa-8c04361df370",
        "label": "URL",
        "placeholder": "http://example.com/file.exe",
        "description": "The URL of the file to download. Default is 'http://example.com/file.exe'.",
        "value": "http://example.com/file.exe"
      },
      {
        "id": "f4036d26-6596-494a-8b09-cf3166fb606a",
        "label": "Output file",
        "placeholder": "downloaded.exe",
        "description": "The local filename to save the downloaded file. Default is 'downloaded.exe'.",
        "value": "downloaded.exe"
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
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use BITSAdmin to download payloads from a remote server and execute them, enabling further control over compromised systems.",
      "Spyware (Impact: +1): Spyware may use BITSAdmin to download malicious files that allow the attacker to surveil user activity or exfiltrate data without detection.",
      "Trojan (Impact: +1): Trojans often use BITSAdmin to download additional malicious payloads and execute them silently, thus maintaining control over the system.",
      "Virus (Impact: +1): Some viruses use BITSAdmin to download and execute files that help them propagate across networks or maintain their presence on infected systems.",
      "Worm (Impact: +1): Worms may use BITSAdmin to download and execute their payloads, facilitating further infection of connected systems."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using BITSAdmin to download and execute files helps ensure persistence, as the files can be downloaded silently and executed with minimal user interaction.",
      "Stealth (Impact: 30% - Score: 90): This method is highly stealthy, as BITSAdmin is a legitimate Windows tool commonly used for background tasks, making it difficult for security tools to detect malicious activity.",
      "Obfuscation (Impact: 10% - Score: 80): The use of BITSAdmin allows the malware to obfuscate its intentions, as downloading and executing files in this manner bypasses standard antivirus or security measures that rely on known file execution patterns.",
      "Host Noise (Impact: 15% - Score: 70): Using BITSAdmin generates minimal local noise, making it harder for security systems to detect unless specifically monitoring background processes or suspicious network activity.",
      "Network Noise (Impact: 15% - Score: 90): Downloading files via BITSAdmin generates network traffic, especially if the downloaded payload is large, which can be detected by network monitoring systems or intrusion detection systems (IDS)."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0066",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-02095b21-8e59-449b-be8c-a48f99500dca": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-02095b21-8e59-449b-be8c-a48f99500dca",
    "name": "Atomic - T1201 - Password Policy Discovery",
    "description": "Dumps the local password policy into a file.\n",
    "functions": [],
    "caller": "fun_a48f99500dca_dump_password_policy()",
    "fields": [
      {
        "id": "d3b9b0ec-2daf-4f0a-8cc0-d8f9d44e1dd3",
        "label": "Output file",
        "placeholder": "password_policy.txt",
        "description": "The local filename to save the password policy. Default is 'password_policy.txt'.",
        "value": "password_policy.txt"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may dump the local password policy to gather information about system security settings, potentially helping attackers plan further actions or find weaknesses to exploit.",
      "Trojan (Impact: +1): Trojans might dump the password policy to gather system configuration data, which could be useful for breaking into the system or adjusting the attack strategy."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Dumping the password policy does not directly establish persistence, but it helps gather crucial information for later exploitation.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy, as dumping the password policy is a legitimate system query, though it may raise suspicion if done repeatedly or in conjunction with other suspicious activities.",
      "Obfuscation (Impact: 10% - Score: 60): While dumping the password policy itself is not obfuscated, the data might be used for further obfuscation, such as finding weak settings to exploit without being detected.",
      "Host Noise (Impact: 15% - Score: 50): This action generates moderate local system activity, including file creation and reading of system settings, but the noise is generally not significant unless combined with other malicious behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the data is collected and stored locally."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0067",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-13e351ab-fc81-4c6c-8cbe-9ecd2f3ff180": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-13e351ab-fc81-4c6c-8cbe-9ecd2f3ff180",
    "name": "Atomic - T1202 - Indirect Command Execution",
    "description": "Uses pcalua.exe to execute a base64-encoded command.\n",
    "functions": [],
    "caller": "fun_9ecd2f3ff180_execute_pcalua()",
    "fields": [
      {
        "id": "f287015e-3714-4b5d-bee9-77b59395e77a",
        "label": "Command (base64)",
        "placeholder": "ZWNobyBoZWxsbw==",
        "description": "The base64-encoded command to execute. Default is 'ZWNobyBoZWxsbw==' (echo hello).",
        "value": "ZWNobyBoZWxsbw=="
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use pcalua.exe to execute base64-encoded commands, allowing them to perform malicious actions under the guise of a legitimate process.",
      "Spyware (Impact: +1): Spyware may leverage pcalua.exe to execute hidden commands that perform surveillance or exfiltrate sensitive data, while remaining undetected.",
      "Trojan (Impact: +1): Trojans often use pcalua.exe to execute obfuscated payloads that are base64-encoded to avoid detection by security systems.",
      "Virus (Impact: +1): Some viruses use pcalua.exe to execute hidden commands or payloads, often encoded in base64 to bypass antivirus and other security measures.",
      "Worm (Impact: +1): Worms can use this method to execute commands or download additional payloads while evading detection, leveraging the native system tool."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using pcalua.exe to execute commands allows malware to run persistently on the system, especially if the base64-encoded command facilitates additional malicious activities or payloads.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy because pcalua.exe is a legitimate Windows utility, and using it to execute base64-encoded commands makes it harder to detect by traditional security tools.",
      "Obfuscation (Impact: 10% - Score: 90): Base64 encoding obfuscates the true nature of the command, making it more difficult for security tools to identify the malicious behavior until the command is decoded and executed.",
      "Host Noise (Impact: 15% - Score: 70): Executing base64-encoded commands generates local system activity, such as process creation and memory modification, but this is generally low-profile unless actively monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves local execution of commands via pcalua.exe."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0068",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-b4f1d08b-81c1-40e1-8da9-51b8fc5d761e": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-b4f1d08b-81c1-40e1-8da9-51b8fc5d761e",
    "name": "Atomic - T1204 - User Execution",
    "description": "Drops a file to the desktop with an attractive name.\n",
    "functions": [],
    "caller": "fun_51b8fc5d761e_drop_file_to_desktop()",
    "fields": [
      {
        "id": "077b1077-b2fa-4e53-9936-62c86f044b89",
        "label": "File name",
        "placeholder": "Important_Document.bat",
        "description": "The name of the file to drop. Default is 'Important_Document.bat'.",
        "value": "Important_Document.bat"
      },
      {
        "id": "184f0cf7-a9c5-4333-87fe-8d089269cf30",
        "label": "Content (base64)",
        "placeholder": "QGVjaG8gb2ZmCmVjaG8gSGVsbG8sIFdvcmxkIQpwYXVzZQo=",
        "description": "The base64-encoded content of the file. Default is 'QGVjaG8gb2ZmCmVjaG8gSGVsbG8sIFdvcmxkIQpwYXVzZQo='.",
        "value": "QGVjaG8gb2ZmCmVjaG8gSGVsbG8sIFdvcmxkIQpwYXVzZQo="
      }
    ],
    "category": {
      "adware": "1",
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
      "persistence": "50",
      "stealth": "60",
      "obfuscation": "70",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Adware (Impact: +1): The file may contain adware, appearing attractive to trick users into clicking and initiating the adware's installation.",
      "Spyware (Impact: +1): Spyware may drop a file with an enticing name to lure users into opening it, potentially leading to the installation of surveillance software or data exfiltration.",
      "Trojan (Impact: +1): Trojans can use attractive file names to disguise malicious payloads, tricking the user into executing the file and allowing the malware to take control of the system.",
      "Virus (Impact: +1): Some viruses drop files with appealing names to encourage users to interact with them, potentially spreading the infection further."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Dropping a file with an attractive name does not directly establish persistence, but if the file is executed, it could lead to malware installation, ensuring long-term access.",
      "Stealth (Impact: 30% - Score: 60): The attractive file name is a social engineering technique designed to avoid suspicion, although the malware might still be detected if the file is scanned by antivirus tools.",
      "Obfuscation (Impact: 10% - Score: 70): The file is often obfuscated by using an appealing name that disguises its true intent, making it more likely that users will execute it unwittingly.",
      "Host Noise (Impact: 15% - Score: 50): Dropping the file generates some system activity, such as file creation, but this is generally not highly noticeable unless the file is executed or interacted with.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as the action is confined to the local file system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0069",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-13698c7f-1b0a-480a-9b19-489a7e3dfc56": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-13698c7f-1b0a-480a-9b19-489a7e3dfc56",
    "name": "Atomic - T1216 - Signed Script Proxy Execution",
    "description": "Executes the signed SyncAppvPublishingServer script to run a base64-encoded PowerShell command.\n",
    "functions": [],
    "caller": "fun_489a7e3dfc56_execute_syncappv()",
    "fields": [
      {
        "id": "e7ed8d8a-82e1-4ee7-a519-40a259f289c2",
        "label": "Command (base64)",
        "placeholder": "ZWNobyBoZWxsbw==",
        "description": "The base64-encoded PowerShell command to execute. Default is 'ZWNobyBoZWxsbw==' (echo hello).",
        "value": "ZWNobyBoZWxsbw=="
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use the signed SyncAppvPublishingServer script to run obfuscated commands, maintaining stealth while executing malicious payloads in a legitimate process.",
      "Spyware (Impact: +1): Spyware may leverage this method to run PowerShell commands covertly, often exfiltrating data or installing further surveillance tools without detection.",
      "Trojan (Impact: +1): Trojans often exploit trusted system scripts like SyncAppvPublishingServer to execute base64-encoded PowerShell commands, enabling further exploitation of the system.",
      "Virus (Impact: +1): Some viruses use this technique to run hidden commands under the guise of legitimate system processes, bypassing security tools designed to detect unusual script activity.",
      "Worm (Impact: +1): Worms may use this method to propagate and execute malicious payloads across multiple systems, leveraging the trusted SyncAppvPublishingServer script to evade detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using a signed, trusted system script ensures that the malicious command remains undetected and executes persistently, as SyncAppvPublishingServer is a legitimate and expected process.",
      "Stealth (Impact: 30% - Score: 90): The use of a signed system script and base64 encoding makes this method highly stealthy, as it mimics legitimate activity and obfuscates the true intent of the command.",
      "Obfuscation (Impact: 10% - Score: 90): The base64 encoding of the PowerShell command hides the actual malicious activity, making it harder for security tools to analyze or detect the payload before execution.",
      "Host Noise (Impact: 15% - Score: 70): While using a legitimate system script reduces suspicion, executing PowerShell commands and modifying system processes generates activity that can be detected by system and security monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the executed PowerShell command attempts to exfiltrate data or communicate with external servers."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0070",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8ca46d2b-8882-44b4-b2ad-16f65f907760": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8ca46d2b-8882-44b4-b2ad-16f65f907760",
    "name": "Atomic - T1217 - Browser Bookmark Discovery",
    "description": "Enumerates bookmarks from Chrome and writes them to a file.\n",
    "functions": [],
    "caller": "fun_16f65f907760_enum_chrome_bookmarks()",
    "fields": [
      {
        "id": "0617988e-2987-423e-b633-c3305d0aa8c3",
        "label": "Output file",
        "placeholder": "chrome_bookmarks.txt",
        "description": "The local filename to save the bookmarks. Default is 'chrome_bookmarks.txt'.",
        "value": "chrome_bookmarks.txt"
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
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may enumerate Chrome bookmarks to gather sensitive data, such as stored links or credentials, for surveillance or exfiltration.",
      "Trojan (Impact: +1): Trojans may extract bookmarks from the browser as part of data collection, potentially using the information for targeted attacks or further exploitation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Enumerating bookmarks does not establish persistence but may provide useful information for later exploitation or data exfiltration.",
      "Stealth (Impact: 30% - Score: 80): This behavior is stealthy because accessing and enumerating browser bookmarks is typically a benign operation that may go unnoticed unless monitored closely.",
      "Obfuscation (Impact: 10% - Score: 60): The bookmarks may be obfuscated or saved in a non-obvious location to evade detection by security tools or the user.",
      "Host Noise (Impact: 15% - Score: 50): Enumerating bookmarks generates some local system activity, particularly involving reading the browser's stored files, but this is usually low-profile.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is purely a local operation within the browser's data files."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0071",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8acb34b7-9f11-4ec4-a209-40467b974154": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8acb34b7-9f11-4ec4-a209-40467b974154",
    "name": "Atomic - T1218 - Signed Binary Proxy Execution",
    "description": "Uses mavinject.exe to inject a DLL into a running process.\n",
    "functions": [],
    "caller": "fun_40467b974154_inject_dll()",
    "fields": [
      {
        "id": "05d9456b-8e5b-45f8-8189-0c8059d219c5",
        "label": "Process name",
        "placeholder": "explorer.exe",
        "description": "The name of the process to inject into. Default is 'explorer.exe'.",
        "value": "explorer.exe"
      },
      {
        "id": "f32dfdd7-0863-46fb-b4f0-270e2fd3b78e",
        "label": "DLL path",
        "placeholder": "C:\\example.dll",
        "description": "The full path to the DLL to inject. Default is 'C:\\example.dll'.",
        "value": "C:\\example.dll"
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
      "virus": "1",
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use mavinject.exe to inject malicious DLLs into trusted system processes to maintain control over the system while evading detection.",
      "Spyware (Impact: +1): Spyware may inject a DLL into a running process to silently collect data, monitor activity, or exfiltrate information without the user’s knowledge.",
      "Trojan (Impact: +1): Trojans often use DLL injection to load their payloads into running processes, bypassing security tools by making the malicious code appear part of a legitimate process.",
      "Virus (Impact: +1): Some viruses inject DLLs into running processes to hide their activities, making it difficult to detect their presence or behavior.",
      "Worm (Impact: +1): Worms may use DLL injection to propagate themselves or further infect other systems by injecting malicious code into legitimate processes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Injecting a DLL into a running process helps ensure the malware’s persistence, especially if the injected code facilitates automatic execution or further exploitation of the system.",
      "Stealth (Impact: 30% - Score: 90): This behavior is highly stealthy because it allows the malware to operate inside trusted processes, evading detection by security tools that focus on abnormal executable behavior.",
      "Obfuscation (Impact: 10% - Score: 90): DLL injection obfuscates the malware’s presence, as the malicious code runs in the context of a legitimate process, making it harder to analyze and identify.",
      "Host Noise (Impact: 15% - Score: 80): Injecting a DLL into a running process generates local system activity, such as modifying process memory and thread management, which could be detected if security monitoring tools are watching closely.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates purely on the local system through DLL injection into a process."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0072",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8c7ee730-d3cb-4860-af06-c3c1c0a2367f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8c7ee730-d3cb-4860-af06-c3c1c0a2367f",
    "name": "Atomic - T1220 - XSL Script Processing",
    "description": "Uses WMIC to dump the process list into a file.\n",
    "functions": [],
    "caller": "fun_c3c1c0a2367f_dump_process_list()",
    "fields": [
      {
        "id": "b0b68f8f-49b8-4ac1-9855-d924acd63891",
        "label": "Output file",
        "placeholder": "process_list.xml",
        "description": "The filename to save the process list. Default is 'process_list.xml'.",
        "value": "process_list.xml"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use WMIC to gather information about running processes to monitor the system and identify potential targets for further exploitation or hiding malicious processes.",
      "Spyware (Impact: +1): Spyware may dump the process list to collect data about running applications or track user activity without detection.",
      "Trojan (Impact: +1): Trojans can use WMIC to extract the process list to determine which processes to target or to facilitate the execution of additional payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Dumping the process list does not establish persistence, but it may be used to gather information for further exploitation or malicious actions.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy as querying the process list via WMIC is a legitimate operation, but it could raise suspicion if done repeatedly or in combination with other malicious activity.",
      "Obfuscation (Impact: 10% - Score: 60): While dumping the process list itself is not obfuscated, the information can be used to identify processes for further obfuscation or hiding malicious activities.",
      "Host Noise (Impact: 15% - Score: 50): This action generates local system activity, such as querying process information and writing to a file, which could be logged or detected by monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is confined to local system operations."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0073",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-4bd69a9c-4e47-4973-9c30-fc7e99b7de6f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-4bd69a9c-4e47-4973-9c30-fc7e99b7de6f",
    "name": "Atomic - T1222 - File and Directory Permissions Modification",
    "description": "Uses reg.exe to enable both 'remote to local' and 'remote to remote' symbolic links.\n",
    "functions": [],
    "caller": "fun_fc7e99b7de6f_enable_symlinks()",
    "fields": [
      {
        "id": "9af08053-8ff8-4d3a-b8b9-2d722fa4d935",
        "label": "Registry file",
        "placeholder": "enable_symlinks.reg",
        "description": "The filename to save the registry changes. Default is 'enable_symlinks.reg'.",
        "value": "enable_symlinks.reg"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can use symbolic links to create persistent paths for malicious files or tools, allowing them to remain undetected by redirecting legitimate processes to malicious locations.",
      "Trojan (Impact: +1): Trojans might enable symbolic links to allow them to hide malicious code in otherwise trusted directories or redirect legitimate applications to malicious payloads.",
      "Virus (Impact: +1): Some viruses use symbolic links to propagate or mask their presence by creating hidden paths that are not immediately noticeable to users or security tools.",
      "Worm (Impact: +1): Worms can use symbolic links to spread across systems or networks, ensuring that malicious code can propagate through local or remote connections by exploiting vulnerabilities in link paths."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Enabling symbolic links ensures that the malicious software can persist even after reboots, as the links create hidden pathways for malicious files or actions to be executed automatically.",
      "Stealth (Impact: 30% - Score: 90): This method is highly stealthy because symbolic links can hide malicious files or redirect legitimate processes without raising immediate suspicion, allowing the malware to operate unnoticed.",
      "Obfuscation (Impact: 10% - Score: 80): The use of symbolic links makes it difficult to track malicious files, as they appear to be in legitimate locations or directories, thus obfuscating the true nature of the attack.",
      "Host Noise (Impact: 15% - Score: 60): Creating symbolic links generates local system activity, but it is relatively low-profile unless specifically monitored for unusual registry or file system changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is a local system operation that manipulates the file system or registry settings."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0074",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-880a1abf-530c-4902-9b9c-ccc9154f5937": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-880a1abf-530c-4902-9b9c-ccc9154f5937",
    "name": "Atomic - T1482 - Domain Trust Discovery",
    "description": "Retrieves Active Directory domain information and writes it to a file.\n",
    "functions": [],
    "caller": "fun_ccc9154f5937_get_ad_domain_info()",
    "fields": [
      {
        "id": "dd33ff3e-bf91-472e-8826-247d21c6f988",
        "label": "Output file",
        "placeholder": "ad_domain_info.txt",
        "description": "The local filename to save the AD domain information. Default is 'ad_domain_info.txt'.",
        "value": "ad_domain_info.txt"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may retrieve Active Directory domain information to gather data about the network environment, which could be used for further attacks or exfiltration.",
      "Trojan (Impact: +1): Trojans may use this information to map the network and identify potential targets for further exploitation, such as high-value user accounts or system configurations."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Retrieving Active Directory information doesn’t establish persistence by itself, but it could be used to gather data for later exploitation or lateral movement within the network.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy because querying domain information may not immediately raise suspicion, especially if performed during normal network operations.",
      "Obfuscation (Impact: 10% - Score: 60): While the action itself is not obfuscated, the information retrieved may be used for further obfuscation, such as hiding the true purpose of network interactions or identifying vulnerable systems.",
      "Host Noise (Impact: 15% - Score: 50): This activity generates moderate local system activity but is typically low-profile unless combined with more intrusive actions, such as further enumeration or exfiltration.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the gathered information is subsequently exfiltrated to a remote server."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0075",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-985214e6-2e31-471e-bba2-8d154bc66520": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-985214e6-2e31-471e-bba2-8d154bc66520",
    "name": "Atomic - T1484 - Domain Policy Modification",
    "description": "Modifies a specific Group Policy Object (GPO) registry setting.\n",
    "functions": [],
    "caller": "fun_8d154bc66520_modify_gpo_settings()",
    "fields": [
      {
        "id": "73d35d63-fdf3-482f-a883-2b4c0e5d46ef",
        "label": "Setting name",
        "placeholder": "EnableSmartScreen",
        "description": "The GPO setting to modify. Options: 'GroupPolicyRefreshTimeDC', 'GroupPolicyRefreshTimeOffsetDC', 'GroupPolicyRefreshTime', 'GroupPolicyRefreshTimeOffset', 'EnableSmartScreen'. Default is 'EnableSmartScreen'.",
        "value": "EnableSmartScreen"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may modify Group Policy settings to disable security controls, maintain control over system configurations, or prevent detection by hiding their presence from users and security tools.",
      "Trojan (Impact: +1): Trojans may modify GPO settings to alter system behaviors, such as disabling updates, blocking antivirus software, or preventing the execution of certain tasks that could interfere with malware activities.",
      "Virus (Impact: +1): Some viruses modify Group Policy settings to ensure persistence or to block security tools from identifying or removing them.",
      "Worm (Impact: +1): Worms may modify GPO settings to ensure that the infection is spread across systems or to evade detection while continuing to propagate within a network."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Modifying GPO settings through registry changes ensures that malware can maintain control of the system and prevent corrective actions (e.g., disabling updates or security monitoring) even after reboots.",
      "Stealth (Impact: 30% - Score: 80): This action is stealthy because altering GPO settings, especially through registry changes, can prevent detection and block system administrators or security tools from noticing abnormal activities.",
      "Obfuscation (Impact: 10% - Score: 80): The modification of Group Policy settings can be used to obfuscate malicious activities by disabling certain detection mechanisms, like alerts or event logging, or by hiding system changes that could trigger alarms.",
      "Host Noise (Impact: 15% - Score: 70): While modifying the registry does generate local system activity, it may go unnoticed unless registry changes are specifically monitored, making it a relatively quiet attack unless combined with other behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation that alters system settings via the registry."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0076",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-93af9ecd-3803-4fe7-b9bb-dcc99e241495": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-93af9ecd-3803-4fe7-b9bb-dcc99e241495",
    "name": "Atomic - T1485 - Data Destruction",
    "description": "Overwrites a file with random data of the same size and then deletes it.\n",
    "functions": [],
    "caller": "fun_dcc99e241495_overwrite_and_delete()",
    "fields": [
      {
        "id": "854bd733-6c5e-42f4-8988-fa81c765bd0e",
        "label": "File path",
        "placeholder": "example.txt",
        "description": "The path to the file to overwrite and delete. Default is 'example.txt'.",
        "value": "example.txt"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "0",
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may overwrite and delete files to erase traces of their presence or to prevent detection by deleting logs, configuration files, or other evidence of infection.",
      "Trojan (Impact: +1): Trojans might use this method to destroy files that could reveal their existence or to delete files that are part of their payload after execution.",
      "Virus (Impact: +1): Some viruses overwrite files to remove forensic evidence of the infection or to prevent recovery of malicious files that may be detected.",
      "Worm (Impact: +1): Worms could overwrite files with random data to corrupt or destroy files that could be used to track their activity, followed by deleting the file to avoid detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence, as the file is deleted after being overwritten, but it helps in eliminating traces that could lead to detection or analysis.",
      "Stealth (Impact: 30% - Score: 80): Overwriting files with random data and deleting them is highly stealthy, as it can destroy or mask important files without alerting the user or security tools unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 90): The action of overwriting files with random data and then deleting them effectively obfuscates the malware’s activities by erasing any evidence that could be used for analysis or detection.",
      "Host Noise (Impact: 15% - Score: 80): This action generates significant local system activity, particularly file I/O operations, but it is relatively quiet unless file modifications are actively monitored by security software or auditing tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it operates entirely on the local system by overwriting and deleting files."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0077",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-84ddcfbd-ea6c-4c57-88bf-f975b0ab969f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-84ddcfbd-ea6c-4c57-88bf-f975b0ab969f",
    "name": "Atomic - T1486 - Data Encrypted for Impact",
    "description": "Encrypts all files in a given directory using XOR encryption.\n",
    "functions": [],
    "caller": "fun_f975b0ab969f_xor_encrypt_directory()",
    "fields": [
      {
        "id": "5c9b6cc3-3860-4b9a-a602-94eff78204ff",
        "label": "Directory path",
        "placeholder": "example_dir",
        "description": "The path to the directory to encrypt. Default is 'example_dir'.",
        "value": "example_dir"
      },
      {
        "id": "ac9c26e6-e1e6-4c82-ad1c-28f09f073731",
        "label": "Key",
        "placeholder": "secret",
        "description": "The key used for XOR encryption. Default is 'secret'.",
        "value": "secret"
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
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): This is a classic ransomware behavior, where files are encrypted using XOR encryption and often followed by a ransom demand for the decryption key.",
      "Trojan (Impact: +1): Trojans may use XOR encryption to obfuscate files and protect malicious payloads or to prevent security tools from detecting the files.",
      "Virus (Impact: +1): Some viruses encrypt files to lock them or hide them, preventing antivirus software from scanning and identifying them properly.",
      "Worm (Impact: +1): Worms may use XOR encryption to protect themselves during propagation, ensuring that the malware remains undetected on the infected system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Encrypting files in a directory with XOR ensures persistence, as the files are locked and can be used for ransom or further exploitation.",
      "Stealth (Impact: 30% - Score: 80): XOR encryption is relatively stealthy because it is a simple algorithm that can be difficult to detect if the encryption pattern is not well-known or flagged by security systems.",
      "Obfuscation (Impact: 10% - Score: 90): XOR encryption effectively obfuscates the original file content, making it difficult for security tools to identify the true nature of the files without the decryption key.",
      "Host Noise (Impact: 15% - Score: 70): Encrypting all files in a given directory generates significant local activity, especially involving file modifications, which could be noticed by monitoring tools or logs.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the encrypted files are exfiltrated or the decryption key is requested from an external server."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0078",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-cbf88bbf-fff6-46a1-9f90-455932e67615": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-cbf88bbf-fff6-46a1-9f90-455932e67615",
    "name": "Atomic - T1489 - Service Stop",
    "description": "Stops a given Windows service using net.exe.\n",
    "functions": [],
    "caller": "fun_455932e67615_stop_service()",
    "fields": [
      {
        "id": "90f1ea5e-be66-4944-8edf-7f318bbdece4",
        "label": "Service name",
        "placeholder": "Spooler",
        "description": "The name of the service to stop. Default is 'Spooler'.",
        "value": "Spooler"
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
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may stop critical system services to prevent detection or to ensure that other malicious activities can run without interference from security software or system monitors.",
      "Trojan (Impact: +1): Trojans can stop services related to security or system monitoring tools, enabling the malware to run freely and without detection.",
      "Virus (Impact: +1): Some viruses stop security-related services, such as antivirus or firewalls, to avoid detection and further spread or execute malicious payloads."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Stopping critical services helps the malware maintain persistence, especially if the service being stopped is related to security or monitoring tools.",
      "Stealth (Impact: 30% - Score: 80): Using `net.exe` to stop a service is relatively stealthy, as it can be executed without raising immediate suspicion unless system monitoring tools are looking for changes in service states.",
      "Obfuscation (Impact: 10% - Score: 70): Stopping a service via a command like `net.exe` can be part of a broader obfuscation strategy, making it difficult to spot the malware’s activity when combined with other techniques.",
      "Host Noise (Impact: 15% - Score: 60): Stopping services generates local system activity that could be logged, but this action is usually relatively subtle unless specifically monitored for service changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local system operation that only impacts services on the affected machine."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0079",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8c8bf847-8e92-49ec-8ec7-915773a94a56": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-8c8bf847-8e92-49ec-8ec7-915773a94a56",
    "name": "Atomic - T1490 - Inhibit System Recovery",
    "description": "Deletes shadow copies using vssadmin.exe.\n",
    "functions": [],
    "caller": "fun_915773a94a56_delete_shadow_copies()",
    "fields": [
      {
        "id": "e8c25f13-960c-46e1-b69e-8f80b65351d6",
        "label": "Option",
        "placeholder": "all",
        "description": "The option for deletion. Options:'all' - Deletes all shadow copies. 'oldest' - Deletes the oldest shadow copy. Default is 'all'.",
        "value": "all"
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
      "worm": "0"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware often deletes shadow copies to prevent system recovery, ensuring that the victim cannot restore their files from backups before paying the ransom.",
      "Trojan (Impact: +1): Trojans may delete shadow copies to destroy recovery options and make it harder for the victim to reverse the damage caused by the malware.",
      "Virus (Impact: +1): Some viruses delete shadow copies to ensure their persistence and prevent recovery by overwriting critical system data or deleting backup copies."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Deleting shadow copies ensures that the victim cannot use system restore points or other backup mechanisms to recover their files or system, increasing the persistence of the attack.",
      "Stealth (Impact: 30% - Score: 80): This technique is stealthy because it involves using a legitimate Windows tool (`vssadmin.exe`) to delete shadow copies, making it harder to detect unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 80): Deleting shadow copies can obfuscate the extent of the damage, making it more difficult for system administrators or security tools to trace the actions of the malware.",
      "Host Noise (Impact: 15% - Score: 70): Deleting shadow copies generates local system activity, which could be logged or detected by security software, though it might be overlooked unless specifically configured to monitor system tool usage.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic as it operates locally on the affected machine, removing local backups."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0080",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-cd8c725d-b31f-4c6b-baf7-cea90522e9f0": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-cd8c725d-b31f-4c6b-baf7-cea90522e9f0",
    "name": "Atomic - T1496 - Resource Hijacking",
    "description": "Increases CPU usage to mimic cryptojacking for a certain period.\n",
    "functions": [],
    "caller": "fun_cea90522e9f0_high_cpu_load()",
    "fields": [
      {
        "id": "a06a2fbb-3fe6-4fbd-aa34-7d55556f096f",
        "label": "Duraction",
        "placeholder": "60",
        "description": "The duration in seconds to sustain high CPU load. Default is '60'.",
        "value": "60"
      }
    ],
    "category": {
      "adware": "0",
      "botnet": "0",
      "keylogger": "0",
      "cryptominer": "1",
      "ransomware": "0",
      "rootkit": "0",
      "spyware": "0",
      "trojen": "1",
      "virus": "0",
      "worm": "0"
    },
    "attribute": {
      "persistence": "50",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "90",
      "networknoise": "0"
    },
    "categorydetails": [
      "Cryptominer (Impact: +1): This behavior is typical of cryptojacking malware, which increases CPU usage to mine cryptocurrency without the user's consent, often by running computationally intensive processes in the background.",
      "Trojan (Impact: +1): Trojans might increase CPU usage to mimic cryptojacking to distract or disguise their true intentions, such as installing additional malicious payloads or maintaining system control."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Increasing CPU usage to mimic cryptojacking does not directly establish persistence, but it could indicate that the malware is running unnoticed in the background, potentially leading to further exploitation.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy, as increased CPU usage can be attributed to mining activities, but it may raise suspicion if the activity is prolonged or if it occurs outside normal expectations for such processes.",
      "Obfuscation (Impact: 10% - Score: 80): By mimicking cryptojacking, the malware can obscure its true purpose, making it harder to distinguish from legitimate mining activities or system processes.",
      "Host Noise (Impact: 15% - Score: 90): This behavior generates significant system noise, particularly in terms of high CPU usage, which could lead to system slowdowns, heat generation, and increased resource consumption that can be detected by system monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate significant network traffic unless the malware is exfiltrating data or connecting to a mining pool or remote server, which is not specified in this case."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0081",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-95ca71b7-f2db-4774-aeb1-d427366e0cf7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-95ca71b7-f2db-4774-aeb1-d427366e0cf7",
    "name": "Atomic - T1497 - Virtualization Evasion",
    "description": "Uses WMI objects to detect virtualization and dumps system information to a file.\n",
    "functions": [],
    "caller": "fun_d427366e0cf7_detect_virtualization()",
    "fields": [
      {
        "id": "f02f0416-e61b-4ced-9e62-2a8f4594c3cc",
        "label": "Output file",
        "placeholder": "virtualization_info.txt",
        "description": "The filename to save the virtualization information. Default is 'virtualization_info.txt'.",
        "value": "virtualization_info.txt"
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
      "persistence": "30",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use WMI to detect if they are running in a virtualized environment, which could be a sandbox, and adjust their behavior to avoid detection.",
      "Spyware (Impact: +1): Spyware might use WMI to gather system information for profiling purposes or identifying vulnerabilities to exploit in real-time.",
      "Trojan (Impact: +1): Trojans may use WMI to check for virtualization environments to evade sandbox analysis, and then dump relevant system information for later use in attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): While this behavior does not directly establish persistence, it can assist malware in adjusting its behavior based on the environment to increase its chances of long-term survival.",
      "Stealth (Impact: 30% - Score: 80): Using WMI to detect virtualization helps malware avoid sandbox environments used for detection, making it harder to spot in controlled environments.",
      "Obfuscation (Impact: 10% - Score: 70): The use of WMI objects to detect virtualization adds a layer of obfuscation, as the malware avoids analysis by hiding in virtualized environments and adjusting its behavior accordingly.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates local system activity, particularly WMI queries and file writing, but it is generally low-profile unless accompanied by further malicious actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves only local system information gathering and file writing."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0082",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-f98a696c-70f5-4507-aa23-d83c75be834d": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-f98a696c-70f5-4507-aa23-d83c75be834d",
    "name": "Atomic - T1518 - Software Discovery",
    "description": "Retrieves a list of installed software and versions on the system and saves it to a file.\n",
    "functions": [],
    "caller": "fun_d83c75be834d_list_installed_software()",
    "fields": [
      {
        "id": "e5e0f59e-9c67-43e6-b154-40ce66be4acc",
        "label": "Output file",
        "placeholder": "installed_software.txt",
        "description": "The filename to save the installed software list. Default is 'installed_software.txt'.",
        "value": "installed_software.txt"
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
      "persistence": "30",
      "stealth": "70",
      "obfuscation": "60",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may retrieve information about installed software to gather data for surveillance or to identify vulnerabilities that could be exploited for further attacks.",
      "Trojan (Impact: +1): Trojans may collect this data to profile the system and determine the best method for exploitation or further infection, including targeting specific software versions with known vulnerabilities."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 30): Retrieving a list of installed software does not directly establish persistence, but it helps attackers gather system information that could facilitate further exploitation.",
      "Stealth (Impact: 30% - Score: 70): This activity is moderately stealthy because querying installed software is a legitimate operation that could go unnoticed, but repeated scanning or writing to a file may raise suspicion.",
      "Obfuscation (Impact: 10% - Score: 60): The action itself is not obfuscated, but the information gathered may be used to identify software for further exploitation, which could be obfuscated in later stages of the attack.",
      "Host Noise (Impact: 15% - Score: 50): This action generates local system activity, such as querying installed programs and writing to a file, but the noise is generally not high-profile unless combined with other malicious behaviors.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is purely a local operation to gather information about installed software."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0083",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-6b8ce4c2-3fe6-4e55-bbe7-b847874509f9": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-6b8ce4c2-3fe6-4e55-bbe7-b847874509f9",
    "name": "Atomic - T1529 - System Shutdown/Reboot",
    "description": "Shuts down or reboots the system after a given number of seconds.\n",
    "functions": [],
    "caller": "fun_b847874509f9_shutdown_reboot()",
    "fields": [
      {
        "id": "1ce77cdf-4023-4384-be96-c9b0cb185d80",
        "label": "Action",
        "placeholder": "shutdown",
        "description": "The action to perform ('shutdown' or 'reboot'). Default is 'shutdown'.",
        "value": "shutdown"
      },
      {
        "id": "1a5a7f67-a599-4124-a936-9e489d2ac876",
        "label": "Delay",
        "placeholder": "60",
        "description": "The number of seconds before the action occurs. Default is '60'.",
        "value": "60"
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
      "persistence": "50",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "90",
      "networknoise": "0"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans may use shutdown or reboot commands to disrupt system activity, forcing a restart or shutdown to hide their activities or make it difficult for security software to analyze the system.",
      "Virus (Impact: +1): Some viruses may shut down or reboot the system to make it harder for users or administrators to investigate or clean the infection by disrupting ongoing processes.",
      "Worm (Impact: +1): Worms may trigger a reboot to propagate their payloads or force systems to restart to enable further malicious actions or avoid detection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 50): Shutting down or rebooting the system does not directly establish persistence, but it may prevent the victim from running security software or investigating the infection.",
      "Stealth (Impact: 30% - Score: 80): This behavior is stealthy, as a shutdown or reboot could be mistaken for a system error or user-initiated action, allowing the malware to operate without immediate suspicion.",
      "Obfuscation (Impact: 10% - Score: 70): The action of rebooting or shutting down may obfuscate ongoing malicious activities by forcing the system to restart, interrupting any analysis or debugging processes.",
      "Host Noise (Impact: 15% - Score: 90): This behavior generates significant system noise, as it directly affects system stability and could lead to user frustration or detection by security tools monitoring system events.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless followed by network-based actions, such as exfiltration or the propagation of the malware after the reboot."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0084",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-e781639f-4bdc-415e-93dc-1f8b8bc4e31b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-e781639f-4bdc-415e-93dc-1f8b8bc4e31b",
    "name": "Atomic - T1531 - Account Access Removal",
    "description": "Removes a Windows user account from the system.\n",
    "functions": [],
    "caller": "fun_1f8b8bc4e31b_remove_user()",
    "fields": [
      {
        "id": "ab93b242-75fc-4105-8334-00363af6f9d9",
        "label": "Username",
        "placeholder": "testuser",
        "description": "The name of the user account to remove. Default is 'testuser'.",
        "value": "testuser"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "80",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may remove a user account to prevent detection or limit access to a compromised system, thereby covering their tracks and making it harder for system administrators to investigate.",
      "Trojan (Impact: +1): Trojans might remove a user account to prevent users from accessing the system or to erase traces of the attack, reducing the chances of detection.",
      "Virus (Impact: +1): Some viruses remove user accounts to further their malicious activities by cutting off legitimate access to the system, or to hide their presence and persist undetected.",
      "Worm (Impact: +1): Worms may remove user accounts to ensure that only the attacker has access to the system, preventing legitimate users from restoring or securing the machine."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Removing a user account can help malware maintain persistence by preventing legitimate users or administrators from accessing the system to remediate the infection.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy as it removes a user account, which could be noticed if proper monitoring is in place. However, it could go unnoticed if not directly observed.",
      "Obfuscation (Impact: 10% - Score: 80): The removal of a user account helps obfuscate the malware’s activity by erasing any traces of legitimate use, making it harder for administrators to trace malicious actions.",
      "Host Noise (Impact: 15% - Score: 60): Removing a user account generates local system activity, particularly in terms of registry and user profile changes, which may be detected if specifically monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation to modify user account settings."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0085",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-434576ce-7dc0-470f-b26d-aeeef62dc3f4": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-434576ce-7dc0-470f-b26d-aeeef62dc3f4",
    "name": "Atomic - T1539 - Steal Web Session Cookie",
    "description": "Simulates reading session cookies from a browser's SQLite database.\n",
    "functions": [],
    "caller": "fun_aeeef62dc3f4_simulate_read_cookies()",
    "fields": [
      {
        "id": "b9c513fe-c06b-4e17-9fa6-6c9ab0cc140b",
        "label": "Browser",
        "placeholder": "chrome",
        "description": "The browser to target: 'chrome' or 'firefox'. Default is 'chrome'.",
        "value": "chrome"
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
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may simulate reading session cookies to steal user credentials, session information, or to hijack active browser sessions for malicious purposes.",
      "Trojan (Impact: +1): Trojans might simulate accessing session cookies to gain unauthorized access to a user's web accounts or maintain access to online services without the user’s knowledge."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence, as it only involves reading session data from the browser, but it can facilitate maintaining control over accounts if the session cookies are used to impersonate the user.",
      "Stealth (Impact: 30% - Score: 80): Simulating the reading of session cookies is highly stealthy, as it may not trigger any alerts or suspicions in the browser or operating system, allowing the malware to harvest session data covertly.",
      "Obfuscation (Impact: 10% - Score: 90): The technique is highly obfuscated, as accessing session cookies directly from the SQLite database is not typically visible to the user or security tools, making it a highly effective method for gathering sensitive data.",
      "Host Noise (Impact: 15% - Score: 50): Simulating reading cookies generates local system activity, such as querying the browser's SQLite database, but this is generally quiet unless combined with other activities like data exfiltration.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic as it involves local access to the browser’s stored session cookies, unless the data is exfiltrated afterward."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0086",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8e9f8330-f08b-4ef0-a960-de1c8baf46b2": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-8e9f8330-f08b-4ef0-a960-de1c8baf46b2",
    "name": "Atomic - T1543 - Create or Modify System Process",
    "description": "Downloads an executable and installs it as a Windows service.\n",
    "functions": [],
    "caller": "fun_de1c8baf46b2_download_and_run_service()",
    "fields": [
      {
        "id": "33766971-a47d-4f6d-8f22-0f89454457f2",
        "label": "Executable URL",
        "placeholder": "http://example.com/file.exe",
        "description": "The URL of the executable to download. Default is 'http://example.com/file.exe'.",
        "value": "http://example.com/file.exe"
      },
      {
        "id": "6ba4f840-9c50-4c80-91dc-4074b43375e5",
        "label": "Service name",
        "placeholder": "MyService",
        "description": "The name of the Windows service to create. Default is 'MyService'.",
        "value": "MyService"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may download and install an executable as a service to ensure that the malware can start automatically on boot and remain in control of the infected system.",
      "Rootkit (Impact: +1): Rootkits may install their payload as a Windows service to maintain control over the system, evading detection and ensuring that the malicious code runs at startup.",
      "Trojan (Impact: +1): Trojans often download executables and install them as Windows services to ensure that the malware runs silently in the background and starts automatically after system reboots.",
      "Virus (Impact: +1): Some viruses download executable payloads and install them as services, ensuring they persist on the system and are able to continue their malicious actions.",
      "Worm (Impact: +1): Worms may install themselves as services to ensure they remain active on the infected machine and can propagate across networks by maintaining execution after a restart."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Installing the executable as a Windows service ensures persistence by making the malware automatically run each time the system restarts, without the need for user intervention.",
      "Stealth (Impact: 30% - Score: 80): This behavior is relatively stealthy because installing a service is a normal system operation, making it harder for security tools to detect malicious activity unless specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 80): The malware may obfuscate the executable or its behavior to avoid detection, using normal service management functions to hide its presence in system logs.",
      "Host Noise (Impact: 15% - Score: 70): Installing a new service generates system activity that could be detected if logs or monitoring tools are in place to track service creation or modifications.",
      "Network Noise (Impact: 15% - Score: 90): Downloading an executable generates network traffic, which could be flagged by network monitoring tools or intrusion detection systems (IDS), especially if the download comes from a suspicious source."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0087",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-77abcd66-2a49-497b-9344-f6d432f0df9f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-77abcd66-2a49-497b-9344-f6d432f0df9f",
    "name": "Atomic - T1546 - Event Triggered Execution",
    "description": "Modifies the registry to change the AutodialDLL value for auto-run purposes.\n",
    "functions": [],
    "caller": "fun_f6d432f0df9f_modify_autodial_dll()",
    "fields": [
      {
        "id": "1090b373-5550-4713-9906-f2fc5d880521",
        "label": "DLL path",
        "placeholder": "C:\\Windows\\System32\\custom_win_sock.dll",
        "description": "The full path to the DLL to be set as AutodialDLL. Default is 'C:\\Windows\\System32\\custom_win_sock.dll'.",
        "value": "C:\\Windows\\System32\\custom_win_sock.dll"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may modify the AutodialDLL registry value to ensure that their malicious code runs automatically when the system starts, maintaining control of the system without detection.",
      "Trojan (Impact: +1): Trojans may modify this registry value to ensure that the malware runs at startup, typically as part of an ongoing attack or after the system is rebooted.",
      "Virus (Impact: +1): Some viruses modify the registry to gain persistence, ensuring that they are automatically executed every time the system starts, evading detection by security software.",
      "Worm (Impact: +1): Worms might change this registry value to establish persistence on the system, allowing the malware to run automatically upon reboot, facilitating propagation or additional attacks."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Changing the AutodialDLL registry value ensures persistence by allowing the malware to run automatically when the system starts, even after reboots.",
      "Stealth (Impact: 30% - Score: 80): This action is stealthy because modifying registry keys like AutodialDLL can go unnoticed unless specifically monitored, making it harder for security tools to detect the malicious behavior.",
      "Obfuscation (Impact: 10% - Score: 80): The modification of the AutodialDLL value obfuscates the malware’s presence, as it uses a normal system registry key to execute itself without raising immediate suspicion.",
      "Host Noise (Impact: 15% - Score: 60): Changing the registry generates local system activity, but the modification is generally quiet unless closely monitored for registry changes or abnormal startup behavior.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is purely a local registry modification."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0088",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-3cdd67f4-8956-4570-8267-9bb530bcfb0c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3cdd67f4-8956-4570-8267-9bb530bcfb0c",
    "name": "Atomic - T1547 - Boot or Logon Autostart Execution",
    "description": "Installs a driver using pnputil.exe.\n",
    "functions": [],
    "caller": "fun_9bb530bcfb0c_install_driver()",
    "fields": [
      {
        "id": "60704917-31ce-4fae-a605-bb327bf8c34b",
        "label": "Driver path",
        "placeholder": "C:\\Drivers\\example.inf",
        "description": "The full path to the driver .inf file. Default is 'C:\\Drivers\\example.inf'.",
        "value": "C:\\Drivers\\example.inf"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may use `pnputil.exe` to install malicious drivers that provide low-level access to the system, helping to maintain control over the system while avoiding detection.",
      "Trojan (Impact: +1): Trojans often use `pnputil.exe` to install drivers that can further compromise the system, allowing the malware to run silently and establish persistence.",
      "Virus (Impact: +1): Some viruses use driver installation to bypass traditional antivirus and security software, as installing drivers can give the malware elevated privileges.",
      "Worm (Impact: +1): Worms may install malicious drivers using `pnputil.exe` to ensure that they remain operational and propagate through the network undetected."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Installing a driver via `pnputil.exe` ensures that the malicious driver is loaded at system startup, providing persistence and enabling continued control over the system.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy because it uses a legitimate system tool (`pnputil.exe`) to install a driver, which can easily evade detection unless the system is actively monitored for unusual driver installations.",
      "Obfuscation (Impact: 10% - Score: 80): Installing a driver allows the malware to obfuscate its presence by operating at a low level in the system, making it difficult to detect by traditional security software that doesn't monitor hardware-level changes.",
      "Host Noise (Impact: 15% - Score: 80): Installing a driver generates significant system activity, such as modifying the driver store and loading new kernel-mode code, which can be detected by security tools monitoring system processes or driver changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic, as it is a local operation to install and load a driver."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0089",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-264f70a2-0abb-4b91-92e8-56d7b76f3a96": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-264f70a2-0abb-4b91-92e8-56d7b76f3a96",
    "name": "Atomic - T1550 - Use Alternate Authentication Material",
    "description": "Executes the mimikatz Pass the Hash to use stolen password hashes for moving laterally within an environment.\n",
    "functions": [],
    "caller": "fun_56d7b76f3a96_execute_mimikatz()",
    "fields": [
      {
        "id": "b391a38a-6c19-4b1c-b307-3e5de67d837d",
        "label": "Mimikatz path",
        "placeholder": "C:\\mimikatz.exe",
        "description": "The path to the mimikatz executable. Default is 'C:\\mimikatz.exe'.",
        "value": "C:\\mimikatz.exe"
      },
      {
        "id": "f7d6be2c-d3e7-499c-bd84-a6efa1e71b85",
        "label": "Username",
        "placeholder": "admin",
        "description": "The username for the pass-the-hash attack. Default is 'admin'.",
        "value": "admin"
      },
      {
        "id": "11790f56-d640-4b5e-ac63-c58b7f1b51fd",
        "label": "Domain",
        "placeholder": "example.com",
        "description": "The domain for the pass-the-hash attack. Default is 'example.com'.",
        "value": "example.com"
      },
      {
        "id": "564c1d62-7072-42ab-a5b7-a3952a8dc865",
        "label": "NTLM",
        "placeholder": "aad3b435b51404eeaad3b435b51404ee",
        "description": "The NTLM hash for the pass-the-hash attack. Default is 'aad3b435b51404eeaad3b435b51404ee'.",
        "value": "aad3b435b51404eeaad3b435b51404ee"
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
      "persistence": "80",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "80",
      "networknoise": "90"
    },
    "categorydetails": [
      "Trojan (Impact: +1): Trojans use tools like Mimikatz to execute Pass the Hash attacks, enabling attackers to move laterally within an environment by impersonating other users using stolen password hashes.",
      "Virus (Impact: +1): Some viruses leverage the Pass the Hash technique to propagate within a network, using stolen hashes to infect additional systems while bypassing traditional authentication methods.",
      "Worm (Impact: +1): Worms may use this technique to spread across a network, leveraging the stolen password hashes to access other systems and continue their attack or infect more machines."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Using Pass the Hash allows the attacker to persist within the network by moving laterally and accessing additional systems with stolen credentials without needing to re-authenticate.",
      "Stealth (Impact: 30% - Score: 90): This method is highly stealthy as it bypasses traditional login methods, making it harder to detect since it leverages legitimate hashes to authenticate.",
      "Obfuscation (Impact: 10% - Score: 90): Pass the Hash obfuscates the attacker's actions, making it appear as though legitimate users are accessing systems, while in reality, the attacker is using stolen credentials.",
      "Host Noise (Impact: 15% - Score: 80): Using Mimikatz to perform Pass the Hash attacks generates noticeable system activity, particularly in terms of authentication attempts and network traffic, but it may go unnoticed unless specifically monitored for such attacks.",
      "Network Noise (Impact: 15% - Score: 90): This technique generates significant network noise as it involves lateral movement across systems and the use of authentication protocols that could be detected by network monitoring systems."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0090",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-0ef2216e-6831-4943-b2a6-c64871239885": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-0ef2216e-6831-4943-b2a6-c64871239885",
    "name": "Atomic - T1555 - Credentials from Password Stores",
    "description": "Extracts credentials stored in the Windows Credential Manager and dumps them into a text file using cmdkey.\n",
    "functions": [],
    "caller": "fun_c64871239885_extract_credentials_to_txt()",
    "fields": [
      {
        "id": "91e36037-5706-4522-9d53-914e3e4e127d",
        "label": "Output file",
        "placeholder": "credentials.txt",
        "description": "The path to the output text file where credentials will be saved. Default is 'credentials.txt'.",
        "value": "credentials.txt"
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
      "stealth": "80",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may use `cmdkey` to extract stored credentials from the Windows Credential Manager to gather sensitive information for further exploitation or exfiltration.",
      "Trojan (Impact: +1): Trojans might use `cmdkey` to extract and dump credentials from the system to allow unauthorized access to other systems or services."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): Extracting credentials does not establish persistence, but it can facilitate future attacks by providing unauthorized access to services or systems.",
      "Stealth (Impact: 30% - Score: 80): This action is stealthy, as extracting credentials from the Windows Credential Manager using `cmdkey` is a normal system operation that can be overlooked unless actively monitored.",
      "Obfuscation (Impact: 10% - Score: 90): The use of `cmdkey` to dump credentials makes the attack harder to detect, as the process appears legitimate and uses built-in Windows tools.",
      "Host Noise (Impact: 15% - Score: 70): This behavior generates system activity related to file creation and querying stored credentials, which can be detected by monitoring tools or security logs.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally to extract credentials stored on the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0091",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-64baba6f-f8f7-4b9a-b494-0fbd73792a33": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-64baba6f-f8f7-4b9a-b494-0fbd73792a33",
    "name": "Atomic - T1556 - Modify Authentication Process",
    "description": "Installs and registers a Password Filter DLL on a Windows system.\n",
    "functions": [],
    "caller": "fun_0fbd73792a33_install_password_filter()",
    "fields": [
      {
        "id": "760317c6-741c-4e16-9e0e-e41718deb17b",
        "label": "DLL path",
        "placeholder": "C:\\Path\\To\\MyPasswordFilter.dll",
        "description": "The full path to the Password Filter DLL file. Default is 'C:\\Path\\To\\MyPasswordFilter.dll'.",
        "value": "C:\\Path\\To\\MyPasswordFilter.dll"
      },
      {
        "id": "2b43ea2b-999b-4d08-8cc2-a6aa34700df9",
        "label": "DLL name",
        "placeholder": "MyPasswordFilter.dll",
        "description": "The name of the DLL file to be copied to the system directory. Default is 'MyPasswordFilter.dll'.",
        "value": "MyPasswordFilter.dll"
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
      "Rootkit (Impact: +1): Rootkits may install and register a Password Filter DLL to intercept or modify authentication attempts, enabling them to capture or manipulate user passwords.",
      "Trojan (Impact: +1): Trojans can use a Password Filter DLL to log password entries, providing attackers with the means to capture credentials and potentially gain access to the system.",
      "Virus (Impact: +1): Some viruses install Password Filter DLLs to manipulate authentication processes, either to steal credentials or to facilitate the virus’s propagation."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Installing and registering a Password Filter DLL ensures that the malware will run every time an authentication event occurs, allowing it to persistently monitor or manipulate login attempts.",
      "Stealth (Impact: 30% - Score: 80): This technique is stealthy because it operates at a low level, making it difficult for traditional security software to detect the malware’s actions during login processes.",
      "Obfuscation (Impact: 10% - Score: 90): The use of a Password Filter DLL provides obfuscation by hiding the malware’s true intentions behind a legitimate Windows component, making it harder to analyze and detect.",
      "Host Noise (Impact: 15% - Score: 80): Registering a Password Filter DLL generates local system activity, including registry modifications and DLL loading, which could be detected by system monitoring tools.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally on the system, manipulating authentication events without requiring external communication."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0092",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-54b37e39-870d-4e2f-a17e-dee0fb432d02": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-54b37e39-870d-4e2f-a17e-dee0fb432d02",
    "name": "Atomic - T1559 - Inter-Process Communication",
    "description": "Creates a named pipe for inter-process communication.\n",
    "functions": [],
    "caller": "fun_dee0fb432d02_create_named_pipe()",
    "fields": [
      {
        "id": "e6ca69ca-49d3-4987-93a5-e8370499186f",
        "label": "Pipe name",
        "placeholder": "\\.\\pipe\\mypipe",
        "description": "The name of the pipe. Default is '\\.\\pipe\\mypipe'.",
        "value": "\\.\\pipe\\mypipe"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "60",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can use named pipes for covert communication between processes, allowing them to interact with other malware components or the system without being detected.",
      "Trojan (Impact: +1): Trojans may create named pipes to facilitate communication with remote attackers or other malware components, enabling them to exchange data or commands without detection.",
      "Virus (Impact: +1): Some viruses use named pipes to maintain communication between their various components, enabling them to execute coordinated malicious activities.",
      "Worm (Impact: +1): Worms may use named pipes for internal communication to propagate across systems or execute commands across infected machines without triggering suspicion."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Creating a named pipe helps establish communication between processes, allowing malware to persistently exchange data or commands between different system components.",
      "Stealth (Impact: 30% - Score: 80): This method is stealthy because named pipes are a legitimate Windows feature, and their usage for malicious purposes is difficult to detect unless specifically monitored for suspicious activity.",
      "Obfuscation (Impact: 10% - Score: 80): Named pipes are often used for obfuscation, as their communication can be hidden within normal process operations, making it harder for security software to identify malicious activities.",
      "Host Noise (Impact: 15% - Score: 70): The creation and use of named pipes generate some system activity, such as inter-process communication, but this is typically subtle unless the communication volume is large or monitored.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as named pipes are local inter-process communication mechanisms that operate within the system."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0093",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-bb9baf3f-af05-406a-9945-728c48e23d0a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-bb9baf3f-af05-406a-9945-728c48e23d0a",
    "name": "Atomic - T1560 - Archive Collected Data",
    "description": "Compresses all files in a given directory into a ZIP archive.\n",
    "functions": [],
    "caller": "fun_728c48e23d0a_compress_directory()",
    "fields": [
      {
        "id": "149df1c7-c64b-47c5-8d8c-c659af3c834c",
        "label": "Directory path",
        "placeholder": "C:/Users/Public/Documents",
        "description": "The path to the directory to compress. Default is 'C:/Users/Public/Documents'.",
        "value": "C:/Users/Public/Documents"
      },
      {
        "id": "7ff0f313-5528-44e3-8049-db4e133b1763",
        "label": "Output zip",
        "placeholder": "C:/Users/Public/Documents/compressed_backup.zip",
        "description": "The name of the output ZIP file. Default is 'C:/Users/Public/Documents/compressed_backup.zip'.",
        "value": "C:/Users/Public/Documents/compressed_backup.zip"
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
      "persistence": "70",
      "stealth": "60",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "0"
    },
    "categorydetails": [
      "Ransomware (Impact: +1): Ransomware often compresses files into a ZIP archive before encrypting them, reducing file size and making it easier to exfiltrate or hold files for ransom.",
      "Trojan (Impact: +1): Trojans might compress files to disguise their payloads or store malicious content in a more compact and concealed format.",
      "Virus (Impact: +1): Some viruses use file compression as a means of evading detection, by hiding their malicious files in compressed formats to bypass security tools.",
      "Worm (Impact: +1): Worms may compress files to exfiltrate or share payloads with other systems, often using ZIP archives to package malicious files."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Compressing files can ensure persistence by preparing the files for further malicious activities, such as exfiltration or delivery to other systems.",
      "Stealth (Impact: 30% - Score: 60): While compressing files doesn’t directly hide their contents, it can help avoid detection by reducing file size and potentially obfuscating the original files.",
      "Obfuscation (Impact: 10% - Score: 80): Compressing files into a ZIP archive can be used to obfuscate their nature, as antivirus and security tools may not immediately scan the contents until the archive is opened.",
      "Host Noise (Impact: 15% - Score: 50): This action generates local system activity related to file compression, but it is generally low-profile unless the volume of files is large or the compression process is very frequent.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the ZIP archive is exfiltrated or used for further network communication."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0094",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-9028252b-acd6-4adf-87da-65deac45fb85": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-9028252b-acd6-4adf-87da-65deac45fb85",
    "name": "Atomic - T1562 - Impair Defenses",
    "description": "Modifies the RunAsPPL registry setting to enable or disable Protected Process Light (PPL).\n",
    "functions": [],
    "caller": "fun_65deac45fb85_modify_runasppl_registry()",
    "fields": [
      {
        "id": "73e9cfea-2d85-4339-a745-9f71acb0c0aa",
        "label": "Value",
        "placeholder": "0",
        "description": "The value to set (0 to disable, 1 to enable). Default is '0'.",
        "value": "0"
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
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may modify the `RunAsPPL` registry setting to disable Protected Process Light (PPL), allowing them to bypass protection mechanisms and operate undetected by security software.",
      "Trojan (Impact: +1): Trojans may modify this registry setting to ensure that their processes are not subject to certain security protections, enabling them to run undetected and perform malicious actions.",
      "Virus (Impact: +1): Some viruses modify the `RunAsPPL` setting to disable PPL and reduce the effectiveness of security tools, ensuring they can execute without interference from security features that are designed to protect critical processes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Modifying the `RunAsPPL` registry setting can help ensure persistence, as it makes the malware more difficult to detect by disabling specific security features that might flag or block its execution.",
      "Stealth (Impact: 30% - Score: 90): This action significantly enhances stealth, as disabling PPL allows the malware to avoid detection by specialized security tools that protect certain processes in the system.",
      "Obfuscation (Impact: 10% - Score: 90): Disabling PPL is an effective obfuscation technique, as it reduces the visibility of the malicious processes to security software, which often relies on PPL for protecting sensitive system processes.",
      "Host Noise (Impact: 15% - Score: 70): Modifying the `RunAsPPL` registry setting generates some local system activity, but it is relatively low-profile unless specifically monitored for registry changes or security feature modifications.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local registry modification affecting the system's security features."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0095",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-ac38c6e5-dab4-4cfd-a2cc-58d8e0a1278b": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-ac38c6e5-dab4-4cfd-a2cc-58d8e0a1278b",
    "name": "Atomic - T1563 - Remote Service Session Hijacking",
    "description": "Queries user sessions, creates a Windows service to switch sessions, and starts the service.\n",
    "functions": [],
    "caller": "fun_58d8e0a1278b_create_service()",
    "fields": [
      {
        "id": "579a0c24-8f48-4d93-acbd-610dc5b6ff88",
        "label": "Session ID",
        "placeholder": "1337",
        "description": "The session ID to switch from. Default is '1337'.",
        "value": "1337"
      },
      {
        "id": "1d36d3e6-712d-497e-be02-d39227db535a",
        "label": "Destination ID",
        "placeholder": "55",
        "description": "The destination session ID. Default is '55'.",
        "value": "55"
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
      "stealth": "90",
      "obfuscation": "80",
      "hostnoise": "80",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may query user sessions and create a Windows service to switch sessions as part of their effort to maintain control over the system, evade detection, or perform actions without user awareness.",
      "Trojan (Impact: +1): Trojans can create a service to switch between user sessions, gaining access to different accounts, and potentially circumventing security mechanisms or capturing user activity.",
      "Virus (Impact: +1): Some viruses may use this technique to infect different user sessions or impersonate other users, allowing the virus to propagate across multiple sessions on the same system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 80): Creating a Windows service to switch user sessions ensures that the malware persists across session changes and continues running undetected, maintaining access even when the user logs off or switches users.",
      "Stealth (Impact: 30% - Score: 90): This technique is highly stealthy, as querying user sessions and creating a service to switch sessions allows the malware to remain undetected, operating under different user contexts without alerting the user.",
      "Obfuscation (Impact: 10% - Score: 80): The creation of a service to switch between user sessions can obfuscate the malware's actions by blending with legitimate system activities related to session management and service operations.",
      "Host Noise (Impact: 15% - Score: 80): This behavior generates significant local system activity, particularly in terms of service creation and session management, which could be detected if security tools are monitoring session or service activities.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally on the system, involving session management and service execution."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0096",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-c81e3f58-4689-4419-a0b6-8b86dc9ecc89": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c81e3f58-4689-4419-a0b6-8b86dc9ecc89",
    "name": "Atomic - T1564 - Hide Artifacts",
    "description": "Creates a Windows service and sets security permissions.\n",
    "functions": [],
    "caller": "fun_8b86dc9ecc89_create_service()",
    "fields": [
      {
        "id": "20ec4c35-178b-4deb-8423-8853b8a90ab8",
        "label": "Service name",
        "placeholder": "MyService",
        "description": "The name of the service to create. Default is 'MyService'.",
        "value": "MyService"
      },
      {
        "id": "b4ba48f4-1f35-4772-a993-2ee0676d97f8",
        "label": "Executable command",
        "placeholder": "C:\\Windows\\System32\\cmd.exe /k echo Hello",
        "description": "The executable command the service runs. Default is 'C:\\Windows\\System32\\cmd.exe /k echo Hello'.",
        "value": "C:\\Windows\\System32\\cmd.exe /k echo Hello"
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
      "worm": "1"
    },
    "attribute": {
      "persistence": "90",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits can create a Windows service and set security permissions to ensure they run undetected, even with administrative privileges, making it harder for users or security tools to remove or detect them.",
      "Trojan (Impact: +1): Trojans may create a service and modify security permissions to gain control over a system by running malicious code in the background, even after reboots.",
      "Virus (Impact: +1): Some viruses create services with modified security permissions to ensure persistence and avoid detection by security software, allowing them to evade attempts to remove them.",
      "Worm (Impact: +1): Worms may install a service and set permissions to ensure that they continue running and propagating across the network undetected, making it harder for security tools to spot their activity."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 90): Creating a service and setting security permissions ensures that the malware will run automatically at startup, maintaining its presence on the system even after reboots.",
      "Stealth (Impact: 30% - Score: 80): This action is stealthy, as services can run in the background, and adjusting security permissions makes it harder for the system or antivirus software to detect the malicious service.",
      "Obfuscation (Impact: 10% - Score: 80): By modifying security permissions, the malware can obfuscate its true intent and hide its presence, as it can prevent security software or administrators from accessing or terminating the service.",
      "Host Noise (Impact: 15% - Score: 70): Creating a service and adjusting security permissions generates local system activity that could be detected, especially if the service is being monitored for unusual behavior or permissions changes.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally to create and configure the service with specific security settings."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0097",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-a5fc7324-e30b-45c4-84aa-e81d9ff7880c": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-a5fc7324-e30b-45c4-84aa-e81d9ff7880c",
    "name": "Atomic - T1566 - Phishing",
    "description": "Drops a Word document with a macro that pings a specified IP address when opened.\n",
    "functions": [],
    "caller": "fun_e81d9ff7880c_drop_and_run_macro_word()",
    "fields": [
      {
        "id": "d759f8a3-8b48-4db2-ac70-3d33f2e80d52",
        "label": "Output file",
        "placeholder": "ping_macro.docm",
        "description": "The path to the output .docm file. Default is 'ping_macro.docm'.",
        "value": "ping_macro.docm"
      },
      {
        "id": "5933ef1e-2253-4ef4-9966-dcf59bc2ccbb",
        "label": "IP address",
        "placeholder": "192.168.1.1",
        "description": "The IP address to ping. Default is '192.168.1.1'.",
        "value": "192.168.1.1"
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
      "persistence": "60",
      "stealth": "70",
      "obfuscation": "80",
      "hostnoise": "50",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): This behavior is often used in botnets to gather information or initiate communication with a command-and-control (C2) server, facilitating remote control over infected systems.",
      "Spyware (Impact: +1): The macro may be used to exfiltrate data or contact a remote server without the user's knowledge, using simple commands like pinging an IP address.",
      "Trojan (Impact: +1): Trojans may use this tactic to initiate a connection with a remote attacker’s server, often serving as the first step in further malicious activity after infecting a system.",
      "Virus (Impact: +1): Some viruses drop documents with macros that trigger communication with an attacker’s infrastructure, aiding in the spread or control of the virus.",
      "Worm (Impact: +1): Worms can use such documents to establish initial contact with remote systems or servers for spreading the infection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 60): Dropping a Word document with a macro that contacts a remote server does not directly ensure persistence but can serve as a communication channel for further malicious activities.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy because macros in Word documents are often overlooked or assumed to be harmless by both users and security tools, allowing the malware to execute without immediate detection.",
      "Obfuscation (Impact: 10% - Score: 80): The use of a simple macro to ping an IP address is an obfuscation technique, disguising the true purpose of the document and often evading detection as a legitimate file.",
      "Host Noise (Impact: 15% - Score: 50): Pinging an IP address generates some system activity, but the noise is minimal and may not raise alarms unless the behavior is part of a larger attack or repeated action.",
      "Network Noise (Impact: 15% - Score: 80): This behavior generates network traffic by sending a ping request to a specified IP address, which can be easily detected by network intrusion detection systems or firewalls if the traffic is monitored."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0098",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-2e9fdd67-16b3-460d-bcf1-2541b4c6e53a": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-2e9fdd67-16b3-460d-bcf1-2541b4c6e53a",
    "name": "Atomic - T1570 - Lateral Tool Transfer",
    "description": "Transfers a file between systems over SMB.\n",
    "functions": [],
    "caller": "fun_2541b4c6e53a_transfer_file()",
    "fields": [
      {
        "id": "c7979af6-792a-48c0-8d8c-c3c042217ff4",
        "label": "Source path",
        "placeholder": "\\\\REMOTE_HOST\\SharedFolder\\file.txt",
        "description": "The full network path of the source file. Default is '\\\\REMOTE_HOST\\SharedFolder\\file.txt'.",
        "value": "\\\\REMOTE_HOST\\SharedFolder\\file.txt"
      },
      {
        "id": "0a4ad019-0eaf-4be6-8da9-499ac2d702ea",
        "label": "Destination path",
        "placeholder": "\\\\LOCAL_HOST\\SharedFolder\\file.txt",
        "description": "The full network path where the file should be copied. Default is '\\\\LOCAL_HOST\\SharedFolder\\file.txt'.",
        "value": "\\\\LOCAL_HOST\\SharedFolder\\file.txt"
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
      "persistence": "70",
      "stealth": "80",
      "obfuscation": "80",
      "hostnoise": "70",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets often transfer files over SMB to propagate malware across a network or send payloads to infected machines without raising alarms.",
      "Trojan (Impact: +1): Trojans may use SMB to move files between systems as part of lateral movement, using the file transfer to spread the infection to other machines.",
      "Virus (Impact: +1): Some viruses use SMB to copy themselves to other systems on the network, increasing the infection's spread and ensuring persistence on additional machines.",
      "Worm (Impact: +1): Worms commonly exploit SMB to propagate rapidly across networks, transferring their payload to other systems and establishing further infections."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Transferring files over SMB can ensure persistence by spreading the malware across multiple systems, potentially establishing new attack vectors in the network.",
      "Stealth (Impact: 30% - Score: 80): This method is fairly stealthy as file transfers over SMB may not raise immediate alarms, blending in with regular network traffic if not specifically monitored.",
      "Obfuscation (Impact: 10% - Score: 80): Transferring files over SMB can obfuscate the malicious payload, as it might be disguised as a legitimate file or communication, making it harder to detect.",
      "Host Noise (Impact: 15% - Score: 70): The transfer of files generates local system activity, such as file copying or process activity, which could be detected by monitoring systems or logs.",
      "Network Noise (Impact: 15% - Score: 90): SMB file transfers generate significant network traffic, especially if large files are being copied across the network, which can be flagged by intrusion detection systems or network monitoring tools."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0099",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-952ec0ce-d59c-496a-80bf-38f98a361d74": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-952ec0ce-d59c-496a-80bf-38f98a361d74",
    "name": "Atomic - T1571 - Non-Standard Port",
    "description": "Communicates with an HTTP server using an uncommon port (e.g., 8088).\n",
    "functions": [],
    "caller": "fun_38f98a361d74_http_communication()",
    "fields": [
      {
        "id": "2dfadb7f-29e9-4e52-817d-d09e23c0826d",
        "label": "URL",
        "placeholder": "http://localhost:8088",
        "description": "The target URL with the uncommon port. Default is 'http://localhost:8088'.",
        "value": "http://localhost:8088"
      },
      {
        "id": "7973fb0d-0fa7-414b-be0d-a2af2953486c",
        "label": "Data",
        "placeholder": "test_data",
        "description": "The data to send in the request. Default is 'test_data'.",
        "value": "test_data"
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
      "persistence": "70",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "40",
      "networknoise": "80"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may communicate with command-and-control servers using uncommon ports to evade detection by security systems that monitor standard ports like 80 (HTTP) or 443 (HTTPS).",
      "Spyware (Impact: +1): Spyware can use uncommon ports for HTTP communication to avoid detection by network monitoring tools, enabling covert data exfiltration or communication with a remote server.",
      "Trojan (Impact: +1): Trojans may exploit uncommon HTTP ports to maintain communication with a remote attacker’s infrastructure, making it harder for firewalls or intrusion detection systems to block or monitor the traffic.",
      "Worm (Impact: +1): Worms may use uncommon ports to propagate across systems or communicate with remote servers for further instructions, ensuring the traffic is less likely to be blocked by traditional network defenses."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 70): Using an uncommon port helps the malware maintain communication over time, even if network defenses are configured to block typical HTTP traffic, ensuring that it can continue operating undetected.",
      "Stealth (Impact: 30% - Score: 90): This behavior is highly stealthy because communication on uncommon ports is likely to evade basic security tools and network monitoring systems that focus on common web traffic ports like 80 and 443.",
      "Obfuscation (Impact: 10% - Score: 90): Using an uncommon port for HTTP communication significantly obfuscates the traffic, making it appear less suspicious and harder to detect as malicious network traffic.",
      "Host Noise (Impact: 15% - Score: 40): The communication itself generates minimal host activity unless the server interaction involves file transfers or other processes, which are often subtle and low-profile.",
      "Network Noise (Impact: 15% - Score: 80): While communication over an uncommon port can be harder to detect, the traffic can still raise suspicions if flagged by intrusion detection systems or network monitoring tools, especially if it follows a suspicious pattern."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0100",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-c1a99c11-964b-44d1-936c-ee90153720c7": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c1a99c11-964b-44d1-936c-ee90153720c7",
    "name": "Atomic - T1592 - Gather Victim Host Information",
    "description": "Gathers information about the host hardware, including CPU, memory, disk, and system details.\n",
    "functions": [],
    "caller": "fun_ee90153720c7_gather_hardware_info()",
    "fields": [
      {
        "id": "fc6be8a8-1ad6-4618-8578-894e60b9b0ea",
        "label": "Output file",
        "placeholder": "hardware_info.txt",
        "description": "The file where hardware information will be saved. Default is 'hardware_info.txt'.",
        "value": "hardware_info.txt"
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
      "obfuscation": "50",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware often gathers hardware and system information to profile the system for targeted attacks or exfiltration, potentially identifying weaknesses or useful data.",
      "Trojan (Impact: +1): Trojans may collect hardware information to assist in spreading to similar systems or adapting their behavior depending on the resources available on the infected machine."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence, but the collected hardware information could be used to plan further attacks or to help ensure the malware runs optimally on the system.",
      "Stealth (Impact: 30% - Score: 70): This action is moderately stealthy because gathering hardware information is a relatively benign activity that may not immediately trigger alarms unless done repeatedly or in combination with other suspicious actions.",
      "Obfuscation (Impact: 10% - Score: 50): Gathering system and hardware details is not inherently obfuscated, but it can be part of a larger strategy to evade detection by avoiding suspicious behaviors on its own.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates some local system activity, particularly in terms of querying hardware details, but the noise is generally low unless combined with further malicious actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic unless the gathered information is subsequently exfiltrated or used in later network-based actions."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0101",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-dd300fb1-1d39-4818-b23f-636361b3c14f": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-dd300fb1-1d39-4818-b23f-636361b3c14f",
    "name": "Atomic - T1595 - Active Scanning",
    "description": "Searches for files in a directory that match words in a given wordlist.\n",
    "functions": [],
    "caller": "fun_636361b3c14f_search_wordlist_in_directory()",
    "fields": [
      {
        "id": "0ffb3d8f-b767-4ffb-8db3-16e6fee3ad7f",
        "label": "Directory",
        "placeholder": "C:/Users/Public/Documents",
        "description": "The path of the directory to scan. Default is 'C:/Users/Public/Documents'.",
        "value": "C:/Users/Public/Documents"
      },
      {
        "id": "077a2aea-e526-42c1-a69c-1d6d29dce7ac",
        "label": "Wordlist",
        "placeholder": "wordlist.txt",
        "description": "The path of the wordlist file containing words to search for. Default is 'wordlist.txt'.",
        "value": "wordlist.txt"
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
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Spyware (Impact: +1): Spyware may search for files containing specific keywords or sensitive information to gather data for exfiltration or surveillance purposes.",
      "Trojan (Impact: +1): Trojans might use a wordlist to search for specific files or data, such as credentials or other useful information, which may then be exfiltrated or used to further compromise the system."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not establish persistence, as it simply searches for files within a directory based on a wordlist. However, it could be part of a larger attack aimed at gathering data.",
      "Stealth (Impact: 30% - Score: 70): Searching for files with specific keywords in a wordlist may not immediately raise suspicion, but repeated searches or large wordlists could potentially be flagged by monitoring tools.",
      "Obfuscation (Impact: 10% - Score: 70): While the search itself is not obfuscated, the use of a wordlist to match files could be part of a more covert strategy to identify and target specific data on the system.",
      "Host Noise (Impact: 15% - Score: 60): Searching through a directory generates moderate local activity as the malware scans files, but it is generally subtle unless part of a larger, more disruptive operation.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves only local file system queries and does not involve communication with external servers."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0102",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-96af7d9d-7d06-4094-9f66-7e412ab73724": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-96af7d9d-7d06-4094-9f66-7e412ab73724",
    "name": "Atomic - T1572 - Protocol Tunneling",
    "description": "Sends DNS over HTTPS (DoH) queries to a server with random subdomains.\n",
    "functions": [],
    "caller": "fun_7e412ab73724_doh_query()",
    "fields": [
      {
        "id": "a6450431-5269-472f-b118-eb619645ee17",
        "label": "DOH URL",
        "placeholder": "https://dns.google/dns-query",
        "description": "The DoH server URL. Default is 'https://dns.google/dns-query'.",
        "value": "https://dns.google/dns-query"
      },
      {
        "id": "2250a5ca-f494-4b30-ad26-0dccc75574af",
        "label": "Query",
        "placeholder": "example.com",
        "description": "The domain name to query. Default is 'example.com'.",
        "value": "example.com"
      },
      {
        "id": "32140773-7aa5-46c8-9c92-dba8e816b4b8",
        "label": "Limit",
        "placeholder": "10",
        "description": "The number of queries to send. Default is '10'.",
        "value": "10"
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
      "Spyware (Impact: +1): Spyware may search for specific files matching words in a wordlist to identify sensitive information, such as passwords, logs, or documents, for exfiltration or surveillance.",
      "Trojan (Impact: +1): Trojans might use a wordlist to find files with specific keywords or data, and later use them to escalate privileges, steal information, or spread the infection."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not establish persistence as it is a one-time search. However, it could be used as part of a larger attack or data exfiltration effort.",
      "Stealth (Impact: 30% - Score: 70): The action of searching files using a wordlist is relatively stealthy, as it is a typical file system operation. It may go unnoticed unless monitored closely for suspicious file activity.",
      "Obfuscation (Impact: 10% - Score: 60): The use of a wordlist helps obfuscate the purpose of the search, as the malware can be looking for a variety of file names or content that could appear benign on the surface.",
      "Host Noise (Impact: 15% - Score: 50): Searching through files generates moderate local system activity, but it’s generally not very noisy unless combined with other malicious operations or searches in large directories.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it operates locally within the system's directory structure and does not involve any communication with external servers."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0103",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-8aa74a03-297c-46fe-899d-2c4b617e0060": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "network",
    "uuid": "C-8aa74a03-297c-46fe-899d-2c4b617e0060",
    "name": "Atomic - T1614 - System Location Discovery",
    "description": "Retrieves the host's public IP address using an external API.\n",
    "functions": [],
    "caller": "fun_2c4b617e0060_get_host_ip()",
    "fields": [
      {
        "id": "5a1c96f3-4c3e-4776-a3d5-79d7e453fd7f",
        "label": "API URL",
        "placeholder": "https://ipinfo.io/json",
        "description": "The API URL to query the IP information. Default is 'https://ipinfo.io/json'.",
        "value": "https://ipinfo.io/json"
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
      "persistence": "0",
      "stealth": "90",
      "obfuscation": "90",
      "hostnoise": "60",
      "networknoise": "90"
    },
    "categorydetails": [
      "Botnet (Impact: +1): Botnets may use DNS over HTTPS (DoH) to communicate with command-and-control (C2) servers, evading detection by network security tools that monitor traditional DNS traffic.",
      "Spyware (Impact: +1): Spyware may use DoH queries to exfiltrate data or maintain covert communication with a remote server, hiding its network activity from traditional network monitoring tools.",
      "Trojan (Impact: +1): Trojans might use DoH to send data back to a remote attacker while masking the communication to avoid detection by firewalls or intrusion detection systems (IDS)."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): Sending DoH queries does not directly establish persistence but can be used to maintain communication with a remote server or facilitate further malicious actions.",
      "Stealth (Impact: 30% - Score: 90): DoH traffic is highly stealthy, as it encrypts DNS queries, making them appear as regular HTTPS traffic and bypassing traditional monitoring tools that inspect DNS traffic.",
      "Obfuscation (Impact: 10% - Score: 90): By using random subdomains for DoH queries, the malware obfuscates its communication with the server, making it harder for network monitoring tools to identify patterns or detect malicious activity.",
      "Host Noise (Impact: 15% - Score: 60): While DoH queries generate local system activity, such as initiating DNS queries, it is generally low-profile and can be hard to detect unless actively monitoring the system for specific DNS or DoH-related activity.",
      "Network Noise (Impact: 15% - Score: 90): This behavior generates significant network traffic, as DoH queries are sent to a remote server, which could be detected by network security tools if they are configured to monitor encrypted traffic or unusual DNS behavior."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0104",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-3cadcfe5-f355-4786-84bd-1ec8e7c4ff46": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3cadcfe5-f355-4786-84bd-1ec8e7c4ff46",
    "name": "Atomic - T1615 - Group Policy Discovery",
    "description": "Gathers information on Group Policy settings applied to the system.\n",
    "functions": [],
    "caller": "fun_1ec8e7c4ff46_gather_group_policy()",
    "fields": [
      {
        "id": "1da7a8ea-948e-409b-a3bf-caf8798eec01",
        "label": "Output file",
        "placeholder": "group_policy_info.txt",
        "description": "The file where Group Policy information will be saved. Default is 'group_policy_info.txt'.",
        "value": "group_policy_info.txt"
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
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may gather Group Policy information to identify security measures or restrictions in place, helping them bypass security controls or adjust their behavior accordingly.",
      "Spyware (Impact: +1): Spyware can collect Group Policy settings to gather sensitive information or to identify potential targets for further exploitation based on the system’s configuration.",
      "Trojan (Impact: +1): Trojans may collect Group Policy settings to assess the environment and avoid triggering alerts or bypass security features that restrict certain behaviors."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence but can be used to profile the system for further attack strategies or to evade detection by adjusting malicious actions according to the Group Policy settings.",
      "Stealth (Impact: 30% - Score: 80): Gathering Group Policy information is relatively stealthy as it is a normal administrative action, and may not immediately trigger alarms unless combined with more suspicious activities.",
      "Obfuscation (Impact: 10% - Score: 70): The action of querying Group Policy settings may be used for obfuscation, as the malware could be profiling the environment for further, less detectable actions, potentially tailoring its behavior.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates local system activity related to querying Group Policy settings, but it is not typically noisy unless accompanied by other suspicious operations or repeated queries.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it involves only local queries to retrieve Group Policy information."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0105",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-3e6b858d-8094-45ad-a16e-97b67fb3b781": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-3e6b858d-8094-45ad-a16e-97b67fb3b781",
    "name": "Atomic - T1652 - Device Driver Discovery",
    "description": "Enumerates all local device drivers on the host.\n",
    "functions": [],
    "caller": "fun_97b67fb3b781_enumerate_device_drivers()",
    "fields": [
      {
        "id": "6dff2405-091b-4df6-8239-3a79e12255ec",
        "label": "Output file",
        "placeholder": "device_drivers_info.txt",
        "description": "The file where device driver information will be saved. Default is 'device_drivers_info.txt'.",
        "value": "device_drivers_info.txt"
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
      "persistence": "0",
      "stealth": "80",
      "obfuscation": "70",
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may enumerate device drivers to identify potential targets for hiding malicious code or to avoid detection by detecting drivers related to security software.",
      "Trojan (Impact: +1): Trojans might enumerate device drivers to gather information about the system, ensuring that malicious payloads can be installed and executed in a manner that avoids triggering security mechanisms.",
      "Virus (Impact: +1): Some viruses may enumerate device drivers to check for vulnerabilities in existing drivers or identify drivers related to security software for evasion purposes."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): This behavior does not directly establish persistence, but it may be part of the information-gathering phase before further malicious actions that lead to persistence or exploitation.",
      "Stealth (Impact: 30% - Score: 80): Enumerating device drivers is relatively stealthy as it is a legitimate system query, but it may raise suspicion if done excessively or in conjunction with other suspicious activities.",
      "Obfuscation (Impact: 10% - Score: 70): The action itself is not obfuscated, but gathering information about device drivers could be used to obfuscate the malware's behavior or avoid detection by ensuring that malicious drivers are hidden or operating in stealth mode.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates moderate local system activity as it queries device drivers, but the noise is generally low unless accompanied by other intrusive actions.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate any network traffic as it only involves local system queries related to device drivers."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0106",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  },
  "C-c66e9944-dc78-4b2d-bf31-5cf38c5ab864": {
    "active": "yes",
    "platform": "windows",
    "reliability": "low",
    "version": "1.0.0",
    "nativelib": "yes",
    "noise": "host",
    "uuid": "C-c66e9944-dc78-4b2d-bf31-5cf38c5ab864",
    "name": "Atomic - T1654 - Log Enumeration",
    "description": "Searches system and service logs for a specified keyword.\n",
    "functions": [],
    "caller": "fun_5cf38c5ab864_search_logs()",
    "fields": [
      {
        "id": "5be4f04d-e166-46bc-8ca1-aeef3b340b11",
        "label": "Keyword",
        "placeholder": "error",
        "description": "The keyword to search in logs. Default is 'error'.",
        "value": "error"
      },
      {
        "id": "8ee7309e-c345-4d9c-9d71-b4b8a68665e4",
        "label": "Output file",
        "placeholder": "log_search_results.txt",
        "description": "The file where search results will be saved. Default is 'log_search_results.txt'.",
        "value": "log_search_results.txt"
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
      "hostnoise": "60",
      "networknoise": "0"
    },
    "categorydetails": [
      "Rootkit (Impact: +1): Rootkits may search system and service logs for keywords that could indicate security measures or traces of their activity, helping them avoid detection or further compromise the system.",
      "Spyware (Impact: +1): Spyware may search logs for specific keywords to gather sensitive information or look for entries related to user activity, which could then be used for further exploitation.",
      "Trojan (Impact: +1): Trojans can search logs for signs of detection or system vulnerabilities, using this information to adjust their actions and evade security measures."
    ],
    "attributedetails": [
      "Persistence (Impact: 30% - Score: 0): Searching logs does not directly establish persistence, but it could help the malware detect and avoid detection mechanisms, allowing it to remain undetected and operational.",
      "Stealth (Impact: 30% - Score: 70): Searching logs is stealthy because it appears as a normal administrative action. It could go unnoticed unless the logs are specifically monitored for unusual activities.",
      "Obfuscation (Impact: 10% - Score: 60): Searching logs for specific keywords can help obfuscate the malware’s true intent, allowing it to adapt its behavior based on what it finds, which might involve evading detection or altering actions.",
      "Host Noise (Impact: 15% - Score: 60): This behavior generates some local system activity, such as reading and searching through log files, but it is relatively low-profile unless done in large volumes or repeatedly.",
      "Network Noise (Impact: 15% - Score: 0): This behavior does not generate network traffic, as it is a local operation that interacts only with system files and logs."
    ],
    "type": "atomic",
    "id": "ATOMIC.W1.0107",
    "tags": [
      "atomic",
      "windows",
      "python"
    ]
  }
};