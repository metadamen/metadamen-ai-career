// ─── Computer Networks Curriculum Data ───────────────────────────────────────

export const CN_OSI_TOPIC = {
  id: "cn-osi",
  name: "OSI & TCP/IP Model",
  lessons: ["OSI 7 Layers", "TCP/IP Stack", "Encapsulation", "Layer Functions"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – OSI Model: The 7-Layer Blueprint",
      body: `🔹 OSI (Open Systems Interconnection) model = 7-layer reference model for network communication.

📌 Layers (Top → Bottom):
7. Application  – HTTP, FTP, SMTP, DNS, SNMP
6. Presentation – Encryption, compression, data format (SSL/TLS)
5. Session      – Session management, synchronization
4. Transport    – TCP/UDP, port numbers, segmentation, flow control
3. Network      – IP addressing, routing (routers)
2. Data Link    – MAC addresses, framing, error detection (switches)
1. Physical     – Bits on wire, cables, hubs, repeaters

📌 Mnemonic: "All People Seem To Need Data Processing" (top→bottom)
Or reversed: "Please Do Not Throw Sausage Pizza Away" (bottom→top)

📌 Data Units per Layer:
7-5: Data | 4: Segment | 3: Packet | 2: Frame | 1: Bits

📌 Devices by Layer:
• Layer 1 – Hub, Repeater
• Layer 2 – Switch, Bridge
• Layer 3 – Router
• Layer 4-7 – Firewall, Gateway, Load Balancer

🧠 Cisco/Juniper Tip: IOS operates at L2/L3. VLANs = L2. Routing = L3.`,
    },
    {
      title: "📘 Lesson 2 – TCP/IP Model & Encapsulation",
      body: `📌 TCP/IP Model (4 layers):
4. Application  ↔ OSI Layers 5,6,7
3. Transport    ↔ OSI Layer 4
2. Internet     ↔ OSI Layer 3
1. Network Access ↔ OSI Layers 1,2

📌 Encapsulation (Sender Side):
Application data → Add TCP header (Segment) → Add IP header (Packet) → Add MAC header+trailer (Frame) → Bits

📌 Decapsulation (Receiver Side): reverse of above

📌 Key Protocols per Layer:
Application: HTTP(80), HTTPS(443), FTP(21), SSH(22), Telnet(23),
             SMTP(25), DNS(53), DHCP(67/68), SNMP(161), NTP(123)
Transport:   TCP (reliable), UDP (fast/unreliable)
Internet:    IPv4, IPv6, ICMP, ARP, OSPF, BGP, RIP
Network Access: Ethernet, Wi-Fi (802.11), PPP

📌 Cheat Sheet – Common Port Numbers:
FTP=21 | SSH=22 | Telnet=23 | SMTP=25 | DNS=53 | HTTP=80
HTTPS=443 | RDP=3389 | MySQL=3306 | SNMP=161 | NTP=123

🧠 Interview Tip: Cisco CCNA heavily tests OSI layer identification and protocol-to-layer mapping.`,
    },
  ],
  questions: [
    { q: "Which OSI layer is responsible for routing packets?", options: ["Layer 2 – Data Link", "Layer 3 – Network", "Layer 4 – Transport", "Layer 5 – Session"], answer: 1 },
    { q: "Which device operates at Layer 2 of the OSI model?", options: ["Router", "Hub", "Switch", "Repeater"], answer: 2 },
    { q: "What is the data unit at the Transport layer?", options: ["Packet", "Frame", "Segment", "Bit"], answer: 2 },
    { q: "HTTP operates at which OSI layer?", options: ["Layer 4", "Layer 5", "Layer 6", "Layer 7"], answer: 3 },
    { q: "Which TCP/IP layer corresponds to OSI Network layer?", options: ["Application", "Transport", "Internet", "Network Access"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Cisco/Juniper Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "ARP operates at which layer?", options: ["Layer 2 only", "Layer 3 only", "Between Layer 2 and 3", "Layer 4"], answer: 2 },
        { q: "ICMP is used by which utility?", options: ["FTP", "Ping and Traceroute", "SSH", "HTTP"], answer: 1 },
        { q: "Which protocol resolves IP to MAC address?", options: ["DNS", "DHCP", "ARP", "RARP"], answer: 2 },
        { q: "SSL/TLS operates at which OSI layer?", options: ["Layer 4", "Layer 5", "Layer 6", "Layer 7"], answer: 2 },
        { q: "A router works at which OSI layer?", options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], answer: 2 },
        { q: "Which PDU (Protocol Data Unit) is associated with Layer 2?", options: ["Segment", "Packet", "Frame", "Bit"], answer: 2 },
        { q: "TCP port for HTTPS?", options: ["80", "443", "8080", "8443"], answer: 1 },
        { q: "Which layer handles flow control and error recovery in OSI?", options: ["Network", "Data Link", "Transport", "Session"], answer: 2 },
        { q: "Which protocol assigns IP addresses automatically?", options: ["DNS", "ARP", "DHCP", "RARP"], answer: 2 },
        { q: "Telnet uses which port?", options: ["22", "23", "25", "21"], answer: 1 },
        { q: "Which OSI layer manages sessions between applications?", options: ["Layer 4", "Layer 5", "Layer 6", "Layer 7"], answer: 1 },
        { q: "MAC address is used at which layer?", options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], answer: 1 },
        { q: "Which layer converts data to bits for transmission?", options: ["Data Link", "Network", "Physical", "Transport"], answer: 2 },
        { q: "SNMP is used for:", options: ["File transfer", "Network management/monitoring", "Email", "Routing"], answer: 1 },
        { q: "Which is a connection-oriented protocol?", options: ["UDP", "TCP", "ICMP", "ARP"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Cisco CCNP / Juniper Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "At which OSI layer does a Layer 3 switch perform its switching decision?", options: ["Layer 2 only", "Layer 3 only", "Both Layer 2 and Layer 3", "Layer 4"], answer: 2 },
        { q: "What is the purpose of the presentation layer in OSI?", options: ["Routing", "Data translation, encryption, compression", "Session management", "Flow control"], answer: 1 },
        { q: "In TCP/IP encapsulation, which header is added at the Internet layer?", options: ["MAC header", "IP header", "TCP/UDP header", "Application header"], answer: 1 },
        { q: "Which protocol operates at Layer 3 and provides error messages for IP?", options: ["ARP", "RARP", "ICMP", "IGMP"], answer: 2 },
        { q: "Cisco's proprietary data link protocol used in WANs is:", options: ["PPP", "HDLC (Cisco variant)", "Frame Relay", "ATM"], answer: 1 },
        { q: "A frame check sequence (FCS) is added at which layer?", options: ["Physical", "Data Link", "Network", "Transport"], answer: 1 },
        { q: "Which model does Juniper Junos primarily follow for packet processing?", options: ["OSI only", "TCP/IP only", "Hybrid of both, implemented in forwarding plane", "Neither"], answer: 2 },
        { q: "MTU (Maximum Transmission Unit) is a concept at which layer?", options: ["Layer 1", "Layer 2 (Data Link)", "Layer 3", "Layer 4"], answer: 1 },
        { q: "What does a proxy server primarily operate at?", options: ["Layer 2", "Layer 3", "Layer 4", "Layer 7 (Application)"], answer: 3 },
        { q: "IEEE 802.3 defines which standard?", options: ["Wi-Fi", "Ethernet", "Bluetooth", "Token Ring"], answer: 1 },
      ]
    }
  ]
};

