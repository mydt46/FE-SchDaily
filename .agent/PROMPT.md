# Prompt tạo web Cleaning Schedule bằng Vite + ReactJS

Hãy tạo cho tôi một web app tên **Cleaning Schedule** dựa trên UI concept tối giản, màu kem/beige, xanh olive, bo góc mềm, shadow nhẹ, typography thanh lịch.

## Tech stack

* Vite
* ReactJS
* React Router DOM
* Axios hoặc Fetch API
* CSS module / SCSS / Tailwind CSS đều được, ưu tiên code dễ đọc
* Không cần backend, backend của tôi đã chạy local

## Backend API

Base URL:

```env
VITE_API_BASE_URL=http://localhost:8090/api
```

Các API cần dùng:

```txt
POST /auth/login
POST /users/sign-up
POST /auth/logout
GET /test
```

Login request:

```json
{
  "username": "string",
  "password":"string",
  "rememberMe": "boolean"
}
```

Login success trả về String với định dạng sau:

```text
Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJTbmFpbENsaW1iIiwic3ViIjoiZGFvbXkiLCJpYXQiOjE3Nzk5OTQ3NDIsImV4cCI6MTc3OTk5ODM0MiwianRpIjoiNiIsInJvbCI6IlJPTEVfVVNFUixST0xFX01BTkFHRVIifQ.SGr6iX_cMH1HrUQejBeWDz-A7gClKABpmzOIzd8_zqiRReYFotCDZbV05fuWSGP7YXFSNMV6aGXulzlpoDbvkg
```

Lưu token vào `localStorage`. Khi gọi API cần gửi header:

```txt
Authorization: Bearer <token>
```

Register request:

```json
{
  "userName": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string",
  "fullName": "string"
}
```

Trả về status code 200 nếu thành công

Test API request:

```txt
GET http://localhost:8080/api/test
Header:
Authorization: Bearer <token>
```
Trả về status code 200 nếu thành công

Logout request:

```txt
POST http://localhost:8080/api/auth/logout
Header:
Authorization: Bearer <token>
```
Trả về status code 200 nếu thành công

Nếu có lỗi xảy ra BE sẽ trả về message lỗi trong body như ví dụ sau:
```json
{
    "message": "Validation failed: userName must not be blank",
    "path": "/api/users/sign-up",
    "status": 400,
    "timestamp": "2026-05-29T02:08:37.1813251"
}
```

## Pages cần tạo

### 1. Login page

* Logo/title: Cleaning Schedule
* Form gồm:

  * Username
  * Password
  * Remember me
  * Forgot password
  * Button Log In
  * Button Continue with Google
  * Link sang Register
* Validate input cơ bản
* Loading state khi submit
* Hiển thị error message nếu login fail
* UI: như Form đầu tiên trong image sau:
![Login Image](/UI/login_register_error.png)

### 2. Register page

* Logo/title: Cleaning Schedule
* Form gồm:

  * Full name
  * Username
  * Email
  * Password
  * Confirm password
  * Checkbox agree Terms of Service and Privacy Policy
  * Button Sign Up
  * Button Continue with Google
  * Link sang Login
* Validate:

  * Email đúng format
  * Password tối thiểu 6 ký tự
  * Confirm password phải trùng password
  * Phải tick đồng ý điều khoản
* UI: như Form thứ hai trong image sau:
![Register Image](/UI/login_register_error.png)

### 3. Dashboard page

Dựa theo concept Cleaning Schedule:

* Sidebar gồm:

  * Overview
  * Daily
  * Weekly
  * Monthly
  * Quarterly
  * Bi-Annually
  * Annually
  * Settings
* Header có:

  * Logo
  * Notification icon
  * Avatar
  * Logout button
* Main content:

  * Title: Your Cleaning Schedule
  * Subtitle: Stay on top of a clean and organized home.
  * Filter dropdown: All Areas
  * Grid 6 card:

    * Daily
    * Weekly
    * Monthly
    * Quarterly
    * Bi-Annually
    * Annually
  * Mỗi card có list task, icon nhỏ, checkbox, progress text: `0 / n tasks completed`
  * Overall Progress card ở cuối
* UI: như image sau:
![Dashboard Image](/UI/index.png)

### 4. Error page

* Dùng cùng style
* Có illustration đơn giản
* Text: Oops! Something went wrong
* Button:

  * Go to Homepage
  * Try Again
* UI: như Form thứ ba trong image sau:
![Error Image](/UI/login_register_error.png)

## Routing

Dùng React Router:

```txt
/login
/register
/dashboard
/error
```

Nếu chưa login mà vào `/dashboard` thì redirect về `/login`.

Nếu login thành công thì redirect tới `/dashboard`.

## Code structure mong muốn

```txt
src/
  api/
    axiosClient.js
    authApi.js
  components/
    Button.jsx
    Input.jsx
    AuthLayout.jsx
    Sidebar.jsx
    Header.jsx
    ScheduleCard.jsx
  pages/
    LoginPage.jsx
    RegisterPage.jsx
    DashboardPage.jsx
    ErrorPage.jsx
  routes/
    PrivateRoute.jsx
  styles/
    global.css
  App.jsx
  main.jsx
```

## UI style

* Background: #f8f5ef hoặc tương tự
* Primary green: #4f6b4a
* Border: #ddd4c5
* Text dark: #1f1f1f
* Text muted: #777
* Card background: #fffdf8
* Border radius: 16px
* Shadow nhẹ
* Layout clean, spacing rộng
* Responsive tốt cho desktop và tablet

## Yêu cầu code

* Tạo code hoàn chỉnh có thể chạy được
* Có file `.env.example`
* Có hướng dẫn chạy project
* Tách API call riêng khỏi component
* Có xử lý loading/error
* Không hard-code base URL trong component
* Code sạch, dễ maintain
