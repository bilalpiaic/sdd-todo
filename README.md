# FastAPI + Next.js Todo Application

A modern, full-stack todo application built with FastAPI (Python) backend and Next.js (React) frontend, demonstrating RESTful API design, responsive UI, and modern development practices.

## 🌟 Features

### Backend (FastAPI)
- ✅ Complete CRUD operations for todos
- 🔍 Advanced filtering, search, and sorting capabilities
- 📊 Summary statistics endpoint
- 🔒 Thread-safe in-memory data storage
- ✨ Automatic API documentation (Swagger/OpenAPI)
- 🛡️ Input validation with Pydantic models
- 🌐 CORS configuration for local development

### Frontend (Next.js)
- 💅 Modern, responsive UI with Tailwind CSS
- ⚡ Real-time todo management (create, edit, delete)
- 🎯 Filtering by status (All, Active, Completed)
- 🔎 Search functionality
- 📱 Mobile-friendly design
- 🎨 Clean component architecture
- 📊 Bonus: ERP-style dashboard demo at `/erp`

## 🛠️ Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) - High-performance Python web framework
- **Language**: Python 3.12+
- **Package Manager**: [uv](https://github.com/astral-sh/uv) - Fast Python package installer
- **Testing**: pytest
- **Validation**: Pydantic v2

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: Custom components with shadcn/ui patterns
- **Package Manager**: npm

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Python 3.12+** ([Download](https://www.python.org/downloads/))
- **Node.js 18+** and npm ([Download](https://nodejs.org/))
- **uv** - Install with:
  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh
  ```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/bilalpiaic/sdd-todo.git
cd sdd-todo
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies with uv
uv sync

# Run the development server
fastapi dev
```

The backend API will be available at `http://127.0.0.1:8000`

**API Documentation:**
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### 4. Access the Application

- **Main Todo App**: [http://localhost:3000](http://localhost:3000)
- **ERP Dashboard Demo**: [http://localhost:3000/erp](http://localhost:3000/erp)
- **Backend API**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **API Documentation**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

## 📚 API Documentation

### Endpoints

#### Get All Todos
```http
GET /todos/
```
**Query Parameters:**
- `status` (optional): Filter by status - `pending`, `in-progress`, or `completed`
- `search` (optional): Search in title and description
- `sort_by` (optional): Sort field - `created_at`, `updated_at`, `title`
- `order` (optional): Sort order - `asc` or `desc` (default: `desc`)
- `limit` (optional): Maximum number of results

**Example:**
```bash
curl "http://127.0.0.1:8000/todos/?status=pending&limit=10"
```

#### Get Todo by ID
```http
GET /todos/{id}
```

#### Create Todo
```http
POST /todos/
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the FastAPI + Next.js application",
  "status": "in-progress"
}
```

**Validation Rules:**
- `title`: Required, 1-200 characters
- `description`: Optional, max 2000 characters
- `status`: Must be `pending`, `in-progress`, or `completed`

#### Update Todo (Full Replacement)
```http
PUT /todos/{id}
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "completed"
}
```

#### Update Todo (Partial Update)
```http
PATCH /todos/{id}
Content-Type: application/json

{
  "status": "completed"
}
```

#### Delete Todo
```http
DELETE /todos/{id}
```

#### Get Summary Statistics
```http
GET /todos/summary
```

**Response:**
```json
{
  "total": 10,
  "pending": 3,
  "in_progress": 4,
  "completed": 3
}
```

## 📁 Project Structure

```
.
├── backend/                 # FastAPI backend
│   ├── main.py             # Main application file with all endpoints
│   ├── test_main.py        # Pytest test suite
│   ├── pyproject.toml      # Python dependencies
│   └── uv.lock            # Locked dependencies
│
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Main todo application
│   │   │   ├── erp/page.tsx       # ERP dashboard demo
│   │   │   ├── layout.tsx         # Root layout
│   │   │   └── globals.css        # Global styles
│   │   └── components/
│   │       └── ui/                # Reusable UI components
│   ├── public/                    # Static assets
│   ├── package.json              # Node dependencies
│   └── tsconfig.json             # TypeScript config
│
└── .github/
    └── copilot-instructions.md   # Development guidelines
```

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
uv run python -m pytest -q

# Run with verbose output
uv run python -m pytest -v

# Run specific test file
uv run python -m pytest test_main.py -v

# Run specific test
uv run python -m pytest test_main.py::test_create_todo -v
```

**Test Coverage:**
- ✅ Todo creation with validation
- ✅ Get all todos with filtering and sorting
- ✅ Get single todo by ID
- ✅ Update todo (PUT and PATCH)
- ✅ Delete todo
- ✅ Summary statistics
- ✅ Error handling (404, 400, 422)

### Frontend Linting

```bash
cd frontend

# Run ESLint
npm run lint

# Build check (validates TypeScript)
npm run build
```

## 🔧 Development

### Backend Development

The backend uses an in-memory store with thread-safe access:
- All mutations use `with db_lock` for thread safety
- `PUT` performs full replacement (preserves `id` and `created_at`)
- `PATCH` requires at least one field and updates `updated_at`
- CORS is configured for `localhost:3000` and `127.0.0.1:3000`

### Frontend Development

- Uses Next.js App Router with client components
- Tailwind CSS for styling
- Environment variable `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://127.0.0.1:8000`)
- Reusable UI components in `src/components/ui/`

### Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

## 🚢 Production Deployment

### Deploy to Vercel (Recommended)

This project is optimized for Vercel deployment with both frontend and backend.

**Quick Deploy:**
1. Push your code to GitHub (already done ✅)
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository: `bilalpiaic/sdd-todo`
4. Click Deploy!

**📖 Detailed Instructions**: See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for complete deployment guide.

**Live URLs after deployment:**
- Frontend: `https://your-project.vercel.app`
- Backend API: `https://your-project.vercel.app/api`
- API Docs: `https://your-project.vercel.app/api/docs`

### Other Deployment Options

#### Backend Deployment

```bash
cd backend

# Install dependencies
uv sync

# Run with production server (Uvicorn)
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

**Note**: For production, consider:
- Using a persistent database (PostgreSQL, MySQL)
- Implementing proper authentication
- Setting up environment-based CORS origins
- Using a process manager (systemd, supervisor)

### Frontend Deployment

```bash
cd frontend

# Install dependencies
npm ci

# Build for production
npm run build

# Start production server
npm start
```

**Deployment Platforms:**
- [Vercel](https://vercel.com/) (Recommended for Next.js)
- [Netlify](https://www.netlify.com/)
- [AWS](https://aws.amazon.com/)
- [DigitalOcean](https://www.digitalocean.com/)

Update `NEXT_PUBLIC_API_BASE_URL` to point to your production API URL.

## 🎯 Key Features Explained

### Thread-Safe Data Store
The backend implements thread-safe operations using Python's `threading.Lock()` to ensure data consistency when handling concurrent requests.

### Validation
Uses Pydantic models for automatic request/response validation:
- Title: 1-200 characters
- Description: Max 2000 characters
- Status: Enum validation

### Advanced Filtering
The `/todos/` endpoint supports multiple query parameters that can be combined:
```bash
# Get pending todos, sorted by creation date, limited to 5
curl "http://127.0.0.1:8000/todos/?status=pending&sort_by=created_at&order=asc&limit=5"

# Search todos containing "project"
curl "http://127.0.0.1:8000/todos/?search=project"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Bilal Piaic**
- GitHub: [@bilalpiaic](https://github.com/bilalpiaic)
- Email: omegaai.piaic@gmail.com

## 🙏 Acknowledgments

- FastAPI for the excellent Python web framework
- Next.js team for the powerful React framework
- Tailwind CSS for the utility-first CSS framework
- uv for fast Python package management

## 📞 Support

If you encounter any issues or have questions:
1. Check the [API Documentation](http://127.0.0.1:8000/docs)
2. Review existing [GitHub Issues](https://github.com/bilalpiaic/sdd-todo/issues)
3. Create a new issue with detailed information

---

**Happy Coding! 🚀**