export const CN_IP_TOPIC = {
  id: "cn-ip",
  name: "IP Addressing & Subnetting",
  lessons: ["IPv4 Classes", "CIDR & Subnetting", "IPv6 Basics", "NAT & PAT"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – IPv4 Addressing & Subnetting",
      body: `🔹 IPv4 = 32-bit address, written as 4 octets: 192.168.1.1

📌 IPv4 Classes:
Class A: 1.0.0.0 – 126.255.255.255  | Default mask: /8  | Large networks
Class B: 128.0.0.0 – 191.255.255.255| Default mask: /16 | Medium networks
Class C: 192.0.0.0 – 223.255.255.255| Default mask: /24 | Small networks
Class D: 224.0.0.0 – 239.255.255.255| Multicast
Class E: 240.0.0.0 – 255.255.255.255| Reserved/Research

📌 Private IP Ranges (RFC 1918):
• 10.0.0.0/8
• 172.16.0.0/12
• 192.168.0.0/16

📌 CIDR & Subnetting:
/24 = 256 IPs, 254 usable (subtract network & broadcast)
/25 = 128 IPs, 126 usable (2 subnets from /24)
/26 = 64 IPs, 62 usable (4 subnets from /24)
/30 = 4 IPs, 2 usable (point-to-point links)
/32 = 1 IP (host route, loopback)

📌 Subnet Formula:
• Number of subnets = 2^(borrowed bits)
• Hosts per subnet = 2^(host bits) - 2

📌 Wildcard Mask = inverse of subnet mask
  255.255.255.0 → wildcard = 0.0.0.255

🧠 Cisco Tip: /30 subnets are used for router-to-router point-to-point links!`,
    },
    {
      title: "📘 Lesson 2 – IPv6 & NAT Cheat Sheet",
      body: `📌 IPv6 = 128-bit address, written in hex: 2001:0db8:85a3::8a2e:0370:7334
• Consecutive zero groups compressed with ::
• Leading zeros in each group can be omitted
• :: can only be used ONCE in an address

📌 IPv6 Address Types:
• Global Unicast: 2000::/3 (routable on internet)
• Link-Local: FE80::/10 (non-routable, auto-configured)
• Loopback: ::1/128
• Multicast: FF00::/8
• Anycast: same address assigned to multiple interfaces

📌 IPv6 Benefits over IPv4:
• 340 undecillion addresses (vs 4.3 billion IPv4)
• Built-in IPsec support
• No NAT needed
• Stateless Address Autoconfiguration (SLAAC)
• Better multicast, no broadcast

📌 NAT (Network Address Translation):
• Static NAT: 1 private IP ↔ 1 public IP
• Dynamic NAT: pool of public IPs assigned dynamically
• PAT (Port Address Translation / NAT Overload):
  Multiple private IPs → 1 public IP using different ports
  Most common in home/office routers

📌 Important IPv4 Addresses:
• 127.0.0.1 = Loopback (localhost)
• 0.0.0.0 = Default route (any source)
• 255.255.255.255 = Limited broadcast
• 169.254.x.x = APIPA (no DHCP found)

🧠 Cisco Tip: Know APIPA range for troubleshooting DHCP failures!`,
    },
  ],
  questions: [
    { q: "How many usable hosts does a /24 subnet have?", options: ["254", "255", "256", "252"], answer: 0 },
    { q: "Which IP range is used for private Class C networks?", options: ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "169.254.0.0/16"], answer: 2 },
    { q: "What does /30 subnet provide for point-to-point links?", options: ["2 usable hosts", "6 usable hosts", "14 usable hosts", "30 usable hosts"], answer: 0 },
    { q: "IPv6 loopback address is:", options: ["127.0.0.1", "::1", "FE80::1", "FF00::1"], answer: 1 },
    { q: "PAT maps multiple private IPs to one public IP using:", options: ["Different protocols", "Different port numbers", "Different MAC addresses", "Different VLANs"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Cisco/Network Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Network 192.168.1.0/26. How many usable hosts?", options: ["30", "62", "64", "126"], answer: 1 },
        { q: "What is the subnet mask for /28?", options: ["255.255.255.240", "255.255.255.224", "255.255.255.192", "255.255.255.248"], answer: 0 },
        { q: "APIPA address range is:", options: ["192.168.0.0/16", "10.0.0.0/8", "169.254.0.0/16", "172.16.0.0/12"], answer: 2 },
        { q: "Which is a valid IPv6 address?", options: ["2001:db8::1", "192.168.1.1", "300.168.1.1", "172.16.0.0/12"], answer: 0 },
        { q: "Subnet 10.0.0.0/8 can have how many subnets if sub-netted to /24?", options: ["256", "512", "65536", "16777216"], answer: 2 },
        { q: "Wildcard mask for 255.255.255.0 is:", options: ["0.0.0.0", "0.0.0.255", "255.255.255.0", "255.0.0.255"], answer: 1 },
        { q: "What type of address is 224.0.0.1?", options: ["Broadcast", "Unicast", "Multicast", "Anycast"], answer: 2 },
        { q: "IPv6 link-local prefix is:", options: ["2000::/3", "FE80::/10", "FF00::/8", "::1/128"], answer: 1 },
        { q: "Class B default subnet mask is:", options: ["/8", "/16", "/24", "/32"], answer: 1 },
        { q: "How many bits are in an IPv6 address?", options: ["32", "64", "96", "128"], answer: 3 },
        { q: "Which address is used when a host cannot find a DHCP server?", options: ["10.0.0.1", "192.168.1.1", "169.254.x.x (APIPA)", "0.0.0.0"], answer: 2 },
        { q: "Network 172.16.0.0/12 belongs to which private class?", options: ["Class A", "Class B", "Class C", "Class D"], answer: 1 },
        { q: "CIDR notation /30 has how many bits for hosts?", options: ["2", "4", "6", "8"], answer: 0 },
        { q: "What is the broadcast address of 192.168.1.0/24?", options: ["192.168.1.0", "192.168.1.1", "192.168.1.254", "192.168.1.255"], answer: 3 },
        { q: "Static NAT maps:", options: ["Many private to one public", "One private to one public", "Many private to many public", "Private to private"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Cisco CCNP/CCIE Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "VLSM allows:", options: ["Fixed subnet sizes only", "Variable length subnet masks in same network", "Only Class C subnetting", "IPv6 only"], answer: 1 },
        { q: "Given 192.168.10.0/24, subnet for 50 hosts. Which is correct?", options: ["/26 (62 hosts)", "/25 (126 hosts)", "/27 (30 hosts)", "/28 (14 hosts)"], answer: 1 },
        { q: "IPv6 stateless address autoconfiguration (SLAAC) uses:", options: ["DHCP only", "Router Advertisement + EUI-64", "ARP", "Manual configuration"], answer: 1 },
        { q: "Cisco 'ip nat inside source list' command configures:", options: ["Static NAT", "Dynamic NAT or PAT", "IPv6 NAT64", "NAT reflection"], answer: 1 },
        { q: "Supernetting (route summarization) combines:", options: ["Specific routes into one summary route", "VLANs into one", "Protocols into one", "Switches into one"], answer: 0 },
        { q: "The EUI-64 process for IPv6 takes the MAC address and:", options: ["Uses it directly as host portion", "Inserts FFFE in the middle and flips 7th bit", "Hashes it with MD5", "XORs with subnet"], answer: 1 },
        { q: "Network 10.0.0.0/8 summarizes which of these?", options: ["10.1.0.0/24 and 10.2.0.0/24 only", "All 10.x.x.x networks", "10.0.0.0 to 10.255.255.255 only", "B and C are same"], answer: 3 },
        { q: "Which IPv6 address type is equivalent to IPv4 broadcast?", options: ["Anycast", "Multicast FF02::1 (all nodes)", "Link-local", "Global unicast"], answer: 1 },
        { q: "Cisco 'ip address 192.168.1.1 255.255.255.0 secondary' means:", options: ["Backup IP", "Second IP on same interface (multi-homing)", "Virtual IP", "NAT inside address"], answer: 1 },
        { q: "Route aggregation of 192.168.0.0/24 through 192.168.3.0/24 is:", options: ["192.168.0.0/22", "192.168.0.0/23", "192.168.0.0/21", "192.168.0.0/24"], answer: 0 },
      ]
    }
  ]
};

