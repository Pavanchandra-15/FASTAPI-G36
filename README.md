# Assignment 1  
## Why use tokens instead of credentials every request   
1. **Security**  
* Sending username/password in every request increases the risk of them being intercepted.  
* Tokens are temporary and can expire, so even if stolen, they have limited use.  

2. **Stateless & scalable**  
* Tokens are self-contained (they include the user info).  
* The server doesn’t need to store session data, making it easy to scale horizontally.

3. **Performance**

- No database lookup required for each request (if claims are in the token), reducing server load.

4. **Expiration & control**

- Tokens can have a set lifetime.

- You can revoke tokens or implement refresh tokens for better control.

5. **Microservices-friendly**

- Multiple services can validate the same token without sharing session data.

**Summary:**  
Tokens improve security, scalability, and flexibility. Sending credentials each time is less safe and harder to manage.



## How the Calculator API Works


### User Login

**Endpoint:** `POST /login`

- Users send their **username and password**.  
- The server verifies credentials against stored **hashed passwords**.  
- If valid, the server returns a **JWT token** with an expiration time.  
- This token is used for all subsequent requests.

---

### Token-Based Authorization

- Every protected request (e.g., `/calc`) must include the token in the **Authorization header**:


- The server verifies the token.  
- If the token is valid and not expired, the request is allowed.  
- If the token is missing, invalid, or expired, the server returns an error.

---

### Calculator Endpoint

**Endpoint:** `POST /calc`

**Request body example:**
```json
{ "op": "+", "a": 5, "b": 3 }
```

The API supports both operator symbols (+, -, *, /, %, ^) and text equivalents (add, sub, mul, div, mod, pow).

- The server calculates the result and returns a JSON response with:

- user: username from the token
- operation: the operation performed
- a and b: input numbers
- result: calculation result
--- 

## Summary

The API is secure, stateless, and modular.
Tokens ensure users can safely perform calculations without sending credentials repeatedly.