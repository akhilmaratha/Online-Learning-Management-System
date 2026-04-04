# College LMS

A full-stack Learning Management System built with Next.js App Router, MongoDB, JWT auth, Cloudinary media upload, and Razorpay payments.

## Core Features

- User registration and login with HTTP-only cookie session
- Admin-only course creation and video upload
- Cloudinary image/video upload to `college-lms` folder
- Dynamic course detail pages using slug routes
- Paid course model with Razorpay checkout
- Purchase persistence (`purchasedCourses`) and server-side content gating
- Dashboard with purchased vs locked courses

## Tech Stack

- Next.js 16 (App Router)
- React 19
- MongoDB + Mongoose
- JWT + cookies (auth)
- Cloudinary (media storage)
- Razorpay (payments)
- Tailwind CSS 4 + Framer Motion

## Project Structure

```text
.
|-- .env.local
|-- .gitignore
|-- AGENTS.md
|-- CLAUDE.md
|-- eslint.config.mjs
|-- jsconfig.json
|-- middleware.js
|-- next.config.mjs
|-- package-lock.json
|-- package.json
|-- postcss.config.mjs
|-- README.md
|-- app
|   |-- favicon.ico
|   |-- globals.css
|   |-- layout.js
|   |-- page.js
|   |-- admin
|   |   |-- page.jsx
|   |   |-- create-course
|   |   |   `-- page.jsx
|   |   |-- manage-courses
|   |   |   `-- page.jsx
|   |   `-- upload-video
|   |       `-- page.jsx
|   |-- api
|   |   |-- auth
|   |   |   |-- login
|   |   |   |   `-- route.js
|   |   |   |-- logout
|   |   |   |   `-- route.js
|   |   |   |-- me
|   |   |   |   `-- route.js
|   |   |   `-- register
|   |   |       `-- route.js
|   |   |-- courses
|   |   |   |-- route.js
|   |   |   `-- [slug]
|   |   |       `-- route.js
|   |   |-- payments
|   |   |   |-- order
|   |   |   |   `-- route.js
|   |   |   `-- verify
|   |   |       `-- route.js
|   |   |-- upload
|   |   |   `-- route.js
|   |   `-- videos
|   |       `-- route.js
|   |-- courses
|   |   |-- page.jsx
|   |   `-- [slug]
|   |       |-- page.jsx
|   |       `-- payment
|   |           `-- page.jsx
|   |-- dashboard
|   |   `-- page.jsx
|   |-- login
|   |   `-- page.jsx
|   `-- register
|       `-- page.jsx
|-- components
|   |-- CourseCard.jsx
|   |-- Footer.jsx
|   |-- FormComponents.jsx
|   |-- ImageCarousel.jsx
|   |-- LandingNavbar.jsx
|   |-- LoadingStates.jsx
|   |-- Navbar.jsx
|   |-- PageTransition.jsx
|   |-- Sidebar.jsx
|   `-- VideoPlayer.jsx
|-- lib
|   |-- animations.js
|   |-- auth.js
|   |-- cloudinary.js
|   |-- course-utils.js
|   |-- db.js
|   `-- razorpay.js
|-- models
|   |-- Course.js
|   |-- User.js
|   `-- Video.js
`-- public
		|-- file.svg
		|-- globe.svg
		|-- next.svg
		|-- vercel.svg
		`-- window.svg
```

## Environment Variables

Create `.env.local` and add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## API Reference

### Auth APIs

#### `POST /api/auth/register`
- Access: Public
- Body:

```json
{
	"name": "string",
	"email": "string",
	"password": "string"
}
```

- Response: Creates user, sets `token` cookie, returns user data

#### `POST /api/auth/login`
- Access: Public
- Body:

```json
{
	"email": "string",
	"password": "string"
}
```

- Response: Validates user, sets `token` cookie, returns user data

#### `POST /api/auth/logout`
- Access: Logged-in user
- Body: None
- Response: Clears `token` cookie

#### `GET /api/auth/me`
- Access: Logged-in user
- Body: None
- Response: Current user profile including `purchasedCourses`

### Course APIs

#### `GET /api/courses`
- Access: Public
- Body: None
- Response: List of all courses

#### `POST /api/courses`
- Access: Admin only
- Body:

```json
{
	"title": "string",
	"description": "string",
	"price": 499,
	"thumbnailUrl": "string",
	"thumbnailPublicId": "string"
}
```

- Response: Creates course with unique slug

#### `DELETE /api/courses?id=<courseId>`
- Access: Admin only
- Body: None
- Response: Deletes a course by id

#### `GET /api/courses/[slug]`
- Access: Public (content gated by purchase)
- Body: None
- Response:
	- Course metadata always visible
	- `videos` only returned for admin/purchased users
	- `canAccess` boolean included

### Video APIs

#### `POST /api/videos`
- Access: Admin only
- Body:

```json
{
	"title": "string",
	"url": "string",
	"courseId": "string",
	"publicId": "string"
}
```

- Response: Creates video and links it to course

### Upload APIs

#### `POST /api/upload`
- Access: Admin only
- Content-Type: `multipart/form-data`
- Fields:
	- `file`: File object
	- `mediaType`: `image` or `video`
- Validation:
	- Images: jpeg/png/webp/gif up to 5 MB
	- Videos: mp4/webm/ogg/mov up to 200 MB
- Response: Cloudinary media URL + public id

### Payment APIs

#### `POST /api/payments/order`
- Access: Logged-in user
- Body:

```json
{
	"slug": "course-slug"
}
```

- Response: Razorpay order object + course snapshot + key id

#### `POST /api/payments/verify`
- Access: Logged-in user
- Body:

```json
{
	"slug": "course-slug",
	"razorpayOrderId": "string",
	"razorpayPaymentId": "string",
	"razorpaySignature": "string"
}
```

- Response: Verifies signature and adds course to user `purchasedCourses`

## Route Protection

- `middleware.js` guards:
	- `/dashboard/*` requires login
	- `/admin/*` requires admin role

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.