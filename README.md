MediRent — Healthcare Equipment Rental Platform

> Connecting hospitals, clinics, and suppliers to optimize medical inventory, lower procurement costs, and expand access to critical care equipment.

About the Project

**MediRent** is a web-based medical equipment rental platform designed to resolve the high cost of medical machinery and eliminate idle inventory in healthcare institutions[cite: 1]. Small hospitals and clinics often face delays and heavy financial burdens when acquiring emergency equipment, while suppliers and larger hospitals frequently have idle inventory sitting unused[cite: 1]. 

MediRent acts as a centralized digital network where hospitals can search, compare, and rent verified equipment on demand[cite: 1]. Additionally, through its **Healthcare Equipment Exchange Network (HEEN)**, hospitals can list their own idle assets for peer-to-peer rental, directly maximizing resource utilization[cite: 1].

Key Features

* **Healthcare Equipment Exchange Network (HEEN):** Enables peer-to-peer rental between hospitals to reduce capital waste[cite: 1].
* **Role-Based Portals:** Specialized dashboards tailored for **Hospitals**, **Suppliers**, and **Admins**[cite: 1].
* **Real-time Inventory & Booking:** Seamless search, comparative pricing, and request workflows with clear delivery timelines[cite: 1].
* **Maintenance & Service Tracking:** Dedicated tracking for equipment condition, warranty status, maintenance certificates, and scheduled service histories[cite: 1].
* **Secure Authentication:** User onboarding and request processing secured via JSON Web Tokens (JWT) and Role-Based Access Control[cite: 1].

Tech Stack

| Layer | Technology Used |
| :--- | :--- |
| **Frontend** | Angular, HTML5, CSS3, JavaScript/TypeScript[cite: 1] |
| **Backend** | Node.js, Express.js (RESTful APIs)[cite: 1] |
| **Database** | MongoDB[cite: 1] |
| **Authentication** | JSON Web Tokens (JWT)[cite: 1] |

System Architecture


  [ Hospital / Clinic ]        [ Equipment Supplier ]        [ Admin ]
            │                            │                      │
            └────────────────────────────┼──────────────────────┘
                                         ▼
                                [ Angular Frontend ]
                                         │
                                   (HTTP / REST API)
                                         ▼
                            [ Node.js + Express Backend ]
                                         │
                       ┌─────────────────┴─────────────────┐
                       ▼                                   ▼
              (JWT Authentication)                 (Business Logic)
                       │                                   │
                       └─────────────────┬─────────────────┘
                                         ▼
                                 [ MongoDB Database ]
                        (Users, Equipment, Bookings, HEEN)