export const CN_ROUTING_TOPIC = {
  id: "cn-routing",
  name: "Routing Protocols (OSPF, BGP, RIP, EIGRP)",
  lessons: ["Static vs Dynamic Routing", "RIP & OSPF", "BGP Fundamentals", "EIGRP & Route Redistribution"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Routing Fundamentals & RIP/OSPF",
      body: `🔹 Routing = Process of selecting path for packets across networks

📌 Routing Types:
• Static: Manually configured, no overhead, not scalable
• Dynamic: Protocols learn routes automatically (RIP, OSPF, BGP, EIGRP)

📌 Administrative Distance (AD) — lower = more trusted:
Connected: 0 | Static: 1 | EIGRP: 90 | OSPF: 110 | RIP: 120 | BGP eBGP: 20 | BGP iBGP: 200

📌 RIP (Routing Information Protocol):
• Distance-vector protocol
• Metric: Hop count (max 15 hops → 16 = unreachable)
• RIPv1: classful, no VLSM | RIPv2: classless, VLSM support
• Updates every 30 seconds (full table broadcast)
• Slow convergence, not scalable for large networks

📌 OSPF (Open Shortest Path First):
• Link-state protocol → builds topology map (LSDB)
• Metric: Cost = Reference bandwidth / Interface bandwidth
• Default reference = 100 Mbps (Cisco)
• Dijkstra algorithm for shortest path
• Areas: Backbone = Area 0, all areas must connect to Area 0
• Hello packets (10s LAN, 30s WAN) → form adjacencies
• Fast convergence, scalable, supports VLSM & CIDR

📌 OSPF Packet Types:
Hello | DBD (Database Description) | LSR | LSU | LSAck

🧠 Cisco Tip: OSPF router-id = highest loopback IP or manually configured!`,
    },
    {
      title: "📘 Lesson 2 – BGP & EIGRP Cheat Sheet",
      body: `📌 BGP (Border Gateway Protocol):
• Path-vector protocol — used between ISPs (eBGP) and within AS (iBGP)
• Only EGP (Exterior Gateway Protocol) used on the Internet
• Metric: AS Path (shortest AS path preferred) + many attributes
• BGP Attributes (in preference order):
  Weight → Local Preference → Originate locally → AS Path → Origin → MED → eBGP > iBGP → IGP metric
  Mnemonic: "We Love Oranges As Oranges Mean Pure Refreshment" (simplified)
• TCP port 179
• Very slow convergence by design (policy-based, not speed-based)
• Used by: Cisco, Juniper (Junos), Brocade routers

📌 EIGRP (Enhanced Interior Gateway Routing Protocol):
• Cisco proprietary (now open standard)
• Advanced distance-vector (DUAL algorithm)
• Metric: Bandwidth + Delay (also considers Reliability, Load, MTU)
• Successor = best path | Feasible Successor = backup path
• Faster convergence than OSPF in many scenarios
• Supports VLSM, summarization, unequal-cost load balancing

📌 Comparison Table:
Protocol | Type           | Metric      | AD  | Convergence
RIP      | Distance-vector| Hop count   | 120 | Slow
OSPF     | Link-state     | Cost        | 110 | Fast
EIGRP    | Advanced DV    | BW+Delay    | 90  | Very Fast
BGP      | Path-vector    | AS Path     | 20/200 | Slowest (policy)

🧠 Interview Tip: BGP is asked in every network company interview (Cisco, Juniper, Brocade)!`,
    },
  ],
  questions: [
    { q: "Which routing protocol uses hop count as its metric?", options: ["OSPF", "EIGRP", "RIP", "BGP"], answer: 2 },
    { q: "Administrative Distance of OSPF?", options: ["90", "100", "110", "120"], answer: 2 },
    { q: "BGP uses which TCP port?", options: ["80", "110", "179", "443"], answer: 2 },
    { q: "OSPF uses which algorithm to compute shortest paths?", options: ["Bellman-Ford", "Dijkstra", "DUAL", "Floyd-Warshall"], answer: 1 },
    { q: "Maximum hop count in RIP is:", options: ["10", "15", "16", "255"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Cisco/Juniper Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "OSPF backbone area number is:", options: ["Area 1", "Area 0", "Area 100", "Area 255"], answer: 1 },
        { q: "EIGRP's algorithm for loop prevention is:", options: ["SPF", "DUAL", "Bellman-Ford", "Dijkstra"], answer: 1 },
        { q: "Which is an EGP (Exterior Gateway Protocol)?", options: ["OSPF", "RIP", "EIGRP", "BGP"], answer: 3 },
        { q: "OSPF Hello interval on a LAN link (default Cisco)?", options: ["5 sec", "10 sec", "30 sec", "60 sec"], answer: 1 },
        { q: "RIPv2 supports:", options: ["Classful routing only", "VLSM and classless routing", "Only 8 hop limit", "IPv6 only"], answer: 1 },
        { q: "BGP is used between:", options: ["Routers in same area", "Autonomous Systems", "Switches in VLAN", "Access points"], answer: 1 },
        { q: "OSPF Dead interval is usually how many times the Hello interval?", options: ["2", "3", "4", "5"], answer: 2 },
        { q: "Which routing protocol supports unequal-cost load balancing?", options: ["OSPF", "RIP", "BGP", "EIGRP"], answer: 3 },
        { q: "Administrative distance of static route?", options: ["0", "1", "5", "10"], answer: 1 },
        { q: "Juniper Junos uses which routing protocol for internet backbone?", options: ["RIP", "OSPF only", "BGP primarily", "EIGRP"], answer: 2 },
        { q: "OSPF DR/BDR election is based on:", options: ["Router ID only", "Priority (then Router ID)", "IP address only", "Bandwidth"], answer: 1 },
        { q: "BGP attribute used to prefer routes learned from a specific neighbor?", options: ["MED", "AS Path", "Local Preference", "Weight"], answer: 3 },
        { q: "RIP updates are sent every:", options: ["10 seconds", "20 seconds", "30 seconds", "60 seconds"], answer: 2 },
        { q: "OSPF Cost for a 100 Mbps link (reference bandwidth 100 Mbps)?", options: ["1", "10", "100", "1000"], answer: 0 },
        { q: "Which is true about iBGP?", options: ["Connects different AS", "Used within same AS", "Uses port 80", "AD = 20"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (CCIE/JNCIE Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "BGP route reflectors solve which iBGP problem?", options: ["Slow convergence", "Full mesh requirement between all iBGP peers", "AS path loops", "MTU mismatch"], answer: 1 },
        { q: "OSPF LSA Type 3 is generated by:", options: ["Internal routers", "ABR (Area Border Router)", "ASBR", "Backbone router"], answer: 1 },
        { q: "EIGRP Feasibility Condition for a Feasible Successor is:", options: ["AD < successor metric", "AD < FD of successor", "AD = FD", "AD > FD"], answer: 1 },
        { q: "BGP communities are used for:", options: ["Routing policy tagging", "Loop prevention only", "Metric calculation", "AD values"], answer: 0 },
        { q: "OSPF NSSA (Not So Stubby Area) allows:", options: ["External routes from ASBR within stub area", "No external routes at all", "Full routing table", "Only default route"], answer: 0 },
        { q: "Brocade VDX uses which fabric protocol for data center networking?", options: ["OSPF", "BGP", "TRILL or VCS Fabric", "RIP"], answer: 2 },
        { q: "BGP path attribute AS_PATH is used for:", options: ["Loop detection + path selection", "Metric only", "QoS marking", "VLAN tagging"], answer: 0 },
        { q: "OSPF Virtual Link is used to:", options: ["Connect non-contiguous Area 0", "Increase bandwidth", "Bypass authentication", "Create backup links"], answer: 0 },
        { q: "In EIGRP, what is reported distance (RD)?", options: ["Distance from successor to destination", "Distance from this router to destination", "Distance from neighbor to destination", "Administrative distance"], answer: 2 },
        { q: "BGP Confederations are used to:", options: ["Reduce iBGP full mesh by splitting AS", "Connect multiple ASes", "Increase convergence speed", "Replace route reflectors always"], answer: 0 },
      ]
    }
  ]
};

