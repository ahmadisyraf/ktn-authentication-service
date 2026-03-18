export default function register({ redirectUrl, error, message, appName }: { redirectUrl: string; error: string | null; message: string | null; appName: string }) {
	return `
    <!doctype html>
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
            <title>Register - KTN</title>
        </head>
        <body class="bg-light">
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-6">
                        <div class="card shadow-sm">
                            <div class="card-body">
                                <h1 class="card-title h3 mb-4 text-center">Register to ${appName}</h1>

                                ${error ? `<div class="alert alert-danger" role="alert">${error}</div>` : ''}
                                ${message ? `<div class="alert alert-info" role="alert">${message}</div>` : ''}

                                <form action="/register?redirectUrl=${encodeURIComponent(redirectUrl)}" method="POST" id="registerForm">
                                    <div class="row mb-3">
                                        <div class="col">
                                            <label for="firstName" class="form-label">First Name</label>
                                            <input type="text" name="firstName" id="firstName" class="form-control" required>
                                        </div>
                                        <div class="col">
                                            <label for="lastName" class="form-label">Last Name</label>
                                            <input type="text" name="lastName" id="lastName" class="form-control" required>
                                        </div>
                                    </div>

                                    <div class="mb-3">
                                        <label for="email" class="form-label">Email address</label>
                                        <input type="email" name="email" id="email" class="form-control" required>
                                    </div>

                                    <div class="mb-3">
                                        <label for="password" class="form-label">Password</label>
                                        <input type="password" name="password" id="password" class="form-control" required>
                                    </div>

                                    <div class="mb-4">
                                        <label for="confirmPassword" class="form-label">Confirm Password</label>
                                        <input type="password" name="confirmPassword" id="confirmPassword" class="form-control" required>
                                        <div id="passwordError" class="text-danger mt-1 d-none">
                                            <small>Passwords do not match</small>
                                        </div>
                                    </div>

                                    <div class="d-grid">
                                        <button type="submit" class="btn btn-primary">Register</button>
                                    </div>
                                </form>

                                <div class="mt-3 text-center">
                                    <small class="text-muted">Already have an account? <a href="/loginPage?redirectUrl=${encodeURIComponent(redirectUrl)}">Login</a></small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                const form = document.getElementById('registerForm');
                const password = document.getElementById('password');
                const confirmPassword = document.getElementById('confirmPassword');
                const errorDiv = document.getElementById('passwordError');

                form.addEventListener('submit', (e) => {
                    if (password.value !== confirmPassword.value) {
                        e.preventDefault();
                        errorDiv.classList.remove('d-none');
                        confirmPassword.classList.add('is-invalid');
                    }
                });

                // Clear error when user types again
                confirmPassword.addEventListener('input', () => {
                    errorDiv.classList.add('d-none');
                    confirmPassword.classList.remove('is-invalid');
                });
            </script>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        </body>
    </html>
    `;
}
