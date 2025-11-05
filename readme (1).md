## ETH WEBSITE Backend

Simple Node/Express backend to support contact form, registrations, and basic auth.

### Setup
1. Install Node.js 18+
2. From the `server` folder, install deps:
   
   ```bash
   npm install
   ```

3. Create a `.env` (optional):
   
   ```bash
   PORT=5050
   NODE_ENV=development
   DATA_DIR=./data
   ALLOWED_ORIGIN=http://localhost:5050
   ```

### Run
- Development (auto-restart):

  ```bash
  npm run dev
  ```

- Production:

  ```bash
  npm start
  ```

Server runs at `http://localhost:5050`.

### API
- `GET /health` → `{ status, uptime, timestamp }`
- `POST /api/contact` → body: `{ name, email, phone, message }`
- `POST /api/registration` → body: `{ name, email, phone, program }`
- `POST /api/auth/register` → body: `{ name, email, password }`
- `POST /api/auth/login` → body: `{ email, password }`

Data is stored as JSON files under `server/data/`.


