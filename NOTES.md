
### Assumptions & Architecture Decisions
* **Categories Implementation:** As requested, no Category CRUD was built . Instead of hardcoding an array directly in the frontend/backend code, I used a standard Database Seeder to populate a fixed set of core categories like (`Salary`, `Rent`, `Food`, `Other`). This ensures clean data integrity in the `transactions` table via a foreign key relation without violating the out-of-scope boundaries .



