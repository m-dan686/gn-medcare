# REST API Specification — GNPharmacies v2

Base URL: `http://localhost:8081/api`

## Authentication API
| Endpoint | Method | Description | Payload |
| :--- | :--- | :--- | :--- |
| `/auth/login` | `POST` | Authenticate user & issue JWT | `{ username, password }` |
| `/auth/register` | `POST` | Register user account | `{ username, password, email, role }` |

## Sales API
| Endpoint | Method | Description | Payload |
| :--- | :--- | :--- | :--- |
| `/sales` | `GET` | Fetch all sales bills | N/A |
| `/sales` | `POST` | Create new sales bill | `{ items, customer, paymentMode, total }` |
| `/sales/{id}` | `GET` | Fetch sales bill details | N/A |

## Purchase API
| Endpoint | Method | Description | Payload |
| :--- | :--- | :--- | :--- |
| `/purchase` | `GET` | Fetch purchase bills | N/A |
| `/purchase` | `POST` | Save purchase entry | `{ supplierId, items, totalAmount }` |

## Inventory API
| Endpoint | Method | Description | Payload |
| :--- | :--- | :--- | :--- |
| `/inventory` | `GET` | Fetch current stock items | N/A |
| `/medicines` | `GET` | List medicine master catalog | N/A |
