# 📌 Posts & Tags REST API (Node.js + Express + MongoDB)

A clean and maintainable REST API built using **Node.js**, **Express.js**, and **MongoDB** to manage blog posts with multiple tags, search, filtering, sorting, pagination, and image uploads to cloud storage (AWS S3).

---

## 🚀 Features

- **Post Management**

  - Create, Read
  - Attach multiple tags to posts
- **Tag Management**

  - Create, Read
- **Advanced Querying**

  - Filter posts by tags
  - Search posts by title or description
  - Sort results by specific fields
  - Pagination for large datasets
- **File Uploads**

  - Upload post images to AWS S3
- **Clean Architecture**

  - Modular folder structure (controllers, routes, services, repositories)
- **Production Ready**

  - Environment variable management with `.env`
  - Ready for deployment to Vercel, Render, or AWS

---

## 🏗 Project Structure


src/

├── config/         # Config files (DB connection, AWS setup)

├── controllers/    # API request handling logic

├── database/       # DB initialization scripts

├── models/         # Mongoose schemas (Post, Tag)

├── repository/     # DB query abstraction

├── routes/         # API routes mapping

├── services/       # Business logic

├── utilities/      # Helper utilities

├── app.js          # Express app configuration

├── constants.js    # Global constants

index.js            # App entry point

.env                # Environment variables



---
## 📦 Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone <repo-url>
cd server
---


### 2️⃣ Install Dependencies

PORT=4000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/dbname
AWS_ACCESS_KEY=your_aws_access_key
AWS_SECRET_KEY=your_aws_secret_key
AWS_REGION=your_aws_region
AWS_BUCKET_NAME=your_bucket_name</span></code></div></div></pre>


## 📌 API Endpoints

### **Posts**

| Method | Endpoint                      | Description                                                            |
| ------ | ----------------------------- | ---------------------------------------------------------------------- |
| POST   | `/add-post`                 | Create a new post (supports image upload via `postImage` form field) |
| GET    | `/get-all-posts-pagination` | Get all posts with pagination, filters, and sorting                    |
| GET    | `/get-all-post`             | Get all posts (no pagination)                                          |

---

### **Tags**

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| POST   | `/add-tag`      | Create a new tag  |
| GET    | `/get-all-tags` | Retrieve all tags |

---

**Example – Create Post (multipart/form-data)**

```bash
POST /add-post
Content-Type: multipart/form-data
Body:
  - title: "Node.js Tutorial"
  - desc: "Learn Node.js REST API development"
  - postImage: <file>
  - tags: ["tag1", "tag2"]
```


## ☁ Image Upload (AWS S3)
Uses multer for handling multipart/form-data

Upload function sends file buffer directly to AWS S3

Returns public URL which is stored in Post.image



## 💡 Author
Developed by Vedansh Jain – Clean, modular, and production-ready Node.js API.