\# NoBroker Clone – MERN Stack Real Estate Platform



A full-stack real estate web application inspired by NoBroker, developed using the MERN stack. The platform allows users to buy, rent, search and post residential and commercial properties. It also includes subscription plans, payment integration and an AI-powered property assistant.



\## Live Demo and Project Video



\- \*\*Live Website:\*\* https://3.110.164.95/

\- \*\*Project Demonstration:\*\* https://drive.google.com/file/d/1ugVbe-L8P6be3UZrclbMHZ1X0Y1fxg4f/view?usp=sharing

\- \*\*GitHub:\*\* https://github.com/NisargaDJ

\- \*\*LinkedIn:\*\* https://www.linkedin.com/in/nisarga-d-j-11a7bb254/



\## Technologies Used



| Category | Technologies |

|---|---|

| Frontend | React.js, JavaScript, HTML5, CSS3, Vite |

| Backend | Node.js, Express.js |

| Database | MongoDB, Mongoose |

| Authentication | JWT |

| Payment Integration | Razorpay |

| Artificial Intelligence | Ollama, Llama 3.2 |

| Cloud Deployment | AWS EC2 |

| Version Control | Git, GitHub |



\## Key Features



\### User Authentication

\- User registration and login

\- OTP-based authentication

\- JWT-based authorization

\- Login and logout functionality



\### Property Search and Listings

\- Residential and commercial property listings

\- Buy and rent options

\- Property search and filtering

\- Detailed property information

\- Map integration

\- Owner contact and appointment scheduling



\### Property Management

\- Multi-step property posting

\- Property and locality details

\- Rental and amenity information

\- Image and video uploads

\- Property listing preview

\- Edit and delete property functionality



\### Subscription and Payment Integration

\- Four subscription plans

\- Razorpay payment gateway integration

\- GST calculation

\- Test-mode payment processing

\- Payment transaction history



\### AI-Powered Assistant

\- Ollama integration using the Llama 3.2 model

\- Database-connected property search

\- Natural language property queries

\- Location, budget and property-type filtering

\- Property posting and payment guidance

\- Chat history management



\### Cloud Deployment

\- Application deployed on AWS EC2

\- Publicly accessible application

\- MongoDB cloud database integration



\## Project Structure



```text

NoBroker-Clone/

├── backend/

│   ├── ai/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── server.js

│   └── package.json

├── frontend/

│   ├── public/

│   ├── src/

│   ├── package.json

│   └── vite.config.js

├── .gitignore

└── README.md

```



\## Local Installation



\### Prerequisites



\- Node.js and npm

\- MongoDB

\- Git

\- Ollama

\- Razorpay test account



\### Backend Setup



```bash

cd backend

npm install

```



Create a `.env` file inside the backend directory and configure the required database, authentication and payment credentials.



Start the backend:



```bash

node server.js

```



\### Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



\### Ollama Setup



Install Ollama and download the required AI model:



```bash

ollama pull llama3.2:3b

```



Start the Ollama service if it is not already running:



```bash

ollama serve

```



\## Security



\- Sensitive credentials are managed using environment variables.

\- Environment files are excluded from version control.

\- Payment integration uses Razorpay test mode.



\## Developer



\*\*Nisarga D J\*\*



Computer Science and Engineering Graduate



\- GitHub: https://github.com/NisargaDJ

\- LinkedIn: https://www.linkedin.com/in/nisarga-d-j-11a7bb254/



\## Disclaimer



This project was developed for educational, learning and portfolio purposes. It is an independent project inspired by NoBroker and is not officially affiliated with NoBroker. Third-party brands, logos and trademarks belong to their respective owners.

