import navigationBar from './navigationBar';

type SecretPageProps = {
	clientId: string;
	secretKey: string;
};

export default function secretPage(props: SecretPageProps) {
	return `
    <!doctype html>
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
            <title>API Credentials - KTN</title>
        </head>
        <body class="bg-light">
            ${navigationBar({ isActive: true })}
            <div class="container">
                <div class="card shadow-sm">
                    <div class="card-body">
                        <h1 class="h3 mb-4">API Credentials</h1>

                        <div class="alert alert-warning small py-2">
                            <strong>Warning:</strong> Regenerating a key will immediately invalidate the existing one.
                        </div>

                        <div class="mb-4">
                            <label class="form-label fw-bold small text-muted">CLIENT ID</label>
                            <div class="input-group">
                                <input type="text" class="form-control bg-white font-monospace" value="${props.clientId}" readonly id="clientId" placeholder="Not generated">
                                <button class="btn btn-outline-secondary" type="button" onclick="copyToClipboard('clientId')">Copy</button>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label fw-bold small text-muted">CLIENT SECRET KEY</label>
                            <div class="input-group">
                                <input type="password" class="form-control bg-white font-monospace" value="${props.secretKey}" readonly id="clientSecret" placeholder="Not generated">
                                <button class="btn btn-outline-secondary" type="button" onclick="toggleVisibility()">Show</button>
                                <button class="btn btn-outline-secondary" type="button" onclick="copyToClipboard('clientSecret')">Copy</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <script>
                function copyToClipboard(id) {
                    const copyText = document.getElementById(id);
                    if(!copyText.value) return;
                    
                    // Temporarily change type to text to copy if it's a password field
                    const originalType = copyText.type;
                    copyText.type = 'text';
                    copyText.select();
                    navigator.clipboard.writeText(copyText.value);
                    copyText.type = originalType;
                    
                    alert("Copied to clipboard!");
                }

                function toggleVisibility() {
                    const secret = document.getElementById('clientSecret');
                    const btn = event.target;
                    if (secret.type === "password") {
                        secret.type = "text";
                        btn.innerText = "Hide";
                    } else {
                        secret.type = "password";
                        btn.innerText = "Show";
                    }
                }
            </script>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        </body>
    </html>
    `;
}
