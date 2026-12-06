MediRent — Healthcare Equipment Rental Platform

> Connecting hospitals, clinics, and suppliers to optimize medical inventory, lower procurement costs, and expand access to critical care equipment.

About the Project

**MediRent** is a web-based medical equipment rental platform designed to resolve the high cost of medical machinery and eliminate idle inventory in healthcare institutions. Small hospitals and clinics often face delays and heavy financial burdens when acquiring emergency equipment, while suppliers and larger hospitals frequently have idle inventory sitting unused. 

MediRent acts as a centralized digital network where hospitals can search, compare, and rent verified equipment on demand. Additionally, through its **Healthcare Equipment Exchange Network (HEEN)**, hospitals can list their own idle assets for peer-to-peer rental, directly maximizing resource utilization.

Key Features

* **Healthcare Equipment Exchange Network (HEEN):** Enables peer-to-peer rental between hospitals to reduce capital waste.
* **Role-Based Portals:** Specialized dashboards tailored for **Hospitals**, **Suppliers**, and **Admins**.
* **Real-time Inventory & Booking:** Seamless search, comparative pricing, and request workflows with clear delivery timelines.
* **Maintenance & Service Tracking:** Dedicated tracking for equipment condition, warranty status, maintenance certificates, and scheduled service histories.
* **Secure Authentication:** User onboarding and request processing secured via JSON Web Tokens (JWT) and Role-Based Access Control.

Tech Stack

| Layer | Technology Used |
| :--- | :--- |
| **Frontend** | Angular, HTML5, CSS3, JavaScript/TypeScript |
| **Backend** | Node.js, Express.js (RESTful APIs) |
| **Database** | MongoDB |
| **Authentication** | JSON Web Tokens (JWT) |

System Architecture
<img width="1450" height="850" alt="image" src="https://github.com/user-attachments/assets/ff4e4395-2175-4015-a481-38d415084927" />

Working Process
1. User Registration: Hospitals, clinics, suppliers, and administrators register and log in to the MediRent system.
2. Equipment Search: Hospitals and clinics search for available medical equipment.
3. Equipment Listing: Suppliers add equipment details, rental prices, and availability.
4. Booking: Users select the required equipment and submit a rental request.
5. Booking Management: The system processes booking requests and manages rental details.
6. Database Storage: User, equipment, booking, and rental information are stored in MongoDB.
7. Admin Management: The administrator manages users, suppliers, equipment, and bookings.

Future Enhancements
1. Online Payment Integration: Add secure online payment options for equipment rentals.
2. AI-Based Recommendations: Recommend suitable medical equipment based on user requirements.
3. Live Equipment Tracking: Track the location and availability of rented equipment.
4. Mobile Application: Develop an Android and iOS application for easy access.
5. Automated Notifications: Send SMS and email alerts for booking confirmations, returns, and due dates.
6. Equipment Maintenance: Add maintenance schedules and condition reports for medical equipment.

Conclusion

MediRent provides a simple and efficient platform for renting medical equipment. It connects hospitals, clinics, and medical equipment suppliers in one system. It reduces the difficulty of finding and managing medical equipment while improving availability, accessibility, and resource utilization. In the future, additional technologies can make the system more reliable and user-friendly.