export const CN_SWITCHING_TOPIC = {
  id: "cn-switching",
  name: "Switching, VLANs & STP",
  lessons: ["Ethernet Switching", "VLANs & Trunking", "Spanning Tree Protocol", "EtherChannel"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – VLANs, Trunking & Inter-VLAN Routing",
      body: `🔹 VLAN = Virtual LAN: logically segments a network at Layer 2

📌 VLAN Benefits:
• Security: isolate traffic between departments
• Reduced broadcast domain
• Flexibility: group users regardless of physical location
• Better performance

📌 VLAN Types:
• Default VLAN: VLAN 1 (all ports default)
• Data VLAN: user traffic
• Voice VLAN: VoIP traffic (QoS priority)
• Management VLAN: for switch management (SSH/Telnet)
• Native VLAN: untagged traffic on trunk (default VLAN 1)

📌 Trunking (802.1Q):
• Trunk carries multiple VLANs between switches
• 802.1Q adds 4-byte VLAN tag to Ethernet frame
• DTP (Dynamic Trunking Protocol) — Cisco proprietary, negotiates trunks
  Modes: Access | Trunk | Dynamic Auto | Dynamic Desirable

📌 Inter-VLAN Routing Options:
1. Router-on-a-stick: One physical link → subinterfaces per VLAN
2. Layer 3 Switch: SVI (Switched Virtual Interface) per VLAN
3. Separate router interface per VLAN (expensive)

📌 Cisco Commands:
  switchport mode access / trunk
  switchport access vlan 10
  switchport trunk encapsulation dot1q
  switchport trunk allowed vlan 10,20

🧠 Tip: Native VLAN mismatch = security vulnerability (VLAN hopping)!`,
    },
    {
      title: "📘 Lesson 2 – STP, RSTP & EtherChannel",
      body: `📌 STP (Spanning Tree Protocol – 802.1D):
Purpose: Prevent Layer 2 loops in redundant topologies

📌 STP Process:
1. Elect Root Bridge (lowest Bridge ID = Priority + MAC)
2. Every non-root switch selects Root Port (closest to root)
3. Every segment elects Designated Port
4. Remaining ports → Blocking state

📌 STP Port States:
Blocking → Listening (15s) → Learning (15s) → Forwarding
Total convergence: ~30-50 seconds (slow!)

📌 STP Bridge Priority:
Default = 32768. Lower = better. Increments of 4096.
Cisco: 'spanning-tree vlan 1 priority 4096'

📌 RSTP (Rapid STP – 802.1w):
• Convergence in 1-2 seconds (vs 30-50s for STP)
• Port roles: Root, Designated, Alternate (backup), Backup
• Edge ports (PortFast): immediately go to forwarding

📌 EtherChannel (Link Aggregation):
• Bundles 2-8 physical links into one logical link
• Protocols: PAgP (Cisco proprietary) | LACP (802.3ad, open standard)
• Load balanced across links
• STP sees as single interface

📌 PVST+ (Per-VLAN Spanning Tree Plus):
• Cisco default: separate STP instance per VLAN
• Allows load balancing by making different VLANs use different root bridges

🧠 Cisco Tip: PortFast + BPDU Guard on access ports prevents STP issues from end devices!`,
    },
  ],
  questions: [
    { q: "What is the default VLAN on a Cisco switch?", options: ["VLAN 0", "VLAN 1", "VLAN 100", "VLAN 1024"], answer: 1 },
    { q: "802.1Q adds how many bytes to an Ethernet frame for VLAN tagging?", options: ["2", "4", "6", "8"], answer: 1 },
    { q: "STP root bridge is elected based on:", options: ["Highest MAC", "Lowest Bridge ID (Priority + MAC)", "Highest Priority", "Lowest IP"], answer: 1 },
    { q: "RSTP convergence time is approximately:", options: ["30-50 seconds", "10-15 seconds", "1-2 seconds", "Under 100ms"], answer: 2 },
    { q: "EtherChannel bundles multiple physical links into:", options: ["Multiple logical links", "One logical link", "A VLAN", "A tunnel"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Cisco Switching Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Which protocol negotiates EtherChannel on Cisco switches (open standard)?", options: ["PAgP", "LACP", "DTP", "VTP"], answer: 1 },
        { q: "Native VLAN is transmitted on trunk as:", options: ["Tagged with VLAN ID", "Untagged", "Encrypted", "With 802.1Q tag 0"], answer: 1 },
        { q: "VTP (VLAN Trunking Protocol) is used for:", options: ["Routing VLANs", "Propagating VLAN config across switches", "STP election", "Trunking encapsulation"], answer: 1 },
        { q: "STP PortFast is configured on:", options: ["Trunk ports", "Root ports", "Access ports connected to end devices", "Uplink ports"], answer: 2 },
        { q: "BPDU Guard shuts down port if it receives:", options: ["Any traffic", "A BPDU (from another switch)", "Only multicast", "IP traffic"], answer: 1 },
        { q: "Which STP variant runs a separate instance per VLAN (Cisco)?", options: ["STP 802.1D", "RSTP 802.1w", "PVST+", "MSTP"], answer: 2 },
        { q: "Inter-VLAN routing using router-on-a-stick uses:", options: ["Multiple physical interfaces", "Subinterfaces on one physical link", "Layer 3 switch only", "Separate router per VLAN"], answer: 1 },
        { q: "Default STP bridge priority on Cisco?", options: ["0", "4096", "32768", "65535"], answer: 2 },
        { q: "STP Listening state duration (default)?", options: ["5 seconds", "10 seconds", "15 seconds", "30 seconds"], answer: 2 },
        { q: "Which command shows MAC address table on Cisco switch?", options: ["show ip route", "show mac address-table", "show vlan brief", "show arp"], answer: 1 },
        { q: "DTP dynamic auto + dynamic auto = ?", options: ["Trunk", "Access", "Does not form trunk", "Error"], answer: 2 },
        { q: "Layer 3 switch uses which interface for inter-VLAN routing?", options: ["Physical interface", "SVI (Switched Virtual Interface)", "Loopback", "Subinterface"], answer: 1 },
        { q: "Designated port on root bridge is:", options: ["All ports except root port", "All ports (all are designated)", "None", "Only uplink ports"], answer: 1 },
        { q: "Maximum VLANs in standard range (Cisco)?", options: ["256", "1024", "1001", "4094"], answer: 2 },
        { q: "EtherChannel load balancing is based on:", options: ["Round robin only", "Source/destination MAC, IP, or port", "Bandwidth only", "Random selection"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Brocade/Juniper Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "MSTP (Multiple Spanning Tree) groups VLANs into:", options: ["One instance per VLAN", "Instances (regions)", "One global instance", "Per-port instances"], answer: 1 },
        { q: "Brocade VCS Fabric uses which technology to eliminate STP?", options: ["TRILL or proprietary fabric", "RSTP", "PVST+", "MSTP"], answer: 0 },
        { q: "VLAN hopping attack exploits:", options: ["Routing table", "Native VLAN mismatch or DTP negotiation", "OSPF", "BGP"], answer: 1 },
        { q: "Juniper EX series switches use which STP variant by default?", options: ["STP", "RSTP", "PVST+", "MSTP"], answer: 1 },
        { q: "Private VLANs (PVLANs) consist of:", options: ["Only primary VLANs", "Primary + Secondary (Isolated/Community)", "Multiple primary VLANs", "VLANs without trunking"], answer: 1 },
        { q: "Root Guard prevents:", options: ["BPDUs from being sent", "Superior BPDUs from making a port a root port", "Access ports from joining trunk", "MAC flooding"], answer: 1 },
        { q: "Loop Guard protects against:", options: ["MAC flooding", "Unidirectional link failure causing STP loop", "VLAN mismatch", "DTP attack"], answer: 1 },
        { q: "Q-in-Q (802.1ad) is used for:", options: ["Single VLAN tagging", "Double VLAN tagging (service provider tunneling)", "STP", "Routing"], answer: 1 },
        { q: "Cisco VTP version 3 supports:", options: ["Extended VLANs (1006-4094) propagation", "Only standard VLANs", "IPv6 VLANs", "No authentication"], answer: 0 },
        { q: "LACP passive + passive = ?", options: ["LACP channel formed", "No channel formed", "Static channel", "PAgP channel"], answer: 1 },
      ]
    }
  ]
};

