# Angular Authentication Mechanism Guide

This project serves as a reference implementation for the authentication and authorization flow in Angular 16.

## 🚀 The Login Flow Architecture

### 1. `AuthService` (The Source of Truth)
- **Responsibility**: Manages the global authentication state.
- **Key Mechanisms**:
    - **State Management**: Uses a `BehaviorSubject` to provide a stream of the current user (`currentUser$`), allowing components to reactively update when the user logs in or out.
    - **Persistence**: Uses `localStorage` to store the JWT token and user profile so the session survives page refreshes.
    - **Authentication Logic**: Handles the `login()` and `logout()` methods.
    - **Token Refresh**: Implements `refreshToken()` to obtain a new access token using a refresh token, allowing sessions to persist without requiring the user to log in again.

### 2. `AuthInterceptor` (The Request Middleware)
- **Responsibility**: Automatically handles HTTP headers and global error responses.
- **Key Mechanisms**:
    - **Token Injection**: Intercepts every outgoing `HttpRequest` and clones it to add the `Authorization: Bearer <token>` header.
    - **Global 401 Handling**: Listens for `401 Unauthorized` responses. Instead of immediate logout, it now attempts to call `authService.refreshToken()`. If successful, it retries the original request with the new token; otherwise, it triggers `authService.logout()`.

### 3. `AuthGuard` (The Authentication Gate)
- **Responsibility**: Prevents unauthenticated access to protected routes.
- **Key Mechanism**:
    - **CanActivate**: Checks `authService.isAuthenticated()`. If `false`, it uses the `Router` to redirect the user to the `/login` page.

### 4. `RoleGuard` (The Authorization Gate)
- **Responsibility**: Implements Role-Based Access Control (RBAC).
- **Key Mechanism**:
    - **Route Data**: Reads the `expectedRole` from the route configuration (e.g., `data: { expectedRole: 'ADMIN' }`).
    - **Comparison**: Compares the required role against the user's actual role from `AuthService`. If they don't match, access is denied.

---

## 🛠️ Summary Table

| Component | Triggered When... | Primary Action |
| :--- | :--- | :--- |
| **AuthService** | Login/Logout called | Updates state & LocalStorage |
| **AuthInterceptor** | Any HTTP request is made | Attaches Token $\rightarrow$ Handles 401s via Refresh Token |
| **AuthGuard** | Navigating to protected route | Redirects to `/login` if no token |
| **RoleGuard** | Navigating to role-specific route | Redirects if user role $\neq$ required role |

## 📂 File Map
- `src/app/core/services/auth.service.ts` $\rightarrow$ State & Logic
- `src/app/core/interceptors/auth.interceptor.ts` $\rightarrow$ HTTP Headers
- `src/app/core/guards/auth.guard.ts` $\rightarrow$ Session Check
- `src/app/core/guards/role.guard.ts` $\rightarrow$ Permission Check
- `src/app/app-routing.module.ts` $\rightarrow$ Guard Configuration

---

## 🎭 Example Scenarios

### Scenario A: Initial Login
1. **User Action**: Enters credentials and clicks "Login".
2. **AuthService**: `login()` is called $\rightarrow$ Mock API returns `token` and `refreshToken` $\rightarrow$ User data is saved to `localStorage`.
3. **Router**: Redirects user to `/dashboard`.
4. **AuthGuard**: Checks `isAuthenticated()` $\rightarrow$ returns `true` $\rightarrow$ Page loads.

### Scenario B: Accessing an Admin Page
1. **User Action**: Navigates to `/admin`.
2. **AuthGuard**: Validates session $\rightarrow$ `true`.
3. **RoleGuard**: Checks `expectedRole: 'ADMIN'` $\rightarrow$ Compares with `user.role` $\rightarrow$ If `ADMIN`, access granted; otherwise, redirect.

### Scenario C: Token Expiration (The "Silent" Refresh)
1. **User Action**: Requests data from a protected API endpoint.
2. **AuthInterceptor**: Attaches current `token` to the request.
3. **Server**: Returns `401 Unauthorized` (token expired).
4. **AuthInterceptor**: Catches 401 $\rightarrow$ Calls `authService.refreshToken()`.
5. **AuthService**: Uses `refreshToken` to get a new access `token` $\rightarrow$ Updates `localStorage`.
6. **AuthInterceptor**: Retries the original request with the **new** token $\rightarrow$ Server returns `200 OK`.
7. **User Experience**: No interruption; the data loads normally.

### Scenario D: Total Session Expiration
1. **User Action**: Requests data after a long period of inactivity.
2. **AuthInterceptor**: Catches 401 $\rightarrow$ Calls `authService.refreshToken()`.
3. **AuthService**: The refresh token is also expired $\rightarrow$ Returns error.
4. **AuthInterceptor**: Catches refresh error $\rightarrow$ Calls `authService.logout()`.
5. **User Experience**: User is redirected to `/login` and must authenticate again.

