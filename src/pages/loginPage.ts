export default function login({ redirectUrl, error, appName }: { redirectUrl: string; error: string | null; appName: string }) {
	return `
    <!doctype html>
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
            <title>Login - KTN</title>
        </head>
        <body class="bg-light">
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card shadow-sm">
                            <div class="card-body">
                                <h1 class="card-title h3 mb-4 text-center">Login to ${appName}</h1>

                                ${error ? `<div class="alert alert-danger py-2 small" role="alert">${error}</div>` : ''}

                                <form action="/login?redirectUrl=${encodeURIComponent(redirectUrl)}" method="POST">
                                    <div class="mb-3">
                                        <label for="email" class="form-label">Email address</label>
                                        <input type="email" name="email" id="email" class="form-control" required>
                                    </div>
                                    <div class="mb-3">
                                        <label for="password" class="form-label">Password</label>
                                        <input type="password" name="password" id="password" class="form-control" required>
                                    </div>
                                    <div class="d-grid gap-2">
                                        <button type="submit" class="btn btn-primary">Log In</button>
                                    </div>
                                </form>

                                <div class="mt-3 text-center">
                                    <small class="text-muted">New user? <a href="/registerPage?redirectUrl=${redirectUrl}">Register</a></small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        </body>
    </html>
    `;
}