export const CN_TRANSPORT_TOPIC = {
  id: "cn-transport",
  name: "TCP, UDP & Transport Layer",
  lessons: ["TCP vs UDP", "TCP 3-Way Handshake", "Flow & Congestion Control", "TCP Segments & Ports"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – TCP vs UDP: The Essential Comparison",
      body: `📌 TCP (Transmission Control Protocol):
• Connection-oriented: 3-way handshake before data
• Reliable: acknowledgments, retransmission
• Ordered delivery: sequence numbers
• Flow control: sliding window
• Congestion control: slow start, AIMD
• Error detection: checksum
• Use cases: HTTP, HTTPS, FTP, SSH, SMTP, database connections

📌 UDP (User Datagram Protocol):
• Connectionless: no handshake
• Unreliable: no ACK, no retransmission
• No ordering guarantee
• Low latency, high performance
• Smaller header (8 bytes vs TCP 20 bytes)
• Use cases: DNS, DHCP, VoIP, video streaming, gaming, SNMP, TFTP

📌 TCP 3-Way Handshake:
1. Client → SYN (seq=x)
2. Server → SYN-ACK (seq=y, ack=x+1)
3. Client → ACK (ack=y+1)
Connection established!

📌 TCP 4-Way Termination:
1. Client → FIN
2. Server → ACK
3. Server → FIN
4. Client → ACK → TIME_WAIT state (2×MSL)

📌 TCP Header Fields:
Source Port | Dest Port | Sequence# | Ack# | Data Offset | Flags | Window | Checksum | Urgent

TCP Flags: SYN | ACK | FIN | RST | PSH | URG

🧠 Tip: DNS uses UDP (port 53) for queries, TCP for zone transfers!`,
    },
    {
      title: "📘 Lesson 2 – TCP Flow & Congestion Control",
      body: `📌 TCP Flow Control (Sliding Window):
• Receiver advertises window size (how much it can accept)
• Sender cannot send more than window size without ACK
• Window scaling (RFC 1323): for high bandwidth-delay products

📌 TCP Congestion Control:
1. Slow Start: cwnd starts at 1 MSS, doubles each RTT until ssthresh
2. Congestion Avoidance: cwnd grows by 1 MSS per RTT (linear)
3. Fast Retransmit: 3 duplicate ACKs → retransmit without waiting timeout
4. Fast Recovery: ssthresh = cwnd/2, cwnd = ssthresh + 3

📌 TCP States:
CLOSED → LISTEN → SYN_SENT → SYN_RECEIVED → ESTABLISHED →
FIN_WAIT_1 → FIN_WAIT_2 → TIME_WAIT → CLOSED

📌 Important TCP Concepts:
• MSS (Maximum Segment Size): max data per TCP segment (typically 1460 bytes)
• RTT (Round Trip Time): time for packet + ACK
• RTO (Retransmission Timeout): based on RTT
• Nagle's Algorithm: buffers small packets to reduce overhead
• TCP keepalive: probes idle connections

📌 UDP Applications & Why:
• DNS: query/response → fast, single packet → UDP
• VoIP: delay-sensitive, loss OK → UDP
• Video streaming: buffered, recovery at app layer → UDP/QUIC
• Online games: real-time, own reliability → UDP

🧠 Cheat:
Reliable + ordered → TCP | Fast + lightweight → UDP
TCP handshake: SYN → SYN-ACK → ACK`,
    },
  ],
  questions: [
    { q: "TCP 3-way handshake sequence is:", options: ["SYN, ACK, SYN-ACK", "SYN, SYN-ACK, ACK", "ACK, SYN, SYN-ACK", "SYN, FIN, ACK"], answer: 1 },
    { q: "Which protocol is used by DNS for queries?", options: ["TCP only", "UDP (port 53)", "ICMP", "HTTP"], answer: 1 },
    { q: "TCP uses which mechanism to handle flow control?", options: ["Token bucket", "Sliding window", "Priority queue", "Leaky bucket"], answer: 1 },
    { q: "UDP header size is:", options: ["8 bytes", "20 bytes", "40 bytes", "60 bytes"], answer: 0 },
    { q: "Which TCP flag is used to terminate a connection?", options: ["SYN", "RST", "FIN", "PSH"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Network Interview Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "TCP slow start doubles cwnd every:", options: ["Packet", "RTT", "Second", "10 packets"], answer: 1 },
        { q: "What happens when TCP receives 3 duplicate ACKs?", options: ["Connection reset", "Fast retransmit triggered", "Window halved only", "Slow start begins"], answer: 1 },
        { q: "TIME_WAIT state duration is:", options: ["1 × RTT", "2 × MSL (Maximum Segment Lifetime)", "30 seconds fixed", "5 minutes"], answer: 1 },
        { q: "Which protocol is used for streaming video (modern)?", options: ["TCP only", "UDP or QUIC", "ICMP", "FTP"], answer: 1 },
        { q: "TCP maximum segment size (MSS) for standard Ethernet?", options: ["512 bytes", "1024 bytes", "1460 bytes", "1500 bytes"], answer: 2 },
        { q: "Which field in TCP header prevents out-of-order delivery issues?", options: ["Checksum", "Sequence number", "Window size", "Urgent pointer"], answer: 1 },
        { q: "RST flag in TCP is used to:", options: ["Reset/abort a connection", "Restart slow start", "Reduce window", "Request synchronization"], answer: 0 },
        { q: "QUIC protocol runs over:", options: ["TCP", "UDP", "ICMP", "IP directly"], answer: 1 },
        { q: "Which is connectionless?", options: ["TCP", "HTTP/1.1", "UDP", "FTP"], answer: 2 },
        { q: "TCP connection termination requires:", options: ["2-way (FIN-ACK)", "3-way like handshake", "4-way (FIN-ACK-FIN-ACK)", "1-way"], answer: 2 },
        { q: "Congestion avoidance phase: cwnd grows by:", options: ["Double per RTT", "1 MSS per RTT (linear)", "10% per RTT", "Stays fixed"], answer: 1 },
        { q: "UDP is preferred for VoIP because:", options: ["More reliable", "Lower latency, no retransmission delay", "Better error correction", "Higher bandwidth"], answer: 1 },
        { q: "Nagle's algorithm is used to:", options: ["Speed up connections", "Buffer small packets to reduce overhead", "Increase window size", "Handle congestion"], answer: 1 },
        { q: "TCP PSH flag means:", options: ["Pause transmission", "Push data to application immediately", "Priority data", "Power save"], answer: 1 },
        { q: "Which port does HTTPS use?", options: ["80", "8080", "443", "8443"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced Network Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "TCP SACK (Selective Acknowledgment) allows receiver to:", options: ["Acknowledge only last packet", "Acknowledge non-contiguous blocks received", "Reject out-of-order packets", "Use UDP fallback"], answer: 1 },
        { q: "TCP window scaling option is needed when:", options: ["Latency is high", "Bandwidth-delay product exceeds 65535 bytes", "MTU is small", "Using IPv6"], answer: 1 },
        { q: "QUIC (HTTP/3) provides which TCP feature at transport?", options: ["Connection multiplexing without head-of-line blocking", "Only reliability", "Slow start only", "No congestion control"], answer: 0 },
        { q: "TCP SYN flood attack prevention uses:", options: ["Increasing timeout", "SYN cookies (no state until ACK received)", "Rate limiting only", "RST packets"], answer: 1 },
        { q: "bbr (Bottleneck Bandwidth and RTT) is a:", options: ["Routing protocol", "TCP congestion control algorithm by Google", "UDP enhancement", "DNS algorithm"], answer: 1 },
        { q: "TCP Timestamps option (RFC 1323) is used for:", options: ["RTT measurement and PAWS (Protection Against Wrapped Sequence)", "Authentication", "Encryption", "QoS marking"], answer: 0 },
        { q: "In TCP, the effective window = min(rwnd, cwnd). This limits:", options: ["MTU", "Sender transmission rate", "Router queue", "DNS lookup"], answer: 1 },
        { q: "Multipath TCP (MPTCP) allows:", options: ["Multiple TCP connections to same host", "Single flow across multiple network paths simultaneously", "UDP backup for TCP", "IPv6 tunneling"], answer: 1 },
        { q: "TCP Cubic is the default congestion control in:", options: ["Windows only", "Linux kernel (default)", "Cisco IOS", "BSD systems"], answer: 1 },
        { q: "What does the URG flag with urgent pointer do in TCP?", options: ["Terminate connection", "Mark data as out-of-band/priority data", "Start handshake", "Request window update"], answer: 1 },
      ]
    }
  ]
};

