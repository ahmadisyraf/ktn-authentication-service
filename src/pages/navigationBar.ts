type NavigationProps = {
	isActive: boolean;
};

export default function navigationBar(props: NavigationProps) {
	const active = props.isActive ? 'active' : '';
	return `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div class="container">
            <a class="navbar-brand" href="#">KTN Admin</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link ${active}" href="/secretPage">API Credential</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${active}" href="/allowedOriginPage">Origins</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/loginPage?redirectUrl=/">Logout</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    `;
}