export const CN_SECURITY_TOPIC = {
  id: "cn-security",
  name: "Network Security & Firewalls",
  lessons: ["Firewalls & ACLs", "VPN & IPsec", "Network Attacks", "IDS/IPS & Network Hardening"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Firewalls, ACLs & VPN",
      body: `📌 Firewall Types:
• Packet filtering: stateless, checks IP/port headers only
• Stateful inspection: tracks connection state (most common)
• Application-layer (Layer 7): deep packet inspection, understands protocols
• Next-Gen Firewall (NGFW): IDPS, SSL inspection, app awareness

📌 ACL (Access Control List) – Cisco:
Standard ACL (1-99, 1300-1999): filter by source IP only
Extended ACL (100-199, 2000-2699): filter by src IP, dst IP, protocol, port

Standard ACL: access-list 1 permit 192.168.1.0 0.0.0.255
Extended ACL: access-list 101 permit tcp 10.0.0.0 0.0.0.255 any eq 80

Placement rule:
• Standard ACL → place CLOSE TO DESTINATION
• Extended ACL → place CLOSE TO SOURCE

📌 VPN (Virtual Private Network):
• Site-to-Site VPN: connects two networks over internet (IPsec)
• Remote Access VPN: individual users connect to network (SSL VPN, IPsec)
• MPLS VPN: service provider VPN (Layer 3 VPN)

📌 IPsec Protocols:
• AH (Authentication Header): integrity + authentication, NO encryption
• ESP (Encapsulating Security Payload): integrity + authentication + ENCRYPTION
• IKE (Internet Key Exchange): negotiates security associations
  IKEv1: Aggressive or Main mode | IKEv2: simpler, faster
• Modes: Transport (host-to-host) | Tunnel (network-to-network, adds new IP header)

🧠 Tip: ESP is preferred over AH as it provides encryption!`,
    },
    {
      title: "📘 Lesson 2 – Network Attacks & Defense Cheat Sheet",
      body: `📌 Common Network Attacks:
• DoS/DDoS: flood target with traffic → SYN flood, ICMP flood, UDP flood
• Man-in-the-Middle (MitM): intercept/modify traffic → ARP spoofing, DNS spoofing
• ARP Poisoning: send fake ARP replies to associate attacker's MAC with victim IP
• DNS Spoofing: corrupt DNS cache with fake records
• VLAN Hopping: double tagging or DTP exploitation
• Port Scanning: Nmap to discover open ports (SYN scan, NULL scan)
• Replay Attack: capture and retransmit valid packets
• Smurf Attack: ICMP broadcast amplification

📌 Defense Mechanisms:
• ARP inspection (Dynamic ARP Inspection – DAI)
• DHCP Snooping: validates DHCP messages, prevents rogue servers
• Port Security: limit MAC addresses per switch port
• 802.1X: port-based authentication (NAC)
• DNSSEC: cryptographic signing of DNS records
• SSL/TLS: encrypt application traffic
• IDS vs IPS:
  IDS: detects and alerts (passive)
  IPS: detects and blocks inline (active)

📌 Hardening Checklist:
• Disable unused ports and services
• Change default credentials
• Enable SSH (disable Telnet)
• Use NTP for time synchronization
• Enable logging (SYSLOG)
• SNMPv3 (not v1/v2c for security)
• Implement ACLs

🧠 Cheat:
ARP spoofing → DAI | Rogue DHCP → DHCP Snooping
SYN flood → SYN cookies | VLAN hopping → Disable DTP, native VLAN≠1`,
    },
  ],
  questions: [
    { q: "Which IPsec protocol provides both authentication and encryption?", options: ["AH", "ESP", "IKE", "GRE"], answer: 1 },
    { q: "Standard ACL should be placed:", options: ["Close to source", "Close to destination", "On backbone links", "On WAN links"], answer: 1 },
    { q: "DHCP Snooping prevents:", options: ["ARP spoofing", "Rogue DHCP servers", "SYN floods", "VLAN hopping"], answer: 1 },
    { q: "IPS differs from IDS because IPS:", options: ["Only detects", "Actively blocks traffic inline", "Uses machine learning", "Monitors only"], answer: 1 },
    { q: "IPsec Tunnel mode adds:", options: ["New TCP header", "New IP header encapsulating original", "VLAN tag", "802.1Q tag"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Security Interview Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Which attack sends fake ARP replies to poison the ARP cache?", options: ["SYN flood", "ARP spoofing", "DNS spoofing", "Smurf attack"], answer: 1 },
        { q: "802.1X is used for:", options: ["VLAN tagging", "Port-based network access control", "Spanning tree", "Link aggregation"], answer: 1 },
        { q: "DNSSEC protects against:", options: ["DDoS attacks", "DNS cache poisoning/spoofing", "Firewall bypass", "VPN attacks"], answer: 1 },
        { q: "Extended ACL filters on:", options: ["Source IP only", "Destination IP only", "Source + Destination IP, protocol, port", "MAC address"], answer: 2 },
        { q: "Which is a passive security device?", options: ["IPS", "Firewall", "IDS", "WAF"], answer: 2 },
        { q: "GRE tunnel is used to:", options: ["Encrypt traffic", "Encapsulate packets for routing between networks", "Provide authentication", "Replace IPsec"], answer: 1 },
        { q: "Dynamic ARP Inspection (DAI) uses which table?", options: ["MAC table", "ARP table", "DHCP Snooping binding table", "IP routing table"], answer: 2 },
        { q: "SSL VPN operates at which layer?", options: ["Layer 2", "Layer 3", "Layer 4", "Layer 7 (Application)"], answer: 3 },
        { q: "Port security violation action 'shutdown' means:", options: ["Log and continue", "Drops packet, logs", "Disables port (err-disabled)", "Resets MAC table"], answer: 2 },
        { q: "Smurf attack uses:", options: ["TCP SYN packets", "ICMP echo to broadcast address with spoofed source", "DNS queries", "UDP floods"], answer: 1 },
        { q: "SNMPv3 adds which feature over SNMPv1/v2?", options: ["More MIBs", "Authentication and encryption", "Faster polling", "IPv6 support"], answer: 1 },
        { q: "IPsec AH provides:", options: ["Encryption only", "Authentication and integrity, no encryption", "Both encryption and authentication", "VPN tunneling only"], answer: 1 },
        { q: "IKEv2 compared to IKEv1:", options: ["More complex", "Simpler, fewer messages, faster", "Less secure", "No support for NAT-T"], answer: 1 },
        { q: "Cisco 'crypto map' command is used to configure:", options: ["VTP", "IPsec site-to-site VPN", "OSPF", "STP"], answer: 1 },
        { q: "Zero Trust security model assumes:", options: ["Internal network is safe", "Never trust, always verify (any user/device)", "Perimeter firewall is enough", "VPN provides full security"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (CCIE Security/Juniper Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "BGP hijacking attack involves:", options: ["Advertising false routes to divert traffic", "SYN flooding BGP peers", "ARP spoofing on BGP router", "VLAN hopping"], answer: 0 },
        { q: "RPKI (Resource Public Key Infrastructure) is used to secure:", options: ["OSPF routes", "BGP route origin validation", "DNS records", "MPLS paths"], answer: 1 },
        { q: "Cisco ZBFW (Zone-Based Firewall) uses:", options: ["ACLs only", "Zones + policies between zones", "Per-interface rules", "Stateless packet filtering"], answer: 1 },
        { q: "SSL stripping attack downgrades:", options: ["TLS to SSL 3.0", "HTTPS to HTTP without user knowledge", "VPN to plain text", "IPsec to GRE"], answer: 1 },
        { q: "HSTS (HTTP Strict Transport Security) prevents:", options: ["SQL injection", "SSL stripping by forcing HTTPS", "XSS attacks", "DDoS"], answer: 1 },
        { q: "Juniper SRX implements stateful firewall using:", options: ["ACLs only", "Security zones and policies", "Route-based filtering", "BGP policies"], answer: 1 },
        { q: "What is a honeynet?", options: ["Secure production network", "Decoy network to attract attackers", "VPN concentration", "IPS cluster"], answer: 1 },
        { q: "CoPP (Control Plane Policing) on Cisco protects:", options: ["Data plane traffic", "Router CPU/control plane from flooding attacks", "Physical interfaces", "MPLS labels"], answer: 1 },
        { q: "802.11i (WPA2) uses which encryption?", options: ["WEP RC4", "AES-CCMP", "DES", "3DES"], answer: 1 },
        { q: "Network micro-segmentation is best achieved using:", options: ["Traditional VLANs", "SDN/NSX with granular policies per workload", "ACLs on routers", "Firewalls at perimeter only"], answer: 1 },
      ]
    }
  ]
};

export const CN_MOCK_1 = {
  id: "cn-mock1", label: "CN Mock Test 1",
  company: "Cisco / Juniper Entry Level", duration: 25, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "How many layers does the OSI model have?", options: ["4", "5", "7", "8"], answer: 2 },
    { id: 2, q: "Which OSI layer handles MAC addresses?", options: ["Physical", "Data Link", "Network", "Transport"], answer: 1 },
    { id: 3, q: "Default subnet mask for Class C?", options: ["/8", "/16", "/24", "/32"], answer: 2 },
    { id: 4, q: "TCP 3-way handshake: first packet sent?", options: ["ACK", "SYN", "FIN", "RST"], answer: 1 },
    { id: 5, q: "Which protocol resolves hostname to IP?", options: ["ARP", "DHCP", "DNS", "SNMP"], answer: 2 },
    { id: 6, q: "OSPF uses which algorithm?", options: ["Bellman-Ford", "Dijkstra", "DUAL", "Flooding"], answer: 1 },
    { id: 7, q: "RIP maximum hop count is:", options: ["10", "15", "16", "255"], answer: 1 },
    { id: 8, q: "Default VLAN on Cisco switches?", options: ["VLAN 0", "VLAN 1", "VLAN 10", "VLAN 100"], answer: 1 },
    { id: 9, q: "Which IPsec protocol provides encryption?", options: ["AH", "ESP", "IKE", "GRE"], answer: 1 },
    { id: 10, q: "UDP is preferred over TCP for:", options: ["File transfer", "Email", "VoIP", "SSH"], answer: 2 },
    { id: 11, q: "Which device operates at Layer 3?", options: ["Hub", "Switch", "Router", "Repeater"], answer: 2 },
    { id: 12, q: "IPv6 address length in bits?", options: ["32", "64", "96", "128"], answer: 3 },
    { id: 13, q: "DHCP uses which ports?", options: ["53/54", "67/68", "80/443", "20/21"], answer: 1 },
    { id: 14, q: "Administrative distance of OSPF?", options: ["90", "110", "120", "200"], answer: 1 },
    { id: 15, q: "STP prevents which problem?", options: ["IP conflicts", "Layer 2 loops", "Routing loops", "VLAN mismatch"], answer: 1 },
    { id: 16, q: "ARP resolves:", options: ["IP to MAC", "MAC to IP", "IP to hostname", "Hostname to IP"], answer: 0 },
    { id: 17, q: "TCP port for SSH?", options: ["21", "22", "23", "25"], answer: 1 },
    { id: 18, q: "802.1Q is used for:", options: ["STP", "VLAN tagging on trunks", "Routing", "EtherChannel"], answer: 1 },
    { id: 19, q: "Which is a link-state routing protocol?", options: ["RIP", "EIGRP", "OSPF", "BGP"], answer: 2 },
    { id: 20, q: "HTTPS uses which port?", options: ["80", "443", "8080", "8443"], answer: 1 },
  ]
};

export const CN_MOCK_2 = {
  id: "cn-mock2", label: "CN Mock Test 2",
  company: "Brocade / Juniper Intermediate", duration: 30, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "BGP is classified as:", options: ["IGP", "EGP", "Link-state", "Distance-vector"], answer: 1 },
    { id: 2, q: "RSTP convergence time?", options: ["30-50 sec", "10-15 sec", "1-2 sec", "Under 100ms"], answer: 2 },
    { id: 3, q: "PAT maps multiple private IPs to one public IP using:", options: ["Different MAC", "Different port numbers", "Different VLANs", "Different protocols"], answer: 1 },
    { id: 4, q: "OSPF area that must connect all other areas?", options: ["Area 1", "Area 0 (Backbone)", "Area 255", "Any area"], answer: 1 },
    { id: 5, q: "EtherChannel open standard protocol?", options: ["PAgP", "LACP", "DTP", "STP"], answer: 1 },
    { id: 6, q: "DHCP Snooping prevents:", options: ["ARP spoofing", "Rogue DHCP servers", "VLAN hopping", "SYN floods"], answer: 1 },
    { id: 7, q: "IDS vs IPS: IPS does what IDS does not?", options: ["Detect attacks", "Log events", "Block attacks inline", "Send alerts"], answer: 2 },
    { id: 8, q: "TCP slow start: cwnd starts at:", options: ["10 MSS", "Maximum window", "1 MSS", "ssthresh"], answer: 2 },
    { id: 9, q: "Which IPv4 address is a loopback?", options: ["192.168.1.1", "127.0.0.1", "169.254.0.1", "0.0.0.0"], answer: 1 },
    { id: 10, q: "Spanning tree root bridge election: lowest wins. What is compared?", options: ["IP address", "Bridge ID (Priority+MAC)", "MAC only", "Port number"], answer: 1 },
    { id: 11, q: "BGP uses which TCP port?", options: ["23", "80", "179", "443"], answer: 2 },
    { id: 12, q: "Standard ACL should be placed close to:", options: ["Source", "Destination", "Core switches", "WAN link"], answer: 1 },
    { id: 13, q: "/28 subnet provides how many usable hosts?", options: ["6", "14", "30", "62"], answer: 1 },
    { id: 14, q: "Which protocol maps IP to MAC?", options: ["DNS", "DHCP", "ARP", "ICMP"], answer: 2 },
    { id: 15, q: "EIGRP AD value?", options: ["90", "110", "120", "170"], answer: 0 },
    { id: 16, q: "Trunk port carries:", options: ["One VLAN only", "Multiple VLANs", "Only native VLAN", "Management traffic only"], answer: 1 },
    { id: 17, q: "UDP header size?", options: ["8 bytes", "20 bytes", "40 bytes", "60 bytes"], answer: 0 },
    { id: 18, q: "OSPF Hello interval on LAN (Cisco default)?", options: ["5 sec", "10 sec", "30 sec", "60 sec"], answer: 1 },
    { id: 19, q: "Dynamic ARP Inspection (DAI) uses which table to validate?", options: ["MAC table", "ARP cache", "DHCP Snooping binding table", "Routing table"], answer: 2 },
    { id: 20, q: "Which layer does a firewall primarily operate at (stateful)?", options: ["Layer 2", "Layer 3", "Layer 3-4 (network+transport)", "Layer 7 only"], answer: 2 },
  ]
};

export const CN_MOCK_3 = {
  id: "cn-mock3", label: "CN Mock Test 3",
  company: "Cisco CCNP / Juniper Advanced", duration: 35, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "BGP route reflectors solve which problem?", options: ["Slow convergence", "iBGP full mesh requirement", "AS path loops", "MTU mismatch"], answer: 1 },
    { id: 2, q: "OSPF LSA Type 3 generated by:", options: ["Internal router", "ABR", "ASBR", "Backbone router"], answer: 1 },
    { id: 3, q: "EIGRP Feasible Successor condition (AD < FD). AD here means:", options: ["Administrative Distance", "Advertised Distance from neighbor", "Actual Distance", "Average Distance"], answer: 1 },
    { id: 4, q: "MSTP groups VLANs into:", options: ["One instance per VLAN", "Instances/regions", "One global instance", "Per-port"], answer: 1 },
    { id: 5, q: "TCP SACK allows:", options: ["Only last ACK", "Selective ACK of non-contiguous blocks", "Reject out-of-order", "UDP fallback"], answer: 1 },
    { id: 6, q: "Private VLAN secondary type 'Isolated' means:", options: ["Can talk to all", "Can only talk to promiscuous port", "Can talk to community ports", "No communication"], answer: 1 },
    { id: 7, q: "QUIC protocol runs over:", options: ["TCP", "UDP", "SCTP", "Raw IP"], answer: 1 },
    { id: 8, q: "RPKI secures:", options: ["OSPF", "BGP route origin", "DNS", "MPLS"], answer: 1 },
    { id: 9, q: "Brocade VCS Fabric eliminates need for:", options: ["Routing", "STP in fabric", "VLANs", "BGP"], answer: 1 },
    { id: 10, q: "CoPP protects:", options: ["Data plane", "Router CPU/control plane", "Physical interfaces", "MPLS labels"], answer: 1 },
    { id: 11, q: "VLAN hopping exploits:", options: ["Routing table", "DTP or native VLAN mismatch", "STP", "OSPF"], answer: 1 },
    { id: 12, q: "EUI-64 for IPv6 inserts in MAC:", options: ["00FF in middle", "FFFE in middle + flip 7th bit", "Nothing, uses MAC directly", "Hashes MAC"], answer: 1 },
    { id: 13, q: "Q-in-Q (802.1ad) provides:", options: ["Single VLAN tag", "Double VLAN tag for service providers", "STP replacement", "Security VLANs"], answer: 1 },
    { id: 14, q: "TCP BBR congestion control by Google measures:", options: ["Packet loss only", "Bottleneck bandwidth and RTT", "Window size only", "Retransmit count"], answer: 1 },
    { id: 15, q: "Juniper SRX firewall security zones and policies operate at:", options: ["Layer 2 only", "Layer 3 only", "Stateful Layer 3-7", "Layer 7 only"], answer: 2 },
    { id: 16, q: "OSPF NSSA allows:", options: ["No external routes", "External routes from ASBR in stub area", "Full routing table", "Default route only"], answer: 1 },
    { id: 17, q: "BGP confederation splits:", options: ["AS into sub-ASes to reduce iBGP mesh", "OSPF areas", "VLANs", "Physical AS"], answer: 0 },
    { id: 18, q: "VTP version 3 supports:", options: ["Standard VLANs only", "Extended VLANs 1006-4094", "IPv6 VLANs", "No authentication"], answer: 1 },
    { id: 19, q: "Zero Trust model principle:", options: ["Trust internal network", "Never trust, always verify", "Perimeter is enough", "VPN = full trust"], answer: 1 },
    { id: 20, q: "LACP passive + passive result?", options: ["Channel formed", "No channel formed", "PAgP channel", "Static channel"], answer: 1 },
  ]
};

export const ALL_CN_MOCK_TESTS = [CN_MOCK_1, CN_MOCK_2, CN_MOCK_3];

export const CN_CURRICULUM = [
  CN_OSI_TOPIC,
  CN_IP_TOPIC,
  CN_ROUTING_TOPIC,
  CN_SWITCHING_TOPIC,
  CN_TRANSPORT_TOPIC,
  CN_SECURITY_TOPIC,
];